package com.zangoh.workstation.repository;

import com.zangoh.workstation.model.Conversation;
import com.zangoh.workstation.model.Conversation.ConversationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ConversationRepository extends JpaRepository<Conversation, Long> {
    List<Conversation> findByStatus(ConversationStatus status);
    List<Conversation> findByStatusNot(ConversationStatus status);
    List<Conversation> findByCustomer_NameContainingIgnoreCase(String name);

    @Query("SELECT COUNT(c) FROM Conversation c WHERE c.status = 'RESOLVED'")
    long countResolved();

    @Query("SELECT COUNT(c) FROM Conversation c WHERE c.status = 'ACTIVE'")
    long countActive();

    @Query("SELECT AVG(c.responseTimeSeconds) FROM Conversation c")
    Double avgResponseTime();

    @Query("SELECT AVG(c.sentimentScore) FROM Conversation c")
    Double avgSentiment();

    @Query("SELECT COUNT(c) FROM Conversation c WHERE c.status = 'ESCALATED'")
    long countEscalated();
}
