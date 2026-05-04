package com.zangoh.workstation.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/knowledge-base")
public class KnowledgeBaseController {

    @GetMapping
    public List<Map<String, Object>> getKnowledgeBases() {
        return List.of(
            Map.of(
                "id", 1,
                "name", "Internal Articles",
                "type", "INTERNAL",
                "articlesCount", 124,
                "lastUpdated", "1h ago"
            ),
            Map.of(
                "id", 2,
                "name", "Public FAQ",
                "type", "PUBLIC",
                "articlesCount", 56,
                "lastUpdated", "2d ago"
            ),
            Map.of(
                "id", 3,
                "name", "Permissions & Safety",
                "type", "SYSTEM",
                "articlesCount", 12,
                "lastUpdated", "5m ago"
            )
        );
    }
}
