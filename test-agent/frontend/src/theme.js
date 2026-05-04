// src/theme.js — Updated to match Figma purple palette exactly
import { extendTheme } from '@chakra-ui/react';

const theme = extendTheme({
  colors: {
    brand: {
      50: '#EEF0FF',
      100: '#D5DAFF',
      200: '#ABB4FF',
      300: '#8190FF',
      400: '#576BFF',
      500: '#3D2B8C',  // Primary deep purple (header)
      600: '#2D1E6F',
      700: '#1E1252',
      800: '#0F0835',
      900: '#050419',
    },
    purple: {
      50: '#F3F0FF',
      100: '#E0D9FF',
      500: '#3D2B8C',
      600: '#2D1E6F',
    },
    status: {
      active: '#22C55E',
      waiting: '#F59E0B',
      resolved: '#3B82F6',
      escalated: '#EF4444',
    }
  },
  fonts: {
    heading: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`,
    body: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`,
  },
  styles: {
    global: {
      '@import': "url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap')",
      body: {
        bg: '#F5F4FA',
        color: 'gray.800',
        fontFamily: `'Inter', sans-serif`,
      },
    },
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: '600',
        borderRadius: '8px',
      },
      variants: {
        solid: {
          bg: '#3D2B8C',
          color: 'white',
          _hover: { bg: '#2D1E6F' },
          _active: { bg: '#1E1252' },
        },
        outline: {
          borderColor: '#3D2B8C',
          color: '#3D2B8C',
          _hover: { bg: '#EEF0FF' },
        },
        ghost: {
          color: 'gray.600',
          _hover: { bg: 'gray.100' },
        },
      },
    },
    Badge: {
      baseStyle: {
        borderRadius: '20px',
        px: 3,
        py: 1,
        fontSize: 'xs',
        fontWeight: '600',
        textTransform: 'capitalize',
      },
    },
  },
});

export default theme;