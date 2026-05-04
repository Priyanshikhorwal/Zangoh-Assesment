// src/pages/ConversationView.js — Full Figma conversation screen
import React, { useEffect, useState, useRef } from 'react';
import {
  Box, Flex, Text, Button, VStack, HStack,
  Avatar, Badge, Input, Textarea, Icon,
  Divider, Spinner, useToast, Tag,
} from '@chakra-ui/react';
import { FiSend, FiClock } from 'react-icons/fi';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppData } from '../context/AppDataContext';
import { addMessage, updateConversationStatus } from '../api';
import TemplateModal from '../components/TemplateModal';

// ─── Status Badge ────────────────────────────────────────────
const StatusBadge = ({ status }) => {
  const map = {
    active:    { bg: '#DCFCE7', color: '#15803D' },
    waiting:   { bg: '#FEF3C7', color: '#B45309' },
    resolved:  { bg: '#DBEAFE', color: '#1D4ED8' },
    escalated: { bg: '#FEE2E2', color: '#DC2626' },
  };
  const s = (status || '').toLowerCase();
  const cfg = map[s] || { bg: '#F3F4F6', color: '#374151' };
  return (
    <Box px={2} py={0.5} borderRadius="20px" bg={cfg.bg} color={cfg.color}
      fontSize="xs" fontWeight="600" display="inline-block">
      {status}
    </Box>
  );
};

// ─── Message Bubble ──────────────────────────────────────────
const MessageBubble = ({ msg }) => {
  const isCustomer  = (msg.senderType || msg.sender || '').toLowerCase() === 'customer';
  const isSupervisor= (msg.senderType || msg.sender || '').toLowerCase() === 'supervisor';
  const isAI        = !isCustomer && !isSupervisor;

  const content = msg.content || msg.text || '';
  const time = msg.createdAt
    ? new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : '';

  if (isCustomer) {
    return (
      <Flex mb={3} align="flex-start">
        <Avatar size="xs" name={msg.senderName || 'Customer'} bg="gray.300" mr={2} mt={1} />
        <Box maxW="70%">
          <Box bg="#F3F4F6" px={4} py={3} borderRadius="0 12px 12px 12px">
            <Text fontSize="sm" color="gray.700">{content}</Text>
          </Box>
          {time && <Text fontSize="10px" color="gray.400" mt={1}>{time}</Text>}
        </Box>
      </Flex>
    );
  }

  return (
    <Flex mb={3} justify="flex-end" align="flex-start" direction="column" alignItems="flex-end">
      <HStack mb={1} spacing={2}>
        <Text fontSize="xs" color="gray.400" fontWeight="500">
          {isSupervisor ? '👤 Chat' : '🤖 Chat'}
        </Text>
      </HStack>
      <Box maxW="70%" bg={isSupervisor ? '#EDE9FE' : '#F0F4FF'} px={4} py={3}
        borderRadius="12px 0 12px 12px" position="relative">
        <Text fontSize="sm" color="gray.700">{content}</Text>
        {isSupervisor && (
          <Text
            position="absolute" bottom="-24px" right={0}
            fontSize="10px" fontWeight="700" color="white"
            bg="#FF6B35" px={2} py={0.5} borderRadius="4px"
            whiteSpace="nowrap"
          >
            {msg.senderName || 'SUPERVISOR'}
          </Text>
        )}
      </Box>
      {time && <Text fontSize="10px" color="gray.400" mt={1}>{time}</Text>}
    </Flex>
  );
};

// ─── Conversation View Page ──────────────────────────────────
const ConversationView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { conversations, loading: appLoading, interveneInConversation: ctxIntervene, releaseIntervention: ctxRelease } = useAppData();
  const [conversation, setConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [replyText, setReplyText] = useState('');
  const [noteText, setNoteText] = useState('');
  const [isIntervened, setIsIntervened] = useState(false);
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [localLoading, setLocalLoading] = useState(true);
  const messagesEndRef = useRef(null);
  const toast = useToast();

  const resolvedId = id || (conversations[0]?.id || conversations[0]?._id);

  useEffect(() => {
    if (appLoading.conversations) return;

    if (conversations.length === 0) {
      setLocalLoading(false);
      return;
    }

    const conv = conversations.find(c => String(c.id || c._id) === String(resolvedId));
    if (conv) {
      setConversation(conv);
      setIsIntervened(conv.isIntervened || false);
      setMessages(conv.messages || []);
      setLocalLoading(false);
    } else {
      // If id is specified but not found, or no id and no conversations
      setLocalLoading(false);
    }
  }, [conversations, resolvedId, id, appLoading.conversations]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleTakeover = async () => {
    try {
      await ctxIntervene(resolvedId);
      toast({ title: 'You have taken over this conversation', status: 'success', duration: 3000 });
    } catch {
      toast({ title: 'Failed to take over', status: 'error', duration: 3000 });
    }
  };

  const handleReturnToAI = async () => {
    try {
      await ctxRelease(resolvedId, noteText);
      setNoteText('');
      toast({ title: 'Returned to AI agent', status: 'info', duration: 3000 });
    } catch {
      toast({ title: 'Failed to release', status: 'error', duration: 3000 });
    }
  };

  const handleSendMessage = async () => {
    if (!replyText.trim()) return;
    try {
      const msg = await addMessage(resolvedId, {
        content: replyText,
        senderType: 'SUPERVISOR',
        senderName: 'Hardik Joshi',
      });
      setMessages(prev => [...prev, msg]);
      setReplyText('');
    } catch {
      toast({ title: 'Failed to send message', status: 'error', duration: 3000 });
    }
  };

  const handleMarkResolved = async () => {
    try {
      await updateConversationStatus(resolvedId, 'RESOLVED');
      toast({ title: 'Conversation marked as resolved', status: 'success', duration: 3000 });
      navigate('/');
    } catch {
      toast({ title: 'Failed to update status', status: 'error', duration: 3000 });
    }
  };

  const handleInsertTemplate = (content) => {
    setReplyText(content);
    setShowTemplateModal(false);
  };

  if (localLoading || appLoading.conversations) {
    return <Flex justify="center" align="center" h="60vh"><Spinner color="#3D2B8C" size="xl" /></Flex>;
  }

  if (!conversation) {
    return (
      <Flex justify="center" align="center" h="60vh" direction="column">
        <Text color="gray.500" mb={4}>No conversations found.</Text>
        <Button onClick={() => navigate('/')} colorScheme="purple">Go to Dashboard</Button>
      </Flex>
    );
  }

  return (
    <Flex h="calc(100vh - 56px)" p={4} gap={4} bg="#F5F4FA">
      {/* ── Left: Conversation List ── */}
      <Box w="240px" bg="white" borderRadius="16px" p={4} boxShadow="0 1px 4px rgba(0,0,0,0.07)" flexShrink={0}>
        <Text fontWeight="700" fontSize="sm" color="gray.700" mb={4}>Customer Conversations</Text>
        <VStack spacing={2} align="stretch">
          {conversations.map(conv => {
            const cid = conv.id || conv._id;
            const name = conv.customer?.name || conv.customer || 'Customer';
            const num  = conv.customer?.customerNumber || conv.customer?.id || '';
            const status = (conv.status || '').toLowerCase();
            const statusColor = {
              active: '#22C55E', waiting: '#F59E0B',
              resolved: '#3B82F6', escalated: '#EF4444'
            }[status] || '#9CA3AF';
            const isSelected = String(cid) === String(resolvedId);

            return (
              <Box
                key={cid}
                p={3} borderRadius="12px" cursor="pointer"
                bg={isSelected ? '#F0EEFF' : 'transparent'}
                border={isSelected ? '1px solid #D5DAFF' : '1px solid transparent'}
                onClick={() => navigate(`/conversation/${cid}`)}
                _hover={{ bg: '#F9F8FF' }}
                transition="all 0.15s"
              >
                <Flex align="center" gap={2} mb={1}>
                  <Avatar size="xs" name={name} bg="#3D2B8C" color="white" fontSize="10px" />
                  <Box>
                    <Text fontSize="xs" fontWeight="600" color="gray.800" noOfLines={1}>{name}</Text>
                    <Text fontSize="10px" color="gray.400">{num}</Text>
                  </Box>
                </Flex>
                <Flex align="center" gap={2}>
                  <Box w="6px" h="6px" borderRadius="full" bg={statusColor} flexShrink={0} />
                  <Text fontSize="10px" color={statusColor} fontWeight="600" textTransform="capitalize">
                    {status}
                  </Text>
                  <Icon as={FiClock} color="gray.400" boxSize={3} />
                  <Text fontSize="10px" color="gray.400">5m</Text>
                </Flex>
              </Box>
            );
          })}
        </VStack>
      </Box>

      {/* ── Center: Chat Window ── */}
      <Box flex={1} bg="white" borderRadius="16px" boxShadow="0 1px 4px rgba(0,0,0,0.07)"
        display="flex" flexDirection="column" overflow="hidden">
        {/* Chat Header */}
        <Flex align="center" justify="space-between" px={5} py={4}
          borderBottom="1px solid" borderColor="gray.100">
          <Flex align="center" gap={3}>
            <Avatar size="sm" name={conversation?.customer?.name || 'Customer'}
              bg="#3D2B8C" color="white" fontSize="xs" />
            <Box>
              <Text fontWeight="700" fontSize="sm" color="gray.800">
                {conversation?.customer?.name || 'Customer'}
                {conversation?.customer?.customerNumber
                  ? ` - ${conversation.customer.customerNumber}` : ''}
              </Text>
              <HStack spacing={2} mt={0.5}>
                <StatusBadge status={conversation?.status || 'Active'} />
                <HStack spacing={1}>
                  <Icon as={FiClock} color="gray.400" boxSize={3} />
                  <Text fontSize="10px" color="gray.400">5m</Text>
                </HStack>
              </HStack>
            </Box>
          </Flex>
          {!isIntervened ? (
            <Button size="sm" bg="#3D2B8C" color="white" borderRadius="20px"
              _hover={{ bg: '#2D1E6F' }} onClick={handleTakeover} px={5}>
              Take Over
            </Button>
          ) : (
            <HStack>
              <Button size="sm" variant="outline" borderColor="#3D2B8C" color="#3D2B8C"
                borderRadius="20px" onClick={handleReturnToAI}>
                Return to AI
              </Button>
              <Badge bg="#3D2B8C" color="white" px={3} py={1} borderRadius="20px" fontSize="xs">
                In Control
              </Badge>
            </HStack>
          )}
        </Flex>

        {/* Messages */}
        <Box flex={1} overflowY="auto" px={5} py={4}>
          {messages.length === 0 ? (
            <Text color="gray.400" textAlign="center" mt={10} fontSize="sm">
              No messages yet. Start the conversation!
            </Text>
          ) : (
            messages.map((msg, i) => <MessageBubble key={msg.id || i} msg={msg} />)
          )}
          <div ref={messagesEndRef} />
        </Box>

        {/* Reply Input */}
        <Box px={5} py={4} borderTop="1px solid" borderColor="gray.100">
          <Flex align="center" gap={2}>
            <Input
              placeholder="Respond..."
              value={replyText}
              onChange={e => setReplyText(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
              borderRadius="24px"
              border="1px solid"
              borderColor="gray.200"
              bg="gray.50"
              fontSize="sm"
              _focus={{ borderColor: '#3D2B8C', boxShadow: '0 0 0 1px #3D2B8C' }}
              isDisabled={!isIntervened}
            />
            <Button
              size="sm"
              variant="outline"
              borderColor="gray.200"
              color="gray.600"
              borderRadius="20px"
              fontSize="xs"
              onClick={() => setShowTemplateModal(true)}
              flexShrink={0}
            >
              📋 Template
            </Button>
            <Button
              size="sm" bg="#3D2B8C" color="white" borderRadius="full"
              w="36px" h="36px" p={0} flexShrink={0}
              onClick={handleSendMessage}
              isDisabled={!isIntervened || !replyText.trim()}
              _hover={{ bg: '#2D1E6F' }}
            >
              <Icon as={FiSend} boxSize={4} />
            </Button>
          </Flex>
          {!isIntervened && (
            <Text fontSize="xs" color="gray.400" mt={2} textAlign="center">
              Take over to send messages
            </Text>
          )}
        </Box>
      </Box>

      {/* ── Right: Customer Details ── */}
      <Box w="260px" bg="white" borderRadius="16px" p={5}
        boxShadow="0 1px 4px rgba(0,0,0,0.07)" flexShrink={0}>
        <Text fontWeight="700" fontSize="sm" color="gray.700" mb={4}>Customer Details</Text>

        {/* Avatar + Name */}
        <Flex direction="column" align="center" mb={4}>
          <Avatar size="lg" name={conversation?.customer?.name || 'Customer'}
            bg="#3D2B8C" color="white" mb={2} />
          <Text fontWeight="700" fontSize="sm" color="gray.800">
            {conversation?.customer?.name || 'Customer'}
          </Text>
          <Text fontSize="xs" color="gray.400">
            {conversation?.customer?.customerNumber || ''}
          </Text>
        </Flex>

        {/* Address */}
        {conversation?.customer?.address && (
          <Text fontSize="xs" color="gray.500" textAlign="center" mb={4} lineHeight="1.6">
            {conversation.customer.address},{' '}
            {conversation.customer.city}, {conversation.customer.state}{' '}
            {conversation.customer.zip}, {conversation.customer.country}
          </Text>
        )}

        <Divider mb={4} />

        {/* Conversation Metrics */}
        <Text fontWeight="600" fontSize="xs" color="gray.500" mb={3} textTransform="uppercase">
          Conversation Metrics
        </Text>
        <Flex justify="space-between" mb={4}>
          <StatusBadge status={conversation?.status || 'Active'} />
          <HStack spacing={1}>
            <Icon as={FiClock} color="gray.400" boxSize={3} />
            <Text fontSize="xs" color="gray.500">5m</Text>
          </HStack>
        </Flex>

        {/* Tags */}
        {conversation?.tags?.length > 0 && (
          <>
            <Text fontWeight="600" fontSize="xs" color="gray.500" mb={2} textTransform="uppercase">
              Tags
            </Text>
            <Flex gap={2} flexWrap="wrap" mb={4}>
              {conversation.tags.map(tag => (
                <Tag key={tag} size="sm" bg="#F0EEFF" color="#3D2B8C"
                  borderRadius="20px" fontSize="xs">
                  {tag}
                </Tag>
              ))}
            </Flex>
          </>
        )}

        {/* Feedback Notes */}
        <Text fontWeight="600" fontSize="xs" color="gray.500" mb={2} textTransform="uppercase">
          Feedback Notes
        </Text>
        <Textarea
          placeholder="Write here..."
          value={noteText}
          onChange={e => setNoteText(e.target.value)}
          fontSize="xs"
          resize="none"
          rows={5}
          bg="#FFFBF0"
          border="1px solid"
          borderColor="gray.200"
          borderRadius="8px"
          mb={4}
          _focus={{ borderColor: '#3D2B8C' }}
        />

        <Button
          w="full" bg="#3D2B8C" color="white" borderRadius="12px"
          fontWeight="600" fontSize="sm" _hover={{ bg: '#2D1E6F' }}
          onClick={handleMarkResolved}
        >
          Mark as Resolved
        </Button>
      </Box>

      {/* Template Modal */}
      {showTemplateModal && (
        <TemplateModal
          onClose={() => setShowTemplateModal(false)}
          onInsert={handleInsertTemplate}
        />
      )}
    </Flex>
  );
};

export default ConversationView;
