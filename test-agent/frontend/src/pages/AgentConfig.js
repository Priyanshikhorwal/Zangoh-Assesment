// src/pages/AgentConfig.js — Complete Figma Agent Config Screen
import React, { useState, useEffect } from 'react';
import {
  Box, Flex, Text, Button, Input, HStack, VStack,
  Checkbox, Slider, SliderTrack, SliderFilledTrack,
  SliderThumb, SliderMark, Select, useToast, Spinner,
} from '@chakra-ui/react';
import { useAppData } from '../context/AppDataContext';
import { getAgents, updateAgentConfig } from '../api';

const capabilitiesList = ['Decision Making', 'Autonomy', 'Learning', 'Perception'];

// ─── Slider Card ─────────────────────────────────────────────
const SliderCard = ({ label, value, onChange, leftLabel, rightLabel, min = 0, max = 1, step = 0.01 }) => (
  <Box bg="white" border="1px solid" borderColor="gray.100" borderRadius="12px" p={4} flex={1} minW="180px">
    <Text fontSize="xs" color="gray.500" fontWeight="500" mb={3}>{label}</Text>
    <Slider value={value} min={min} max={max} step={step} onChange={onChange}>
      <SliderTrack bg="gray.100" h="4px">
        <SliderFilledTrack bg="#3D2B8C" />
      </SliderTrack>
      <SliderThumb w="16px" h="16px" bg="#3D2B8C" boxShadow="0 2px 4px rgba(61,43,140,0.4)" />
      <SliderMark value={value} mt="-28px" ml="-15px" fontSize="10px" fontWeight="700"
        bg="#3D2B8C" color="white" px={1.5} py={0.5} borderRadius="4px">
        {value.toFixed(1)}
      </SliderMark>
    </Slider>
    <Flex justify="space-between" mt={3}>
      <Text fontSize="10px" color="gray.400">{leftLabel || '0'}</Text>
      <Text fontSize="10px" color="gray.400">{rightLabel || '1'}</Text>
    </Flex>
  </Box>
);

// ─── Capability Button ────────────────────────────────────────
const CapabilityButton = ({ label, active, onClick }) => (
  <Button
    size="sm"
    onClick={onClick}
    bg={active ? '#3D2B8C' : 'white'}
    color={active ? 'white' : 'gray.600'}
    border="1px solid"
    borderColor={active ? '#3D2B8C' : 'gray.200'}
    borderRadius="20px"
    fontWeight="500"
    fontSize="sm"
    px={4}
    _hover={{ bg: active ? '#2D1E6F' : '#F0EEFF', borderColor: '#3D2B8C' }}
    rightIcon={active ? <Text>✓</Text> : undefined}
  >
    {label}
  </Button>
);

// ─── Agent Config Page ────────────────────────────────────────
const AgentConfig = () => {
  const { agents, updateAgent } = useAppData();
  const toast = useToast();

  const [selectedAgentId, setSelectedAgentId] = useState('');
  const [topP, setTopP] = useState(0.7);
  const [speed, setSpeed] = useState(0.6);
  const [personality, setPersonality] = useState(0.5);
  const [stability, setStability] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(10);
  const [capabilities, setCapabilities] = useState(['Decision Making', 'Perception']);
  const [kbAccess, setKbAccess] = useState({
    permissions: false,
    internalArticles: true,
    publicArticles: true,
  });
  const [escalationMinutes, setEscalationMinutes] = useState(10);
  const [saving, setSaving] = useState(false);

  // Load first agent defaults
  useEffect(() => {
    if (agents.length > 0 && !selectedAgentId) {
      const first = agents[0];
      setSelectedAgentId(first.id || first._id);
      loadAgentConfig(first);
    }
  }, [agents]);

  const loadAgentConfig = (agent) => {
    if (!agent) return;
    setTopP(agent.topP ?? agent.top_p ?? 0.7);
    setSpeed(agent.speed ?? 0.6);
    setPersonality(agent.personality ?? 0.5);
    setStability(agent.stability ?? 0.7);
    setMaxTokens(agent.maxTokens ?? agent.max_tokens ?? 10);
    setEscalationMinutes(agent.escalationMinutes ?? agent.escalation_minutes ?? 10);

    const caps = (agent.capabilities || [])
      .filter(c => c.enabled)
      .map(c => c.capabilityName || c.capability_name || c.name);
    if (caps.length > 0) setCapabilities(caps);

    const kb = agent.knowledgeBases || agent.knowledge_bases || [];
    const newKb = { permissions: false, internalArticles: true, publicArticles: true };
    kb.forEach(k => {
      const t = (k.kbType || k.kb_type || '').toUpperCase();
      if (t === 'PERMISSIONS') newKb.permissions = k.enabled;
      if (t === 'INTERNAL_ARTICLES') newKb.internalArticles = k.enabled;
      if (t === 'PUBLIC_ARTICLES') newKb.publicArticles = k.enabled;
    });
    setKbAccess(newKb);
  };

  const handleAgentChange = (id) => {
    setSelectedAgentId(id);
    const agent = agents.find(a => String(a.id || a._id) === String(id));
    if (agent) loadAgentConfig(agent);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const updatedAgent = await updateAgentConfig(selectedAgentId, {
        topP, speed, personality, stability, maxTokens, escalationMinutes,
        capabilities: capabilitiesList.map(c => ({
          name: c, enabled: capabilities.includes(c)
        })),
        knowledgeBases: [
          { type: 'PERMISSIONS', enabled: kbAccess.permissions },
          { type: 'INTERNAL_ARTICLES', enabled: kbAccess.internalArticles },
          { type: 'PUBLIC_ARTICLES', enabled: kbAccess.publicArticles },
        ],
      });
      
      // Update global context
      updateAgent(selectedAgentId, updatedAgent);
      
      toast({ title: 'Configuration saved!', status: 'success', duration: 3000 });
    } catch (err) {
      console.error('Save error:', err);
      toast({ title: 'Failed to save config', status: 'error', duration: 3000 });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    setTopP(0.7); setSpeed(0.6); setPersonality(0.5); setStability(0.7);
    setMaxTokens(10); setEscalationMinutes(10);
    setCapabilities(['Decision Making', 'Perception']);
    setKbAccess({ permissions: false, internalArticles: true, publicArticles: true });
    toast({ title: 'Changes reset', status: 'info', duration: 2000 });
  };

  const toggleCapability = (cap) => {
    setCapabilities(prev =>
      prev.includes(cap) ? prev.filter(c => c !== cap) : [...prev, cap]
    );
  };

  return (
    <Box p={6}>
      <Box bg="white" borderRadius="16px" p={6} boxShadow="0 1px 4px rgba(0,0,0,0.07)" maxW="900px">
        {/* Header */}
        <Flex justify="space-between" align="center" mb={6}>
          <Flex align="center" gap={4}>
            <Text fontSize="xl" fontWeight="700" color="gray.800">Configure your AI Agent</Text>
            <Select
              size="sm" w="160px" borderRadius="20px"
              border="1px solid" borderColor="gray.200"
              fontSize="sm" fontWeight="500"
              value={selectedAgentId}
              onChange={e => handleAgentChange(e.target.value)}
              _focus={{ borderColor: '#3D2B8C' }}
            >
              {agents.map(a => (
                <option key={a.id || a._id} value={a.id || a._id}>
                  {a.name}
                </option>
              ))}
              {agents.length === 0 && <option value="">CSR AI Agent</option>}
            </Select>
          </Flex>
          <HStack>
            <Button size="sm" variant="outline" borderColor="gray.200" onClick={handleReset}>
              Reset Changes
            </Button>
            <Button size="sm" bg="#3D2B8C" color="white" onClick={handleSave}
              isLoading={saving} borderRadius="8px" _hover={{ bg: '#2D1E6F' }}>
              Save Changes
            </Button>
          </HStack>
        </Flex>

        {/* Parameters */}
        <Box mb={6}>
          <Flex justify="space-between" align="center" mb={3}>
            <Text fontSize="sm" color="gray.500" fontWeight="600" textTransform="uppercase"
              letterSpacing="0.5px">Parameters</Text>
            <HStack>
              <Text fontSize="xs" color="gray.500">Max Tokens</Text>
              <Input
                type="number" value={maxTokens} w="60px" size="sm"
                onChange={e => setMaxTokens(Number(e.target.value))}
                borderRadius="8px" textAlign="center" fontWeight="600"
                _focus={{ borderColor: '#3D2B8C' }}
              />
            </HStack>
          </Flex>

          <Flex gap={4} flexWrap="wrap">
            <SliderCard
              label="Top-p" value={topP} onChange={setTopP}
              leftLabel="0" rightLabel="1"
            />
            <SliderCard
              label="Speed" value={speed} onChange={setSpeed}
              leftLabel="Slow" rightLabel="Fast"
            />
            <SliderCard
              label="Personality" value={personality} onChange={setPersonality}
              leftLabel="Formal" rightLabel="Informal"
            />
            <SliderCard
              label="Stability" value={stability} onChange={setStability}
              leftLabel="Stable" rightLabel="Variable"
            />
          </Flex>
        </Box>

        {/* Capabilities */}
        <Box mb={6}>
          <Text fontSize="sm" color="gray.500" fontWeight="600" textTransform="uppercase"
            letterSpacing="0.5px" mb={3}>Capabilities</Text>
          <HStack spacing={3} flexWrap="wrap">
            {capabilitiesList.map(cap => (
              <CapabilityButton
                key={cap} label={cap}
                active={capabilities.includes(cap)}
                onClick={() => toggleCapability(cap)}
              />
            ))}
          </HStack>
        </Box>

        {/* Knowledge Base Access */}
        <Box mb={6}>
          <Text fontSize="sm" color="gray.500" fontWeight="600" textTransform="uppercase"
            letterSpacing="0.5px" mb={3}>Knowledge Base Access</Text>
          <VStack align="stretch" spacing={3}>
            {[
              { key: 'permissions', label: 'Permissions', updated: '1M Ago' },
              { key: 'internalArticles', label: 'Internal Articles', updated: '2d Ago' },
              { key: 'publicArticles', label: 'Public Articles', updated: '7d Ago' },
            ].map(({ key, label, updated }) => (
              <Flex key={key} justify="space-between" align="center">
                <Checkbox
                  isChecked={kbAccess[key]}
                  onChange={() => setKbAccess(prev => ({ ...prev, [key]: !prev[key] }))}
                  colorScheme="purple"
                  sx={{ '& .chakra-checkbox__control[data-checked]': { bg: '#3D2B8C', borderColor: '#3D2B8C' } }}
                >
                  <Text fontSize="sm" color="gray.700">{label}</Text>
                </Checkbox>
                <Text fontSize="xs" color="gray.400">Last Updated: {updated}</Text>
              </Flex>
            ))}
          </VStack>
        </Box>

        {/* Escalation Thresholds */}
        <Box>
          <Text fontSize="sm" color="gray.500" fontWeight="600" textTransform="uppercase"
            letterSpacing="0.5px" mb={3}>Escalation Thresholds</Text>
          <Flex align="center" gap={3}>
            <Text fontSize="sm" color="gray.700">
              Escalate automatically if Agent has not responded in
            </Text>
            <Input
              type="number" value={escalationMinutes} w="60px" size="sm"
              onChange={e => setEscalationMinutes(Number(e.target.value))}
              textAlign="center" borderRadius="8px" fontWeight="600"
              _focus={{ borderColor: '#3D2B8C' }}
            />
            <Text fontSize="sm" color="gray.700">minutes</Text>
          </Flex>
        </Box>
      </Box>
    </Box>
  );
};

export default AgentConfig;
