package com.zangoh.workstation.websocket;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.zangoh.workstation.model.Conversation;
import com.zangoh.workstation.model.Message;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.TextWebSocketHandler;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

@Component
public class SupervisorWebSocketHandler extends TextWebSocketHandler {

    private final Set<WebSocketSession> sessions = ConcurrentHashMap.newKeySet();
    private final ObjectMapper objectMapper = new ObjectMapper()
            .findAndRegisterModules(); // handles LocalDateTime serialization

    @Override
    public void afterConnectionEstablished(WebSocketSession session) throws Exception {
        sessions.add(session);
        System.out.println("WebSocket client connected: " + session.getId() + " | Total: " + sessions.size());

        // Send connection confirmation
        sendToSession(session, Map.of(
                "type", "connection",
                "message", "Connected to Zangoh Supervisor WebSocket",
                "timestamp", LocalDateTime.now().toString()
        ));
    }

    @Override
    protected void handleTextMessage(WebSocketSession session, TextMessage message) throws Exception {
        try {
            @SuppressWarnings("unchecked")
            Map<String, Object> parsed = objectMapper.readValue(message.getPayload(), Map.class);
            String type = (String) parsed.get("type");

            if ("pong".equals(type)) return; // ignore pong

            if ("subscribe".equals(type)) {
                sendToSession(session, Map.of(
                        "type", "subscription_confirmation",
                        "channel", parsed.getOrDefault("channel", "general"),
                        "timestamp", LocalDateTime.now().toString()
                ));
            }
        } catch (Exception e) {
            System.err.println("Error parsing WS message: " + e.getMessage());
        }
    }

    @Override
    public void afterConnectionClosed(WebSocketSession session, CloseStatus status) {
        sessions.remove(session);
        System.out.println("WebSocket client disconnected: " + session.getId() + " | Remaining: " + sessions.size());
    }

    @Override
    public void handleTransportError(WebSocketSession session, Throwable exception) {
        sessions.remove(session);
        System.err.println("WebSocket transport error for session " + session.getId() + ": " + exception.getMessage());
    }

    public void broadcastAll(Map<String, Object> payload) {
        sessions.forEach(session -> sendToSession(session, payload));
    }

    public void broadcastConversationUpdate(Conversation conversation) {
        broadcastAll(Map.of(
                "type", "conversations_update",
                "data", conversation,
                "timestamp", LocalDateTime.now().toString()
        ));
    }

    public void broadcastMessageUpdate(Long conversationId, Message message) {
        broadcastAll(Map.of(
                "type", "message_update",
                "conversationId", conversationId,
                "message", Map.of(
                        "id", message.getId(),
                        "content", message.getContent(),
                        "senderType", message.getSenderType().toString(),
                        "senderName", message.getSenderName() != null ? message.getSenderName() : "",
                        "createdAt", message.getCreatedAt().toString()
                ),
                "timestamp", LocalDateTime.now().toString()
        ));
    }

    public void broadcastMetricsUpdate(Map<String, Object> metrics) {
        broadcastAll(Map.of(
                "type", "metrics_update",
                "metrics", metrics,
                "timestamp", LocalDateTime.now().toString()
        ));
    }

    public void broadcastNewConversation(Conversation conversation) {
        broadcastAll(Map.of(
                "type", "new_conversation",
                "data", conversation,
                "timestamp", LocalDateTime.now().toString()
        ));
    }

    private void sendToSession(WebSocketSession session, Object payload) {
        if (session.isOpen()) {
            try {
                session.sendMessage(new TextMessage(objectMapper.writeValueAsString(payload)));
            } catch (IOException e) {
                System.err.println("Error sending WS message: " + e.getMessage());
            }
        }
    }

    public int getConnectedClients() {
        return sessions.size();
    }
}
