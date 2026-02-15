// import './globals.css';
// import { ReactNode } from 'react';
// import Navbar from '../components/navbar'; // Correct path to your Navbar component
// import { NavbarProvider } from '../contexts/NavbarContext';

// export const metadata = {
//   title: 'Your App Title',
//   description: 'Your app description',
// };

// export default function RootLayout({ children }: { children: ReactNode }) {
//   return (
//     <html lang="en">
//       <body>
//         <NavbarProvider>
//           <Navbar />
//           {children}
//         </NavbarProvider>
//       </body>
//     </html>
//   );
// }

import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

import './globals.css';
import { ReactNode } from 'react';
import Navbar from '../components/navbar'; // Correct path to your Navbar component
import { NavbarProvider } from '../contexts/NavbarContext';
import { SessionProvider } from 'next-auth/react';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../lib/auth'
import { Providers } from '../components/Providers'; 
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
// Import the new client component

import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
 
export const metadata = {
  title: 'Your App Title',
  description: 'Your app description',
};


export default async function RootLayout({ children }: { children: ReactNode }) {
  const session = await getServerSession(authOptions);
  return (
    <html lang="en">
      <body>
        <Providers session={session}>
          {children}
         </Providers>
      </body>
    </html>
  );
}