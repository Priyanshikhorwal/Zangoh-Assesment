package com.zangoh.workstation.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "agent_capabilities")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AgentCapability {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @com.fasterxml.jackson.annotation.JsonIgnore
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "agent_id")
    private AiAgent agent;

    @Column(name = "capability_name")
    private String capabilityName;

    private Boolean enabled = false;
}
