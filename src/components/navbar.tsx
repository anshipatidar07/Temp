"use client"

import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  CssBaseline,
  IconButton,
  BottomNavigation,
  BottomNavigationAction,
  Paper,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  Hotel as HotelIcon,
  DirectionsCar as DirectionsCarIcon,
  Menu as MenuIcon,
  CloudUpload as CloudUploadIcon,
  Settings as SettingsIcon,
  Chat as ChatIcon,
  Description as DescriptionIcon,
} from '@mui/icons-material';
import { usePathname, useRouter } from 'next/navigation';

const drawerWidth = 240;
const miniDrawerWidth = 60;

const defaultNavItems = [
  { text: 'Dashboard', mobileText: 'Home', icon: <DashboardIcon />, path: '/dashboard' },
  { text: 'Guests', mobileText: 'Guests', icon: <PeopleIcon />, path: '/guest' },
  { text: 'Rooms', mobileText: 'Rooms', icon: <HotelIcon />, path: '/rooms' },
  { text: 'Transport', mobileText: 'Travel', icon: <DirectionsCarIcon />, path: '/transport' },
];

const guestsNavItems = [
  { text: 'Dashboard', mobileText: 'Home', icon: <DashboardIcon />, path: '/dashboard' },
  { text: 'Guests', mobileText: 'Guests', icon: <PeopleIcon />, path: '/guest' },
  { text: 'Messages', mobileText: 'Chat', icon: <ChatIcon />, path: '/messages' },
  { text: 'Details', mobileText: 'Info', icon: <DescriptionIcon />, path: '/details' }
];

interface Props {
  window?: () => Window;
}

export default function Navbar(props: Props) {
  const { window } = props;
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [drawerOpen, setDrawerOpen] = React.useState(!isMobile);
  const pathname = usePathname();
  const router = useRouter();

  const handleDrawerToggle = () => {
    setDrawerOpen(prev => !prev);
  };

  // Set CSS variable on document root so all pages can access it
  React.useEffect(() => {
    if (isMobile) {
      document.documentElement.style.setProperty('--drawer-width', '0px');
      document.documentElement.style.setProperty('--bottom-nav-height', '56px');
    } else {
      document.documentElement.style.setProperty(
        '--drawer-width', 
        drawerOpen ? `${drawerWidth}px` : `${miniDrawerWidth}px`
      );
      document.documentElement.style.setProperty('--bottom-nav-height', '0px');
    }
  }, [drawerOpen, isMobile]);

  const getNavItems = () => {
    return pathname === '/guest' ? guestsNavItems : defaultNavItems;
  };

  const getBottomNavItem = () => {
    return pathname?.startsWith('/guest') 
      ? { 
          text: 'Bulk Upload',
          mobileText: 'Upload', 
          icon: <CloudUploadIcon />, 
          path: '/guest/bulk-upload' 
        }
      : { 
          text: 'Settings', 
          mobileText: 'Settings',
          icon: <SettingsIcon />, 
          path: '/settings' 
        };
  };

  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ 
        p: 2, 
        borderBottom: '1px solid #e0e0e0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: drawerOpen ? 'space-between' : 'center'
      }}>
        {drawerOpen && (
          <h2 style={{ 
            margin: 0, 
            color: '#2D3748',
            fontSize: '20px',
            fontWeight: 600,
            letterSpacing: '-0.025em'
          }}>
            WedWorks
          </h2>
        )}
        <IconButton
          onClick={handleDrawerToggle}
          size="small"
          sx={{ 
            color: '#2D3748',
            '&:hover': {
              backgroundColor: 'rgba(45, 55, 72, 0.04)',
            },
          }}
        >
          <MenuIcon />
        </IconButton>
      </Box>
      
      <List sx={{ flexGrow: 1, px: 1 }}>
        {getNavItems().map((item) => (
          <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              selected={pathname === item.path || pathname?.startsWith(item.path)}
              onClick={() => router.push(item.path)}
              sx={{
                minHeight: 48,
                justifyContent: drawerOpen ? 'initial' : 'center',
                px: 2.5,
                borderRadius: 1,
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: drawerOpen ? 3 : 'auto',
                  justifyContent: 'center',
                }}
              >
                {item.icon}
              </ListItemIcon>
              {drawerOpen && <ListItemText primary={item.text} />}
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      {/* Bottom Navigation Item */}
      <List sx={{ px: 1 }}>
        <ListItem disablePadding>
          <ListItemButton
            selected={pathname === getBottomNavItem().path || pathname?.startsWith(getBottomNavItem().path)}
            onClick={() => router.push(getBottomNavItem().path)}
            sx={{
              minHeight: 48,
              justifyContent: drawerOpen ? 'initial' : 'center',
              px: 2.5,
              borderRadius: 1,
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 0,
                mr: drawerOpen ? 3 : 'auto',
                justifyContent: 'center',
              }}
            >
              {getBottomNavItem().icon}
            </ListItemIcon>
            {drawerOpen && <ListItemText primary={getBottomNavItem().text} />}
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  const container = window !== undefined ? () => window().document.body : undefined;

  if (isMobile) {
    return (
      <Box>
        <CssBaseline />
        <Paper 
          sx={{ 
            position: 'fixed', 
            bottom: 0, 
            left: 0, 
            right: 0, 
            zIndex: 1000,
            borderTop: '1px solid #e0e0e0'
          }} 
          elevation={3}
        >
          <BottomNavigation
            showLabels
            value={pathname}
            onChange={(event, newValue) => {
              router.push(newValue);
            }}
            sx={{
              backgroundColor: 'white',
              '& .MuiBottomNavigationAction-root': {
                color: '#6B7280',
                minWidth: 'auto',
                padding: '6px 4px',
                fontSize: '0.75rem',
                '& .MuiBottomNavigationAction-label': {
                  fontSize: '0.7rem',
                  marginTop: '2px',
                },
                '&.Mui-selected': {
                  color: '#2D3748',
                },
              },
            }}
          >
            {[...getNavItems(), getBottomNavItem()].map((item) => (
              <BottomNavigationAction
                key={item.text}
                label={item.mobileText || item.text}
                value={item.path}
                icon={item.icon}
                sx={{
                  '&.Mui-selected': {
                    color: '#2D3748',
                  },
                }}
              />
            ))}
          </BottomNavigation>
        </Paper>
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />

      <Drawer
        container={container}
        variant="permanent"
        anchor="left"
        open={drawerOpen}
        sx={{
          width: drawerOpen ? drawerWidth : miniDrawerWidth,
          flexShrink: 0,
          whiteSpace: 'nowrap',
          boxSizing: 'border-box',
          '& .MuiDrawer-paper': {
            width: drawerOpen ? drawerWidth : miniDrawerWidth,
            boxSizing: 'border-box',
            transition: (theme) => theme.transitions.create('width', {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.enteringScreen,
            }),
            overflowX: 'hidden',
          },
        }}
      >
        {drawer}
      </Drawer>
    </Box>
  );
}