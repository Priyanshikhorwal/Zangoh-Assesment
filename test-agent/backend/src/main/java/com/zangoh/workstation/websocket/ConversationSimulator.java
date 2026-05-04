package com.zangoh.workstation.websocket;

import com.zangoh.workstation.model.Conversation;
import com.zangoh.workstation.repository.ConversationRepository;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.*;

@Component
public class ConversationSimulator {

    private final SupervisorWebSocketHandler wsHandler;
    private final ConversationRepository conversationRepo;

    private static final List<String> CUSTOMER_MESSAGES = List.of(
            "Can you tell me more about my order status?",
            "I'm still waiting for a response about my return.",
            "Thank you for your help!",
            "This isn't what I was expecting.",
            "How long will the shipping take?",
            "I need to change my delivery address.",
            "Is there a way to expedite this process?"
    );

    private static final List<String> AGENT_MESSAGES = List.of(
            "I'm checking your order status now.",
            "Let me look into that for you.",
            "Is there anything else I can help you with?",
            "I've updated your information in our system.",
            "Your order will arrive in 2-3 business days.",
            "I apologize for the inconvenience.",
            "Thank you for your patience."
    );

    private final Random random = new Random();

    public ConversationSimulator(SupervisorWebSocketHandler wsHandler,
                                  ConversationRepository conversationRepo) {
        this.wsHandler = wsHandler;
        this.conversationRepo = conversationRepo;
    }

    /**
     * Sends a ping every 30 seconds to keep connections alive
     */
    @Scheduled(fixedDelay = 30000)
    public void sendPing() {
        if (wsHandler.getConnectedClients() == 0) return;
        wsHandler.broadcastAll(Map.of(
                "type", "ping",
                "timestamp", LocalDateTime.now().toString()
        ));
    }

    /**
     * Simulates real-time message activity every 5 seconds
     */
    @Scheduled(fixedDelay = 5000)
    public void simulateMessageActivity() {
        if (wsHandler.getConnectedClients() == 0) return;

        List<Conversation> conversations = conversationRepo.findAll();
        if (conversations.isEmpty()) return;

        Conversation conv = conversations.get(random.nextInt(conversations.size()));
        boolean isCustomer = random.nextBoolean();

        List<String> pool = isCustomer ? CUSTOMER_MESSAGES : AGENT_MESSAGES;
        String text = pool.get(random.nextInt(pool.size()));

        wsHandler.broadcastAll(Map.of(
                "type", "message_update",
                "conversationId", conv.getId().toString(),
                "message", Map.of(
                        "sender", isCustomer ? "customer" : "agent",
                        "text", text,
                        "timestamp", LocalDateTime.now().toString()
                ),
                "timestamp", LocalDateTime.now().toString()
        ));
    }

    /**
     * Simulates metrics updates every 8 seconds
     */
    @Scheduled(fixedDelay = 8000)
    public void simulateMetricsUpdate() {
        if (wsHandler.getConnectedClients() == 0) return;

        List<Conversation> conversations = conversationRepo.findAll();
        if (conversations.isEmpty()) return;

        Conversation conv = conversations.get(random.nextInt(conversations.size()));
        double newSentiment = Math.max(0.1, Math.min(1.0,
                (conv.getSentimentScore() != null ? conv.getSentimentScore() : 0.7)
                        - 0.1 + random.nextDouble() * 0.2));

        wsHandler.broadcastAll(Map.of(
                "type", "metrics_update",
                "conversationId", conv.getId().toString(),
                "metrics", Map.of(
                        "sentiment", newSentiment,
                        "responseTime", 5 + random.nextDouble() * 10,
                        "confidenceScore", 0.7 + random.nextDouble() * 0.3
                ),
                "timestamp", LocalDateTime.now().toString()
        ));
    }
}
