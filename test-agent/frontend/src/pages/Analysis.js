import React, { useState } from 'react';
import {
  Box, Heading, Button, Tabs, TabList, TabPanels, Tab, TabPanel,
  SimpleGrid, Text, IconButton, HStack, Tag, Flex, Spinner,
  Modal, ModalOverlay, ModalContent, ModalHeader, ModalFooter,
  ModalBody, ModalCloseButton, useDisclosure, useToast,
  VStack, Divider, Stat, StatLabel, StatNumber, StatHelpText, StatArrow,
} from '@chakra-ui/react';
import { FiEdit, FiTrash2, FiArrowRight, FiDownload, FiShare2 } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as ChartTooltip, ResponsiveContainer } from 'recharts';
import { getReports } from '../api';

const typeIcons = {
  Trend: '📈',
  Issues: '🧠',
  Search: '🔍',
  Performance: '⭐',
};

const Analysis = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedReport, setSelectedReport] = useState(null);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();

  React.useEffect(() => {
    getReports().then(data => {
      setReports(data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  const handleViewReport = (report) => {
    setSelectedReport(report);
    onOpen();
  };

  const handleAction = (action, report) => {
    if (action === 'Delete') {
      setReports(prev => prev.filter(r => r.id !== report.id));
      toast({
        title: 'Report Deleted',
        description: `${report.title} has been removed.`,
        status: 'info',
        duration: 3000,
      });
      return;
    }
    
    if (action === 'Edit') {
      const newTitle = prompt('Enter new report title:', report.title);
      if (newTitle && newTitle !== report.title) {
        setReports(prev => prev.map(r => r.id === report.id ? { ...r, title: newTitle } : r));
        toast({ title: 'Report Updated', status: 'success', duration: 2000 });
      }
      return;
    }
    
    if (action === 'Download') {
      const content = `ZANGOH ANALYSIS REPORT\n\nTitle: ${report.title}\nType: ${report.type}\nAudience: ${report.audience}\nDate: ${report.date}\n\nMetrics:\n- Total Users: ${report.audience}\n- Avg. Time: 4.2m\n- Quality Score: 8.4\n\nThis is a generated report from the Zangoh Supervisor Workstation.`;
      const blob = new Blob([content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${report.title.toLowerCase().replace(/ /g, '_')}_report.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      toast({ title: 'Download Started', status: 'success', duration: 2000 });
      return;
    }
    
    toast({
      title: `${action} successful`,
      description: `${report.title} has been ${action.toLowerCase()}ed.`,
      status: 'success',
      duration: 3000,
      isClosable: true,
    });
  };

  const mockChartData = [
    { name: 'Week 1', value: 400 },
    { name: 'Week 2', value: 300 },
    { name: 'Week 3', value: 600 },
    { name: 'Week 4', value: 800 },
    { name: 'Week 5', value: 500 },
  ];

  if (loading) {
    return (
      <Flex justify="center" align="center" h="100vh">
        <Spinner size="xl" color="purple.500" />
      </Flex>
    );
  }

  return (
    <Box p={10} maxW="1200px" mx="auto">
      <Flex justify="space-between" align="center" mb={8}>
        <Heading fontSize="2xl">Analysis Dashboard</Heading>
        <Button colorScheme="purple" onClick={() => handleAction('Create', { title: 'New Report' })}>Create Report</Button>
      </Flex>

      <Tabs index={activeTab} onChange={setActiveTab} colorScheme="purple" variant="enclosed">
        <TabList mb={4}>
          <Tab fontWeight="semibold">My Reports</Tab>
          <Tab fontWeight="semibold">Shared Reports</Tab>
        </TabList>

        <TabPanels>
          <TabPanel>
            {reports.length === 0 ? (
              <Flex justify="center" align="center" py={20} direction="column" bg="white" borderRadius="lg" border="1px dashed" borderColor="gray.300">
                <Text fontSize="lg" color="gray.500" mb={2}>No Analysis Reports Found</Text>
                <Text fontSize="sm" color="gray.400" mb={6}>The backend might be disconnected or there are no reports yet.</Text>
                <Button colorScheme="purple" variant="outline" onClick={() => window.location.reload()}>
                  Retry Connection
                </Button>
              </Flex>
            ) : (
              <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
                {reports.map((report) => (
                  <Box
                    key={report.id}
                    borderWidth="1px"
                    borderRadius="lg"
                    p={6}
                    boxShadow="sm"
                    bg="white"
                    cursor="pointer"
                    onClick={() => handleViewReport(report)}
                    transition="0.2s ease"
                    _hover={{ boxShadow: 'md', transform: 'translateY(-2px)' }}
                  >
                    <Text fontSize="xl" mb={1}>
                      {typeIcons[report.type]} {report.title}
                    </Text>
                    <Text color="gray.600" fontSize="sm" mb={3}>
                      {report.description}
                    </Text>
                    <HStack spacing={3} mb={4}>
                      <Tag>{report.category}</Tag>
                      <Tag>{report.audience} users</Tag>
                      <Tag>{report.date}</Tag>
                    </HStack>
                    <Flex justify="space-between">
                      <HStack spacing={2}>
                        <IconButton 
                          icon={<FiTrash2 />} 
                          size="sm" 
                          aria-label="Delete" 
                          onClick={(e) => { e.stopPropagation(); handleAction('Delete', report); }} 
                        />
                        <IconButton 
                          icon={<FiEdit />} 
                          size="sm" 
                          aria-label="Edit" 
                          onClick={(e) => { e.stopPropagation(); handleAction('Edit', report); }}
                        />
                      </HStack>
                      <IconButton 
                        icon={<FiArrowRight />} 
                        size="sm" 
                        colorScheme="purple"
                        aria-label="View" 
                        onClick={() => handleViewReport(report)}
                      />
                    </Flex>
                  </Box>
                ))}
              </SimpleGrid>
            )}
            
            {reports.length > 0 && (
              <Flex justify="center" mt={10}>
                <Button variant="ghost">←</Button>
                <Text px={4}>1 / 1</Text>
                <Button variant="ghost">→</Button>
              </Flex>
            )}
          </TabPanel>
          <TabPanel>
            <Flex justify="center" align="center" py={20} direction="column">
              <Text fontSize="lg" color="gray.500" mb={2}>No Shared Reports Yet</Text>
              <Text fontSize="sm" color="gray.400">Reports shared by your team will appear here.</Text>
            </Flex>
          </TabPanel>
        </TabPanels>
      </Tabs>

      {/* Report Detail Modal */}
      <Modal isOpen={isOpen} onClose={onClose} size="xl" scrollBehavior="inside">
        <ModalOverlay backdropFilter="blur(4px)" />
        <ModalContent borderRadius="20px">
          <ModalHeader borderBottomWidth="1px">
            <HStack>
              <Text>{selectedReport?.title}</Text>
              <Tag size="sm" colorScheme="purple">{selectedReport?.type}</Tag>
            </HStack>
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody py={6}>
            <VStack align="stretch" spacing={6}>
              <SimpleGrid columns={3} spacing={4}>
                <Stat bg="gray.50" p={3} borderRadius="md">
                  <StatLabel fontSize="xs">Total Users</StatLabel>
                  <StatNumber fontSize="lg">{selectedReport?.audience}</StatNumber>
                  <StatHelpText mb={0}><StatArrow type="increase" /> 12%</StatHelpText>
                </Stat>
                <Stat bg="gray.50" p={3} borderRadius="md">
                  <StatLabel fontSize="xs">Avg. Time</StatLabel>
                  <StatNumber fontSize="lg">4.2m</StatNumber>
                  <StatHelpText mb={0}>Last 30 days</StatHelpText>
                </Stat>
                <Stat bg="gray.50" p={3} borderRadius="md">
                  <StatLabel fontSize="xs">Score</StatLabel>
                  <StatNumber fontSize="lg">8.4</StatNumber>
                  <StatHelpText mb={0}><StatArrow type="increase" /> 0.5</StatHelpText>
                </Stat>
              </SimpleGrid>

              <Box h="250px">
                <Text fontWeight="600" mb={4} fontSize="sm">Performance Over Time</Text>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={mockChartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" fontSize={10} />
                    <YAxis fontSize={10} />
                    <ChartTooltip />
                    <Bar dataKey="value" fill="#3D2B8C" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Box>

              <Divider />
              
              <Box>
                <Text fontWeight="600" mb={2} fontSize="sm">Insights Summary</Text>
                <Text fontSize="sm" color="gray.600" lineHeight="tall">
                  Based on the data collected from {selectedReport?.audience} users in the {selectedReport?.category} category, 
                  we've observed a significant trend in the {selectedReport?.type} metrics. The overall engagement has increased 
                  by 12% compared to the previous period.
                </Text>
              </Box>
            </VStack>
          </ModalBody>
          <ModalFooter borderTopWidth="1px" gap={3}>
            <Button leftIcon={<FiDownload />} variant="outline" size="sm" onClick={() => handleAction('Download', selectedReport)}>
              Download Report
            </Button>
            <Button leftIcon={<FiShare2 />} variant="outline" size="sm" onClick={() => handleAction('Share', selectedReport)}>
              Share
            </Button>
            <Button colorScheme="purple" size="sm" onClick={onClose}>
              Close
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
};

export default Analysis;
