// // "use client"

// // import React from 'react';
// // import {
// //   Drawer,
// //   List,
// //   ListItem,
// //   ListItemButton,
// //   ListItemIcon,
// //   ListItemText,
// //   Box,
// //   CssBaseline,
// //   IconButton,
// //   useMediaQuery,
// //   useTheme,
// //   AppBar,
// //   Toolbar,
// //   Typography,
// //   BottomNavigation,
// //   BottomNavigationAction,
// //   Paper
// // } from '@mui/material';
// // import {
// //   Dashboard as DashboardIcon,
// //   People as PeopleIcon,
// //   Hotel as HotelIcon,
// //   DirectionsCar as DirectionsCarIcon,
// //   Menu as MenuIcon,
// //   CloudUpload as CloudUploadIcon,
// //   Settings as SettingsIcon,
// //   Chat as ChatIcon,
// //   Description as DescriptionIcon,
// // } from '@mui/icons-material';
// // import { usePathname, useRouter } from 'next/navigation';
// // import { useNavbar } from '../contexts/NavbarContext';

// // const drawerWidth = 240;
// // const miniDrawerWidth = 60;

// // const defaultNavItems = [
// //   { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
// //   { text: 'Guests', icon: <PeopleIcon />, path: '/guest' },
// //   { text: 'Rooms', icon: <HotelIcon />, path: '/rooms' },
// //   { text: 'Transport', icon: <DirectionsCarIcon />, path: '/transport/list' },
// // ];

// // const guestsNavItems = [
// //   { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
// //   { text: 'Guests', icon: <PeopleIcon />, path: '/guest' },
// //   { text: 'Messages', icon: <ChatIcon />, path: '/messages' },
// //   { text: 'Details', icon: <DescriptionIcon />, path: '/details' }
// // ];

// // interface Props {
// //   window?: () => Window;
// // }

// // export default function Navbar(props: Props) {
// //   const { window } = props;
// //   const { drawerOpen, setDrawerOpen, isMobile, setIsMobile } = useNavbar();
// //   const pathname = usePathname();
// //   const router = useRouter();

// //   const theme = useTheme();
// //   const isMobileQuery = useMediaQuery(theme.breakpoints.down('md'));
// //   const [mobileOpen, setMobileOpen] = React.useState(false);

// //   // Update mobile state in context
// //   React.useEffect(() => {
// //     setIsMobile(isMobileQuery);
// //   }, [isMobileQuery, setIsMobile]);

// //   const handleDrawerToggle = () => {
// //     setMobileOpen(!mobileOpen); // for mobile
// //   };

// //   const handleDesktopDrawerToggle = () => {
// //     setDrawerOpen(!drawerOpen); // for desktop
// //   };

// //   const getNavItems = () => {
// //     return pathname === '/guest' ? guestsNavItems : defaultNavItems;
// //   };

// //   const getCurrentNavValue = () => {
// //     const navItems = getNavItems();
// //     const currentItem = navItems.find(item => item.path === pathname);
// //     return currentItem ? pathname : navItems[0].path;
// //   };

// //   const handleNavChange = (event: React.SyntheticEvent, newValue: string) => {
// //     router.push(newValue);
// //   };

// //   const drawer = (
// //     <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
// //       <Box sx={{ 
// //         p: 2, 
// //         borderBottom: '1px solid #e0e0e0',
// //         display: 'flex',
// //         alignItems: 'center',
// //         justifyContent: drawerOpen ? 'space-between' : 'center'
// //       }}>
// //         {drawerOpen && (
// //           <h2 style={{ 
// //             margin: 0, 
// //             color: '#2D3748',
// //             fontSize: '20px',
// //             fontWeight: 600,
// //             letterSpacing: '-0.025em'
// //           }}>
// //             WedWorks
// //           </h2>
// //         )}
// //         <IconButton
// //           onClick={handleDesktopDrawerToggle}
// //           size="small"
// //           sx={{ 
// //             color: '#2D3748',
// //             '&:hover': {
// //               backgroundColor: 'rgba(45, 55, 72, 0.04)',
// //             },
// //           }}
// //         >
// //           <MenuIcon />
// //         </IconButton>
// //       </Box>
      
// //       <List sx={{ flexGrow: 1, px: 1 }}>
// //         {getNavItems().map((item) => (
// //           <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
// //             <ListItemButton
// //               selected={pathname === item.path}
// //               onClick={() => router.push(item.path)}
// //               sx={{
// //                 minHeight: 48,
// //                 justifyContent: drawerOpen ? 'initial' : 'center',
// //                 px: 2.5,
// //                 borderRadius: 1,
// //               }}
// //             >
// //               <ListItemIcon
// //                 sx={{
// //                   minWidth: 0,
// //                   mr: drawerOpen ? 3 : 'auto',
// //                   justifyContent: 'center',
// //                 }}
// //               >
// //                 {item.icon}
// //               </ListItemIcon>
// //               {drawerOpen && <ListItemText primary={item.text} />}
// //             </ListItemButton>
// //           </ListItem>
// //         ))}
// //       </List>

// //       <List sx={{ px: 1 }}>
// //         {pathname?.startsWith('/guest') ? (
// //           <ListItem disablePadding>
// //             <ListItemButton
// //               selected={pathname?.startsWith('/guest/bulk-upload')}
// //               onClick={() => router.push('/guest/bulk-upload')}
// //               sx={{
// //                 minHeight: 48,
// //                 justifyContent: drawerOpen ? 'initial' : 'center',
// //                 px: 2.5,
// //                 borderRadius: 1,
// //               }}
// //             >
// //               <ListItemIcon
// //                 sx={{
// //                   minWidth: 0,
// //                   mr: drawerOpen ? 3 : 'auto',
// //                   justifyContent: 'center',
// //                 }}
// //               >
// //                 <CloudUploadIcon />
// //               </ListItemIcon>
// //               {drawerOpen && <ListItemText primary="Bulk Upload" />}
// //             </ListItemButton>
// //           </ListItem>
// //         ) : (
// //           <ListItem disablePadding>
// //             <ListItemButton
// //               selected={pathname === '/settings'}
// //               onClick={() => router.push('/settings')}
// //               sx={{
// //                 minHeight: 48,
// //                 justifyContent: drawerOpen ? 'initial' : 'center',
// //                 px: 2.5,
// //                 borderRadius: 1,
// //               }}
// //             >
// //               <ListItemIcon
// //                 sx={{
// //                   minWidth: 0,
// //                   mr: drawerOpen ? 3 : 'auto',
// //                   justifyContent: 'center',
// //                 }}
// //               >
// //                 <SettingsIcon />
// //               </ListItemIcon>
// //               {drawerOpen && <ListItemText primary="Settings" />}
// //             </ListItemButton>
// //           </ListItem>
// //         )}
// //       </List>
// //     </Box>
// //   );

// //   const container = window !== undefined ? () => window().document.body : undefined;

// //   // -------------------------------MOBILE NAVBAR ------------------------------------
// //   const mobileNavbar = (
// //     <>
// //       <style jsx global>{`
// //         body {
// //           padding-bottom: 64px;
// //         }
// //       `}</style>

// //       <Paper 
// //         sx={{ 
// //           position: 'fixed', 
// //           bottom: 0, 
// //           left: 0, 
// //           right: 0,
// //           zIndex: 1000,
// //           boxShadow: '0 -1px 3px rgba(0,0,0,0.1)'
// //         }} 
// //         elevation={3}
// //       >
// //         <BottomNavigation
// //           value={getCurrentNavValue()}
// //           onChange={handleNavChange}
// //           showLabels
// //           sx={{
// //             height: 64,
// //             '& .MuiBottomNavigationAction-root': {
// //               minWidth: 'auto',
// //               padding: '6px 12px',
// //               flex: 1,
// //               '&.Mui-selected': {
// //                 color: '#1976d2',
// //               },
// //             },
// //             '& .MuiBottomNavigationAction-label': {
// //               fontSize: '0.75rem',
// //               lineHeight: 1.2,
// //               transition: 'none',
// //               '&.Mui-selected': {
// //                 fontSize: '0.75rem',
// //               },
// //             },
// //           }}
// //         >
// //           {getNavItems().map((item) => (
// //             <BottomNavigationAction
// //               key={item.text}
// //               label={item.text}
// //               value={item.path}
// //               icon={item.icon}
// //             />
// //           ))}
// //         </BottomNavigation>
// //       </Paper>
// //     </>
// //   );

// //   // -------------------------------DESKTOP NAVBAR ------------------------------------
// //   const desktopNavbar = (
// //     <Box sx={{ display: 'flex' }}>
// //       <CssBaseline />

// //       <Drawer
// //         container={container}
// //         variant="permanent"
// //         anchor="left"
// //         open={drawerOpen}
// //         sx={{
// //           width: drawerOpen ? drawerWidth : miniDrawerWidth,
// //           flexShrink: 0,
// //           whiteSpace: 'nowrap',
// //           boxSizing: 'border-box',
// //           '& .MuiDrawer-paper': {
// //             width: drawerOpen ? drawerWidth : miniDrawerWidth,
// //             boxSizing: 'border-box',
// //             transition: (theme) => theme.transitions.create('width', {
// //               easing: theme.transitions.easing.sharp,
// //               duration: theme.transitions.duration.enteringScreen,
// //             }),
// //             overflowX: 'hidden',
// //           },
// //         }}
// //       >
// //         {drawer}
// //       </Drawer>
// //     </Box>
// //   );

// //   return isMobile ? mobileNavbar : desktopNavbar;
// // }
// "use client"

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
//   AppBar,
//   Toolbar,
//   Typography,
//   BottomNavigation,
//   BottomNavigationAction,
//   Paper
// } from '@mui/material';
// import {
//   Dashboard as DashboardIcon,
//   People as PeopleIcon,
//   Hotel as HotelIcon,
//   DirectionsCar as DirectionsCarIcon,
//   Menu as MenuIcon,
//   CloudUpload as CloudUploadIcon,
//   Settings as SettingsIcon,
//   Chat as ChatIcon,
//   Description as DescriptionIcon,
// } from '@mui/icons-material';
// import { usePathname, useRouter } from 'next/navigation';

// const drawerWidth = 240;
// const miniDrawerWidth = 60;

// const defaultNavItems = [
//   { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
//   { text: 'Guests', icon: <PeopleIcon />, path: '/guest' },
//   { text: 'Rooms', icon: <HotelIcon />, path: '/rooms' },
//   { text: 'Transport', icon: <DirectionsCarIcon />, path: '/transport' },
// ];

// interface Props {
//   window?: () => Window;
// }

// export default function Navbar(props: Props) {
//   const { window } = props;
//   const [drawerOpen, setDrawerOpen] = React.useState(true);
  
//   const pathname = usePathname();
//   const router = useRouter();

//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down('md'));
//   const [mobileOpen, setMobileOpen] = React.useState(false);

//   const handleDrawerToggle = () => {
//     setMobileOpen(!mobileOpen); // for mobile
//   };

//   const handleDesktopDrawerToggle = () => {
//     setDrawerOpen(!drawerOpen); // for desktop
//   };

//   React.useEffect(() => {
//     document.documentElement.style.setProperty(
//       '--drawer-width', 
//       drawerOpen ? `${drawerWidth}px` : `${miniDrawerWidth}px`
//     );
//   }, [drawerOpen]);

//   if (pathname === '/') {
//     return null;
//   }

//   const getNavItems = () => {
//     return  defaultNavItems;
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
//         justifyContent: drawerOpen ? 'space-between' : 'center'
//       }}>
//         {drawerOpen && (
//           <h2 style={{ 
//             margin: 0, 
//             color: '#2D3748',
//             fontSize: '20px',
//             fontWeight: 600,
//             letterSpacing: '-0.025em'
//           }}>
//             WedWorks
//           </h2>
//         )}
//         <IconButton
//           onClick={handleDesktopDrawerToggle}
//           size="small"
//           sx={{ 
//             color: '#2D3748',
//             '&:hover': {
//               backgroundColor: 'rgba(45, 55, 72, 0.04)',
//             },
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
//         {pathname?.startsWith('/guest') ? (
//           <ListItem disablePadding>
//             <ListItemButton
//               selected={pathname?.startsWith('/guest/bulk-upload')}
//               onClick={() => router.push('/guest/bulk-upload')}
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
//                 <CloudUploadIcon />
//               </ListItemIcon>
//               {drawerOpen && <ListItemText primary="Bulk Upload" />}
//             </ListItemButton>
//           </ListItem>
//         ) : (
//           <ListItem disablePadding>
//             <ListItemButton
//               selected={pathname === '/settings'}
//               onClick={() => router.push('/settings')}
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
//                 <SettingsIcon />
//               </ListItemIcon>
//               {drawerOpen && <ListItemText primary="Settings" />}
//             </ListItemButton>
//           </ListItem>
//         )}
//       </List>
//     </Box>
//   );

//   const container = window !== undefined ? () => window().document.body : undefined;

//   // -------------------------------MOBILE NAVBAR ------------------------------------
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
//         </BottomNavigation>
//       </Paper>
//     </>
//   );

//   // -------------------------------DESKTOP NAVBAR ------------------------------------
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
  CloudUpload as CloudUploadIcon,
  Settings as SettingsIcon,
} from '@mui/icons-material';
import { usePathname, useRouter } from 'next/navigation';
import { useNavbar } from '../contexts/NavbarContext'; // Correct import

const drawerWidth = 240;
const miniDrawerWidth = 60;

const defaultNavItems = [
  { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
  { text: 'Guests', icon: <PeopleIcon />, path: '/guest' },
  { text: 'Rooms', icon: <HotelIcon />, path: '/rooms' },
  { text: 'Transport', icon: <DirectionsCarIcon />, path: '/transport' },
];

interface Props {
  window?: () => Window;
}

export default function Navbar(props: Props) {
  const { window } = props;
  
  // 🎯 Get state and setters from the context!
  const { drawerOpen, setDrawerOpen, isMobile, setIsMobile } = useNavbar(); 

  const pathname = usePathname();
  const router = useRouter();

  const theme = useTheme();
  const isMobileQuery = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = React.useState(false);

  // Synchronize isMobile state with context
  React.useEffect(() => {
    setIsMobile(isMobileQuery);
  }, [isMobileQuery, setIsMobile]);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen); // for mobile
  };

  const handleDesktopDrawerToggle = () => {
    // 🎯 Use the setter from the context
    setDrawerOpen(!drawerOpen); 
  };

  if (pathname === '/') {
    return null;
  }

  const getNavItems = () => {
    return defaultNavItems;
  };

  const getCurrentNavValue = () => {
    const navItems = getNavItems();
    const currentItem = navItems.find(item => item.path === pathname);
    return currentItem ? pathname : navItems[0].path;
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
          onClick={handleDesktopDrawerToggle}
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
      </List>
    </Box>
  );

  const container = window !== undefined ? () => window().document.body : undefined;

  const mobileNavbar = (
    <>
      <style jsx global>{`
        body {
          padding-bottom: 64px;
        }
      `}</style>
      <Paper
        sx={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          boxShadow: '0 -1px 3px rgba(0,0,0,0.1)'
        }}
        elevation={3}
      >
        <BottomNavigation
          value={getCurrentNavValue()}
          onChange={handleNavChange}
          showLabels
          sx={{
            height: 64,
            '& .MuiBottomNavigationAction-root': {
              minWidth: 'auto',
              padding: '6px 12px',
              flex: 1,
              '&.Mui-selected': {
                color: '#1976d2',
              },
            },
            '& .MuiBottomNavigationAction-label': {
              fontSize: '0.75rem',
              lineHeight: 1.2,
              transition: 'none',
              '&.Mui-selected': {
                fontSize: '0.75rem',
              },
            },
          }}
        >
          {getNavItems().map((item) => (
            <BottomNavigationAction
              key={item.text}
              label={item.text}
              value={item.path}
              icon={item.icon}
            />
          ))}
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

  return isMobile ? mobileNavbar : desktopNavbar;
}