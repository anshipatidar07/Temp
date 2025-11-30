import React from 'react';
import { Box, Skeleton, Paper, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';

const drawerWidth = 240;

export default function NavbarSkeleton() {
  return (
    <>
      {/* --- DESKTOP SKELETON (Sidebar) --- */}
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' }, // Hide on mobile, show on desktop
          width: drawerWidth,
          flexShrink: 0,
          borderRight: '1px solid #e0e0e0',
          height: '100vh',
          flexDirection: 'column',
          p: 2,
        }}
      >
        {/* Header / Event Name Skeleton */}
        <Box sx={{ mb: 4, mt: 1, pl: 1 }}>
          <Skeleton variant="text" width="60%" height={32} />
          <Skeleton variant="text" width="40%" height={20} />
        </Box>

        {/* Nav Items Skeleton */}
        <List>
          {[1, 2, 3, 4, 5].map((item) => (
            <ListItem key={item} disablePadding sx={{ mb: 2 }}>
              <ListItemIcon sx={{ minWidth: 40 }}>
                <Skeleton variant="circular" width={24} height={24} />
              </ListItemIcon>
              <ListItemText>
                <Skeleton variant="text" width="80%" />
              </ListItemText>
            </ListItem>
          ))}
        </List>

        {/* Bottom Settings/Logout Skeleton */}
        <Box sx={{ mt: 'auto' }}>
           <Skeleton variant="rectangular" height={48} sx={{ borderRadius: 1, mb: 1 }} />
           <Skeleton variant="rectangular" height={48} sx={{ borderRadius: 1 }} />
        </Box>
      </Box>

      {/* --- MOBILE SKELETON (Bottom Bar) --- */}
      <Paper
        sx={{
          display: { xs: 'block', md: 'none' }, // Show on mobile, hide on desktop
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          height: 64,
          borderTop: '1px solid #e0e0e0'
        }}
        elevation={3}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', height: '100%' }}>
          {[1, 2, 3, 4].map((item) => (
             <Box key={item} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Skeleton variant="rectangular" width={24} height={24} sx={{ mb: 0.5 }} />
                <Skeleton variant="text" width={40} height={10} />
             </Box>
          ))}
        </Box>
      </Paper>
    </>
  );
}