// src/components/Sidebar.js — Matches Figma sidebar exactly
import React from 'react';
import {
  Box, Flex, Text, VStack, Icon, Tooltip,
} from '@chakra-ui/react';
import { Link, useLocation } from 'react-router-dom';
import {
  FiHome, FiSettings, FiMessageCircle, FiZap, FiLayout, FiPieChart
} from 'react-icons/fi';

const navItems = [
  { name: 'Dashboard',     icon: FiHome,        path: '/' },
  { name: 'Conversations', icon: FiMessageCircle,path: '/conversationView' },
  { name: 'AI Agents',     icon: FiZap,         path: '/agent-config' },
  { name: 'Templates',     icon: FiLayout,      path: '/templates' },
  { name: 'Analysis',      icon: FiPieChart,    path: '/analysis' },
];

const Sidebar = () => {
  const location = useLocation();

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <Box
      position="fixed"
      left={0}
      top={0}
      w="72px"
      h="100vh"
      bg="white"
      borderRight="1px solid"
      borderColor="gray.100"
      display="flex"
      flexDirection="column"
      alignItems="center"
      py={4}
      zIndex={100}
      boxShadow="sm"
    >
      {/* Logo area */}
      <Box mb={8} cursor="pointer" onClick={() => window.location.href = '/'}>
        <img 
          src="/logo.png" 
          alt="Zangoh Logo" 
          style={{ 
            width: '44px', 
            height: '44px', 
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(61, 43, 140, 0.25)',
            objectFit: 'cover'
          }} 
        />
      </Box>

      {/* Nav items */}
      <VStack spacing={1} align="center" flex={1}>
        {navItems.map((item) => {
          const active = isActive(item.path);
          return (
            <Tooltip key={item.path} label={item.name} placement="right" hasArrow>
              <Box
                as={Link}
                to={item.path}
                w="48px"
                h="48px"
                display="flex"
                alignItems="center"
                justifyContent="center"
                borderRadius="12px"
                bg={active ? '#3D2B8C' : 'transparent'}
                color={active ? 'white' : 'gray.400'}
                _hover={{
                  bg: active ? '#3D2B8C' : '#F0EEFF',
                  color: active ? 'white' : '#3D2B8C',
                  textDecoration: 'none',
                }}
                transition="all 0.2s"
              >
                <Icon as={item.icon} boxSize={5} />
              </Box>
            </Tooltip>
          );
        })}
      </VStack>

      {/* Settings at bottom */}
      <Tooltip label="Settings" placement="right" hasArrow>
        <Box
          w="48px"
          h="48px"
          display="flex"
          alignItems="center"
          justifyContent="center"
          borderRadius="12px"
          color="gray.400"
          cursor="pointer"
          _hover={{ bg: '#F0EEFF', color: '#3D2B8C' }}
          transition="all 0.2s"
        >
          <Icon as={FiSettings} boxSize={5} />
        </Box>
      </Tooltip>
    </Box>
  );
};

export default Sidebar;