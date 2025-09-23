// wedworks-fe/src/components/Providers.tsx
"use client";

import { ReactNode } from 'react';
import { SessionProvider } from 'next-auth/react';
import type { Session } from "next-auth";
import Navbar from './navbar';
import { NavbarProvider } from '../contexts/NavbarContext';

interface ProvidersProps {
  children: ReactNode;
  session: Session | null; // You can define a more specific type for `session` if available
}

export function Providers({ children, session }: ProvidersProps) {
  return (
    <NavbarProvider>
      <Navbar />
      <SessionProvider session={session}>
        {children}
      </SessionProvider>
    </NavbarProvider>
  );
}