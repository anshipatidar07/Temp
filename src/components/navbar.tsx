// 'use client';

// import React, { useState, useEffect } from 'react';
// import Link from 'next/link'; // Import Link for Prefetching
// import {
//   Drawer,
//   List,
//   ListItem,
//   ListItemButton,
//   ListItemIcon,
//   ListItemText,
//   Box,
//   CssBaseline,
//   IconButton,
//   useMediaQuery,
//   useTheme,
//   Paper,
//   BottomNavigation,
//   BottomNavigationAction
// } from '@mui/material';
// import {
//   LayoutDashboard,
//   Users,
//   Hotel,
//   Car,
// } from "lucide-react";
// import {
//   Menu as MenuIcon,
//   Settings as SettingsIcon,
//   Logout as LogoutIcon,
// } from '@mui/icons-material';

// import { usePathname } from 'next/navigation';
// import { useNavbar } from '../contexts/NavbarContext';
// import { signOut, useSession } from 'next-auth/react';
// import { useSelector } from 'react-redux';
// import { RootState } from '../lib/store';
// import NavbarSkeleton from './ui/skeletons/navbar-skeleton'; // Adjust path as needed

// const drawerWidth = 240;
// const miniDrawerWidth = 60;

// // Defined outside component to avoid re-creation on every render
// const defaultNavItems = [
//   { text: "Dashboard", icon: <LayoutDashboard size={20} />, path: "/dashboard" },
//   { text: "Guests", icon: <Users size={20} />, path: "/guest" },
//   { text: "Rooms", icon: <Hotel size={20} />, path: "/roomAllocation" },
//   { text: "Transport", icon: <Car size={20} />, path: "/transport/list" },
// ];

// interface Props {
//   window?: () => Window;
// }

// export default function Navbar(props: Props) {
//   const { window } = props;
//   const { drawerOpen, setDrawerOpen, setIsMobile } = useNavbar();
//   const pathname = usePathname();
//   const theme = useTheme();
  
//   // Use session hook to get loading status
//   const { data: session, status } = useSession();
  
//   // Select data directly (No redundant useEffect needed)
//   const { selectedEvent } = useSelector((state: RootState) => state.event);
//   const eventNameToDisplay = selectedEvent?.name || '';

//   const isMobileQuery = useMediaQuery(theme.breakpoints.down('md'));
  
//   // Hydration fix: Ensure component is mounted before rendering logic that differs on client
//   const [isMounted, setIsMounted] = useState(false);

//   useEffect(() => {
//     setIsMounted(true);
//     setIsMobile(isMobileQuery);
//   }, [isMobileQuery, setIsMobile]);

//   // 1. PERFORMANCE: Show Skeleton if loading or not mounted yet
//   if (!isMounted || status === 'loading') {
//     return <NavbarSkeleton />;
//   }

//   // 2. LOGIC: Hide Navbar on specific pages
//   if (
//     pathname &&
//     (pathname === '/' ||
//       pathname === '/home' ||
//       pathname === '/event-selection' ||
//       pathname.startsWith('/superAdmin'))
//   ) {
//     return null;
//   }

//   const handleSignOut = async () => {
//     await signOut({ callbackUrl: "/" });
//   };

//   const handleDesktopDrawerToggle = () => {
//     setDrawerOpen(!drawerOpen);
//   };

//   const drawer = (
//     <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
//       <Box
//         sx={{
//           p: 2,
//           pl: 3,
//           borderBottom: '1px solid #e0e0e0',
//           display: 'flex',
//           flexDirection: 'column',
//           alignItems: drawerOpen ? 'flex-start' : 'center',
//           minHeight: 80, // Prevent layout jump when content loads
//         }}
//       >
//         {drawerOpen && (
//           <>
//             <h2 style={{ margin: 0, color: '#2D3748', fontSize: '20px', fontWeight: 600 }}>
//               {eventNameToDisplay}
//             </h2>
//             {session?.user?.name && (
//               <p style={{ margin: '5px 0 0 0', color: '#606060', fontSize: '14px' }}>
//                 Welcome, {session.user.name.length > 15
//                   ? `${session.user.name.substring(0, 12)}...`
//                   : session.user.name}
//               </p>
//             )}
//           </>
//         )}
//         <IconButton
//           onClick={handleDesktopDrawerToggle}
//           size="small"
//           sx={{
//             color: '#2D3748',
//             alignSelf: drawerOpen ? 'flex-end' : 'center',
//             marginTop: drawerOpen ? '-40px' : 'auto',
//           }}
//         >
//           <MenuIcon />
//         </IconButton>
//       </Box>

//       {/* Main Nav Items */}
//       <List sx={{ flexGrow: 1, px: 1 }}>
//         {defaultNavItems.map((item) => (
//           <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
//             {/* 3. PERFORMANCE: 'component={Link}' enables Next.js Prefetching */}
//             <ListItemButton
//               component={Link}
//               href={item.path}
//               selected={pathname === item.path}
//               sx={{
//                 minHeight: 48,
//                 justifyContent: drawerOpen ? 'initial' : 'center',
//                 px: 2.5,
//                 borderRadius: 1
//               }}
//             >
//               <ListItemIcon
//                 sx={{
//                   minWidth: 0,
//                   mr: drawerOpen ? 3 : 'auto',
//                   justifyContent: 'center'
//                 }}
//               >
//                 {item.icon}
//               </ListItemIcon>
//               {drawerOpen && <ListItemText primary={item.text} />}
//             </ListItemButton>
//           </ListItem>
//         ))}
//       </List>

//       {/* Footer Nav Items */}
//       <List sx={{ px: 1 }}>
//         <ListItem disablePadding>
//           <ListItemButton
//             component={Link}
//             href="/settings"
//             selected={pathname === '/settings'}
//             sx={{
//               minHeight: 48,
//               justifyContent: drawerOpen ? 'initial' : 'center',
//               px: 2.5,
//               borderRadius: 1
//             }}
//           >
//             <ListItemIcon sx={{ minWidth: 0, mr: drawerOpen ? 3 : 'auto', justifyContent: 'center' }}>
//               <SettingsIcon />
//             </ListItemIcon>
//             {drawerOpen && <ListItemText primary="Settings" />}
//           </ListItemButton>
//         </ListItem>
//         <ListItem disablePadding sx={{ mt: 0.5 }}>
//           <ListItemButton
//             onClick={handleSignOut}
//             sx={{
//               minHeight: 48,
//               justifyContent: drawerOpen ? 'initial' : 'center',
//               px: 2.5,
//               borderRadius: 1
//             }}
//           >
//             <ListItemIcon sx={{ minWidth: 0, mr: drawerOpen ? 3 : 'auto', justifyContent: 'center', color: 'error.main' }}>
//               <LogoutIcon />
//             </ListItemIcon>
//             {drawerOpen && <ListItemText primary="Sign Out" sx={{ color: 'error.main' }} />}
//           </ListItemButton>
//         </ListItem>
//       </List>
//     </Box>
//   );

//   const container = window !== undefined ? () => window().document.body : undefined;

//   // Mobile View
//   if (isMobileQuery) {
//     return (
//       <>
//         <style jsx global>{`body { padding-bottom: 64px; }`}</style>
//         <Paper sx={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 1000 }} elevation={3}>
//           <BottomNavigation
//             value={pathname}
//             showLabels
//             sx={{ height: 64 }}
//           >
//             {defaultNavItems.map((item) => (
//               <BottomNavigationAction
//                 key={item.text}
//                 label={item.text}
//                 value={item.path}
//                 icon={item.icon}
//                 component={Link} // Enables prefetching on mobile too
//                 href={item.path}
//               />
//             ))}
//             <BottomNavigationAction
//               label="Sign Out"
//               icon={<LogoutIcon />}
//               onClick={handleSignOut}
//             />
//           </BottomNavigation>
//         </Paper>
//       </>
//     );
//   }

//   // Desktop View
//   return (
//     <Box sx={{ display: 'flex' }}>
//       <CssBaseline />
//       <Drawer
//         container={container}
//         variant="permanent"
//         open={drawerOpen}
//         sx={{
//           width: drawerOpen ? drawerWidth : miniDrawerWidth,
//           flexShrink: 0,
//           '& .MuiDrawer-paper': {
//             width: drawerOpen ? drawerWidth : miniDrawerWidth,
//             transition: theme.transitions.create('width', {
//               easing: theme.transitions.easing.sharp,
//               duration: theme.transitions.duration.enteringScreen,
//             }),
//             overflowX: 'hidden',
//           },
//         }}
//       >
//         {drawer}
//       </Drawer>
//     </Box>
//   );
// }


'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText,
  Box, CssBaseline, IconButton, useMediaQuery, useTheme, Paper,
  BottomNavigation, BottomNavigationAction, Skeleton
} from '@mui/material';
import { LayoutDashboard, Users, Hotel, Car } from "lucide-react";
import { Menu as MenuIcon, Settings as SettingsIcon, Logout as LogoutIcon } from '@mui/icons-material';
import { usePathname } from 'next/navigation';
import { useNavbar } from '../contexts/NavbarContext';
import { signOut, useSession } from 'next-auth/react';
import { useSelector } from 'react-redux';
import { RootState } from '../lib/store';

// Define dimensions
const drawerWidth = 240;
const miniDrawerWidth = 60;

// Static items - These do not need to wait for data!
const defaultNavItems = [
  { text: "Dashboard", icon: <LayoutDashboard size={20} />, path: "/dashboard" },
  { text: "Guests", icon: <Users size={20} />, path: "/guest" },
  { text: "Rooms", icon: <Hotel size={20} />, path: "/roomAllocation" },
  { text: "Transport", icon: <Car size={20} />, path: "/transport/show" },
];

export default function Navbar(props: any) {
  const { window } = props;
  const { drawerOpen, setDrawerOpen, setIsMobile } = useNavbar();
  const pathname = usePathname();
  const theme = useTheme();
  
  // Data Hooks
  const { data: session, status } = useSession();
  const { selectedEvent } = useSelector((state: RootState) => state.event);
  
  const isMobileQuery = useMediaQuery(theme.breakpoints.down('md'));
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    setIsMobile(isMobileQuery);
  }, [isMobileQuery, setIsMobile]);

  // 1. ELIMINATE THE GLOBAL LOADING RETURN
  // We removed the "if (!isMounted) return <Skeleton>" block. 
  // We want the sidebar to paint immediately.

  // Logic to hide navbar on specific pages
  if (pathname && (pathname === '/' || pathname === '/home' || pathname === '/event-selection' || pathname.startsWith('/superAdmin'))) {
    return null;
  }

  const handleSignOut = async () => {
    await signOut({ callbackUrl: "/" });
  };

  // Helper to determine if we are still waiting for data
  const isLoading = status === 'loading' || !isMounted;

  // --- DRAWER CONTENT ---
  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      
      {/* HEADER SECTION - This is the only part that needs to wait for data */}
      <Box
        sx={{
          p: 2, pl: 3, borderBottom: '1px solid #e0e0e0',
          display: 'flex', flexDirection: 'column',
          alignItems: drawerOpen ? 'flex-start' : 'center',
          minHeight: 80, 
          transition: 'all 0.2s', // Smooth transition
        }}
      >
        {drawerOpen ? (
          <>
            {/* Event Name - Show Skeleton if loading */}
            {isLoading ? (
               <Skeleton variant="text" width={120} height={30} />
            ) : (
               <h2 style={{ margin: 0, color: '#2D3748', fontSize: '20px', fontWeight: 600 }}>
                 {selectedEvent?.name || 'My Event'} 
               </h2>
            )}

            {/* User Name - Show Skeleton if loading */}
            {isLoading ? (
               <Skeleton variant="text" width={80} height={20} sx={{ mt: 1 }} />
            ) : (
               session?.user?.name && (
                <p style={{ margin: '5px 0 0 0', color: '#606060', fontSize: '14px' }}>
                  Welcome, {session.user.name.length > 15 ? `${session.user.name.substring(0, 12)}...` : session.user.name}
                </p>
               )
            )}
          </>
        ) : null}

        <IconButton
          onClick={() => setDrawerOpen(!drawerOpen)}
          size="small"
          sx={{
            color: '#2D3748',
            alignSelf: drawerOpen ? 'flex-end' : 'center',
            marginTop: drawerOpen ? '-40px' : 'auto',
          }}
        >
          <MenuIcon />
        </IconButton>
      </Box>

      {/* NAVIGATION LINKS - These render INSTANTLY now */}
      <List sx={{ flexGrow: 1, px: 1 }}>
        {defaultNavItems.map((item) => (
          <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              component={Link}
              href={item.path}
              selected={pathname === item.path}
              sx={{
                minHeight: 48,
                justifyContent: drawerOpen ? 'initial' : 'center',
                px: 2.5,
                borderRadius: 1
              }}
            >
              <ListItemIcon sx={{ minWidth: 0, mr: drawerOpen ? 3 : 'auto', justifyContent: 'center' }}>
                {item.icon}
              </ListItemIcon>
              {drawerOpen && <ListItemText primary={item.text} />}
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      {/* FOOTER */}
      <List sx={{ px: 1 }}>
        <ListItem disablePadding>
          <ListItemButton component={Link} href="/settings" selected={pathname === '/settings'} sx={{ borderRadius: 1, minHeight: 48, justifyContent: drawerOpen ? 'initial' : 'center', px: 2.5 }}>
            <ListItemIcon sx={{ minWidth: 0, mr: drawerOpen ? 3 : 'auto', justifyContent: 'center' }}> <SettingsIcon /> </ListItemIcon>
            {drawerOpen && <ListItemText primary="Settings" />}
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding sx={{ mt: 0.5 }}>
          <ListItemButton onClick={handleSignOut} sx={{ borderRadius: 1, minHeight: 48, justifyContent: drawerOpen ? 'initial' : 'center', px: 2.5 }}>
            <ListItemIcon sx={{ minWidth: 0, mr: drawerOpen ? 3 : 'auto', justifyContent: 'center', color: 'error.main' }}> <LogoutIcon /> </ListItemIcon>
            {drawerOpen && <ListItemText primary="Sign Out" sx={{ color: 'error.main' }} />}
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  const container = window !== undefined ? () => window().document.body : undefined;

  // --- MOBILE RENDER ---
  // Using pure CSS logic where possible to avoid hydration mismatch lag
  if (isMounted && isMobileQuery) {
    return (
      <>
        <style jsx global>{`body { padding-bottom: 64px; }`}</style>
        <Paper sx={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 1000 }} elevation={3}>
          <BottomNavigation value={pathname} showLabels sx={{ height: 64 }}>
            {defaultNavItems.map((item) => (
              <BottomNavigationAction
                key={item.text}
                label={item.text}
                value={item.path}
                icon={item.icon}
                component={Link}
                href={item.path}
              />
            ))}
            <BottomNavigationAction label="Sign Out" icon={<LogoutIcon />} onClick={handleSignOut} />
          </BottomNavigation>
        </Paper>
      </>
    );
  }

  // --- DESKTOP RENDER ---
  // If not mounted yet, default to Desktop Drawer to prevent CLS (Content Layout Shift)
  // or checks strictly if not mobile
  if (!isMounted || !isMobileQuery) {
     return (
        <Box sx={{ display: 'flex' }}>
          <CssBaseline />
          <Drawer
            container={container}
            variant="permanent"
            open={drawerOpen}
            sx={{
              width: drawerOpen ? drawerWidth : miniDrawerWidth,
              flexShrink: 0,
              '& .MuiDrawer-paper': {
                width: drawerOpen ? drawerWidth : miniDrawerWidth,
                transition: theme.transitions.create('width', {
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

  return null;
}
