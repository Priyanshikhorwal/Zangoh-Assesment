package com.zangoh.workstation.config;

import com.zangoh.workstation.websocket.SupervisorWebSocketHandler;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.socket.config.annotation.EnableWebSocket;
import org.springframework.web.socket.config.annotation.WebSocketConfigurer;
import org.springframework.web.socket.config.annotation.WebSocketHandlerRegistry;

@Configuration
@EnableWebSocket
public class WebSocketConfig implements WebSocketConfigurer {

    private final SupervisorWebSocketHandler supervisorWebSocketHandler;

    public WebSocketConfig(SupervisorWebSocketHandler supervisorWebSocketHandler) {
        this.supervisorWebSocketHandler = supervisorWebSocketHandler;
    }

    @Override
    public void registerWebSocketHandlers(WebSocketHandlerRegistry registry) {
        registry.addHandler(supervisorWebSocketHandler, "/ws")
                .setAllowedOrigins("*");
    }
}
