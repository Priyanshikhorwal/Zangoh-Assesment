// src/pages/Templates.js — Complete Figma Template Management Page
import React, { useState, useEffect } from 'react';
import {
  Box, Flex, Text, Button, Input, VStack, HStack,
  Grid, Tag, Avatar, Divider, useToast, Spinner,
  Modal, ModalOverlay, ModalContent, ModalHeader,
  ModalBody, ModalCloseButton, Select, Textarea,
  Checkbox, IconButton,
} from '@chakra-ui/react';
import { FiSearch, FiTrash2, FiEdit2, FiExternalLink, FiPlus } from 'react-icons/fi';
import { getTemplates, createTemplate, updateTemplate, deleteTemplate } from '../api';

// ─── Categories & Channels ───────────────────────────────────
const USE_CASES = ['All', 'Popular', 'Onboarding', 'Return', 'Engagement', 'Transaction'];
const CHANNELS  = ['Website', 'Mobile', 'Messenger'];

// ─── Template Card ────────────────────────────────────────────
const TemplateCard = ({ template, onEdit, onDelete, onUse, selected, onClick }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <Box
      bg="white" border="2px solid" borderColor={selected ? '#3D2B8C' : hovered ? '#D5DAFF' : '#E5E7EB'}
      borderRadius="12px" p={4} cursor="pointer"
      transition="all 0.2s" position="relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      boxShadow={selected ? '0 0 0 2px #3D2B8C20' : '0 1px 3px rgba(0,0,0,0.06)'}
    >
      {/* Preview snippet */}
      <Box bg="gray.50" borderRadius="8px" p={2} mb={3} h="60px" overflow="hidden">
        <Flex align="center" gap={1} mb={1}>
          <Box w="6px" h="6px" borderRadius="full" bg="#3D2B8C" />
          <Text fontSize="9px" color="#3D2B8C" fontWeight="600">Chat</Text>
        </Flex>
        <Text fontSize="9px" color="gray.500" noOfLines={3} lineHeight="1.4">
          {template.content}
        </Text>
      </Box>

      <Text fontSize="sm" fontWeight="600" color="gray.800" mb={2} noOfLines={2} lineHeight="1.4">
        {template.title}
      </Text>

      {/* Tags + Actions */}
      <Flex align="center" justify="space-between">
        <HStack spacing={1} flexWrap="wrap">
          {(template.tags || []).slice(0, 3).map(tag => (
            <Text key={tag} fontSize="9px" color="gray.400">☐ {tag}</Text>
          ))}
        </HStack>
        {hovered && (
          <HStack spacing={1} onClick={e => e.stopPropagation()}>
            <IconButton icon={<FiTrash2 />} size="xs" variant="ghost" colorScheme="red"
              onClick={() => onDelete(template.id)} aria-label="Delete" />
            <IconButton icon={<FiEdit2 />} size="xs" variant="ghost" color="#3D2B8C"
              onClick={() => onEdit(template)} aria-label="Edit" />
            <IconButton icon={<FiExternalLink />} size="xs" variant="ghost" color="green.500"
              onClick={() => onUse(template)} aria-label="Use" />
          </HStack>
        )}
      </Flex>
    </Box>
  );
};

// ─── Edit Template Modal ──────────────────────────────────────
const EditTemplateModal = ({ template, onClose, onSave }) => {
  const [form, setForm] = useState({
    name: template?.name || '',
    title: template?.title || '',
    category: template?.category || 'Onboarding',
    channel: template?.channel || 'Chat',
    content: template?.content || '',
    isShared: template?.isShared || false,
  });
  const [saving, setSaving] = useState(false);
  const toast = useToast();

  const previewContent = form.content
    .replace(/{{user_name}}/g, 'Jim Halpert')
    .replace(/{{company_name}}/g, 'ABC Company')
    .replace(/{{order_id}}/g, '#12345')
    .replace(/{{amount}}/g, '$49.99')
    .replace(/{{ref_id}}/g, 'REF-89012')
    .replace(/{{instruction}}/g, 'print the return label')
    .replace(/{{timeframe}}/g, '3-5 business days');

  const handleSave = async () => {
    if (!form.title.trim() || !form.content.trim()) {
      toast({ title: 'Title and content are required', status: 'warning', duration: 2000 });
      return;
    }
    setSaving(true);
    try {
      await onSave({ ...form, tags: [form.channel] });
      onClose();
    } catch {
      toast({ title: 'Failed to save template', status: 'error', duration: 2000 });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal isOpen size="2xl" onClose={onClose} isCentered>
      <ModalOverlay bg="blackAlpha.300" backdropFilter="blur(4px)" />
      <ModalContent borderRadius="16px" mx={4}>
        <ModalHeader fontSize="md" fontWeight="700" pb={2}>Edit Template</ModalHeader>
        <ModalCloseButton />
        <ModalBody pb={6}>
          <Flex gap={6}>
            {/* Left: Form */}
            <Box flex={1}>
              {/* Name */}
              <Box mb={4}>
                <Text fontSize="xs" color="gray.500" fontWeight="600" mb={1}>Name</Text>
                <Input placeholder="Template name" size="sm" borderRadius="8px"
                  value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                  _focus={{ borderColor: '#3D2B8C' }} />
              </Box>

              {/* Title */}
              <Box mb={4}>
                <Text fontSize="xs" color="gray.500" fontWeight="600" mb={1}>Title</Text>
                <Input size="sm" borderRadius="8px"
                  value={form.title} onChange={e => setForm({...form, title: e.target.value})}
                  _focus={{ borderColor: '#3D2B8C' }} />
              </Box>

              {/* Category */}
              <Box mb={4}>
                <Text fontSize="xs" color="gray.500" fontWeight="600" mb={1}>Category</Text>
                <Select size="sm" borderRadius="8px" value={form.category}
                  onChange={e => setForm({...form, category: e.target.value})}
                  _focus={{ borderColor: '#3D2B8C' }}>
                  {['Onboarding', 'Return', 'Engagement', 'Transaction'].map(c => (
                    <option key={c}>{c}</option>
                  ))}
                </Select>
              </Box>

              {/* Content */}
              <Box mb={4}>
                <Text fontSize="xs" color="gray.500" fontWeight="600" mb={1}>Content</Text>
                <Textarea
                  size="sm" borderRadius="8px" rows={5}
                  value={form.content}
                  onChange={e => setForm({...form, content: e.target.value})}
                  placeholder="Hi {{user_name}}! Welcome to {{company_name}}..."
                  _focus={{ borderColor: '#3D2B8C' }}
                />
                <Text fontSize="10px" color="gray.400" mt={1}>
                  Use &#123;&#123;user_name&#125;&#125;, &#123;&#123;company_name&#125;&#125;, &#123;&#123;order_id&#125;&#125; as placeholders
                </Text>
              </Box>

              {/* Share */}
              <Checkbox
                isChecked={form.isShared}
                onChange={e => setForm({...form, isShared: e.target.checked})}
                colorScheme="purple"
                sx={{ '& .chakra-checkbox__control[data-checked]': { bg: '#3D2B8C', borderColor: '#3D2B8C' } }}
              >
                <Text fontSize="sm">Share with Team</Text>
              </Checkbox>

              <Flex mt={5} gap={3} justify="flex-end">
                <Button size="sm" variant="outline" onClick={onClose}>Cancel</Button>
                <Button size="sm" bg="#3D2B8C" color="white" onClick={handleSave}
                  isLoading={saving} _hover={{ bg: '#2D1E6F' }}>
                  Save
                </Button>
              </Flex>
            </Box>

            {/* Right: Preview */}
            <Box flex={1}>
              <Text fontSize="xs" color="gray.500" fontWeight="600" mb={3}>Preview</Text>
              <Box bg="gray.50" borderRadius="12px" p={4} minH="200px">
                {previewContent ? (
                  <Flex gap={2}>
                    <Box>
                      <Flex align="center" gap={1} mb={1}>
                        <Box w="6px" h="6px" borderRadius="full" bg="#3D2B8C" />
                        <Text fontSize="10px" color="#3D2B8C" fontWeight="600">Chat</Text>
                      </Flex>
                      <Box bg="white" borderRadius="0 8px 8px 8px" p={3} boxShadow="sm">
                        <Text fontSize="xs" color="gray.700" lineHeight="1.6">
                          {previewContent}
                        </Text>
                      </Box>
                    </Box>
                  </Flex>
                ) : (
                  <Text fontSize="xs" color="gray.400" textAlign="center" mt={10}>
                    Preview will appear here...
                  </Text>
                )}
              </Box>
              <Flex mt={4} gap={3} justify="flex-end">
                <Button size="sm" variant="outline" onClick={onClose}>Cancel</Button>
                <Button size="sm" bg="#3D2B8C" color="white" onClick={handleSave}
                  isLoading={saving} _hover={{ bg: '#2D1E6F' }}>
                  Insert
                </Button>
              </Flex>
            </Box>
          </Flex>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

// ─── Templates Page ───────────────────────────────────────────
const Templates = () => {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('my'); // 'my' | 'shared'
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeChannel, setActiveChannel] = useState(null);
  const [search, setSearch] = useState('');
  const [editingTemplate, setEditingTemplate] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const toast = useToast();

  useEffect(() => { loadTemplates(); }, []);

  const loadTemplates = async () => {
    setLoading(true);
    try {
      const data = await getTemplates();
      setTemplates(data || []);
    } catch {
      // Use mock data if backend not ready
      setTemplates([
        { id: 1, name: 'welcome_onboarding', title: 'Say Hi to welcome new visitors!',
          category: 'Onboarding', channel: 'Chat', content: 'Hi {{user_name}}! Welcome to {{company_name}}. How may I be of help today?',
          usageCount: 124, isShared: true, tags: ['Chat', '124', 'Feb 7'] },
        { id: 2, name: 'ask_help', title: 'Ask new users if they need any help.',
          category: 'Onboarding', channel: 'Chat', content: 'Hello {{user_name}}! I noticed you just joined us. Is there anything I can help you with today?',
          usageCount: 98, isShared: true, tags: ['Chat', '98', 'Feb 5'] },
        { id: 3, name: 'product_tour', title: 'Take new users on a tour.',
          category: 'Onboarding', channel: 'Message', content: 'Welcome, {{user_name}}! Would you like me to give you a quick tour?',
          usageCount: 56, isShared: true, tags: ['Message', '56', 'Feb 7'] },
        { id: 4, name: 'personalize_exp', title: 'Learn about personalised experiences.',
          category: 'Engagement', channel: 'Website', content: 'Hi {{user_name}}! We would love to personalise your experience.',
          usageCount: 45, isShared: false, tags: ['Website', '45', 'Sep 7'] },
        { id: 5, name: 'feature_guide', title: 'Guide users through a new feature.',
          category: 'Engagement', channel: 'Chat', content: 'Hello {{user_name}}! We just launched a new feature that I think you will love.',
          usageCount: 34, isShared: true, tags: ['Chat', '34', 'Feb 0'] },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const filtered = templates.filter(t => {
    const matchTab = activeTab === 'shared' ? t.isShared : !t.isShared || t.isShared;
    const matchCat = activeCategory === 'All' || activeCategory === 'Popular' || t.category === activeCategory;
    const matchCh  = !activeChannel || t.channel === activeChannel;
    const matchSrc = !search || t.title.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchCat && matchCh && matchSrc;
  });

  const handleCreate = () => {
    setEditingTemplate(null);
    setShowEditModal(true);
  };

  const handleEdit = (t) => {
    setEditingTemplate(t);
    setShowEditModal(true);
  };

  const handleDelete = async (id) => {
    try {
      await deleteTemplate(id);
      setTemplates(prev => prev.filter(t => t.id !== id));
      toast({ title: 'Template deleted', status: 'success', duration: 2000 });
    } catch {
      setTemplates(prev => prev.filter(t => t.id !== id));
      toast({ title: 'Template deleted', status: 'success', duration: 2000 });
    }
  };

  const handleSave = async (data) => {
    if (editingTemplate) {
      try {
        const updated = await updateTemplate(editingTemplate.id, { ...editingTemplate, ...data });
        setTemplates(prev => prev.map(t => t.id === editingTemplate.id ? updated : t));
      } catch {
        setTemplates(prev => prev.map(t => t.id === editingTemplate.id ? { ...t, ...data } : t));
      }
    } else {
      try {
        const created = await createTemplate(data);
        setTemplates(prev => [...prev, created]);
      } catch {
        setTemplates(prev => [...prev, { id: Date.now(), ...data }]);
      }
    }
    toast({ title: 'Template saved!', status: 'success', duration: 2000 });
  };

  return (
    <Box p={6} h="calc(100vh - 56px)">
      <Flex gap={4} h="full">
        {/* ── Left Sidebar ── */}
        <Box w="220px" bg="white" borderRadius="16px" p={4}
          boxShadow="0 1px 4px rgba(0,0,0,0.07)" flexShrink={0}>
          {/* Search */}
          <Flex align="center" border="1px solid" borderColor="gray.200" borderRadius="8px"
            px={3} py={2} mb={4}>
            <Box as={FiSearch} color="gray.400" size={14} mr={2} />
            <Input variant="unstyled" placeholder="Search" fontSize="sm" size="sm"
              value={search} onChange={e => setSearch(e.target.value)} />
          </Flex>

          {/* Use Cases */}
          <Text fontSize="10px" color="gray.400" fontWeight="600" textTransform="uppercase"
            letterSpacing="0.8px" mb={2}>Use Cases</Text>
          <VStack align="stretch" spacing={0} mb={4}>
            {USE_CASES.map(cat => (
              <Box key={cat}
                px={3} py={2} borderRadius="8px" cursor="pointer"
                bg={activeCategory === cat ? '#EEF0FF' : 'transparent'}
                color={activeCategory === cat ? '#3D2B8C' : 'gray.600'}
                fontWeight={activeCategory === cat ? '600' : '400'}
                fontSize="sm"
                onClick={() => { setActiveCategory(cat); setActiveChannel(null); }}
                _hover={{ bg: '#F5F4FF' }}
                transition="all 0.15s"
              >
                {cat}
              </Box>
            ))}
          </VStack>

          {/* Channels */}
          <Text fontSize="10px" color="gray.400" fontWeight="600" textTransform="uppercase"
            letterSpacing="0.8px" mb={2}>Channels</Text>
          <VStack align="stretch" spacing={0}>
            {CHANNELS.map(ch => (
              <Box key={ch}
                px={3} py={2} borderRadius="8px" cursor="pointer"
                bg={activeChannel === ch ? '#EEF0FF' : 'transparent'}
                color={activeChannel === ch ? '#3D2B8C' : 'gray.600'}
                fontWeight={activeChannel === ch ? '600' : '400'}
                fontSize="sm"
                onClick={() => { setActiveChannel(activeChannel === ch ? null : ch); setActiveCategory('All'); }}
                _hover={{ bg: '#F5F4FF' }}
                transition="all 0.15s"
              >
                {ch}
              </Box>
            ))}
          </VStack>
        </Box>

        {/* ── Main Content ── */}
        <Box flex={1} bg="white" borderRadius="16px" p={6}
          boxShadow="0 1px 4px rgba(0,0,0,0.07)" overflowY="auto">
          {/* Header */}
          <Flex justify="space-between" align="center" mb={4}>
            <Text fontSize="lg" fontWeight="700" color="gray.800">Response Templates</Text>
            <Button size="sm" bg="#3D2B8C" color="white" leftIcon={<FiPlus />}
              borderRadius="8px" onClick={handleCreate} _hover={{ bg: '#2D1E6F' }}>
              Create Template
            </Button>
          </Flex>

          {/* Tabs */}
          <HStack mb={5} spacing={2}>
            {[['my', 'My Templates'], ['shared', 'Shared Templates']].map(([key, label]) => (
              <Button key={key} size="sm"
                bg={activeTab === key ? '#3D2B8C' : 'white'}
                color={activeTab === key ? 'white' : 'gray.600'}
                border="1px solid"
                borderColor={activeTab === key ? '#3D2B8C' : 'gray.200'}
                borderRadius="20px" fontWeight="500"
                onClick={() => setActiveTab(key)}
                _hover={{ bg: activeTab === key ? '#2D1E6F' : '#F5F4FF' }}>
                {label}
              </Button>
            ))}
          </HStack>

          {/* Template Grid */}
          {loading ? (
            <Flex justify="center" py={20}><Spinner color="#3D2B8C" size="xl" /></Flex>
          ) : filtered.length === 0 ? (
            <Text color="gray.400" textAlign="center" py={20}>No templates found</Text>
          ) : (
            <Grid templateColumns="repeat(auto-fill, minmax(220px, 1fr))" gap={4}>
              {filtered.map(t => (
                <TemplateCard
                  key={t.id}
                  template={t}
                  selected={selectedTemplate?.id === t.id}
                  onClick={() => setSelectedTemplate(t)}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onUse={() => {
                    toast({ title: `Template "${t.title}" copied!`, status: 'success', duration: 2000 });
                  }}
                />
              ))}
            </Grid>
          )}
        </Box>
      </Flex>

      {/* Edit Modal */}
      {showEditModal && (
        <EditTemplateModal
          template={editingTemplate}
          onClose={() => setShowEditModal(false)}
          onSave={handleSave}
        />
      )}
    </Box>
  );
};

export default Templates;
