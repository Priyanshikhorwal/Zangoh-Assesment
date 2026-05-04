package com.zangoh.workstation.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "internal_notes")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class InternalNote {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @com.fasterxml.jackson.annotation.JsonIgnore
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "conversation_id")
    private Conversation conversation;

    @Column(columnDefinition = "TEXT")
    private String content;

    @Column(name = "supervisor_name")
    private String supervisorName;

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();
}
