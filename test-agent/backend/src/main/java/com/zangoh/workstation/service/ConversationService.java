package com.zangoh.workstation.service;

import com.zangoh.workstation.model.Conversation;
import com.zangoh.workstation.model.Conversation.ConversationStatus;
import com.zangoh.workstation.model.Message;
import com.zangoh.workstation.model.InternalNote;
import com.zangoh.workstation.repository.ConversationRepository;
import com.zangoh.workstation.repository.MessageRepository;
import com.zangoh.workstation.repository.InternalNoteRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class ConversationService {

    private final ConversationRepository conversationRepo;
    private final MessageRepository messageRepo;
    private final InternalNoteRepository noteRepo;

    public ConversationService(ConversationRepository conversationRepo,
                               MessageRepository messageRepo,
                               InternalNoteRepository noteRepo) {
        this.conversationRepo = conversationRepo;
        this.messageRepo = messageRepo;
        this.noteRepo = noteRepo;
    }

    public List<Conversation> getAllConversations() {
        return conversationRepo.findAll();
    }

    public List<Conversation> getConversationsByStatus(String status) {
        return conversationRepo.findByStatus(ConversationStatus.valueOf(status.toUpperCase()));
    }

    public Optional<Conversation> getConversationById(Long id) {
        return conversationRepo.findById(id);
    }

    public Message addMessage(Long conversationId, String content, String senderType, String senderName) {
        Conversation conversation = conversationRepo.findById(conversationId)
                .orElseThrow(() -> new RuntimeException("Conversation not found: " + conversationId));

        Message message = new Message();
        message.setConversation(conversation);
        message.setContent(content);
        message.setSenderType(Message.SenderType.valueOf(senderType.toUpperCase()));
        message.setSenderName(senderName);
        message.setCreatedAt(LocalDateTime.now());

        conversation.setUpdatedAt(LocalDateTime.now());
        conversationRepo.save(conversation);

        return messageRepo.save(message);
    }

    public Conversation updateStatus(Long conversationId, String status) {
        Conversation conversation = conversationRepo.findById(conversationId)
                .orElseThrow(() -> new RuntimeException("Conversation not found: " + conversationId));
        conversation.setStatus(ConversationStatus.valueOf(status.toUpperCase()));
        conversation.setUpdatedAt(LocalDateTime.now());
        return conversationRepo.save(conversation);
    }

    public Conversation addTag(Long conversationId, String tag) {
        Conversation conversation = conversationRepo.findById(conversationId)
                .orElseThrow(() -> new RuntimeException("Conversation not found: " + conversationId));
        if (!conversation.getTags().contains(tag)) {
            conversation.getTags().add(tag);
        }
        return conversationRepo.save(conversation);
    }

    public Conversation takeover(Long conversationId, String supervisorName) {
        Conversation conversation = conversationRepo.findById(conversationId)
                .orElseThrow(() -> new RuntimeException("Conversation not found: " + conversationId));
        conversation.setIsIntervened(true);
        conversation.setSupervisorName(supervisorName);
        conversation.setUpdatedAt(LocalDateTime.now());
        return conversationRepo.save(conversation);
    }

    public Conversation release(Long conversationId, String notes) {
        Conversation conversation = conversationRepo.findById(conversationId)
                .orElseThrow(() -> new RuntimeException("Conversation not found: " + conversationId));
        conversation.setIsIntervened(false);
        conversation.setSupervisorName(null);
        conversation.setUpdatedAt(LocalDateTime.now());

        if (notes != null && !notes.isBlank()) {
            InternalNote note = new InternalNote();
            note.setConversation(conversation);
            note.setContent("[Return to AI] " + notes);
            note.setSupervisorName("Supervisor");
            noteRepo.save(note);
        }

        return conversationRepo.save(conversation);
    }

    public InternalNote addNote(Long conversationId, String content, String supervisorName) {
        Conversation conversation = conversationRepo.findById(conversationId)
                .orElseThrow(() -> new RuntimeException("Conversation not found: " + conversationId));
        InternalNote note = new InternalNote();
        note.setConversation(conversation);
        note.setContent(content);
        note.setSupervisorName(supervisorName);
        return noteRepo.save(note);
    }

    public List<Message> getMessages(Long conversationId) {
        return messageRepo.findByConversationIdOrderByCreatedAtAsc(conversationId);
    }

    public List<InternalNote> getNotes(Long conversationId) {
        return noteRepo.findByConversationIdOrderByCreatedAtDesc(conversationId);
    }
}
