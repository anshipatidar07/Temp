// "use client"; // only if you're using Next.js App Router

// import React, { useState } from "react";
// import { usePathname } from "next/navigation"; // <-- import Next.js hook
// import {
//   Menu,
//   X,
//   Home,
//   Calendar,
//   Users,
//   Building2,
//   FileText,
//   Bell,
//   User,
//   Settings,
//   LogOut,
// } from "lucide-react";

// interface NavItem {
//   label: string;
//   icon: React.ElementType;
//   href: string;
// }

// const EventlyNavbar = () => {
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const [showProfileMenu, setShowProfileMenu] = useState(false);

//   const pathname = usePathname(); // <-- get current route

//   const navItems: NavItem[] = [
//     { label: "Dashboard", icon: Home, href: "/superAdmin/dashboard" },
//     { label: "Events", icon: Calendar, href: "/superAdmin/eventlist" },
//     { label: "Clients", icon: Users, href: "/superAdmin/userList" },
//     { label: "Resorts", icon: Building2, href: "/superAdmin/resort/display" },
//     // { label: "Reports", icon: FileText, href: "/reports" },
//   ];

//   const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
//   const toggleProfileMenu = () => setShowProfileMenu(!showProfileMenu);

//   return (
//     <>
//       <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
//         <div className="max-w-full px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between items-center h-16">
//             {/* Left Section */}
//             <div className="flex items-center">
//               <button
//                 onClick={toggleMobileMenu}
//                 className="lg:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
//               >
//                 {isMobileMenuOpen ? (
//                   <X className="w-6 h-6" />
//                 ) : (
//                   <Menu className="w-6 h-6" />
//                 )}
//               </button>
//               <div className="flex items-center ml-2 lg:ml-0">
//                 <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
//                   <Calendar className="w-5 h-5 text-white" />
//                 </div>
//                 <span className="ml-3 text-xl font-bold text-gray-900">
//                   WedWorks
//                 </span>
//               </div>
//             </div>

//             {/* Center Section */}
//             <div className="hidden lg:flex items-center space-x-8">
//               {navItems.map((item) => {
//                 const IconComponent = item.icon;
//                 const isActive = pathname === item.href; // <-- check active link
//                 return (
//                   <a
//                     key={item.label}
//                     href={item.href}
//                     className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
//                       isActive
//                         ? "text-blue-600 bg-blue-50"
//                         : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
//                     }`}
//                   >
//                     <IconComponent className="w-4 h-4 mr-2" />
//                     {item.label}
//                   </a>
//                 );
//               })}
//             </div>

//             {/* Right Section */}
//             <div className="flex items-center space-x-4">
//               <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors relative">
//                 <Bell className="w-5 h-5" />
//                 <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
//               </button>
//               <div className="relative">
//                 <button
//                   onClick={toggleProfileMenu}
//                   className="flex items-center space-x-3 p-1 rounded-lg hover:bg-gray-50 transition-colors"
//                 >
//                   <div className="w-8 h-8 bg-orange-400 rounded-full flex items-center justify-center">
//                     <span className="text-white font-medium text-sm">A</span>
//                   </div>
//                 </button>
//                 {showProfileMenu && (
//                   <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
//                     {/* Profile dropdown */}
//                     <div className="px-4 py-2 border-b border-gray-100">
//                       <p className="text-sm font-medium text-gray-900">
//                         Anna Johnson
//                       </p>
//                       <p className="text-xs text-gray-500">anna@evently.com</p>
//                     </div>
//                     <a
//                       href="/profile"
//                       className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
//                     >
//                       <User className="w-4 h-4 mr-3" />
//                       Profile
//                     </a>
//                     <a
//                       href="/settings"
//                       className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
//                     >
//                       <Settings className="w-4 h-4 mr-3" />
//                       Settings
//                     </a>
//                     <div className="border-t border-gray-100 mt-2">
//                       <button className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
//                         <LogOut className="w-4 h-4 mr-3" />
//                         Sign out
//                       </button>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Mobile menu */}
//         {isMobileMenuOpen && (
//           <div className="lg:hidden bg-white border-t border-gray-200">
//             <div className="px-4 py-4 space-y-2">
//               {navItems.map((item) => {
//                 const IconComponent = item.icon;
//                 const isActive = pathname === item.href; // <-- check here too
//                 return (
//                   <a
//                     key={item.label}
//                     href={item.href}
//                     className={`flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
//                       isActive
//                         ? "text-blue-600 bg-blue-50"
//                         : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
//                     }`}
//                     onClick={() => setIsMobileMenuOpen(false)}
//                   >
//                     <IconComponent className="w-5 h-5 mr-3" />
//                     {item.label}
//                   </a>
//                 );
//               })}
//             </div>
//           </div>
//         )}
//       </nav>

//       {/* Overlays */}
//       {isMobileMenuOpen && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-25 z-40 lg:hidden"
//           onClick={() => setIsMobileMenuOpen(false)}
//         />
//       )}
//       {showProfileMenu && (
//         <div
//           className="fixed inset-0 z-40"
//           onClick={() => setShowProfileMenu(false)}
//         />
//       )}
//     </>
//   );
// };

// export default EventlyNavbar;
// "use client"; 

// import React, { useState } from "react";
// import { usePathname, useRouter } from "next/navigation";
// import { signOut } from "next-auth/react";
// import {
//   Menu,
//   X,
//   Home,
//   Calendar,
//   Users,
//   Building2,
//   Bell,
//   User,
//   Settings,
//   LogOut,
// } from "lucide-react";

// interface NavItem {
//   label: string;
//   icon: React.ElementType;
//   href: string;
// }

// const EventlyNavbar = () => {
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const [showProfileMenu, setShowProfileMenu] = useState(false);

//   const pathname = usePathname();
//   const router = useRouter();

//   const navItems: NavItem[] = [
//     { label: "Dashboard", icon: Home, href: "/superAdmin/dashboard" },
//     { label: "Events", icon: Calendar, href: "/superAdmin/eventlist" },
//     { label: "Clients", icon: Users, href: "/superAdmin/userList" },
//     { label: "Resorts", icon: Building2, href: "/superAdmin/resort/display" },
//   ];

//   const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
//   const toggleProfileMenu = () => setShowProfileMenu(!showProfileMenu);

//   const handleSignOut = async () => {
//     setShowProfileMenu(false);
//     await signOut({
//       callbackUrl: "/home", // change if needed
//     });
//   };

//   return (
//     <>
//       <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
//         <div className="max-w-full px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between items-center h-16">
//             {/* Left */}
//             <div className="flex items-center">
//               <button
//                 onClick={toggleMobileMenu}
//                 className="lg:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
//               >
//                 {isMobileMenuOpen ? (
//                   <X className="w-6 h-6" />
//                 ) : (
//                   <Menu className="w-6 h-6" />
//                 )}
//               </button>

//               <div className="flex items-center ml-2 lg:ml-0">
//                 <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
//                   <Calendar className="w-5 h-5 text-white" />
//                 </div>
//                 <span className="ml-3 text-xl font-bold text-gray-900">
//                   WedWorks
//                 </span>
//               </div>
//             </div>

//             {/* Center */}
//             <div className="hidden lg:flex items-center space-x-8">
//               {navItems.map((item) => {
//                 const Icon = item.icon;
//                 const isActive = pathname === item.href;
//                 return (
//                   <a
//                     key={item.label}
//                     href={item.href}
//                     className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium ${
//                       isActive
//                         ? "text-blue-600 bg-blue-50"
//                         : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
//                     }`}
//                   >
//                     <Icon className="w-4 h-4 mr-2" />
//                     {item.label}
//                   </a>
//                 );
//               })}
//             </div>

//             {/* Right */}
//             <div className="flex items-center space-x-4">
//               <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg relative">
//                 <Bell className="w-5 h-5" />
//                 <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
//               </button>

//               <div className="relative">
//                 <button
//                   onClick={toggleProfileMenu}
//                   className="flex items-center space-x-3 p-1 rounded-lg hover:bg-gray-50"
//                 >
//                   <div className="w-8 h-8 bg-orange-400 rounded-full flex items-center justify-center">
//                     <span className="text-white font-medium text-sm">A</span>
//                   </div>
//                 </button>

//                 {showProfileMenu && (
//                   <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border py-2 z-50">
//                     <div className="px-4 py-2 border-b">
//                       <p className="text-sm font-medium">Anna Johnson</p>
//                       <p className="text-xs text-gray-500">
//                         anna@evently.com
//                       </p>
//                     </div>

//                     <a
//                       href="/profile"
//                       className="flex items-center px-4 py-2 text-sm hover:bg-gray-50"
//                     >
//                       <User className="w-4 h-4 mr-3" />
//                       Profile
//                     </a>

//                     <a
//                       href="/settings"
//                       className="flex items-center px-4 py-2 text-sm hover:bg-gray-50"
//                     >
//                       <Settings className="w-4 h-4 mr-3" />
//                       Settings
//                     </a>

//                     <div className="border-t mt-2">
//                       <button
//                         onClick={handleSignOut}
//                         className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
//                       >
//                         <LogOut className="w-4 h-4 mr-3" />
//                         Sign out
//                       </button>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Mobile menu */}
//         {isMobileMenuOpen && (
//           <div className="lg:hidden bg-white border-t">
//             <div className="px-4 py-4 space-y-2">
//               {navItems.map((item) => {
//                 const Icon = item.icon;
//                 const isActive = pathname === item.href;
//                 return (
//                   <a
//                     key={item.label}
//                     href={item.href}
//                     onClick={() => setIsMobileMenuOpen(false)}
//                     className={`flex items-center px-4 py-3 rounded-lg ${
//                       isActive
//                         ? "text-blue-600 bg-blue-50"
//                         : "text-gray-600 hover:bg-gray-50"
//                     }`}
//                   >
//                     <Icon className="w-5 h-5 mr-3" />
//                     {item.label}
//                   </a>
//                 );
//               })}
//             </div>
//           </div>
//         )}
//       </nav>

//       {/* Overlays */}
//       {isMobileMenuOpen && (
//         <div
//           className="fixed inset-0 bg-black/25 z-40 lg:hidden"
//           onClick={() => setIsMobileMenuOpen(false)}
//         />
//       )}
//       {showProfileMenu && (
//         <div
//           className="fixed inset-0 z-40"
//           onClick={() => setShowProfileMenu(false)}
//         />
//       )}
//     </>
//   );
// };

// export default EventlyNavbar;

"use client"; 

import React, { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { signOut, useSession } from "next-auth/react"; // Added useSession
import {
  Menu,
  X,
  Home,
  Calendar,
  Users,
  Building2,
  Bell,
  User,
  Settings,
  LogOut,
} from "lucide-react";

interface NavItem {
  label: string;
  icon: React.ElementType;
  href: string;
}

const EventlyNavbar = () => {
  const { data: session } = useSession(); // Get session data
  const isSuperAdmin = session?.user?.isSuperAdmin;

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const pathname = usePathname();
  const router = useRouter();

  const navItems: NavItem[] = [
    { label: "Dashboard", icon: Home, href: "/superAdmin/dashboard" },
    { label: "Events", icon: Calendar, href: "/superAdmin/eventlist" },
    { label: "Clients", icon: Users, href: "/superAdmin/userList" },
    { label: "Resorts", icon: Building2, href: "/superAdmin/resort/display" },
  ];

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const toggleProfileMenu = () => setShowProfileMenu(!showProfileMenu);

  const handleSignOut = async () => {
    setShowProfileMenu(false);
    await signOut({ callbackUrl: "/home" });
  };

  // Optional: Don't render anything if not super admin (double protection)
  // if (!isSuperAdmin) return null; 

  return (
    <>
      <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-full px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Left */}
            <div className="flex items-center">
              <button
                onClick={toggleMobileMenu}
                className="lg:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>

              <div className="flex items-center ml-2 lg:ml-0">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-white" />
                </div>
                <span className="ml-3 text-xl font-bold text-gray-900">WedWorks</span>
              </div>
            </div>

            {/* Center - ONLY RENDER IF SUPER ADMIN */}
            <div className="hidden lg:flex items-center space-x-8">
              {isSuperAdmin && navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium ${
                      isActive
                        ? "text-blue-600 bg-blue-50"
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                    }`}
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    {item.label}
                  </a>
                );
              })}
            </div>

            {/* Right */}
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg relative">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              </button>

              <div className="relative">
                <button
                  onClick={toggleProfileMenu}
                  className="flex items-center space-x-3 p-1 rounded-lg hover:bg-gray-50"
                >
                  <div className="w-8 h-8 bg-orange-400 rounded-full flex items-center justify-center">
                    <span className="text-white font-medium text-sm">
                      {session?.user?.name?.charAt(0) || "A"}
                    </span>
                  </div>
                </button>

                {showProfileMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border py-2 z-50">
                    <div className="px-4 py-2 border-b">
                      <p className="text-sm font-medium">{session?.user?.name || "User"}</p>
                      <p className="text-xs text-gray-500">{session?.user?.email}</p>
                      {isSuperAdmin && <p className="text-xs text-blue-600 font-bold mt-1">Super Admin</p>}
                    </div>

                    <a href="/profile" className="flex items-center px-4 py-2 text-sm hover:bg-gray-50">
                      <User className="w-4 h-4 mr-3" /> Profile
                    </a>
                    <a href="/settings" className="flex items-center px-4 py-2 text-sm hover:bg-gray-50">
                      <Settings className="w-4 h-4 mr-3" /> Settings
                    </a>
                    <div className="border-t mt-2">
                      <button
                        onClick={handleSignOut}
                        className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                      >
                        <LogOut className="w-4 h-4 mr-3" /> Sign out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile menu - ONLY RENDER IF SUPER ADMIN */}
        {isMobileMenuOpen && isSuperAdmin && (
          <div className="lg:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center px-4 py-3 rounded-lg ${
                      isActive ? "text-blue-600 bg-blue-50" : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    <Icon className="w-5 h-5 mr-3" />
                    {item.label}
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </nav>

      {/* Overlays */}
      {(isMobileMenuOpen || showProfileMenu) && (
        <div
          className="fixed inset-0 bg-black/25 z-40" // Simplified overlay
          onClick={() => {
            setIsMobileMenuOpen(false);
            setShowProfileMenu(false);
          }}
        />
      )}
    </>
  );
};

export default EventlyNavbar;