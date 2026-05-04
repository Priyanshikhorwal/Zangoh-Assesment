// src/App.js
import React from 'react';
import { ChakraProvider, Box } from '@chakra-ui/react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import theme from './theme';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import AgentConfig from './pages/AgentConfig';
import ConversationView from './pages/ConversationView';
import Templates from './pages/Templates';
import Analysis from './pages/Analysis';
import { WebSocketProvider } from './context/WebSocketContext';
import { AppDataProvider } from './context/AppDataContext';

function App() {
  return (
    <ChakraProvider theme={theme}>
      <WebSocketProvider>
        <AppDataProvider>
          <Router>
            <Box minHeight="100vh" bg="#F5F4FA">
              <Layout>
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/conversation/:id" element={<ConversationView />} />
                  <Route path="/conversationView" element={<ConversationView />} />
                  <Route path="/agent-config" element={<AgentConfig />} />
                  <Route path="/templates" element={<Templates />} />
                  <Route path="/analysis" element={<Analysis />} />
                </Routes>
              </Layout>
            </Box>
          </Router>
        </AppDataProvider>
      </WebSocketProvider>
    </ChakraProvider>
  );
}

export default App;