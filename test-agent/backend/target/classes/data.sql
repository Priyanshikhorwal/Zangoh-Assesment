-- ─────────────────────────────────────────────────────────────
-- Zangoh AI Supervisor Workstation — Seed Data
-- Matches the Figma UI designs exactly
-- ─────────────────────────────────────────────────────────────

-- Only insert if tables are empty (idempotent)

-- ─── Customers ───────────────────────────────────────────────
INSERT INTO customers (customer_number, name, address, city, state, zip, country, avatar_initial)
SELECT * FROM (SELECT '#12345', 'Jim Halpert', '1234 Elm Street, Suite 567', 'Springfield', 'IL', '62704', 'United States', 'J') AS tmp
WHERE NOT EXISTS (SELECT 1 FROM customers WHERE customer_number = '#12345');

INSERT INTO customers (customer_number, name, address, city, state, zip, country, avatar_initial)
SELECT * FROM (SELECT '#23456', 'Pam Beesly', '456 Oak Avenue, Apt 3B', 'Scranton', 'PA', '18501', 'United States', 'P') AS tmp
WHERE NOT EXISTS (SELECT 1 FROM customers WHERE customer_number = '#23456');

INSERT INTO customers (customer_number, name, address, city, state, zip, country, avatar_initial)
SELECT * FROM (SELECT '#34567', 'Michael Scott', '1725 Slough Avenue', 'Scranton', 'PA', '18503', 'United States', 'M') AS tmp
WHERE NOT EXISTS (SELECT 1 FROM customers WHERE customer_number = '#34567');

INSERT INTO customers (customer_number, name, address, city, state, zip, country, avatar_initial)
SELECT * FROM (SELECT '#45678', 'Andy Bernard', '9 Meadowbrook Lane', 'Stamford', 'CT', '06901', 'United States', 'A') AS tmp
WHERE NOT EXISTS (SELECT 1 FROM customers WHERE customer_number = '#45678');

INSERT INTO customers (customer_number, name, address, city, state, zip, country, avatar_initial)
SELECT * FROM (SELECT '#56789', 'Dwight Schrute', '1 Schrute Farms Road', 'Honesdale', 'PA', '18431', 'United States', 'D') AS tmp
WHERE NOT EXISTS (SELECT 1 FROM customers WHERE customer_number = '#56789');

INSERT INTO customers (customer_number, name, address, city, state, zip, country, avatar_initial)
SELECT * FROM (SELECT '#67890', 'Stanley Hudson', '555 Pretzel Way', 'Scranton', 'PA', '18505', 'United States', 'S') AS tmp
WHERE NOT EXISTS (SELECT 1 FROM customers WHERE customer_number = '#67890');

INSERT INTO customers (customer_number, name, address, city, state, zip, country, avatar_initial)
SELECT * FROM (SELECT '#78901', 'Kelly Kapoor', '123 Customer Service Blvd', 'Scranton', 'PA', '18506', 'United States', 'K') AS tmp
WHERE NOT EXISTS (SELECT 1 FROM customers WHERE customer_number = '#78901');

INSERT INTO customers (customer_number, name, address, city, state, zip, country, avatar_initial)
SELECT * FROM (SELECT '#89012', 'Ryan Howard', '789 Startup Lane', 'New York', 'NY', '10001', 'United States', 'R') AS tmp
WHERE NOT EXISTS (SELECT 1 FROM customers WHERE customer_number = '#89012');

INSERT INTO customers (customer_number, name, address, city, state, zip, country, avatar_initial)
SELECT * FROM (SELECT '#90123', 'Phyllis Vance', '456 Refrigeration Dr', 'Scranton', 'PA', '18507', 'United States', 'P') AS tmp
WHERE NOT EXISTS (SELECT 1 FROM customers WHERE customer_number = '#90123');

INSERT INTO customers (customer_number, name, address, city, state, zip, country, avatar_initial)
SELECT * FROM (SELECT '#01234', 'Angela Martin', '321 Cat Court', 'Scranton', 'PA', '18508', 'United States', 'A') AS tmp
WHERE NOT EXISTS (SELECT 1 FROM customers WHERE customer_number = '#01234');

-- ─── Conversations ────────────────────────────────────────────
INSERT INTO conversations (customer_id, agent_id, agent_name, status, alert_level, sentiment_score, is_intervened, response_time_seconds, created_at, updated_at)
SELECT c.id, 'agent-cs-1', 'CSR AI Agent', 'ACTIVE', 'LOW', 0.72, false, 84, NOW() - INTERVAL 25 MINUTE, NOW() - INTERVAL 2 MINUTE
FROM customers c WHERE c.customer_number = '#12345'
AND NOT EXISTS (SELECT 1 FROM conversations cv JOIN customers cu ON cv.customer_id = cu.id WHERE cu.customer_number = '#12345');

INSERT INTO conversations (customer_id, agent_id, agent_name, status, alert_level, sentiment_score, is_intervened, response_time_seconds, created_at, updated_at)
SELECT c.id, 'agent-cs-1', 'CSR AI Agent', 'WAITING', 'MEDIUM', 0.55, false, 95, NOW() - INTERVAL 30 MINUTE, NOW() - INTERVAL 5 MINUTE
FROM customers c WHERE c.customer_number = '#23456'
AND NOT EXISTS (SELECT 1 FROM conversations cv JOIN customers cu ON cv.customer_id = cu.id WHERE cu.customer_number = '#23456');

INSERT INTO conversations (customer_id, agent_id, agent_name, status, alert_level, sentiment_score, is_intervened, response_time_seconds, created_at, updated_at)
SELECT c.id, 'agent-cs-2', 'CSR AI Agent', 'RESOLVED', 'LOW', 0.88, false, 72, NOW() - INTERVAL 2 HOUR, NOW() - INTERVAL 1 HOUR
FROM customers c WHERE c.customer_number = '#34567'
AND NOT EXISTS (SELECT 1 FROM conversations cv JOIN customers cu ON cv.customer_id = cu.id WHERE cu.customer_number = '#34567');

INSERT INTO conversations (customer_id, agent_id, agent_name, status, alert_level, sentiment_score, is_intervened, response_time_seconds, created_at, updated_at)
SELECT c.id, 'agent-cs-3', 'CSR AI Agent', 'ESCALATED', 'HIGH', 0.28, false, 125, NOW() - INTERVAL 1 HOUR, NOW() - INTERVAL 15 MINUTE
FROM customers c WHERE c.customer_number = '#45678'
AND NOT EXISTS (SELECT 1 FROM conversations cv JOIN customers cu ON cv.customer_id = cu.id WHERE cu.customer_number = '#45678');

INSERT INTO conversations (customer_id, agent_id, agent_name, status, alert_level, sentiment_score, is_intervened, response_time_seconds, created_at, updated_at)
SELECT c.id, 'agent-cs-1', 'CSR AI Agent', 'ACTIVE', 'MEDIUM', 0.60, false, 90, NOW() - INTERVAL 15 MINUTE, NOW() - INTERVAL 1 MINUTE
FROM customers c WHERE c.customer_number = '#56789'
AND NOT EXISTS (SELECT 1 FROM conversations cv JOIN customers cu ON cv.customer_id = cu.id WHERE cu.customer_number = '#56789');

INSERT INTO conversations (customer_id, agent_id, agent_name, status, alert_level, sentiment_score, is_intervened, response_time_seconds, created_at, updated_at)
SELECT c.id, 'agent-cs-2', 'Sales AI Agent', 'ACTIVE', 'MEDIUM', 0.40, false, 110, NOW() - INTERVAL 10 MINUTE, NOW() - INTERVAL 30 SECOND
FROM customers c WHERE c.customer_number = '#67890'
AND NOT EXISTS (SELECT 1 FROM conversations cv JOIN customers cu ON cv.customer_id = cu.id WHERE cu.customer_number = '#67890');

INSERT INTO conversations (customer_id, agent_id, agent_name, status, alert_level, sentiment_score, is_intervened, response_time_seconds, created_at, updated_at)
SELECT c.id, 'agent-cs-1', 'CSR AI Agent', 'WAITING', 'HIGH', 0.20, false, 150, NOW() - INTERVAL 45 MINUTE, NOW() - INTERVAL 10 MINUTE
FROM customers c WHERE c.customer_number = '#78901'
AND NOT EXISTS (SELECT 1 FROM conversations cv JOIN customers cu ON cv.customer_id = cu.id WHERE cu.customer_number = '#78901');

INSERT INTO conversations (customer_id, agent_id, agent_name, status, alert_level, sentiment_score, is_intervened, response_time_seconds, created_at, updated_at)
SELECT c.id, 'agent-cs-3', 'Support AI Agent', 'RESOLVED', 'LOW', 0.95, false, 45, NOW() - INTERVAL 3 HOUR, NOW() - INTERVAL 2 HOUR
FROM customers c WHERE c.customer_number = '#89012'
AND NOT EXISTS (SELECT 1 FROM conversations cv JOIN customers cu ON cv.customer_id = cu.id WHERE cu.customer_number = '#89012');

INSERT INTO conversations (customer_id, agent_id, agent_name, status, alert_level, sentiment_score, is_intervened, response_time_seconds, created_at, updated_at)
SELECT c.id, 'agent-cs-1', 'CSR AI Agent', 'ACTIVE', 'LOW', 0.82, false, 60, NOW() - INTERVAL 5 MINUTE, NOW() - INTERVAL 1 MINUTE
FROM customers c WHERE c.customer_number = '#90123'
AND NOT EXISTS (SELECT 1 FROM conversations cv JOIN customers cu ON cv.customer_id = cu.id WHERE cu.customer_number = '#90123');

INSERT INTO conversations (customer_id, agent_id, agent_name, status, alert_level, sentiment_score, is_intervened, response_time_seconds, created_at, updated_at)
SELECT c.id, 'agent-cs-1', 'CSR AI Agent', 'ESCALATED', 'HIGH', 0.15, false, 200, NOW() - INTERVAL 50 MINUTE, NOW() - INTERVAL 5 MINUTE
FROM customers c WHERE c.customer_number = '#01234'
AND NOT EXISTS (SELECT 1 FROM conversations cv JOIN customers cu ON cv.customer_id = cu.id WHERE cu.customer_number = '#01234');

-- ─── Conversation Tags ─────────────────────────────────────────
INSERT INTO conversation_tags (conversation_id, tag)
SELECT cv.id, '#Return'
FROM conversations cv JOIN customers c ON cv.customer_id = c.id
WHERE c.customer_number = '#12345'
AND NOT EXISTS (SELECT 1 FROM conversation_tags ct WHERE ct.conversation_id = cv.id AND ct.tag = '#Return');

INSERT INTO conversation_tags (conversation_id, tag)
SELECT cv.id, '#Parcel'
FROM conversations cv JOIN customers c ON cv.customer_id = c.id
WHERE c.customer_number = '#12345'
AND NOT EXISTS (SELECT 1 FROM conversation_tags ct WHERE ct.conversation_id = cv.id AND ct.tag = '#Parcel');

INSERT INTO conversation_tags (conversation_id, tag)
SELECT cv.id, '#Billing'
FROM conversations cv JOIN customers c ON cv.customer_id = c.id
WHERE c.customer_number = '#45678'
AND NOT EXISTS (SELECT 1 FROM conversation_tags ct WHERE ct.conversation_id = cv.id AND ct.tag = '#Billing');

INSERT INTO conversation_tags (conversation_id, tag)
SELECT cv.id, '#Urgent'
FROM conversations cv JOIN customers c ON cv.customer_id = c.id
WHERE c.customer_number = '#78901'
AND NOT EXISTS (SELECT 1 FROM conversation_tags ct WHERE ct.conversation_id = cv.id AND ct.tag = '#Urgent');

INSERT INTO conversation_tags (conversation_id, tag)
SELECT cv.id, '#Angry'
FROM conversations cv JOIN customers c ON cv.customer_id = c.id
WHERE c.customer_number = '#01234'
AND NOT EXISTS (SELECT 1 FROM conversation_tags ct WHERE ct.conversation_id = cv.id AND ct.tag = '#Angry');

-- ─── Messages ─────────────────────────────────────────────────
INSERT INTO messages (conversation_id, content, sender_type, sender_name, created_at)
SELECT cv.id,
    'Hi there! I need help with my recent order. It was supposed to arrive last week but I still haven''t received it.',
    'CUSTOMER', 'Jim Halpert', NOW() - INTERVAL 24 MINUTE
FROM conversations cv JOIN customers c ON cv.customer_id = c.id
WHERE c.customer_number = '#12345'
AND NOT EXISTS (SELECT 1 FROM messages m WHERE m.conversation_id = cv.id AND m.sender_type = 'CUSTOMER' LIMIT 1);

INSERT INTO messages (conversation_id, content, sender_type, sender_name, created_at)
SELECT cv.id,
    'I understand your concern about the delayed shipment. Let me look into your order status right away.',
    'AI', 'CSR AI Agent', NOW() - INTERVAL 23 MINUTE
FROM conversations cv JOIN customers c ON cv.customer_id = c.id
WHERE c.customer_number = '#12345'
AND NOT EXISTS (SELECT 1 FROM messages m WHERE m.conversation_id = cv.id AND m.sender_type = 'AI' LIMIT 1);

INSERT INTO messages (conversation_id, content, sender_type, sender_name, created_at)
SELECT cv.id,
    'I''ve checked your order and it is currently in transit at the local distribution center. Expected delivery is tomorrow by 8 PM.',
    'AI', 'CSR AI Agent', NOW() - INTERVAL 22 MINUTE
FROM conversations cv JOIN customers c ON cv.customer_id = c.id
WHERE c.customer_number = '#12345'
AND NOT EXISTS (SELECT 1 FROM messages m WHERE m.conversation_id = cv.id AND m.sender_type = 'AI' AND m.created_at > NOW() - INTERVAL 22 MINUTE LIMIT 1);

INSERT INTO messages (conversation_id, content, sender_type, sender_name, created_at)
SELECT cv.id,
    'That''s a relief! But what if it doesn''t arrive tomorrow? Can I get a refund?',
    'CUSTOMER', 'Jim Halpert', NOW() - INTERVAL 20 MINUTE
FROM conversations cv JOIN customers c ON cv.customer_id = c.id
WHERE c.customer_number = '#12345'
AND NOT EXISTS (SELECT 1 FROM messages m WHERE m.conversation_id = cv.id AND m.created_at > NOW() - INTERVAL 21 MINUTE LIMIT 1);

-- Stanley
INSERT INTO messages (conversation_id, content, sender_type, sender_name, created_at)
SELECT cv.id, 'I have been waiting for my pretzel order for 20 minutes. This is unacceptable.', 'CUSTOMER', 'Stanley Hudson', NOW() - INTERVAL 9 MINUTE
FROM conversations cv JOIN customers c ON cv.customer_id = c.id WHERE c.customer_number = '#67890'
AND NOT EXISTS (SELECT 1 FROM messages m WHERE m.conversation_id = cv.id LIMIT 1);

-- Kelly
INSERT INTO messages (conversation_id, content, sender_type, sender_name, created_at)
SELECT cv.id, 'OH MY GOD you guys, I need help like RIGHT NOW. My account is locked and I have to post my lunch on Instagram!', 'CUSTOMER', 'Kelly Kapoor', NOW() - INTERVAL 44 MINUTE
FROM conversations cv JOIN customers c ON cv.customer_id = c.id WHERE c.customer_number = '#78901'
AND NOT EXISTS (SELECT 1 FROM messages m WHERE m.conversation_id = cv.id LIMIT 1);

-- Angela
INSERT INTO messages (conversation_id, content, sender_type, sender_name, created_at)
SELECT cv.id, 'Your AI agent is being extremely rude to me about my cat food subscription. I demand to speak to a human supervisor immediately.', 'CUSTOMER', 'Angela Martin', NOW() - INTERVAL 49 MINUTE
FROM conversations cv JOIN customers c ON cv.customer_id = c.id WHERE c.customer_number = '#01234'
AND NOT EXISTS (SELECT 1 FROM messages m WHERE m.conversation_id = cv.id LIMIT 1);

-- ─── AI Agents ────────────────────────────────────────────────
INSERT INTO ai_agents (name, type, status, top_p, speed, personality, stability, max_tokens, escalation_minutes)
SELECT 'CSR AI Agent', 'Customer Service', 'active', 0.7, 0.6, 0.5, 0.7, 10, 10
WHERE NOT EXISTS (SELECT 1 FROM ai_agents WHERE name = 'CSR AI Agent');

INSERT INTO ai_agents (name, type, status, top_p, speed, personality, stability, max_tokens, escalation_minutes)
SELECT 'Sales AI Agent', 'Sales', 'active', 0.8, 0.7, 0.6, 0.6, 15, 15
WHERE NOT EXISTS (SELECT 1 FROM ai_agents WHERE name = 'Sales AI Agent');

INSERT INTO ai_agents (name, type, status, top_p, speed, personality, stability, max_tokens, escalation_minutes)
SELECT 'Support AI Agent', 'Technical Support', 'active', 0.6, 0.5, 0.4, 0.8, 20, 5
WHERE NOT EXISTS (SELECT 1 FROM ai_agents WHERE name = 'Support AI Agent');

INSERT INTO ai_agents (name, type, status, top_p, speed, personality, stability, max_tokens, escalation_minutes)
SELECT 'Billing AI Agent', 'Billing', 'active', 0.5, 0.4, 0.3, 0.9, 15, 3
WHERE NOT EXISTS (SELECT 1 FROM ai_agents WHERE name = 'Billing AI Agent');

-- ─── Agent Capabilities ───────────────────────────────────────
INSERT INTO agent_capabilities (agent_id, capability_name, enabled)
SELECT a.id, 'Decision Making', true FROM ai_agents a WHERE a.name = 'CSR AI Agent'
AND NOT EXISTS (SELECT 1 FROM agent_capabilities ac WHERE ac.agent_id = a.id AND ac.capability_name = 'Decision Making');

INSERT INTO agent_capabilities (agent_id, capability_name, enabled)
SELECT a.id, 'Autonomy', false FROM ai_agents a WHERE a.name = 'CSR AI Agent'
AND NOT EXISTS (SELECT 1 FROM agent_capabilities ac WHERE ac.agent_id = a.id AND ac.capability_name = 'Autonomy');

INSERT INTO agent_capabilities (agent_id, capability_name, enabled)
SELECT a.id, 'Learning', false FROM ai_agents a WHERE a.name = 'CSR AI Agent'
AND NOT EXISTS (SELECT 1 FROM agent_capabilities ac WHERE ac.agent_id = a.id AND ac.capability_name = 'Learning');

INSERT INTO agent_capabilities (agent_id, capability_name, enabled)
SELECT a.id, 'Perception', true FROM ai_agents a WHERE a.name = 'CSR AI Agent'
AND NOT EXISTS (SELECT 1 FROM agent_capabilities ac WHERE ac.agent_id = a.id AND ac.capability_name = 'Perception');

-- ─── Agent Knowledge Bases ────────────────────────────────────
INSERT INTO agent_knowledge_bases (agent_id, kb_type, enabled, last_updated_label)
SELECT a.id, 'PERMISSIONS', false, '1M Ago' FROM ai_agents a WHERE a.name = 'CSR AI Agent'
AND NOT EXISTS (SELECT 1 FROM agent_knowledge_bases akb WHERE akb.agent_id = a.id AND akb.kb_type = 'PERMISSIONS');

INSERT INTO agent_knowledge_bases (agent_id, kb_type, enabled, last_updated_label)
SELECT a.id, 'INTERNAL_ARTICLES', true, '2d Ago' FROM ai_agents a WHERE a.name = 'CSR AI Agent'
AND NOT EXISTS (SELECT 1 FROM agent_knowledge_bases akb WHERE akb.agent_id = a.id AND akb.kb_type = 'INTERNAL_ARTICLES');

INSERT INTO agent_knowledge_bases (agent_id, kb_type, enabled, last_updated_label)
SELECT a.id, 'PUBLIC_ARTICLES', true, '7d Ago' FROM ai_agents a WHERE a.name = 'CSR AI Agent'
AND NOT EXISTS (SELECT 1 FROM agent_knowledge_bases akb WHERE akb.agent_id = a.id AND akb.kb_type = 'PUBLIC_ARTICLES');

-- ─── Templates ────────────────────────────────────────────────
INSERT INTO templates (name, title, category, channel, content, usage_count, is_shared, created_by, created_at, updated_at)
SELECT 'welcome_onboarding', 'Say Hi to welcome new visitors!', 'Onboarding', 'Chat',
    'Hi {{user_name}}! Welcome to {{company_name}}. How may I be of help today?',
    124, true, 'Hardik Joshi', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM templates WHERE name = 'welcome_onboarding');

INSERT INTO templates (name, title, category, channel, content, usage_count, is_shared, created_by, created_at, updated_at)
SELECT 'ask_help', 'Ask new users if they need any help.', 'Onboarding', 'Chat',
    'Hello {{user_name}}! I noticed you just joined us. Is there anything I can help you with today?',
    98, true, 'Hardik Joshi', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM templates WHERE name = 'ask_help');

INSERT INTO templates (name, title, category, channel, content, usage_count, is_shared, created_by, created_at, updated_at)
SELECT 'product_tour', 'Take new users on a tour.', 'Onboarding', 'Message',
    'Welcome, {{user_name}}! Would you like me to give you a quick tour of our features? It only takes 2 minutes!',
    56, true, 'Hardik Joshi', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM templates WHERE name = 'product_tour');

INSERT INTO templates (name, title, category, channel, content, usage_count, is_shared, created_by, created_at, updated_at)
SELECT 'personalize_exp', 'Learn about personalised experiences.', 'Engagement', 'Website',
    'Hi {{user_name}}! We''d love to personalise your experience. Could you tell us a bit about what brings you here today?',
    45, false, 'Akshita Chawda', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM templates WHERE name = 'personalize_exp');

INSERT INTO templates (name, title, category, channel, content, usage_count, is_shared, created_by, created_at, updated_at)
SELECT 'feature_guide', 'Guide users through a new feature.', 'Engagement', 'Chat',
    'Hello {{user_name}}! We just launched a new feature that I think you''ll love. Would you like me to walk you through it?',
    34, true, 'Hardik Joshi', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM templates WHERE name = 'feature_guide');

INSERT INTO templates (name, title, category, channel, content, usage_count, is_shared, created_by, created_at, updated_at)
SELECT 'return_request', 'Handle a return request.', 'Return', 'Chat',
    'I understand you''d like to return your order #{{order_id}}. I''ll process that for you right away. Please {{instruction}} and you should see your refund within {{timeframe}}.',
    77, true, 'Hardik Joshi', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM templates WHERE name = 'return_request');

INSERT INTO templates (name, title, category, channel, content, usage_count, is_shared, created_by, created_at, updated_at)
SELECT 'transaction_confirm', 'Confirm a transaction.', 'Transaction', 'Chat',
    'Your transaction of {{amount}} has been successfully processed. Reference ID: {{ref_id}}. Is there anything else I can help you with?',
    89, true, 'Hardik Joshi', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM templates WHERE name = 'transaction_confirm');

-- ─── Template Tags ────────────────────────────────────────────
INSERT INTO template_tags (template_id, tag)
SELECT t.id, 'Chat' FROM templates t WHERE t.name = 'welcome_onboarding'
AND NOT EXISTS (SELECT 1 FROM template_tags tt WHERE tt.template_id = t.id AND tt.tag = 'Chat');

INSERT INTO template_tags (template_id, tag)
SELECT t.id, 'Feb 7' FROM templates t WHERE t.name = 'welcome_onboarding'
AND NOT EXISTS (SELECT 1 FROM template_tags tt WHERE tt.template_id = t.id AND tt.tag = 'Feb 7');

INSERT INTO template_tags (template_id, tag)
SELECT t.id, 'Chat' FROM templates t WHERE t.name = 'ask_help'
AND NOT EXISTS (SELECT 1 FROM template_tags tt WHERE tt.template_id = t.id AND tt.tag = 'Chat');

INSERT INTO template_tags (template_id, tag)
SELECT t.id, 'Feb 5' FROM templates t WHERE t.name = 'ask_help'
AND NOT EXISTS (SELECT 1 FROM template_tags tt WHERE tt.template_id = t.id AND tt.tag = 'Feb 5');

INSERT INTO template_tags (template_id, tag)
SELECT t.id, 'Message' FROM templates t WHERE t.name = 'product_tour'
AND NOT EXISTS (SELECT 1 FROM template_tags tt WHERE tt.template_id = t.id AND tt.tag = 'Message');

INSERT INTO template_tags (template_id, tag)
SELECT t.id, 'Feb 7' FROM templates t WHERE t.name = 'product_tour'
AND NOT EXISTS (SELECT 1 FROM template_tags tt WHERE tt.template_id = t.id AND tt.tag = 'Feb 7');

INSERT INTO template_tags (template_id, tag)
SELECT t.id, 'Website' FROM templates t WHERE t.name = 'personalize_exp'
AND NOT EXISTS (SELECT 1 FROM template_tags tt WHERE tt.template_id = t.id AND tt.tag = 'Website');

INSERT INTO template_tags (template_id, tag)
SELECT t.id, 'Sep 7' FROM templates t WHERE t.name = 'personalize_exp'
AND NOT EXISTS (SELECT 1 FROM template_tags tt WHERE tt.template_id = t.id AND tt.tag = 'Sep 7');

INSERT INTO template_tags (template_id, tag)
SELECT t.id, 'Chat' FROM templates t WHERE t.name = 'feature_guide'
AND NOT EXISTS (SELECT 1 FROM template_tags tt WHERE tt.template_id = t.id AND tt.tag = 'Chat');

INSERT INTO template_tags (template_id, tag)
SELECT t.id, 'Feb 0' FROM templates t WHERE t.name = 'feature_guide'
AND NOT EXISTS (SELECT 1 FROM template_tags tt WHERE tt.template_id = t.id AND tt.tag = 'Feb 0');
