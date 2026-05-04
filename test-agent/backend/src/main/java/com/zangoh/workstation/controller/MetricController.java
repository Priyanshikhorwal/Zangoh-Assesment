package com.zangoh.workstation.controller;

import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.io.IOException;
import java.util.HashMap;
import java.util.Map;
import java.util.Random;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

@RestController
@RequestMapping("/api/metrics")
@CrossOrigin(origins = "*")
public class MetricController {

    private final ExecutorService nonBlockingService = Executors.newCachedThreadPool();
    private final Random random = new Random();

    @GetMapping(path = "/stream", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    public SseEmitter streamMetrics() {
        SseEmitter emitter = new SseEmitter(Long.MAX_VALUE);
        
        nonBlockingService.execute(() -> {
            try {
                while (true) {
                    Map<String, Object> metrics = new HashMap<>();
                    metrics.put("csat", 85 + random.nextInt(10)); // 85-95
                    metrics.put("responseTime", "01:" + (10 + random.nextInt(50))); // 01:10 - 01:60
                    metrics.put("activeConversations", 400 + random.nextInt(50));
                    metrics.put("escalationRate", random.nextInt(5) + "%");
                    
                    emitter.send(metrics);
                    Thread.sleep(2000); // 2 seconds update
                }
            } catch (IOException | InterruptedException e) {
                emitter.completeWithError(e);
            }
        });
        
        return emitter;
    }
}
