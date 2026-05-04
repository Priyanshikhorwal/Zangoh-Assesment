package com.zangoh.workstation.service;

import com.zangoh.workstation.model.AiAgent;
import com.zangoh.workstation.model.AgentCapability;
import com.zangoh.workstation.model.AgentKnowledgeBase;
import com.zangoh.workstation.repository.AiAgentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
@Transactional
public class AgentService {

    private final AiAgentRepository agentRepo;

    public AgentService(AiAgentRepository agentRepo) {
        this.agentRepo = agentRepo;
    }

    public List<AiAgent> getAllAgents() {
        return agentRepo.findAll();
    }

    public Optional<AiAgent> getAgentById(Long id) {
        return agentRepo.findById(id);
    }

    public AiAgent updateAgentConfig(Long id, Map<String, Object> config) {
        AiAgent agent = agentRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Agent not found: " + id));

        if (config.containsKey("topP"))
            agent.setTopP(((Number) config.get("topP")).doubleValue());
        if (config.containsKey("speed"))
            agent.setSpeed(((Number) config.get("speed")).doubleValue());
        if (config.containsKey("personality"))
            agent.setPersonality(((Number) config.get("personality")).doubleValue());
        if (config.containsKey("stability"))
            agent.setStability(((Number) config.get("stability")).doubleValue());
        if (config.containsKey("maxTokens"))
            agent.setMaxTokens(((Number) config.get("maxTokens")).intValue());
        if (config.containsKey("escalationMinutes"))
            agent.setEscalationMinutes(((Number) config.get("escalationMinutes")).intValue());

        // Update capabilities
        if (config.containsKey("capabilities")) {
            @SuppressWarnings("unchecked")
            List<Map<String, Object>> caps = (List<Map<String, Object>>) config.get("capabilities");
            agent.getCapabilities().clear();
            for (Map<String, Object> cap : caps) {
                AgentCapability capability = new AgentCapability();
                capability.setAgent(agent);
                capability.setCapabilityName((String) cap.get("name"));
                capability.setEnabled((Boolean) cap.get("enabled"));
                agent.getCapabilities().add(capability);
            }
        }

        // Update knowledge bases
        if (config.containsKey("knowledgeBases")) {
            @SuppressWarnings("unchecked")
            List<Map<String, Object>> kbs = (List<Map<String, Object>>) config.get("knowledgeBases");
            agent.getKnowledgeBases().clear();
            for (Map<String, Object> kb : kbs) {
                AgentKnowledgeBase knowledgeBase = new AgentKnowledgeBase();
                knowledgeBase.setAgent(agent);
                knowledgeBase.setKbType((String) kb.get("type"));
                knowledgeBase.setEnabled((Boolean) kb.get("enabled"));
                knowledgeBase.setLastUpdatedLabel((String) kb.getOrDefault("lastUpdated", ""));
                agent.getKnowledgeBases().add(knowledgeBase);
            }
        }

        return agentRepo.save(agent);
    }
}
