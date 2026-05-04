package com.zangoh.workstation.repository;

import com.zangoh.workstation.model.InternalNote;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface InternalNoteRepository extends JpaRepository<InternalNote, Long> {
    List<InternalNote> findByConversationIdOrderByCreatedAtDesc(Long conversationId);
}
