package com.zangoh.workstation.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "agent_knowledge_bases")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AgentKnowledgeBase {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @com.fasterxml.jackson.annotation.JsonIgnore
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "agent_id")
    private AiAgent agent;

    @Column(name = "kb_type")
    private String kbType; // PERMISSIONS, INTERNAL_ARTICLES, PUBLIC_ARTICLES

    private Boolean enabled = false;

    @Column(name = "last_updated_label")
    private String lastUpdatedLabel; // e.g. "1M Ago", "2d Ago"
}
