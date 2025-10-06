// Wraps around your app (or part of it).
// "Provides" some data or functionality to all its child components, without having to pass props manually everywhere.
"use client";
 import { ReactNode } from 'react';
import { SessionProvider } from 'next-auth/react';
import { StoreProvider } from '../lib/StoreProvider'; // We will create this file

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
      <SessionProvider session={session}>  {/*  Provides auth session (user info) */}
        <StoreProvider session={session}> {/* Provides Redux store (global state) */}
      <Navbar />
          {children}
        </StoreProvider>
      </SessionProvider>
    </NavbarProvider>
  );
}