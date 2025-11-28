 
 
// 'use client';

// import React from 'react';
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
//   Dashboard as DashboardIcon,
//   People as PeopleIcon,
//   Hotel as HotelIcon,
//   DirectionsCar as DirectionsCarIcon,
//   Menu as MenuIcon,
//   Settings as SettingsIcon,
//   Logout as LogoutIcon,
//   Event as EventIcon,
//   AddCircle as AddCircleIcon,
//   CalendarMonth as CalendarIcon   
// } from '@mui/icons-material';
// import { usePathname, useRouter } from 'next/navigation';
// import { useNavbar } from '../contexts/NavbarContext';
// import { signOut, useSession } from 'next-auth/react';
// import { useSelector } from 'react-redux';
// import { RootState } from '../lib/store';

// const handleSignOut = async () => {
//   await signOut({ callbackUrl: "/" });
// };

// const drawerWidth = 240;
// const miniDrawerWidth = 60;

// // FIX: Removed the trailing comma that was creating an 'undefined' item in the array.
// // This was the root cause of all the "'item' is possibly 'undefined'" errors.
// const defaultNavItems = [
//   { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
//   { text: 'Guests', icon: <PeopleIcon />, path: '/guest' },
//   { text: 'Rooms', icon: <HotelIcon />, path: '/roomAllocation' },
//   { text: 'Transport', icon: <DirectionsCarIcon />, path: '/transport/list' },
//   { text: 'Event Selection', icon: <EventIcon />, path: '/event-selection' },
//   { text: 'Create New Event', icon: <AddCircleIcon />, path: '/event/create' },
//   { text: 'Sub Events Schedule', icon: <CalendarIcon   />, path: '/subEvent/schedule' },
// ];

// interface Props {
//   window?: () => Window;
// }

// export default function Navbar(props: Props) {
//   const { window } = props;
//   const { drawerOpen, setDrawerOpen, setIsMobile } = useNavbar(); 
//   const pathname = usePathname();
//   const router = useRouter();
//   const theme = useTheme();
//   const isMobileQuery = useMediaQuery(theme.breakpoints.down('md'));
//   const [mobileOpen, setMobileOpen] = React.useState(false);
//   const { data: session } = useSession();
//   const { selectedEvent } = useSelector((state: RootState) => state.event);
//   const [eventNameToDisplay, setEventNameToDisplay] = React.useState('');

//   React.useEffect(() => {
//     setEventNameToDisplay(selectedEvent?.name || '');
//   }, [selectedEvent]);

//   React.useEffect(() => {
//     setIsMobile(isMobileQuery);
//   }, [isMobileQuery, setIsMobile]);

//   const handleDrawerToggle = () => {
//     setMobileOpen(!mobileOpen);
//   };

//   const handleDesktopDrawerToggle = () => {
//     setDrawerOpen(!drawerOpen); 
//   };

//   if (pathname === '/' || pathname === '/home' || pathname === '/event-selection') {
//     return null;
//   }

//   const getNavItems = () => {
//     return defaultNavItems;
//   };

//   const getCurrentNavValue = () => {
//     const navItems = getNavItems();
//     // FIX: Added a check to ensure 'currentItem' is not undefined before accessing its properties.
//     const currentItem = navItems.find(item => item && item.path === pathname);
//     return currentItem ? pathname : (navItems[0]?.path || '/dashboard');
//   };

//   const handleNavChange = (event: React.SyntheticEvent, newValue: string) => {
//     router.push(newValue);
//   };

//   const drawer = (
//     <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
//       <Box sx={{
//         p: 2,
//         borderBottom: '1px solid #e0e0e0',
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: drawerOpen ? 'space-between' : 'center',
//         flexDirection: 'column',
//       }}>
//         {drawerOpen && (
//           <> 
//             <h2 style={{ margin: 0, color: '#2D3748', fontSize: '20px', fontWeight: 600 }}>
//               {eventNameToDisplay}
//             </h2>
//             {session?.user?.name && (
//               <p style={{ margin: '5px 0 0 0', color: '#606060', fontSize: '14px', textAlign: 'center' }}>
//                 Welcome, {session.user.name}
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
//             marginTop: drawerOpen ? '-40px' : '0px',
//           }}
//         >
//           <MenuIcon />
//         </IconButton>
//       </Box>
//       <List sx={{ flexGrow: 1, px: 1 }}>
//         {/* FIX: Filter out any potential undefined items from the array before mapping. */}
//         {getNavItems().filter(Boolean).map((item) => (
//           <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
//             <ListItemButton
//               selected={pathname === item.path}
//               onClick={() => router.push(item.path)}
//               sx={{ minHeight: 48, justifyContent: drawerOpen ? 'initial' : 'center', px: 2.5, borderRadius: 1 }}
//             >
//               <ListItemIcon sx={{ minWidth: 0, mr: drawerOpen ? 3 : 'auto', justifyContent: 'center' }}>
//                 {item.icon}
//               </ListItemIcon>
//               {drawerOpen && <ListItemText primary={item.text} />}
//             </ListItemButton>
//           </ListItem>
//         ))}
//       </List>
//       <List sx={{ px: 1 }}>
//         <ListItem disablePadding>
//             <ListItemButton
//                 selected={pathname === '/settings'}
//                 onClick={() => router.push('/settings')}
//                 sx={{ minHeight: 48, justifyContent: drawerOpen ? 'initial' : 'center', px: 2.5, borderRadius: 1 }}
//             >
//                 <ListItemIcon sx={{ minWidth: 0, mr: drawerOpen ? 3 : 'auto', justifyContent: 'center' }}>
//                     <SettingsIcon />
//                 </ListItemIcon>
//                 {drawerOpen && <ListItemText primary="Settings" />}
//             </ListItemButton>
//         </ListItem>
//         <ListItem disablePadding sx={{ mt: 0.5 }}>
//             <ListItemButton
//                 onClick={handleSignOut}
//                 sx={{ minHeight: 48, justifyContent: drawerOpen ? 'initial' : 'center', px: 2.5, borderRadius: 1 }}
//             >
//                 <ListItemIcon sx={{ minWidth: 0, mr: drawerOpen ? 3 : 'auto', justifyContent: 'center', color: 'error.main' }}>
//                     <LogoutIcon />
//                 </ListItemIcon>
//                 {drawerOpen && <ListItemText primary="Sign Out" sx={{ color: 'error.main' }} />}
//             </ListItemButton>
//         </ListItem>
//       </List>
//     </Box>
//   );

//   const container = window !== undefined ? () => window().document.body : undefined;

//   const mobileNavbar = (
//     <>
//       <style jsx global>{`body { padding-bottom: 64px; }`}</style>
//       <Paper sx={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 1000 }} elevation={3}>
//         <BottomNavigation value={getCurrentNavValue()} onChange={handleNavChange} showLabels sx={{ height: 64 }}>
//           {getNavItems().filter(Boolean).map((item) => (
//             <BottomNavigationAction
//               key={item.text}
//               label={item.text}
//               value={item.path}
//               icon={item.icon}
//             />
//           ))}
//           <BottomNavigationAction key="Sign Out" label="Sign Out" icon={<LogoutIcon />} onClick={handleSignOut} />
//         </BottomNavigation>
//       </Paper>
//     </>
//   );

//   const desktopNavbar = (
//     <Box sx={{ display: 'flex' }}>
//       <CssBaseline />
//       <Drawer
//         container={container}
//         variant="permanent"
//         anchor="left"
//         open={drawerOpen}
//         sx={{
//           width: drawerOpen ? drawerWidth : miniDrawerWidth,
//           flexShrink: 0,
//           '& .MuiDrawer-paper': {
//             width: drawerOpen ? drawerWidth : miniDrawerWidth,
//             transition: (theme) => theme.transitions.create('width', {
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

//   return isMobileQuery ? mobileNavbar : desktopNavbar;
// }


'use client';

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
  useMediaQuery,
  useTheme,
  Paper,
  BottomNavigation,
  BottomNavigationAction
} from '@mui/material';
import {
  LayoutDashboard,
  Users,
  Hotel,
  Car,
  Settings,
  LogOut,
  CalendarCheck,
  BadgePlus,
  FileText,
  Send,
} from "lucide-react";

import {
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  Hotel as HotelIcon,
  DirectionsCar as DirectionsCarIcon,
  Menu as MenuIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Event as EventIcon,
  AddCircle as AddCircleIcon,
  CalendarMonth as CalendarIcon   
} from '@mui/icons-material';
import { usePathname, useRouter } from 'next/navigation';
import { useNavbar } from '../contexts/NavbarContext';
import { signOut, useSession } from 'next-auth/react';
import { useSelector } from 'react-redux';
import { RootState } from '../lib/store';

const handleSignOut = async () => {
  await signOut({ callbackUrl: "/" });
};

const drawerWidth = 240;
const miniDrawerWidth = 60;

// FIX: Removed the trailing comma that was creating an 'undefined' item in the array.
// This was the root cause of all the "'item' is possibly 'undefined'" errors.
const defaultNavItems = [
  { text: "Dashboard", icon: <LayoutDashboard size={20} />, path: "/dashboard" },
  { text: "Guests", icon: <Users size={20} />, path: "/guest" },
  { text: "Rooms", icon: <Hotel size={20} />, path: "/roomAllocation" },
  { text: "Transport", icon: <Car size={20} />, path: "/transport/list" },
  // { text: "Sub Events", icon: <CalendarCheck size={20} />, path: "/subEvent/schedule" },
  // { text: "Reports", icon: <FileText size={20} />, path: "/reports" },
  // { text: "Create Event", icon: <BadgePlus size={20} />, path: "/event/create" },
  // { text: "Invitations", icon: <Send size={20} />, path: "/invitations/send" },
];

interface Props {
  window?: () => Window;
}

export default function Navbar(props: Props) {
  const { window } = props;
  const { drawerOpen, setDrawerOpen, setIsMobile } = useNavbar(); 
  const pathname = usePathname();
  const router = useRouter();
  const theme = useTheme();
  const isMobileQuery = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const { data: session } = useSession();
  const { selectedEvent } = useSelector((state: RootState) => state.event);
  const [eventNameToDisplay, setEventNameToDisplay] = React.useState('');
  React.useEffect(() => {
    setEventNameToDisplay(selectedEvent?.name || '');
  }, [selectedEvent]);

  React.useEffect(() => {
    setIsMobile(isMobileQuery);
  }, [isMobileQuery, setIsMobile]);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleDesktopDrawerToggle = () => {
    setDrawerOpen(!drawerOpen); 
  };

  if (
    pathname &&
    (pathname === '/' ||
      pathname === '/home' ||
      pathname === '/event-selection' ||
      pathname.startsWith('/superAdmin'))
  ) {
    return null;
  }
  

  const getNavItems = () => {
    return defaultNavItems;
  };

  const getCurrentNavValue = () => {
    const navItems = getNavItems();
    // FIX: Added a check to ensure 'currentItem' is not undefined before accessing its properties.
    const currentItem = navItems.find(item => item && item.path === pathname);
    return currentItem ? pathname : (navItems[0]?.path || '/dashboard');
  };

  const handleNavChange = (event: React.SyntheticEvent, newValue: string) => {
    router.push(newValue);
  };

  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
  <Box
    sx={{
      p: 2,
      pl: 3, // 👈 This gives a small nudge to the left
      borderBottom: '1px solid #e0e0e0',
      display: 'flex',
      alignItems: drawerOpen ? 'flex-start' : 'center',
      justifyContent: drawerOpen ? 'center' : 'center',
      flexDirection: 'column',
    }}
  >
    {drawerOpen && (
      <>
        <h2
          style={{
            margin: 0,
            color: '#2D3748',
            fontSize: '20px',
            fontWeight: 600,
          }}
        >
          {eventNameToDisplay}
        </h2>
        
        {session?.user?.name && (
          <p style={{ margin: '5px 0 0 0', color: '#606060', fontSize: '14px', textAlign: 'left' }}>
          Welcome, {session.user.name && session.user.name.length > 15
            ? `${session.user.name.substring(0, 12)}...`
            : session.user.name}
        </p>
        )}
      </>
    )}
        <IconButton
          onClick={handleDesktopDrawerToggle}
          size="small"
          sx={{
            color: '#2D3748',
            alignSelf: drawerOpen ? 'flex-end' : 'center',
            marginTop: drawerOpen ? '-40px' : '0px',
          }}
        >
          <MenuIcon />
        </IconButton>
      </Box>
      <List sx={{ flexGrow: 1, px: 1 }}>
        {/* FIX: Filter out any potential undefined items from the array before mapping. */}
        {getNavItems().filter(Boolean).map((item) => (
          <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              selected={pathname === item.path}
              onClick={() => router.push(item.path)}
              sx={{ minHeight: 48, justifyContent: drawerOpen ? 'initial' : 'center', px: 2.5, borderRadius: 1 }}
            >
              <ListItemIcon sx={{ minWidth: 0, mr: drawerOpen ? 3 : 'auto', justifyContent: 'center' }}>
                {item.icon}
              </ListItemIcon>
              {drawerOpen && <ListItemText primary={item.text} />}
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <List sx={{ px: 1 }}>
        <ListItem disablePadding>
            <ListItemButton
                selected={pathname === '/settings'}
                onClick={() => router.push('/settings')}
                sx={{ minHeight: 48, justifyContent: drawerOpen ? 'initial' : 'center', px: 2.5, borderRadius: 1 }}
            >
                <ListItemIcon sx={{ minWidth: 0, mr: drawerOpen ? 3 : 'auto', justifyContent: 'center' }}>
                    <SettingsIcon />
                </ListItemIcon>
                {drawerOpen && <ListItemText primary="Settings" />}
            </ListItemButton>
        </ListItem>
        <ListItem disablePadding sx={{ mt: 0.5 }}>
            <ListItemButton
                onClick={handleSignOut}
                sx={{ minHeight: 48, justifyContent: drawerOpen ? 'initial' : 'center', px: 2.5, borderRadius: 1 }}
            >
                <ListItemIcon sx={{ minWidth: 0, mr: drawerOpen ? 3 : 'auto', justifyContent: 'center', color: 'error.main' }}>
                    <LogoutIcon />
                </ListItemIcon>
                {drawerOpen && <ListItemText primary="Sign Out" sx={{ color: 'error.main' }} />}
            </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  const container = window !== undefined ? () => window().document.body : undefined;

  const mobileNavbar = (
    <>
      <style jsx global>{`body { padding-bottom: 64px; }`}</style>
      <Paper sx={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 1000 }} elevation={3}>
        <BottomNavigation value={getCurrentNavValue()} onChange={handleNavChange} showLabels sx={{ height: 64 }}>
          {getNavItems().filter(Boolean).map((item) => (
            <BottomNavigationAction
              key={item.text}
              label={item.text}
              value={item.path}
              icon={item.icon}
            />
          ))}
          <BottomNavigationAction key="Sign Out" label="Sign Out" icon={<LogoutIcon />} onClick={handleSignOut} />
        </BottomNavigation>
      </Paper>
    </>
  );

  const desktopNavbar = (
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
          '& .MuiDrawer-paper': {
            width: drawerOpen ? drawerWidth : miniDrawerWidth,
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

  return isMobileQuery ? mobileNavbar : desktopNavbar;
}