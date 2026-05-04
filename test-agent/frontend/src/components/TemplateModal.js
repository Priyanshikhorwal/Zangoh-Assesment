// src/components/TemplateModal.js — Template picker shown from ConversationView
import React, { useState, useEffect } from 'react';
import {
  Box, Flex, Text, Button, Input, VStack, HStack, Grid,
  Modal, ModalOverlay, ModalContent, ModalBody,
} from '@chakra-ui/react';
import { FiSearch } from 'react-icons/fi';
import { getTemplates } from '../api';

const USE_CASES = ['All', 'Popular', 'Onboarding', 'Return', 'Engagement', 'Transaction'];
const CHANNELS  = ['Website', 'Mobile', 'Messenger'];

const TemplateModal = ({ onClose, onInsert }) => {
  const [templates, setTemplates] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeTab, setActiveTab] = useState('my');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    getTemplates().then(setTemplates).catch(() => {
      setTemplates([
        { id: 1, title: 'Say Hi to welcome new visitors!', category: 'Onboarding',
          channel: 'Chat', content: 'Hi {{user_name}}! Welcome to {{company_name}}. How may I be of help today?',
          isShared: true, tags: ['Chat', '124', 'Feb 7'] },
        { id: 2, title: 'Ask new users if they need any help.', category: 'Onboarding',
          channel: 'Chat', content: 'Hello {{user_name}}! Is there anything I can help you with?',
          isShared: true, tags: ['Chat', '98', 'Feb 5'] },
        { id: 3, title: 'Take new users on a tour.', category: 'Onboarding',
          channel: 'Message', content: 'Welcome, {{user_name}}! Would you like a quick tour?',
          isShared: true, tags: ['Message', '56', 'Feb 7'] },
        { id: 4, title: 'Learn about personalised experiences.', category: 'Engagement',
          channel: 'Website', content: 'Hi {{user_name}}! We would love to personalise your experience.',
          isShared: false, tags: ['Website', '45', 'Sep 7'] },
      ]);
    });
  }, []);

  const previewContent = selected
    ? selected.content
        .replace(/{{user_name}}/g, 'Jim Halpert')
        .replace(/{{company_name}}/g, 'ABC Company')
    : '';

  const filtered = templates.filter(t => {
    const matchCat = activeCategory === 'All' || t.category === activeCategory;
    const matchTab = activeTab === 'shared' ? t.isShared : true;
    const matchSrc = !search || t.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchTab && matchSrc;
  });

  const handleInsert = () => {
    if (selected) {
      onInsert(previewContent || selected.content);
    }
  };

  return (
    <Modal isOpen size="3xl" onClose={onClose} isCentered>
      <ModalOverlay bg="blackAlpha.400" backdropFilter="blur(4px)" />
      <ModalContent borderRadius="16px" mx={4} maxH="80vh">
        <ModalBody p={0}>
          <Flex>
            {/* Left: Sidebar */}
            <Box w="180px" bg="gray.50" borderRadius="16px 0 0 16px" p={4} flexShrink={0}>
              <Flex align="center" border="1px solid" borderColor="gray.200" borderRadius="8px"
                px={2} py={1.5} mb={4} bg="white">
                <Box as={FiSearch} color="gray.400" size={12} mr={1} />
                <Input variant="unstyled" placeholder="Search" fontSize="xs" size="xs"
                  value={search} onChange={e => setSearch(e.target.value)} />
              </Flex>

              <VStack align="stretch" spacing={0}>
                {USE_CASES.map(cat => (
                  <Box key={cat} px={2} py={1.5} borderRadius="6px" cursor="pointer"
                    bg={activeCategory === cat ? '#EEF0FF' : 'transparent'}
                    color={activeCategory === cat ? '#3D2B8C' : 'gray.600'}
                    fontSize="xs" fontWeight={activeCategory === cat ? '600' : '400'}
                    onClick={() => setActiveCategory(cat)} _hover={{ bg: '#F5F4FF' }}>
                    {cat}
                  </Box>
                ))}
              </VStack>

              <Text fontSize="9px" color="gray.400" fontWeight="600" textTransform="uppercase"
                letterSpacing="0.5px" mt={3} mb={1}>Channels</Text>
              <VStack align="stretch" spacing={0}>
                {CHANNELS.map(ch => (
                  <Box key={ch} px={2} py={1.5} borderRadius="6px" cursor="pointer"
                    color="gray.600" fontSize="xs" _hover={{ bg: '#F5F4FF' }}>
                    {ch}
                  </Box>
                ))}
              </VStack>
            </Box>

            {/* Center: Templates */}
            <Box flex={1} p={4} borderRight="1px solid" borderColor="gray.100">
              <Text fontWeight="700" fontSize="sm" color="gray.800" mb={3}>Response Templates</Text>
              <HStack mb={4} spacing={2}>
                {[['my', 'My Templates'], ['shared', 'Shared Templates']].map(([key, label]) => (
                  <Button key={key} size="xs"
                    bg={activeTab === key ? '#3D2B8C' : 'white'}
                    color={activeTab === key ? 'white' : 'gray.600'}
                    border="1px solid"
                    borderColor={activeTab === key ? '#3D2B8C' : 'gray.200'}
                    borderRadius="20px" fontWeight="500" px={3}
                    onClick={() => setActiveTab(key)}>
                    {label}
                  </Button>
                ))}
              </HStack>

              <Grid templateColumns="1fr 1fr" gap={3} overflowY="auto" maxH="350px">
                {filtered.map(t => (
                  <Box key={t.id}
                    border="2px solid"
                    borderColor={selected?.id === t.id ? '#3D2B8C' : 'gray.100'}
                    borderRadius="10px" p={3} cursor="pointer"
                    bg={selected?.id === t.id ? '#F0EEFF' : 'white'}
                    onClick={() => setSelected(t)}
                    _hover={{ borderColor: '#D5DAFF' }} transition="all 0.15s">
                    <Box bg="gray.50" borderRadius="6px" p={2} mb={2} h="50px" overflow="hidden">
                      <Flex align="center" gap={1} mb={1}>
                        <Box w="5px" h="5px" borderRadius="full" bg="#3D2B8C" />
                        <Text fontSize="8px" color="#3D2B8C" fontWeight="600">Chat</Text>
                      </Flex>
                      <Text fontSize="8px" color="gray.500" noOfLines={3}>{t.content}</Text>
                    </Box>
                    <Text fontSize="xs" fontWeight="600" color="gray.700" noOfLines={2}>{t.title}</Text>
                    <HStack mt={1} spacing={1}>
                      {(t.tags || []).slice(0, 3).map(tag => (
                        <Text key={tag} fontSize="8px" color="gray.400">☐ {tag}</Text>
                      ))}
                    </HStack>
                  </Box>
                ))}
              </Grid>
            </Box>

            {/* Right: Preview */}
            <Box w="220px" p={4} borderRadius="0 16px 16px 0">
              <Text fontWeight="700" fontSize="sm" color="gray.800" mb={3}>Preview</Text>
              <Box bg="gray.50" borderRadius="10px" p={3} minH="200px" mb={4}>
                {selected ? (
                  <Flex gap={2}>
                    <Box>
                      <Flex align="center" gap={1} mb={1}>
                        <Box w="5px" h="5px" borderRadius="full" bg="#3D2B8C" />
                        <Text fontSize="9px" color="#3D2B8C" fontWeight="600">Chat</Text>
                      </Flex>
                      <Box bg="white" borderRadius="0 8px 8px 8px" p={2} boxShadow="sm">
                        <Text fontSize="10px" color="gray.700" lineHeight="1.5">{previewContent}</Text>
                      </Box>
                    </Box>
                  </Flex>
                ) : (
                  <Text fontSize="10px" color="gray.400" textAlign="center" mt={10}>
                    Select a template to preview
                  </Text>
                )}
              </Box>
              <HStack spacing={2}>
                <Button size="sm" variant="outline" onClick={onClose} flex={1}
                  borderRadius="8px" fontSize="xs">Cancel</Button>
                <Button size="sm" bg="#3D2B8C" color="white" onClick={handleInsert}
                  isDisabled={!selected} flex={1} borderRadius="8px" fontSize="xs"
                  _hover={{ bg: '#2D1E6F' }}>Insert</Button>
              </HStack>
            </Box>
          </Flex>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default TemplateModal;
