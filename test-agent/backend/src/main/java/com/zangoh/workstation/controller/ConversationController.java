package com.zangoh.workstation.controller;

import com.zangoh.workstation.model.Conversation;
import com.zangoh.workstation.model.Message;
import com.zangoh.workstation.model.InternalNote;
import com.zangoh.workstation.service.ConversationService;
import com.zangoh.workstation.websocket.SupervisorWebSocketHandler;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/conversations")
public class ConversationController {

    private final ConversationService conversationService;
    private final SupervisorWebSocketHandler wsHandler;

    public ConversationController(ConversationService conversationService,
                                   SupervisorWebSocketHandler wsHandler) {
        this.conversationService = conversationService;
        this.wsHandler = wsHandler;
    }

    @GetMapping
    public ResponseEntity<List<Conversation>> getAllConversations(
            @RequestParam(required = false) String status) {
        if (status != null && !status.isBlank()) {
            return ResponseEntity.ok(conversationService.getConversationsByStatus(status));
        }
        return ResponseEntity.ok(conversationService.getAllConversations());
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getConversation(@PathVariable Long id) {
        return conversationService.getConversationById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/{id}/messages")
    public ResponseEntity<List<Message>> getMessages(@PathVariable Long id) {
        return ResponseEntity.ok(conversationService.getMessages(id));
    }

    @PostMapping("/{id}/messages")
    public ResponseEntity<Message> addMessage(@PathVariable Long id,
                                               @RequestBody Map<String, String> body) {
        String content = body.get("content");
        String senderType = body.getOrDefault("senderType", "SUPERVISOR");
        String senderName = body.getOrDefault("senderName", "Supervisor");

        Message message = conversationService.addMessage(id, content, senderType, senderName);

        // Broadcast via WebSocket
        wsHandler.broadcastMessageUpdate(id, message);

        return ResponseEntity.ok(message);
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<Conversation> updateStatus(@PathVariable Long id,
                                                      @RequestBody Map<String, String> body) {
        Conversation updated = conversationService.updateStatus(id, body.get("status"));
        wsHandler.broadcastConversationUpdate(updated);
        return ResponseEntity.ok(updated);
    }

    @PostMapping("/{id}/tags")
    public ResponseEntity<Conversation> addTag(@PathVariable Long id,
                                                @RequestBody Map<String, String> body) {
        return ResponseEntity.ok(conversationService.addTag(id, body.get("tag")));
    }

    @GetMapping("/{id}/notes")
    public ResponseEntity<List<InternalNote>> getNotes(@PathVariable Long id) {
        return ResponseEntity.ok(conversationService.getNotes(id));
    }

    @PostMapping("/{id}/notes")
    public ResponseEntity<InternalNote> addNote(@PathVariable Long id,
                                                 @RequestBody Map<String, String> body) {
        return ResponseEntity.ok(
                conversationService.addNote(id, body.get("content"),
                        body.getOrDefault("supervisorName", "Supervisor")));
    }
}
