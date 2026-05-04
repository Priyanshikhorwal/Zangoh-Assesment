package com.zangoh.workstation.controller;

import com.zangoh.workstation.model.Conversation;
import com.zangoh.workstation.service.ConversationService;
import com.zangoh.workstation.websocket.SupervisorWebSocketHandler;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/intervene")
public class InterveneController {

    private final ConversationService conversationService;
    private final SupervisorWebSocketHandler wsHandler;

    public InterveneController(ConversationService conversationService,
                               SupervisorWebSocketHandler wsHandler) {
        this.conversationService = conversationService;
        this.wsHandler = wsHandler;
    }

    @PostMapping
    public ResponseEntity<Conversation> takeover(@RequestBody Map<String, Object> body) {
        Long conversationId = ((Number) body.get("conversationId")).longValue();
        String supervisorName = (String) body.getOrDefault("supervisorName", "Hardik Joshi");

        Conversation updated = conversationService.takeover(conversationId, supervisorName);
        wsHandler.broadcastConversationUpdate(updated);
        return ResponseEntity.ok(updated);
    }

    @PostMapping("/release")
    public ResponseEntity<Conversation> release(@RequestBody Map<String, Object> body) {
        Long conversationId = ((Number) body.get("conversationId")).longValue();
        String notes = (String) body.getOrDefault("supervisorNotes", "");

        Conversation updated = conversationService.release(conversationId, notes);
        wsHandler.broadcastConversationUpdate(updated);
        return ResponseEntity.ok(updated);
    }
}
