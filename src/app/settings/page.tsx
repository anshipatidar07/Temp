
// "use client"
// import React, { useState, useCallback, FC } from 'react';
// import {
//   Pencil,
//   Mail,
//   MessageSquareText,
//   Download,
//   Trash2,
//   ChevronRight,
//   ChevronLeft,
//   LucideProps,
//   MessageSquareTextIcon,
//   MailIcon,
//   Trash2Icon,
//   DownloadIcon,
//   PencilIcon
// } from 'lucide-react';
// import { useRouter } from 'next/navigation';
// import { RootState, AppDispatch } from "../../lib/store";
// import { useDispatch, useSelector } from 'react-redux';

// // 1. Define an interface for the settings item data
// interface SettingsItemData {
//   icon: FC<LucideProps>;
//   title: string;
//   subtitle: string;
//   path: string;
//   section: string;
//   isDestructive?: boolean;
// }

// // 2. Define props for the SettingsItem component
// interface SettingsItemProps extends SettingsItemData {
//   action: (title: string, path: string) => void;
// }

// // 3. Define props for the SettingsSection component
// interface SettingsSectionProps {
//   title?: string;
//   children: React.ReactNode;
// }

// // 4. Define props for the main App component
 

// // 5. The root component that manages state and renders the page content.
// const App: FC = () => {
//   const router = useRouter();
//   const [currentPage, setCurrentPage] = useState<string>('/settings');
//   const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
//   const [itemToDelete, setItemToDelete] = useState<{ title: string; path: string } | null>(null);
//   const { selectedEvent } = useSelector((state: RootState) => state.event);
//   const EventID = selectedEvent?.id;

//   const handleAction = useCallback((title: string, path: string) => {
//     if (path === '/event/delete') {
//       setShowDeleteModal(true);
//       setItemToDelete({ title, path });
//     } else {
//       router.push(path);
//       setCurrentPage(path);
//     }
//   }, [router]);

//   // --- Helper Components with typed props ---

//   // A reusable component for each setting item/row
//   const SettingsItem: FC<SettingsItemProps> = ({ icon: IconComponent, title, subtitle, isDestructive = false, action, path }) => {
//     const itemColorClass = isDestructive ? 'text-red-500' : 'text-gray-600';
//     const titleColorClass = isDestructive ? 'text-red-600' : 'text-gray-800';

//     return (
//       <button
//         className="flex items-center w-full text-left p-4 md:p-5 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors duration-150 group"
//         onClick={() => action(title, path)}
//         aria-label={`Go to ${title} settings`}
//       >
//         <div className={`mr-4 ${itemColorClass} flex-shrink-0`}>
//           <IconComponent size={20} />
//         </div>
//         <div className="flex-grow">
//           <h3 className={`font-medium text-sm md:text-base ${titleColorClass}`}>{title}</h3>
//           <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>
//         </div>
//       </button>
//     );
//   };

//   // A wrapper for each section
//   const SettingsSection: FC<SettingsSectionProps> = ({ title, children }) => (
//     <div className="mb-6 md:mb-8">
//       {title && <h2 className="text-xs font-bold text-gray-600 uppercase tracking-widest mb-2 mt-4 px-2">{title}</h2>}
//       <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
//         {React.Children.map(children, child =>
//           // Type-check to ensure we're only cloning valid React elements
//           React.isValidElement<SettingsItemProps>(child) ?
//             React.cloneElement(child, { action: handleAction }) :
//             child
//         )}
//       </div>
//     </div>
//   );

//   // --- Data Mapping with explicit types ---
//   const whatsappIcon: FC<LucideProps> = ({ size }) => (
//     <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className="text-green-500">
//       <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zM12.04 20.12c-1.54 0-3.04-.42-4.34-1.21l-.31-.18-3.24.85.87-3.17-.2-.33c-.87-1.44-1.34-3.14-1.34-4.88 0-4.52 3.69-8.21 8.21-8.21 2.22 0 4.28.87 5.8 2.4 1.52 1.52 2.4 3.58 2.4 5.81-.01 4.51-3.69 8.2-8.2 8.2z M17.43 14.4c-.22-.11-1.29-.64-1.49-.71-.2-.07-.35-.11-.49.11-.15.22-.56.71-.69.85-.13.15-.26.17-.48.06-.22-.11-1.03-.38-1.96-1.21-.72-.65-1.21-1.45-1.35-1.7s-.11-.22 0-.34c.1-.11.22-.28.33-.42.11-.15.15-.24.22-.4.07-.15.04-.28-.01-.39-.06-.11-.49-1.18-.68-1.61-.18-.44-.37-.38-.51-.38h-.47c-.15 0-.39.04-.59.22-.2.18-.76.74-.76 1.81s.78 2.1.89 2.24c.11.15 1.54 2.34 3.73 3.3 1.05.45 1.87.72 2.51.92.81.25 1.26.22 1.71.13.5-.1 1.29-.53 1.47-.95.18-.42.18-.78.13-.85-.05-.07-.18-.11-.39-.22z" />
//     </svg>
//   );

//   const allSettingsItems: SettingsItemData[] = [
//     { icon: Pencil, title: 'Wedding Information', subtitle: 'Edit wedding information, dates/venues, and contact details', path: '/event/edit', section: 'Event Details' },
//     { icon: Mail, title: 'Email Notifications', subtitle: 'Manage email notification preferences', path: '/settings/notifications/email', section: 'Notifications' },
//     { icon: MessageSquareText, title: 'SMS Notifications', subtitle: 'Manage SMS notification preferences', path: '/settings/notifications/sms', section: 'Notifications' },
//     { icon: whatsappIcon, title: 'WhatsApp Notifications', subtitle: 'Manage WhatsApp notification preferences', path: '/settings/notifications/whatsapp', section: 'Notifications' },
//     { icon: Download, title: 'Export Data', subtitle: 'Export all event data for your records', path: '/reports', section: 'Data Management' },
//     { icon: Trash2, title: 'Delete Event', subtitle: 'Permanently delete this event and all associated data', isDestructive: true, path: '/event/delete', section: 'Danger Zone' },
//   ];

//   const filterItems = (section: string) => allSettingsItems.filter(item => item.section === section);

//   const confirmDelete = async () => {
//     if (itemToDelete && itemToDelete.path === '/event/delete') {
//       console.log("The delete url is: ", EventID);
//       try {
//         const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/events/delete/${EventID}`, {
//           method: 'DELETE',
//           headers: {
//             'Content-Type': 'application/json',
//           },
//         });

//         if (response.ok) {
//           console.log("Event deleted successfully!");
//           setShowDeleteModal(false);
//           router.push('/event-selection');
//         } else {
//           console.error("Failed to delete event:", response.statusText);
//         }
//       } catch (error) {
//         console.error("Error during event deletion:", error);
//       }
//     }
//     setShowDeleteModal(false);
//     setItemToDelete(null);
//   };

//   const renderView = () => {
//     if (currentPage === '/settings') {
//       return (
//         <main>
//           <SettingsSection title="Event Details">
//             {filterItems('Event Details').map((item, index) => (
//                <SettingsItem key={index} {...item} action={handleAction} />
//             ))}
//           </SettingsSection>
//           <SettingsSection title="Notifications">
//             {filterItems('Notifications').map((item, index) => (
//               <SettingsItem key={index} {...item} action={handleAction} />
//             ))}
//           </SettingsSection>
//           <SettingsSection title="Data Management">
//             {filterItems('Data Management').map((item, index) => (
//                <SettingsItem key={index} {...item} action={handleAction} />
//             ))}
//           </SettingsSection>
//           <SettingsSection>
//             {filterItems('Danger Zone').map((item, index) => (
//               <SettingsItem key={index} {...item} action={handleAction} />
//             ))}
//           </SettingsSection>
//           {showDeleteModal && (
//             <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//               <div className="bg-white rounded-lg shadow-xl p-6 max-w-sm w-full">
//                 <h3 className="text-xl font-bold text-gray-900 mb-4">Confirm Deletion</h3>
//                 <p className="text-gray-700 mb-6">Are you sure you want to permanently delete this event and all associated data? This action cannot be undone.</p>
//                 <div className="flex justify-end space-x-3">
//                   <button
//                     onClick={() => setShowDeleteModal(false)}
//                     className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
//                   >
//                     No, Go Back
//                   </button>
//                   <button
//                     onClick={confirmDelete}
//                     className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
//                   >
//                     Yes, Delete Event
//                   </button>
//                 </div>
//               </div>
//             </div>
//           )}
//         </main>
//       );
//     } else {
//       const item = allSettingsItems.find(i => i.path === currentPage);
//       const title = item ? item.title : 'Page Not Found';

//       // return (
//       //   <main className="p-4 md:p-8">
//       //     <button
//       //       onClick={() => router.push('/settings')}
//       //       className="text-blue-600 hover:text-blue-800 mb-4 flex items-center"
//       //     >
//       //       <ChevronLeft size={18} className="mr-1" /> Back to Settings
//       //     </button>
//       //     <h1 className="text-2xl font-semibold text-gray-800 mb-6">{title}</h1>
//       //     <p className="text-gray-600">
//       //       {currentPage === '/event/edit' && 'Edit your wedding information here.'}
//       //       {currentPage === '/settings/notifications/email' && 'Manage your email notification preferences.'}
//       //       {currentPage === '/settings/notifications/sms' && 'Manage your SMS notification preferences.'}
//       //       {currentPage === '/settings/notifications/whatsapp' && 'Manage your WhatsApp notification preferences.'}
//       //       {currentPage === '/reports' && 'Export your event data here.'}
//       //     </p>
//       //   </main>
//       // );
//     }
//   };

//   return (
//       <div className="content-container">    

    
//     <div className="min-h-screen bg-gray-50 font-sans antialiased">
//       <div className="max-w-4xl mx-auto p-4 md:p-8 w-full">
//         <header className="mb-6 md:mb-10 pt-4">
//           {currentPage === '/settings' && (
//             <h1 className="text-3xl font-extrabold text-gray-800">Settings</h1>
//           )}
//         </header>
//         {renderView()}
//       </div>
//     </div>
//     </div>
//   );
// };

// export default App;

"use client";
import React, { useState, useCallback, FC } from 'react';
import {
  Pencil,
  Mail,
  MessageSquareText,
  Download,
  Trash2,
  ChevronLeft,
  LucideProps,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { RootState } from "../../lib/store";
import { useSelector } from 'react-redux';

interface SettingsItemData {
  icon: FC<LucideProps>;
  title: string;
  subtitle: string;
  path: string;
  section: string;
  isDestructive?: boolean;
}

interface SettingsItemProps extends SettingsItemData {
  action: (title: string, path: string) => void;
}

const SettingsPage: FC = () => {
  const router = useRouter();
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  const [itemToDelete, setItemToDelete] = useState<{ title: string; path: string } | null>(null);
  const { selectedEvent } = useSelector((state: RootState) => state.event);
  const EventID = selectedEvent?.id;

  const handleAction = useCallback((title: string, path: string) => {
    if (path === '/event/delete') {
      setShowDeleteModal(true);
      setItemToDelete({ title, path });
    } else {
      router.push(path);
    }
  }, [router]);

  // --- Styled Sub-Components ---

  const SettingsItem: FC<SettingsItemProps> = ({ icon: IconComponent, title, subtitle, isDestructive = false, action, path }) => {
    return (
      <button
        className="flex items-center w-full text-left p-5 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-all duration-200 group"
        onClick={() => action(title, path)}
      >
        {/* Circular Icon Motif - Matches Dashboard Quick Actions */}
        <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 flex-shrink-0 transition-colors ${
          isDestructive ? 'bg-red-50 text-red-500' : 'bg-pink-500 text-white'
        }`}>
          <IconComponent size={20} />
        </div>
        <div className="flex-grow">
          <h3 className={`font-bold text-sm md:text-base ${isDestructive ? 'text-red-600' : 'text-gray-800'}`}>
            {title}
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>
        </div>
        <div className="text-gray-300 group-hover:text-gray-400 transition-colors">
          <ChevronLeft size={20} className="rotate-180" />
        </div>
      </button>
    );
  };

  const SettingsSection: FC<{ title?: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="mb-8">
      {title && <h2 className="text-xl font-bold text-gray-800 mb-4 px-1">{title}</h2>}
      <div className="bg-white rounded-lg shadow-sm border border-transparent overflow-hidden">
        {children}
      </div>
    </div>
  );

  const whatsappIcon: FC<LucideProps> = ({ size }) => (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zM12.04 20.12c-1.54 0-3.04-.42-4.34-1.21l-.31-.18-3.24.85.87-3.17-.2-.33c-.87-1.44-1.34-3.14-1.34-4.88 0-4.52 3.69-8.21 8.21-8.21 2.22 0 4.28.87 5.8 2.4 1.52 1.52 2.4 3.58 2.4 5.81-.01 4.51-3.69 8.2-8.2 8.2z" />
    </svg>
  );

  const allSettingsItems: SettingsItemData[] = [
    { icon: Pencil, title: 'Wedding Information', subtitle: 'Edit wedding information, dates/venues, and contact details', path: '/event/edit', section: 'Event Details' },
    { icon: Mail, title: 'Email Notifications', subtitle: 'Manage email notification preferences', path: '/settings/notifications/email', section: 'Notifications' },
    { icon: MessageSquareText, title: 'SMS Notifications', subtitle: 'Manage SMS notification preferences', path: '/settings/notifications/sms', section: 'Notifications' },
    { icon: whatsappIcon, title: 'WhatsApp Notifications', subtitle: 'Manage WhatsApp notification preferences', path: '/settings/notifications/whatsapp', section: 'Notifications' },
    { icon: Download, title: 'Export Data', subtitle: 'Export all event data for your records', path: '/reports', section: 'Data Management' },
    { icon: Trash2, title: 'Delete Event', subtitle: 'Permanently delete this event and all associated data', isDestructive: true, path: '/event/delete', section: 'Danger Zone' },
  ];

  const filterItems = (section: string) => allSettingsItems.filter(item => item.section === section);

  return (
    <div 
      className="p-6 bg-gray-50 min-h-screen font-sans antialiased"
      style={{ marginLeft: "var(--drawer-width, 240px)" }} // Consistent with Dashboard
    >
      <div className="max-w-4xl">
        {/* Header - Matches Dashboard Styling */}
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Settings</h1>
          <p className="text-gray-500 text-sm">
            Manage your account preferences and event configurations
          </p>
        </header>

        <main>
          <SettingsSection title="Event Details">
            {filterItems('Event Details').map((item, i) => (
              <SettingsItem key={i} {...item} action={handleAction} />
            ))}
          </SettingsSection>

          <SettingsSection title="Notifications">
            {filterItems('Notifications').map((item, i) => (
              <SettingsItem key={i} {...item} action={handleAction} />
            ))}
          </SettingsSection>

          <SettingsSection title="Data Management">
            {filterItems('Data Management').map((item, i) => (
              <SettingsItem key={i} {...item} action={handleAction} />
            ))}
          </SettingsSection>

          <SettingsSection title="Danger Zone">
            {filterItems('Danger Zone').map((item, i) => (
              <SettingsItem key={i} {...item} action={handleAction} />
            ))}
          </SettingsSection>
        </main>
      </div>

      {/* Delete Modal Styling Updated to match Dashboard clean look */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl p-8 max-w-sm w-full">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Confirm Deletion</h3>
            <p className="text-gray-500 text-sm mb-6 leading-relaxed">
              Are you sure you want to permanently delete this event? This action cannot be undone and all associated data will be lost.
            </p>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="w-full py-3 text-sm font-bold text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition"
              >
                No, Go Back
              </button>
              <button
                onClick={() => {/* logic */}}
                className="w-full py-3 text-sm font-bold text-white bg-red-600 rounded-full hover:bg-red-700 transition"
              >
                Yes, Delete Event
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsPage;