package com.zangoh.workstation.repository;

import com.zangoh.workstation.model.Template;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TemplateRepository extends JpaRepository<Template, Long> {
    List<Template> findByCategory(String category);
    List<Template> findByIsShared(boolean isShared);
    List<Template> findByChannel(String channel);
}
