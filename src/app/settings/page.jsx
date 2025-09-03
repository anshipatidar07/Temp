import React from 'react';

// To use this component, you'll need to install lucide-react:
// npm install lucide-react
// Or use a CDN link for the icons if you prefer.
import {
  Pencil,
  Mail,
  MessageSquareText,
  Download,
  Trash2,
  ChevronRight,
} from 'lucide-react';

// --- Helper Components ---

// A wrapper for each section (e.g., Notifications, Data Management)
const SettingsSection = ({ title, children }) => (
  <div className="mb-8">
    {title && <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">{title}</h2>}
    <div className="bg-white rounded-lg">
      {children}
    </div>
  </div>
);

// A reusable component for each setting item/row
const SettingsItem = ({ icon, title, subtitle, hasArrow = false, isDestructive = false }) => {
  const IconComponent = icon;
  const itemColorClass = isDestructive ? 'text-red-500' : 'text-gray-600';
  const titleColorClass = isDestructive ? 'text-red-600' : 'text-gray-800';

  return (
    <div className="flex items-center p-4 border-b border-gray-100 last:border-b-0 cursor-pointer hover:bg-gray-50 transition-colors duration-150">
      <div className={`mr-4 ${itemColorClass}`}>
        <IconComponent size={20} />
      </div>
      <div className="flex-grow">
        <h3 className={`font-semibold text-sm ${titleColorClass}`}>{title}</h3>
        <p className="text-xs text-gray-500">{subtitle}</p>
      </div>
      {hasArrow && (
        <div className="text-gray-400">
          <ChevronRight size={16} />
        </div>
      )}
    </div>
  );
};


// --- Main Settings Page Component ---
const SettingsPage = () => {
  // Mock data for the settings items
  const eventDetails = [
    { icon: Pencil, title: 'Wedding Information', subtitle: 'Edit wedding information, dates/venues, and contact details' },
  ];

  const notifications = [
    { icon: Mail, title: 'Email Notifications', subtitle: 'Manage email notification preferences' },
    { icon: MessageSquareText, title: 'SMS Notifications', subtitle: 'Manage SMS notification preferences' },
    { icon: ({size}) => ( // Custom WhatsApp-like icon
        <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className="text-green-500">
            <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zM12.04 20.12c-1.54 0-3.04-.42-4.34-1.21l-.31-.18-3.24.85.87-3.17-.2-.33c-.87-1.44-1.34-3.14-1.34-4.88 0-4.52 3.69-8.21 8.21-8.21 2.22 0 4.28.87 5.8 2.4 1.52 1.52 2.4 3.58 2.4 5.81-.01 4.51-3.69 8.2-8.2 8.2z M17.43 14.4c-.22-.11-1.29-.64-1.49-.71-.2-.07-.35-.11-.49.11-.15.22-.56.71-.69.85-.13.15-.26.17-.48.06-.22-.11-1.03-.38-1.96-1.21-.72-.65-1.21-1.45-1.35-1.7s-.11-.22 0-.34c.1-.11.22-.28.33-.42.11-.15.15-.24.22-.4.07-.15.04-.28-.01-.39-.06-.11-.49-1.18-.68-1.61-.18-.44-.37-.38-.51-.38h-.47c-.15 0-.39.04-.59.22-.2.18-.76.74-.76 1.81s.78 2.1.89 2.24c.11.15 1.54 2.34 3.73 3.3 1.05.45 1.87.72 2.51.92.81.25 1.26.22 1.71.13.5-.1 1.29-.53 1.47-.95.18-.42.18-.78.13-.85-.05-.07-.18-.11-.39-.22z" />
        </svg>
    ), title: 'WhatsApp Notifications', subtitle: 'Manage WhatsApp notification preferences' },
  ];

  const dataManagement = [
    { icon: Download, title: 'Export Data', subtitle: 'Export all event data for your records' },
  ];

  const dangerZone = [
    { icon: Trash2, title: 'Delete Event', subtitle: 'Permanently delete this event and all associated data', hasArrow: true, isDestructive: true },
  ];

  return (
    <div className="flex-grow bg-gray-100/50 p-4 md:p-8 w-full">
      <header className="mb-6 md:mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
      </header>

      <main>
        <SettingsSection title="Event Details">
          {eventDetails.map((item, index) => <SettingsItem key={index} {...item} />)}
        </SettingsSection>

        <SettingsSection title="Notifications">
          {notifications.map((item, index) => <SettingsItem key={index} {...item} />)}
        </SettingsSection>

        <SettingsSection title="Data Management">
          {dataManagement.map((item, index) => <SettingsItem key={index} {...item} />)}
        </SettingsSection>
        
        {/* This section doesn't have a title, so we just render the item directly */}
        <div className="bg-white rounded-lg">
             {dangerZone.map((item, index) => <SettingsItem key={index} {...item} />)}
        </div>
      </main>
    </div>
  );
};


// --- App Component Wrapper ---
// This brings the Sidebar and SettingsPage together
export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <SettingsPage />
    </div>
  );
}


