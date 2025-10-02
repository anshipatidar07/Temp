//  "use client"

// import React, { useEffect } from 'react';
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
//   CloudUpload as CloudUploadIcon,
//   Settings as SettingsIcon,
//   Logout as LogoutIcon,
//   Event as EventIcon
//   // Import LogoutIcon
// } from '@mui/icons-material';
// import { usePathname, useRouter } from 'next/navigation';
// import { useNavbar } from '../contexts/NavbarContext'; // Correct import
// import { signOut } from 'next-auth/react'; // Import signOut
// import { useSession } from 'next-auth/react';
// import { useSelector } from 'react-redux'; // Import useSelector
// import { RootState } from '../lib/store'; // Import RootState
// import { withAuth } from '../components/withAuth';



// // useEffect(()=>{
// //    const EventName = selectedEvent?.name;
// // })

// const handleSignOut = async () => {
//   // // 1. Clear NextAuth session
//   // await signOut({ redirect: false });

//   // // 2. Kill Google session too
//   // window.location.href = "https://accounts.google.com/Logout";

//     await signOut({ callbackUrl: "/" });
  
// };

// const drawerWidth = 240;
// const miniDrawerWidth = 60;

// const defaultNavItems = [
//   { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
//   { text: 'Guests', icon: <PeopleIcon />, path: '/guest' },
//   { text: 'Rooms', icon: <HotelIcon />, path: '/roomAllocation' },
//   { text: 'Transport', icon: <DirectionsCarIcon />, path: '/transport/list' },
//   { text: 'Event Selection', icon: <EventIcon />, path: '/event-selection' },
//   ,
// ];

// interface Props {
//   window?: () => Window;
// }

// export default function Navbar(props: Props) {
//   const { window } = props;
//   // 🎯 Get state and setters from the context!
//   const { drawerOpen, setDrawerOpen, isMobile, setIsMobile } = useNavbar(); 
//   const pathname = usePathname();
//   const router = useRouter();
//   const theme = useTheme();
//   const isMobileQuery = useMediaQuery(theme.breakpoints.down('md'));
//   const [mobileOpen, setMobileOpen] = React.useState(false);
//    const { data: session } = useSession(); // Access the session data here
//  const { selectedEvent } = useSelector((state: RootState) => state.event); // Get selectedEvent from Redux

//  const [eventNameToDisplay, setEventNameToDisplay] = React.useState(''); // Add state for event name
     
//  console.log("the complete check: ",selectedEvent?.id);
//      React.useEffect(()=>{
//        setEventNameToDisplay(selectedEvent?.name || ''); // Update state when selectedEvent changes
//        const EventNameId = selectedEvent?.id; // Renamed from EventName to avoid confusion
//      console.log("The event id is: ", EventNameId); // Log the event ID
//        }, [selectedEvent])

//   // Synchronize isMobile state with context
//   React.useEffect(() => {
//     setIsMobile(isMobileQuery);
//   }, [isMobileQuery, setIsMobile]);

//   const handleDrawerToggle = () => {
//     setMobileOpen(!mobileOpen); // for mobile
//   };

//   const handleDesktopDrawerToggle = () => {
//     // 🎯 Use the setter from the context
//     setDrawerOpen(!drawerOpen); 
//   };

//   if (pathname === '/' || pathname=='/home' || pathname=='/event-selection') {
//     return null;
//   }

//   if (pathname === '/') {
//     return null;
//   }

//   const getNavItems = () => {
//     return defaultNavItems;
//   };

//   const getCurrentNavValue = () => {
//     const navItems = getNavItems();
//     const currentItem = navItems.find(item => item.path === pathname);
//     return currentItem ? pathname : navItems[0].path;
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
//           flexDirection: 'column', // Add flexDirection column to stack items
//       }}>
//         {drawerOpen && (
//           <> 
//           <h2 style={{
//             margin: 0,
//             color: '#2D3748',
//             fontSize: '20px',
//             fontWeight: 600,
//             letterSpacing: '-0.025em'
//           }}>
//               {eventNameToDisplay}
//           </h2>
//             {session?.user?.name && ( // Conditionally render user's name
//               <p style={{
//                 margin: '5px 0 0 0',
//                 color: '#606060',
//                 fontSize: '14px',
//                 textAlign: 'center',
//               }}>
//                 Welcome, {session.user.name}
//               </p>
//             )}
//             </>
//         )}
//         <IconButton
//           onClick={handleDesktopDrawerToggle}
//           size="small"
//           sx={{
//             color: '#2D3748',
//             '&:hover': {
//               backgroundColor: 'rgba(45, 55, 72, 0.04)',
//             },
//               alignSelf: drawerOpen ? 'flex-end' : 'center', // Align icon appropriately
//             marginTop: drawerOpen ? '-40px' : '0px', // Adjust margin to avoid overlap
//             marginRight: drawerOpen ? '0px' : '0px',
//           }}
//         >
//           <MenuIcon />
//         </IconButton>
//       </Box>

//       <List sx={{ flexGrow: 1, px: 1 }}>
//         {getNavItems().map((item) => (
//           <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
//             <ListItemButton
//               selected={pathname === item.path}
//               onClick={() => router.push(item.path)}
//               sx={{
//                 minHeight: 48,
//                 justifyContent: drawerOpen ? 'initial' : 'center',
//                 px: 2.5,
//                 borderRadius: 1,
//               }}
//             >
//               <ListItemIcon
//                 sx={{
//                   minWidth: 0,
//                   mr: drawerOpen ? 3 : 'auto',
//                   justifyContent: 'center',
//                 }}
//               >
//                 {item.icon}
//               </ListItemIcon>
//               {drawerOpen && <ListItemText primary={item.text} />}
//             </ListItemButton>
//           </ListItem>
//         ))}
//       </List>

//       <List sx={{ px: 1 }}>
//         <ListItem disablePadding>
//           <ListItemButton
//             selected={pathname === '/settings'}
//             onClick={() => router.push('/settings')}
//             sx={{
//               minHeight: 48,
//               justifyContent: drawerOpen ? 'initial' : 'center',
//               px: 2.5,
//               borderRadius: 1,
//             }}
//           >
//             <ListItemIcon
//               sx={{
//                 minWidth: 0,
//                 mr: drawerOpen ? 3 : 'auto',
//                 justifyContent: 'center',
//               }}
//             >
//               <SettingsIcon />
//             </ListItemIcon>
//             {drawerOpen && <ListItemText primary="Settings" />}
//           </ListItemButton>
//         </ListItem>
//         <ListItem disablePadding sx={{ mt: 0.5 }}> {/* Add a sign out button */}
//             <ListItemButton
//               onClick={handleSignOut}
//               sx={{
//                 minHeight: 48,
//                 justifyContent: drawerOpen ? 'initial' : 'center',
//                 px: 2.5,
//                 borderRadius: 1,
//                 '&:hover': {
//                     backgroundColor: 'rgba(255, 0, 0, 0.1)', // Optional: Add a hover effect
//                 },
//             }}
//             >
//                 <ListItemIcon
//                     sx={{
//                         minWidth: 0,
//                         mr: drawerOpen ? 3 : 'auto',
//                         justifyContent: 'center',
//                         color: 'error.main', // Optional: Style the icon with theme's error color
//                     }}
//                 >
//                     <LogoutIcon />
//                 </ListItemIcon>
//                 {drawerOpen && <ListItemText primary="Sign Out" sx={{ color: 'error.main' }} />} {/* Optional: Style text */}
//             </ListItemButton>
//         </ListItem>
//       </List>
//     </Box>
//   );

//   const container = window !== undefined ? () => window().document.body : undefined;

//   //-----------------MOBILE NAVBAR--------------------------------
//   const mobileNavbar = (
//     <>
//       <style jsx global>{`
//         body {
//           padding-bottom: 64px;
//         }
//       `}</style>
//       <Paper
//         sx={{
//           position: 'fixed',
//           bottom: 0,
//           left: 0,
//           right: 0,
//           zIndex: 1000,
//           boxShadow: '0 -1px 3px rgba(0,0,0,0.1)'
//         }}
//         elevation={3}
//       >
//         <BottomNavigation
//           value={getCurrentNavValue()}
//           onChange={handleNavChange}
//           showLabels
//           sx={{
//             height: 64,
//             '& .MuiBottomNavigationAction-root': {
//               minWidth: 'auto',
//               padding: '6px 12px',
//               flex: 1,
//               '&.Mui-selected': {
//                 color: '#1976d2',
//               },
//             },
//             '& .MuiBottomNavigationAction-label': {
//               fontSize: '0.75rem',
//               lineHeight: 1.2,
//               transition: 'none',
//               '&.Mui-selected': {
//                 fontSize: '0.75rem',
//               },
//             },
//           }}
//         >
//           {getNavItems().map((item) => (
//             <BottomNavigationAction
//               key={item.text}
//               label={item.text}
//               value={item.path}
//               icon={item.icon}
//             />
//           ))}
//           <BottomNavigationAction // Add sign out button for mobile
//             key="Sign Out"
//             label="Sign Out"
//             icon={<LogoutIcon />}
//           onClick={handleSignOut}
//             sx={{
//                 '&.Mui-selected': {
//                     color: 'error.main', // Optional: Highlight sign out button in red when selected (though it won't be "selected" normally)
//                 },
//             }}
//           />
//         </BottomNavigation>
//       </Paper>
//     </>
//   );

//   //-----------------DESKTOP NAVBAR--------------------------------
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
//           whiteSpace: 'nowrap',
//           boxSizing: 'border-box',
//           '& .MuiDrawer-paper': {
//             width: drawerOpen ? drawerWidth : miniDrawerWidth,
//             boxSizing: 'border-box',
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

//   return isMobile ? mobileNavbar : desktopNavbar;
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
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  Hotel as HotelIcon,
  DirectionsCar as DirectionsCarIcon,
  Menu as MenuIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Event as EventIcon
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
  { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
  { text: 'Guests', icon: <PeopleIcon />, path: '/guest' },
  { text: 'Rooms', icon: <HotelIcon />, path: '/roomAllocation' },
  { text: 'Transport', icon: <DirectionsCarIcon />, path: '/transport/list' },
  { text: 'Event Selection', icon: <EventIcon />, path: '/event-selection' },
  { text: 'Create New Event', icon: <EventIcon />, path: '/event/create' },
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

  if (pathname === '/' || pathname === '/home' || pathname === '/event-selection') {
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
      <Box sx={{
        p: 2,
        borderBottom: '1px solid #e0e0e0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: drawerOpen ? 'space-between' : 'center',
        flexDirection: 'column',
      }}>
        {drawerOpen && (
          <> 
            <h2 style={{ margin: 0, color: '#2D3748', fontSize: '20px', fontWeight: 600 }}>
              {eventNameToDisplay}
            </h2>
            {session?.user?.name && (
              <p style={{ margin: '5px 0 0 0', color: '#606060', fontSize: '14px', textAlign: 'center' }}>
                Welcome, {session.user.name}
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

