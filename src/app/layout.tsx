import './globals.css';
import { ReactNode } from 'react';
import Navbar from '../components/navbar'; // Correct path to your Navbar component
import { NavbarProvider } from '../contexts/NavbarContext';

export const metadata = {
  title: 'Your App Title',
  description: 'Your app description',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <NavbarProvider>
          <Navbar />
          {children}
        </NavbarProvider>
      </body>
    </html>
  );
}