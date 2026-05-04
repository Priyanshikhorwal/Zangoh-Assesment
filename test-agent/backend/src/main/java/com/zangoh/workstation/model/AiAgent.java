package com.zangoh.workstation.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "ai_agents")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AiAgent {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String type;
    private String status = "active";

    // Parameters (matching Figma sliders)
    @Column(name = "top_p")
    private Double topP = 0.7;

    private Double speed = 0.5;
    private Double personality = 0.5;
    private Double stability = 0.5;

    @Column(name = "max_tokens")
    private Integer maxTokens = 10;

    @Column(name = "escalation_minutes")
    private Integer escalationMinutes = 10;

    @OneToMany(mappedBy = "agent", cascade = CascadeType.ALL, fetch = FetchType.EAGER, orphanRemoval = true)
    private List<AgentCapability> capabilities = new ArrayList<>();

    @OneToMany(mappedBy = "agent", cascade = CascadeType.ALL, fetch = FetchType.EAGER, orphanRemoval = true)
    private List<AgentKnowledgeBase> knowledgeBases = new ArrayList<>();
}
