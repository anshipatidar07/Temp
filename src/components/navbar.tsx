// "use client"
// import * as React from 'react';
// import Box from '@mui/material/Box';
// import CssBaseline from '@mui/material/CssBaseline';
// import Divider from '@mui/material/Divider';
// import Drawer from '@mui/material/Drawer';
// import IconButton from '@mui/material/IconButton';
// import List from '@mui/material/List';
// import ListItem from '@mui/material/ListItem';
// import ListItemButton from '@mui/material/ListItemButton';
// import ListItemIcon from '@mui/material/ListItemIcon';
// import ListItemText from '@mui/material/ListItemText';
// import MenuIcon from '@mui/icons-material/Menu';
// import Toolbar from '@mui/material/Toolbar';
// import DashboardIcon from '@mui/icons-material/Dashboard';
// import PeopleIcon from '@mui/icons-material/People';
// import HotelIcon from '@mui/icons-material/Hotel';
// import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
// import SettingsIcon from '@mui/icons-material/Settings';

// const drawerWidth = 240;

// const navigationItems = [
//   { text: 'Dashboard', icon: <DashboardIcon /> },
//   { text: 'Guests', icon: <PeopleIcon /> },
//   { text: 'Rooms', icon: <HotelIcon /> },
//   { text: 'Transport', icon: <DirectionsCarIcon /> },
//   { text: 'Settings', icon: <SettingsIcon /> }
// ];

// interface Props {
//   window?: () => Window;
// }

// export default function Navbar(props: Props) {
//   const { window } = props;
//   const [mobileOpen, setMobileOpen] = React.useState(false);
//   const [isClosing, setIsClosing] = React.useState(false);

//   const handleDrawerClose = () => {
//     setIsClosing(true);
//     setMobileOpen(false);
//   };

//   const handleDrawerTransitionEnd = () => {
//     setIsClosing(false);
//   };

//   const handleDrawerToggle = () => {
//     if (!isClosing) {
//       setMobileOpen(!mobileOpen);
//     }
//   };

//   const drawer = (
//     <div>
//       <Toolbar />
//       <Divider />
//       <List>
//         {navigationItems.map((item) => (
//           <ListItem key={item.text} disablePadding>
//             <ListItemButton>
//               <ListItemIcon>
//                 {item.icon}
//               </ListItemIcon>
//               <ListItemText primary={item.text} />
//             </ListItemButton>
//           </ListItem>
//         ))}
//       </List>
//     </div>
//   );

//   const container = window !== undefined ? () => window().document.body : undefined;

//   return (
//     <Box sx={{ display: 'flex' }}>
//       <CssBaseline />
      
//       {/* Mobile menu button */}
//       <IconButton
//         color="inherit"
//         aria-label="open drawer"
//         edge="start"
//         onClick={handleDrawerToggle}
//         sx={{ 
//           position: 'fixed',
//           top: 16,
//           left: 16,
//           zIndex: 1300,
//           display: { sm: 'none' }
//         }}
//       >
//         <MenuIcon />
//       </IconButton>

//       <Box
//         component="nav"
//         sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
//         aria-label="navigation menu"
//       >
//         {/* Mobile drawer */}
//         <Drawer
//           container={container}
//           variant="temporary"
//           open={mobileOpen}
//           onTransitionEnd={handleDrawerTransitionEnd}
//           onClose={handleDrawerClose}
//           sx={{
//             display: { xs: 'block', sm: 'none' },
//             '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
//           }}
//           slotProps={{
//             root: {
//               keepMounted: true,
//             },
//           }}
//         >
//           {drawer}
//         </Drawer>
        
//         {/* Desktop drawer */}
//         <Drawer
//           variant="permanent"
//           sx={{
//             display: { xs: 'none', sm: 'block' },
//             '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
//           }}
//           open
//         >
//           {drawer}
//         </Drawer>
//       </Box>
//     </Box>
//   );
// }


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
  { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
  { text: 'Guests', icon: <PeopleIcon />, path: '/guest' },
  { text: 'Rooms', icon: <HotelIcon />, path: '/rooms' },
  { text: 'Transport', icon: <DirectionsCarIcon />, path: '/transport' },
];

const guestsNavItems = [
  { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
  { text: 'Guests', icon: <PeopleIcon />, path: '/guest' },
  { text: 'Messages', icon: <ChatIcon />, path: '/messages' },
  { text: 'Details', icon: <DescriptionIcon />, path: '/details' }
];

interface Props {
  window?: () => Window;
}

export default function Navbar(props: Props) {
  const { window } = props;
  const [drawerOpen, setDrawerOpen] = React.useState(true);
  const pathname = usePathname();
  const router = useRouter();

  const handleDrawerToggle = () => {
    setDrawerOpen(prev => !prev);
  };

  // Set CSS variable on document root so all pages can access it
  React.useEffect(() => {
    document.documentElement.style.setProperty(
      '--drawer-width', 
      drawerOpen ? `${drawerWidth}px` : `${miniDrawerWidth}px`
    );
  }, [drawerOpen]);

  const getNavItems = () => {
    return pathname === '/guest' ? guestsNavItems : defaultNavItems;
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
              selected={pathname === item.path}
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

      <List sx={{ px: 1 }}>
        {pathname?.startsWith('/guest') ? (
          <ListItem disablePadding>
            <ListItemButton
              selected={pathname?.startsWith('/guest/bulk-upload')}
              onClick={() => router.push('/guest/bulk-upload')}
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
                <CloudUploadIcon />
              </ListItemIcon>
              {drawerOpen && <ListItemText primary="Bulk Upload" />}
            </ListItemButton>
          </ListItem>
        ) : (
          <ListItem disablePadding>
            <ListItemButton
              selected={pathname === '/settings'}
              onClick={() => router.push('/settings')}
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
                <SettingsIcon />
              </ListItemIcon>
              {drawerOpen && <ListItemText primary="Settings" />}
            </ListItemButton>
          </ListItem>
        )}
      </List>
    </Box>
  );

  const container = window !== undefined ? () => window().document.body : undefined;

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