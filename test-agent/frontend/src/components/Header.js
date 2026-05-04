import React from 'react';
import { 
  FiBell, FiHelpCircle, FiChevronDown, FiUser, FiLogOut, FiSettings, FiInfo 
} from 'react-icons/fi';
import { Box, Flex, Text, Avatar, Icon, HStack, VStack,
  Menu, MenuButton, MenuList, MenuItem, MenuDivider,
  Popover, PopoverTrigger, PopoverContent, PopoverHeader,
  PopoverBody, PopoverArrow, PopoverCloseButton,
  useToast, Badge, List, ListItem, ListIcon
} from '@chakra-ui/react';

const Header = ({ companyName = 'Zangoh' }) => {
  const toast = useToast();

  const notifications = [
    { id: 1, text: 'Agent CS-1 escalated a ticket', time: '2m ago' },
    { id: 2, text: 'System update completed', time: '1h ago' },
    { id: 3, text: 'New template shared by Akshita', time: '3h ago' },
  ];

  return (
    <Box
      bg="#3D2B8C"
      px={6}
      py={3}
      display="flex"
      alignItems="center"
      justifyContent="space-between"
      position="fixed"
      top={0}
      left="72px"
      right={0}
      zIndex={99}
      h="64px"
      boxShadow="0 2px 10px rgba(0,0,0,0.1)"
      borderBottom="1px solid rgba(255,255,255,0.1)"
    >
      <Flex align="center" gap={3}>
        <Box 
          w="8px" h="8px" borderRadius="full" bg="#22C55E" 
          boxShadow="0 0 8px #22C55E" 
        />
        <Text color="white" fontWeight="700" fontSize="lg" letterSpacing="0.5px">
          {companyName}
        </Text>
      </Flex>

      <Flex align="center" gap={6}>
        <HStack spacing={5} color="whiteAlpha.800">
          <Popover placement="bottom-end">
            <PopoverTrigger>
              <Box position="relative" cursor="pointer" _hover={{ color: 'white' }}>
                <Icon as={FiBell} boxSize={5} />
                <Badge 
                  position="absolute" top="-5px" right="-5px" 
                  bg="#EF4444" color="white" borderRadius="full" 
                  fontSize="8px" px={1} minW="14px" h="14px"
                  display="flex" alignItems="center" justifyContent="center"
                  border="2px solid #3D2B8C"
                >
                  3
                </Badge>
              </Box>
            </PopoverTrigger>
            <PopoverContent bg="white" color="gray.800" borderRadius="12px" boxShadow="xl" border="none">
              <PopoverArrow />
              <PopoverCloseButton />
              <PopoverHeader fontWeight="bold" borderBottomWidth="1px">Notifications</PopoverHeader>
              <PopoverBody p={0}>
                <List spacing={0}>
                  {notifications.map((n) => (
                    <ListItem 
                      key={n.id} p={3} borderBottomWidth="1px" 
                      _hover={{ bg: 'gray.50' }} cursor="pointer"
                      onClick={() => toast({
                        title: 'Notification Read',
                        description: `Details for: "${n.text}"`,
                        status: 'success',
                        duration: 2000
                      })}
                    >
                      <Text fontSize="sm" fontWeight="600">{n.text}</Text>
                      <Text fontSize="xs" color="gray.400">{n.time}</Text>
                    </ListItem>
                  ))}
                </List>
                <Box p={2} textAlign="center">
                  <Text 
                    fontSize="xs" color="#3D2B8C" fontWeight="bold" cursor="pointer"
                    onClick={() => toast({ title: 'Notifications', description: 'Opening full notification center...', status: 'info' })}
                  >
                    View All
                  </Text>
                </Box>
              </PopoverBody>
            </PopoverContent>
          </Popover>

          <Icon 
            as={FiHelpCircle} 
            boxSize={5} 
            cursor="pointer" 
            _hover={{ color: 'white' }} 
            onClick={() => toast({
              title: 'Zangoh Help Center',
              description: 'Contact support at support@zangoh.ai or visit our documentation.',
              status: 'info',
              duration: 5000,
              isClosable: true,
              position: 'top-right'
            })}
          />
        </HStack>

        <Menu>
          <MenuButton>
            <Flex align="center" gap={3} cursor="pointer" _hover={{ opacity: 0.9 }} bg="whiteAlpha.100" p={1.5} pr={3} borderRadius="full">
              <Box position="relative">
                <Avatar 
                  name="Hardik Joshi" 
                  src="https://bit.ly/dan-abramov" 
                  size="sm" 
                  border="2px solid rgba(255,255,255,0.2)" 
                />
                <Box 
                  position="absolute" bottom="0" right="0" 
                  w="10px" h="10px" bg="#22C55E" borderRadius="full" 
                  border="2px solid #3D2B8C" 
                />
              </Box>
              <VStack spacing={0} align="start" display={{ base: 'none', md: 'flex' }}>
                <Text color="white" fontSize="xs" fontWeight="700">Hardik Joshi</Text>
                <Text color="whiteAlpha.700" fontSize="10px">Supervisor</Text>
              </VStack>
              <Icon as={FiChevronDown} color="whiteAlpha.600" boxSize={3} />
            </Flex>
          </MenuButton>
          <MenuList borderRadius="12px" boxShadow="xl" border="none" py={2}>
            <MenuItem 
              icon={<FiUser />} 
              fontSize="sm" 
              onClick={() => toast({ title: 'Profile', description: 'User profile details coming soon.', status: 'info' })}
            >
              My Profile
            </MenuItem>
            <MenuItem 
              icon={<FiSettings />} 
              fontSize="sm" 
              onClick={() => toast({ title: 'Settings', description: 'Account settings coming soon.', status: 'info' })}
            >
              Account Settings
            </MenuItem>
            <MenuItem 
              icon={<FiInfo />} 
              fontSize="sm" 
              onClick={() => toast({ title: 'Updates', description: 'Showing latest version 1.0.0 notes.', status: 'success' })}
            >
              What's New
            </MenuItem>
            <MenuDivider />
            <MenuItem 
              icon={<FiLogOut />} 
              fontSize="sm" 
              color="red.500" 
              onClick={() => {
                toast({ title: 'Signing out...', status: 'loading', duration: 2000 });
                setTimeout(() => window.location.reload(), 2000);
              }}
            >
              Sign Out
            </MenuItem>
          </MenuList>
        </Menu>
      </Flex>
    </Box>
  );
};

export default Header;
