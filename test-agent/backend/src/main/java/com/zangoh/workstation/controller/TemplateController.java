package com.zangoh.workstation.controller;

import com.zangoh.workstation.model.Template;
import com.zangoh.workstation.repository.TemplateRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/templates")
@CrossOrigin(origins = "*")
public class TemplateController {

    private final TemplateRepository templateRepo;

    public TemplateController(TemplateRepository templateRepo) {
        this.templateRepo = templateRepo;
    }

    @GetMapping
    public List<Template> getAllTemplates() {
        return templateRepo.findAll();
    }

    @PostMapping
    public Template createTemplate(@RequestBody Template template) {
        template.setCreatedAt(LocalDateTime.now());
        template.setUpdatedAt(LocalDateTime.now());
        if (template.getUsageCount() == null) template.setUsageCount(0);
        return templateRepo.save(template);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Template> updateTemplate(@PathVariable Long id, @RequestBody Template details) {
        return templateRepo.findById(id).map(t -> {
            t.setName(details.getName());
            t.setTitle(details.getTitle());
            t.setCategory(details.getCategory());
            t.setChannel(details.getChannel());
            t.setContent(details.getContent());
            t.setIsShared(details.getIsShared());
            t.setTags(details.getTags());
            t.setUpdatedAt(LocalDateTime.now());
            return ResponseEntity.ok(templateRepo.save(t));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTemplate(@PathVariable Long id) {
        templateRepo.deleteById(id);
        return ResponseEntity.ok().build();
    }
}
