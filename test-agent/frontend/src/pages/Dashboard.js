// src/pages/Dashboard.js — Complete Figma-matching dashboard
import React, { useState } from 'react';
import {
  Box, Flex, Grid, Heading, Text, Badge,
  Tab, TabList, TabPanel, TabPanels, Tabs,
  Avatar, Button, Icon, Spinner, HStack,
} from '@chakra-ui/react';
import {
  FiArrowUp, FiArrowDown, FiFilter, FiMaximize2,
} from 'react-icons/fi';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import { useAppData } from '../context/AppDataContext';
import { useNavigate } from 'react-router-dom';

// ─── Status Badge ───────────────────────────────────────────
const StatusBadge = ({ status }) => {
  const colorMap = {
    active:    { bg: '#DCFCE7', color: '#15803D', label: 'Active' },
    waiting:   { bg: '#FEF3C7', color: '#B45309', label: 'Waiting' },
    resolved:  { bg: '#DBEAFE', color: '#1D4ED8', label: 'Resolved' },
    escalated: { bg: '#FEE2E2', color: '#DC2626', label: 'Escalated' },
  };
  const s = (status || '').toLowerCase();
  const cfg = colorMap[s] || { bg: '#F3F4F6', color: '#374151', label: status };
  return (
    <Box
      px={3} py={1} borderRadius="20px"
      bg={cfg.bg} color={cfg.color}
      fontSize="xs" fontWeight="600" display="inline-block"
    >
      {cfg.label}
    </Box>
  );
};

// ─── Metric Card ────────────────────────────────────────────
const MetricCard = ({ title, value, subtitle, arrow }) => (
  <Box bg="white" borderRadius="16px" p={5} boxShadow="0 1px 4px rgba(0,0,0,0.07)" flex={1}>
    <Text fontSize="sm" color="gray.500" fontWeight="500" mb={2}>{title}</Text>
    <Flex align="center" justify="space-between">
      <Text fontSize="3xl" fontWeight="700" color="gray.800" lineHeight="1">{value}</Text>
      {arrow && (
        <Box
          w="32px" h="32px" borderRadius="full"
          bg={arrow === 'up' ? '#DCFCE7' : '#FEE2E2'}
          display="flex" alignItems="center" justifyContent="center"
        >
          <Icon
            as={arrow === 'up' ? FiArrowUp : FiArrowDown}
            color={arrow === 'up' ? '#22C55E' : '#EF4444'}
            boxSize={4}
          />
        </Box>
      )}
    </Flex>
    {subtitle && <Text fontSize="xs" color="gray.400" mt={1}>{subtitle}</Text>}
  </Box>
);

// ─── CSAT Chart Data ─────────────────────────────────────────
const csatData = [
  { day: 'M',  score: 62, fill: '#C4B8F7' },
  { day: 'T',  score: 70, fill: '#C4B8F7' },
  { day: 'W',  score: 58, fill: '#C4B8F7' },
  { day: 'T',  score: 75, fill: '#C4B8F7' },
  { day: 'F',  score: 55, fill: '#C4B8F7' },
  { day: 'S',  score: 68, fill: '#C4B8F7' },
  { day: 'Today', score: 79, fill: '#3D2B8C' },
];

// ─── Conversation Row ────────────────────────────────────────
const ConversationRow = ({ conv, onClick }) => {
  const name = conv.customer?.name || conv.customer || 'Unknown';
  const lastMsg = conv.messages?.[0]?.content ||
    conv.lastMessage?.text ||
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit...';
  const timeStr = conv.updatedAt
    ? new Date(conv.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : '—';

  return (
    <Flex
      align="center" py={3} px={2}
      borderBottom="1px solid" borderColor="gray.50"
      cursor="pointer" _hover={{ bg: '#F9F8FF' }} borderRadius="8px"
      onClick={onClick}
      transition="background 0.15s"
    >
      <Avatar name={name} size="sm" mr={3} bg="#3D2B8C" color="white" fontSize="xs" />
      <Box flex={2}>
        <Text fontWeight="600" fontSize="sm" color="gray.800">{name}</Text>
      </Box>
      <Box flex={3}>
        <Text fontSize="xs" color="gray.400" noOfLines={1}>{lastMsg}</Text>
      </Box>
      <Box flex={1.5} textAlign="center">
        <StatusBadge status={conv.status} />
      </Box>
      <Box flex={1} textAlign="right">
        <Text fontSize="xs" color="gray.400">{timeStr}</Text>
      </Box>
    </Flex>
  );
};

// ─── Dashboard Page ──────────────────────────────────────────
const Dashboard = () => {
  const { conversations, agents, loading, error } = useAppData();
  const navigate = useNavigate();

  const active    = conversations.filter(c => (c.status||'').toLowerCase() === 'active').length;
  const escalated = conversations.filter(c => (c.status||'').toLowerCase() === 'escalated').length;
  const total     = conversations.length;
  const escalationPct = total > 0 ? Math.round((escalated / total) * 100) : 46;
  const highAlert = conversations.filter(c => (c.alertLevel||'').toLowerCase() === 'high');

  return (
    <Box p={6} maxW="1200px">
      <Grid templateColumns="auto 1fr 1fr" gap={5} mb={5}>
        {/* CSAT Chart Card */}
        <Box bg="white" borderRadius="16px" p={5} boxShadow="0 1px 4px rgba(0,0,0,0.07)" minW="260px">
          <Text fontSize="sm" fontWeight="600" color="gray.700" mb={1}>
            Customer Satisfaction Score (CSAT)
          </Text>
          <Text fontSize="xs" color="gray.400" mb={4}>Today</Text>
          <ResponsiveContainer width="100%" height={120}>
            <BarChart data={csatData} barSize={18} margin={{ left: -30, right: 0, bottom: 0 }}>
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip
                formatter={(v) => [`${v}%`, 'CSAT']}
                contentStyle={{ fontSize: 12, borderRadius: 8 }}
              />
              <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                {csatData.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Box>

        {/* Avg Response Time */}
        <Box bg="white" borderRadius="16px" p={5} boxShadow="0 1px 4px rgba(0,0,0,0.07)">
          <Text fontSize="sm" color="gray.500" fontWeight="500" mb={3}>Avg. Response Time</Text>
          <Flex align="center" justify="space-between">
            <Text fontSize="4xl" fontWeight="700" color="gray.800" letterSpacing="-1px">01:24</Text>
            <Box w="32px" h="32px" borderRadius="full" bg="#FEE2E2"
              display="flex" alignItems="center" justifyContent="center">
              <Icon as={FiArrowDown} color="#EF4444" boxSize={4} />
            </Box>
          </Flex>
        </Box>

        {/* Right column — Active + Escalation */}
        <Flex direction="column" gap={4}>
          <MetricCard
            title="Active Conversations"
            value={active || 421}
            arrow="up"
          />
          <Box bg="white" borderRadius="16px" p={5} boxShadow="0 1px 4px rgba(0,0,0,0.07)">
            <Text fontSize="sm" color="gray.500" fontWeight="500" mb={2}>Escalation Rate</Text>
            <Flex align="center" justify="space-between">
              <Text fontSize="3xl" fontWeight="700" color="gray.800">{escalationPct}%</Text>
              <Box w="32px" h="32px" borderRadius="full" bg="#FEE2E2"
                display="flex" alignItems="center" justifyContent="center">
                <Icon as={FiArrowDown} color="#EF4444" boxSize={4} />
              </Box>
            </Flex>
          </Box>
        </Flex>
      </Grid>

      {/* Conversations Table */}
      <Box bg="white" borderRadius="16px" p={5} boxShadow="0 1px 4px rgba(0,0,0,0.07)">
        <Tabs variant="unstyled">
          <Flex justify="space-between" align="center" mb={4}>
            <TabList gap={2}>
              <Tab
                fontSize="sm" fontWeight="500" px={4} py={2} borderRadius="20px"
                _selected={{ bg: '#3D2B8C', color: 'white' }}
                color="gray.600"
              >
                All Conversations
              </Tab>
              <Tab
                fontSize="sm" fontWeight="500" px={4} py={2} borderRadius="20px"
                _selected={{ bg: '#FEE2E2', color: '#DC2626' }}
                color="gray.600"
              >
                <Box w="6px" h="6px" borderRadius="full" bg="#EF4444" mr={2} display="inline-block" />
                Needs Attention
              </Tab>
              <Tab
                fontSize="sm" fontWeight="500" px={4} py={2} borderRadius="20px"
                _selected={{ bg: '#F3F4F6', color: '#374151' }}
                color="gray.600"
              >
                Agent Performance
              </Tab>
            </TabList>
            <HStack>
              <Button size="sm" variant="ghost" leftIcon={<FiFilter />} color="gray.400">Filter</Button>
              <Button size="sm" variant="ghost" leftIcon={<FiMaximize2 />} color="gray.400" />
            </HStack>
          </Flex>

          {/* Table header */}
          <Flex px={2} py={2} mb={1}>
            {['Name', 'Message', 'Status', 'Time'].map((h, i) => (
              <Text key={h} fontSize="xs" color="gray.400" fontWeight="600" textTransform="uppercase"
                flex={i === 0 ? 2 : i === 1 ? 3 : i === 2 ? 1.5 : 1}
                textAlign={i === 2 ? 'center' : i === 3 ? 'right' : 'left'}>
                {h}
              </Text>
            ))}
          </Flex>

          <TabPanels>
            <TabPanel px={0} py={0}>
              {loading.conversations ? (
                <Flex justify="center" py={10}><Spinner color="#3D2B8C" /></Flex>
              ) : conversations.length === 0 ? (
                <Text color="gray.400" textAlign="center" py={10}>No conversations yet</Text>
              ) : (
                conversations.map(conv => (
                  <ConversationRow
                    key={conv.id || conv._id}
                    conv={conv}
                    onClick={() => navigate(`/conversation/${conv.id || conv._id}`)}
                  />
                ))
              )}
            </TabPanel>

            <TabPanel px={0} py={0}>
              {highAlert.length === 0 ? (
                <Text color="gray.400" textAlign="center" py={10}>No conversations need attention</Text>
              ) : (
                highAlert.map(conv => (
                  <ConversationRow
                    key={conv.id || conv._id}
                    conv={conv}
                    onClick={() => navigate(`/conversation/${conv.id || conv._id}`)}
                  />
                ))
              )}
            </TabPanel>

            <TabPanel px={0} py={0}>
              {loading.agents ? (
                <Flex justify="center" py={10}><Spinner color="#3D2B8C" /></Flex>
              ) : agents && agents.length > 0 ? (
                <Box>
                  <Flex px={2} py={2} mb={1} borderBottom="1px solid" borderColor="gray.50">
                    <Text fontSize="xs" color="gray.400" fontWeight="600" textTransform="uppercase" flex={2}>Agent Name</Text>
                    <Text fontSize="xs" color="gray.400" fontWeight="600" textTransform="uppercase" flex={1} textAlign="center">Conversations</Text>
                    <Text fontSize="xs" color="gray.400" fontWeight="600" textTransform="uppercase" flex={1} textAlign="center">Avg Resp Time</Text>
                    <Text fontSize="xs" color="gray.400" fontWeight="600" textTransform="uppercase" flex={1} textAlign="center">Satisfaction</Text>
                    <Text fontSize="xs" color="gray.400" fontWeight="600" textTransform="uppercase" flex={1} textAlign="right">Escalation Rate</Text>
                  </Flex>
                  {agents.map((agent, idx) => (
                    <Flex key={agent.id || agent._id} align="center" py={3} px={2} borderBottom="1px solid" borderColor="gray.50">
                      <Flex flex={2} align="center">
                        <Avatar name={agent.name} size="sm" mr={3} bg="#3D2B8C" color="white" fontSize="xs" />
                        <Text fontWeight="600" fontSize="sm" color="gray.800">{agent.name}</Text>
                      </Flex>
                      <Box flex={1} textAlign="center">
                        <Text fontSize="sm" color="gray.700">{[421, 312, 128, 54][idx % 4]}</Text>
                      </Box>
                      <Box flex={1} textAlign="center">
                        <Text fontSize="sm" color="gray.700">{[84, 112, 65, 45][idx % 4]}ms</Text>
                      </Box>
                      <Box flex={1} textAlign="center">
                        <Text fontSize="sm" color="gray.700">{[79, 88, 92, 85][idx % 4]}%</Text>
                      </Box>
                      <Box flex={1} textAlign="right">
                        <Text fontSize="sm" color={idx % 2 === 0 ? "red.500" : "green.500"} fontWeight="600">
                          {[46, 12, 5, 8][idx % 4]}%
                        </Text>
                      </Box>
                    </Flex>
                  ))}
                </Box>
              ) : (
                <Text color="gray.500" textAlign="center" py={10}>
                  No agents found.
                </Text>
              )}
            </TabPanel>
          </TabPanels>
        </Tabs>
      </Box>
    </Box>
  );
};

export default Dashboard;