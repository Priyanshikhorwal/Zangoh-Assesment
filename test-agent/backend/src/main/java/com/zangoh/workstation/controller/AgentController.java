package com.zangoh.workstation.controller;

import com.zangoh.workstation.model.AiAgent;
import com.zangoh.workstation.service.AgentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/agents")
public class AgentController {

    private final AgentService agentService;

    public AgentController(AgentService agentService) {
        this.agentService = agentService;
    }

    @GetMapping
    public ResponseEntity<List<AiAgent>> getAllAgents() {
        return ResponseEntity.ok(agentService.getAllAgents());
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getAgent(@PathVariable Long id) {
        return agentService.getAgentById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/{id}/config")
    public ResponseEntity<AiAgent> updateConfig(@PathVariable Long id,
                                                 @RequestBody Map<String, Object> config) {
        return ResponseEntity.ok(agentService.updateAgentConfig(id, config));
    }

    @GetMapping("/{id}/metrics")
    public ResponseEntity<Map<String, Object>> getMetrics(@PathVariable Long id) {
        // Mock metrics for now
        return ResponseEntity.ok(Map.of(
                "conversations", 421,
                "avgResponseTime", 84,
                "satisfaction", 0.79,
                "escalationRate", 0.46
        ));
    }
}
