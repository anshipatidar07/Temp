"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useTheme, useMediaQuery } from '@mui/material';


interface NavbarContextType {
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  isMobile: boolean;
  setIsMobile: (mobile: boolean) => void;
}

const NavbarContext = createContext<NavbarContextType | undefined>(undefined);

export const useNavbar = () => {
  const context = useContext(NavbarContext);
  if (context === undefined) {
    throw new Error('useNavbar must be used within a NavbarProvider');
  }
  return context;
};

interface NavbarProviderProps {
  children: React.ReactNode;
}

export const NavbarProvider: React.FC<NavbarProviderProps> = ({ children }) => {
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  // Update CSS custom properties when drawer state changes
  useEffect(() => {
    const drawerWidth = 240;
    const miniDrawerWidth = 60;
    
    // document.documentElement.style.setProperty(
    //   '--drawer-width', 
    //   drawerOpen ? `${drawerWidth}px` : `${miniDrawerWidth}px`
    // );
    
    // document.documentElement.style.setProperty(
    //   '--drawer-open', 
    //   drawerOpen ? '1' : '0'
    // );
     const width = drawerOpen ? drawerWidth : miniDrawerWidth;

  document.documentElement.style.setProperty('--drawer-width', `${width}px`);

  // We can also set a margin property for the content here
  document.documentElement.style.setProperty('--content-margin-left', `${width}px`);
  }, [drawerOpen]);

  return (
    <NavbarContext.Provider value={{
      drawerOpen,
      setDrawerOpen,
      isMobile,
      setIsMobile
    }}>
      {children}
    </NavbarContext.Provider>
  );
};

