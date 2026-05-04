package com.zangoh.workstation.service;

import com.zangoh.workstation.model.Template;
import com.zangoh.workstation.repository.TemplateRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class TemplateService {

    private final TemplateRepository templateRepo;

    public TemplateService(TemplateRepository templateRepo) {
        this.templateRepo = templateRepo;
    }

    public List<Template> getAllTemplates() {
        return templateRepo.findAll();
    }

    public List<Template> getMyTemplates() {
        return templateRepo.findByIsShared(false);
    }

    public List<Template> getSharedTemplates() {
        return templateRepo.findByIsShared(true);
    }

    public List<Template> getByCategory(String category) {
        return templateRepo.findByCategory(category);
    }

    public List<Template> getByChannel(String channel) {
        return templateRepo.findByChannel(channel);
    }

    public Optional<Template> getById(Long id) {
        return templateRepo.findById(id);
    }

    public Template createTemplate(Template template) {
        template.setCreatedAt(LocalDateTime.now());
        template.setUpdatedAt(LocalDateTime.now());
        template.setUsageCount(0);
        return templateRepo.save(template);
    }

    public Template updateTemplate(Long id, Template updated) {
        Template template = templateRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Template not found: " + id));
        template.setName(updated.getName());
        template.setTitle(updated.getTitle());
        template.setCategory(updated.getCategory());
        template.setChannel(updated.getChannel());
        template.setContent(updated.getContent());
        template.setIsShared(updated.getIsShared());
        template.setTags(updated.getTags());
        template.setUpdatedAt(LocalDateTime.now());
        return templateRepo.save(template);
    }

    public void deleteTemplate(Long id) {
        templateRepo.deleteById(id);
    }

    public Template incrementUsage(Long id) {
        Template template = templateRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Template not found: " + id));
        template.setUsageCount(template.getUsageCount() + 1);
        return templateRepo.save(template);
    }

    /**
     * Preview template content with variable substitution.
     * Variables like {{customer_name}} get replaced with provided values.
     */
    public String previewTemplate(Long id, java.util.Map<String, String> variables) {
        Template template = templateRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Template not found: " + id));
        String content = template.getContent();
        if (variables != null) {
            for (java.util.Map.Entry<String, String> entry : variables.entrySet()) {
                content = content.replace("{{" + entry.getKey() + "}}", entry.getValue());
                content = content.replace("<" + entry.getKey() + ">", entry.getValue());
            }
        }
        return content;
    }
}
