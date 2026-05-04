package com.zangoh.workstation.repository;

import com.zangoh.workstation.model.AiAgent;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface AiAgentRepository extends JpaRepository<AiAgent, Long> {
    List<AiAgent> findByStatus(String status);
}
