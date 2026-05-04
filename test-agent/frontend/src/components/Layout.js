// src/components/Layout.js — Updated for new sidebar + header dimensions
import React from 'react';
import { Box } from '@chakra-ui/react';
import Sidebar from './Sidebar';
import Header from './Header';

const Layout = ({ children }) => {
  return (
    <Box>
      <Sidebar />
      <Header />
      <Box ml="72px" mt="64px" minH="calc(100vh - 64px)" bg="#F5F4FA">
        {children}
      </Box>
    </Box>
  );
};

export default Layout;