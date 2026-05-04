package com.zangoh.workstation.init;

import com.zangoh.workstation.model.*;
import com.zangoh.workstation.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private final CustomerRepository customerRepo;
    private final ConversationRepository conversationRepo;
    private final MessageRepository messageRepo;
    private final AiAgentRepository agentRepo;
    private final TemplateRepository templateRepo;

    public DataInitializer(CustomerRepository customerRepo,
                           ConversationRepository conversationRepo,
                           MessageRepository messageRepo,
                           AiAgentRepository agentRepo,
                           TemplateRepository templateRepo) {
        this.customerRepo = customerRepo;
        this.conversationRepo = conversationRepo;
        this.messageRepo = messageRepo;
        this.agentRepo = agentRepo;
        this.templateRepo = templateRepo;
    }

    @Override
    public void run(String... args) throws Exception {
        if (customerRepo.count() > 0) {
            return; // Data already exists
        }

        // --- Customers ---
        Customer jim = createCustomer("#12345", "Jim Halpert", "J");
        Customer pam = createCustomer("#23456", "Pam Beesly", "P");
        Customer michael = createCustomer("#34567", "Michael Scott", "M");
        Customer andy = createCustomer("#45678", "Andy Bernard", "A");
        Customer dwight = createCustomer("#56789", "Dwight Schrute", "D");
        Customer stanley = createCustomer("#67890", "Stanley Hudson", "S");
        Customer kelly = createCustomer("#78901", "Kelly Kapoor", "K");
        Customer angela = createCustomer("#01234", "Angela Martin", "A");

        // --- Agents ---
        AiAgent csrAgent = createAgent("CSR AI Agent", "Customer Service");
        AiAgent salesAgent = createAgent("Sales AI Agent", "Sales");
        AiAgent supportAgent = createAgent("Support AI Agent", "Technical Support");
        AiAgent billingAgent = createAgent("Billing AI Agent", "Billing");

        // --- Conversations ---
        createConversation(jim, csrAgent, Conversation.ConversationStatus.ACTIVE, Conversation.AlertLevel.LOW, 0.72, 25);
        createConversation(pam, csrAgent, Conversation.ConversationStatus.WAITING, Conversation.AlertLevel.MEDIUM, 0.55, 30);
        createConversation(michael, csrAgent, Conversation.ConversationStatus.RESOLVED, Conversation.AlertLevel.LOW, 0.88, 120);
        createConversation(andy, csrAgent, Conversation.ConversationStatus.ESCALATED, Conversation.AlertLevel.HIGH, 0.28, 60);
        createConversation(dwight, csrAgent, Conversation.ConversationStatus.ACTIVE, Conversation.AlertLevel.MEDIUM, 0.60, 15);
        
        Conversation stanleyConv = createConversation(stanley, salesAgent, Conversation.ConversationStatus.ACTIVE, Conversation.AlertLevel.MEDIUM, 0.40, 10);
        addMessage(stanleyConv, "I have been waiting for my pretzel order for 20 minutes. This is unacceptable.", Message.SenderType.CUSTOMER, "Stanley Hudson");

        Conversation kellyConv = createConversation(kelly, csrAgent, Conversation.ConversationStatus.WAITING, Conversation.AlertLevel.HIGH, 0.20, 45);
        addMessage(kellyConv, "OH MY GOD you guys, I need help like RIGHT NOW. My account is locked and I have to post my lunch on Instagram!", Message.SenderType.CUSTOMER, "Kelly Kapoor");

        Conversation angelaConv = createConversation(angela, csrAgent, Conversation.ConversationStatus.ESCALATED, Conversation.AlertLevel.HIGH, 0.15, 50);
        addMessage(angelaConv, "Your AI agent is being extremely rude to me about my cat food subscription. I demand to speak to a human supervisor immediately.", Message.SenderType.CUSTOMER, "Angela Martin");

        // --- Templates ---
        createTemplate("welcome_onboarding", "Say Hi to welcome new visitors!", "Onboarding", "Chat", 
                "Hi {{user_name}}! Welcome to {{company_name}}. How may I be of help today?", 124);
        createTemplate("return_request", "Handle a return request.", "Return", "Chat", 
                "I understand you'd like to return your order #{{order_id}}. I'll process that for you right away.", 77);
    }

    private Customer createCustomer(String num, String name, String initial) {
        Customer c = new Customer();
        c.setCustomerNumber(num);
        c.setName(name);
        c.setAvatarInitial(initial);
        c.setCity("Scranton");
        c.setState("PA");
        c.setCountry("United States");
        return customerRepo.save(c);
    }

    private AiAgent createAgent(String name, String type) {
        AiAgent a = new AiAgent();
        a.setName(name);
        a.setType(type);
        a.setStatus("active");
        return agentRepo.save(a);
    }

    private Conversation createConversation(Customer c, AiAgent a, Conversation.ConversationStatus status, Conversation.AlertLevel alert, Double sentiment, int minutesAgo) {
        Conversation conv = new Conversation();
        conv.setCustomer(c);
        conv.setAgentId("agent-" + a.getId());
        conv.setAgentName(a.getName());
        conv.setStatus(status);
        conv.setAlertLevel(alert);
        conv.setSentimentScore(sentiment);
        conv.setCreatedAt(LocalDateTime.now().minusMinutes(minutesAgo));
        conv.setUpdatedAt(LocalDateTime.now().minusMinutes(1));
        return conversationRepo.save(conv);
    }

    private void addMessage(Conversation conv, String content, Message.SenderType type, String name) {
        Message m = new Message();
        m.setConversation(conv);
        m.setContent(content);
        m.setSenderType(type);
        m.setSenderName(name);
        m.setCreatedAt(LocalDateTime.now().minusMinutes(5));
        messageRepo.save(m);
    }

    private void createTemplate(String name, String title, String category, String channel, String content, int count) {
        Template t = new Template();
        t.setName(name);
        t.setTitle(title);
        t.setCategory(category);
        t.setChannel(channel);
        t.setContent(content);
        t.setUsageCount(count);
        t.setIsShared(true);
        t.setCreatedBy("Hardik Joshi");
        t.setCreatedAt(LocalDateTime.now());
        t.setUpdatedAt(LocalDateTime.now());
        templateRepo.save(t);
    }
}
