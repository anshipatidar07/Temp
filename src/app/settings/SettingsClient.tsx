// // "use client";

// // import React, { useState, useCallback, FC } from "react";
// // import {
// //   Pencil,
// //   Mail,
// //   MessageSquareText,
// //   Download,
// //   Trash2,
// //   ChevronLeft,
// //   LucideProps,
// // } from "lucide-react";
// // import { useRouter } from "next/navigation";
// // import { useSelector } from "react-redux";
// // import { RootState } from "@/lib/store";

// // // ---------------- TYPES ----------------

// // interface SettingsItemData {
// //   icon: FC<LucideProps>;
// //   title: string;
// //   subtitle: string;
// //   path: string;
// //   section: string;
// //   isDestructive?: boolean;
// // }

// // interface SettingsItemProps extends SettingsItemData {
// //   action: (title: string, path: string) => void;
// // }

// // // ---------------- COMPONENT ----------------

// // const SettingsClient: FC = () => {
// //   const router = useRouter();
// //   const [showDeleteModal, setShowDeleteModal] = useState(false);
// //   const [itemToDelete, setItemToDelete] =
// //     useState<{ title: string; path: string } | null>(null);

// //   const { selectedEvent } = useSelector((state: RootState) => state.event);
// //   const EventID = selectedEvent?.id;

// //   const handleAction = useCallback(
// //     (title: string, path: string) => {
// //       if (path === "/event/delete") {
// //         setShowDeleteModal(true);
// //         setItemToDelete({ title, path });
// //       } else {
// //         router.push(path);
// //       }
// //     },
// //     [router]
// //   );

// //   // ---------------- UI SUB COMPONENTS ----------------

// //   const SettingsItem: FC<SettingsItemProps> = ({
// //     icon: Icon,
// //     title,
// //     subtitle,
// //     isDestructive = false,
// //     action,
// //     path,
// //   }) => (
// //     <button
// //       className="flex items-center w-full text-left p-5 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-all group"
// //       onClick={() => action(title, path)}
// //     >
// //       <div
// //         className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${
// //           isDestructive
// //             ? "bg-red-50 text-red-500"
// //             : "bg-pink-500 text-white"
// //         }`}
// //       >
// //         <Icon size={20} />
// //       </div>

// //       <div className="flex-1">
// //         <h3
// //           className={`font-bold text-sm md:text-base ${
// //             isDestructive ? "text-red-600" : "text-gray-800"
// //           }`}
// //         >
// //           {title}
// //         </h3>
// //         <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>
// //       </div>

// //       <ChevronLeft size={20} className="rotate-180 text-gray-300" />
// //     </button>
// //   );

// //   const SettingsSection: FC<{ title?: string; children: React.ReactNode }> = ({
// //     title,
// //     children,
// //   }) => (
// //     <div className="mb-8">
// //       {title && (
// //         <h2 className="text-xl font-bold text-gray-800 mb-4 px-1">
// //           {title}
// //         </h2>
// //       )}
// //       <div className="bg-white rounded-lg shadow-sm overflow-hidden">
// //         {children}
// //       </div>
// //     </div>
// //   );

// // const whatsappIcon: FC<LucideProps> = ({ size = 20, ...props }) => (
// //   <svg
// //     {...props}
// //     width={size}
// //     height={size}
// //     viewBox="0 0 24 24"
// //     fill="currentColor" // This ensures it uses the white text color from your button
// //     xmlns="http://www.w3.org/2000/svg"
// //   >
// //     <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.438 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.445 0 .081 5.391.079 11.99c0 2.108.552 4.165 1.6 6.004L0 24l6.149-1.613a11.817 11.817 0 005.9 1.532h.005c6.605 0 11.97-5.391 11.972-11.991a11.82 11.82 0 00-3.414-8.475" />
// //   </svg>
// // );

// //   // ---------------- STATIC CONFIG ----------------

// //   const settingsItems: SettingsItemData[] = [
// //     {
// //       icon: Pencil,
// //       title: "Wedding Information",
// //       subtitle: "Edit wedding information, dates/venues, and contact details",
// //       path: "/event/edit",
// //       section: "Event Details",
// //     },
// //     {
// //       icon: Mail,
// //       title: "Email Notifications",
// //       subtitle: "Manage email notification preferences",
// //       path: "/settings/notifications/email",
// //       section: "Notifications",
// //     },
// //     {
// //       icon: MessageSquareText,
// //       title: "SMS Notifications",
// //       subtitle: "Manage SMS notification preferences",
// //       path: "/settings/notifications/sms",
// //       section: "Notifications",
// //     },
// //     {
// //       icon: whatsappIcon,
// //       title: "WhatsApp Notifications",
// //       subtitle: "Manage WhatsApp notification preferences",
// //       path: "/settings/notifications/whatsapp",
// //       section: "Notifications",
// //     },
// //     {
// //       icon: Download,
// //       title: "Export Data",
// //       subtitle: "Export all event data for your records",
// //       path: "/reports",
// //       section: "Data Management",
// //     },
// //     {
// //       icon: Trash2,
// //       title: "Delete Event",
// //       subtitle: "Permanently delete this event and all associated data",
// //       path: "/event/delete",
// //       section: "Danger Zone",
// //       isDestructive: true,
// //     },
// //   ];

// //   const filter = (section: string) =>
// //     settingsItems.filter((i) => i.section === section);

// //   // ---------------- RENDER ----------------

// //   return (
// //     <div
// //       className="p-6 bg-gray-50 min-h-screen"
// //       style={{ marginLeft: "var(--drawer-width, 240px)" }}
// //     >
// //       <div className="max-w-4xl">
// //         <header className="mb-8">
// //           <h1 className="text-4xl font-bold text-gray-800 mb-2">
// //             Settings
// //           </h1>
// //           <p className="text-gray-500 text-sm">
// //             Manage your account preferences and event configurations
// //           </p>
// //         </header>

// //         <SettingsSection title="Event Details">
// //           {filter("Event Details").map((item, i) => (
// //             <SettingsItem key={i} {...item} action={handleAction} />
// //           ))}
// //         </SettingsSection>

// //         <SettingsSection title="Notifications">
// //           {filter("Notifications").map((item, i) => (
// //             <SettingsItem key={i} {...item} action={handleAction} />
// //           ))}
// //         </SettingsSection>

// //         <SettingsSection title="Data Management">
// //           {filter("Data Management").map((item, i) => (
// //             <SettingsItem key={i} {...item} action={handleAction} />
// //           ))}
// //         </SettingsSection>

// //         <SettingsSection title="Danger Zone">
// //           {filter("Danger Zone").map((item, i) => (
// //             <SettingsItem key={i} {...item} action={handleAction} />
// //           ))}
// //         </SettingsSection>
// //       </div>

// //       {showDeleteModal && (
// //         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
// //           <div className="bg-white rounded-xl p-8 max-w-sm w-full">
// //             <h3 className="text-2xl font-bold mb-2">Confirm Deletion</h3>
// //             <p className="text-sm text-gray-500 mb-6">
// //               This action cannot be undone.
// //             </p>

// //             <div className="flex flex-col gap-3">
// //               <button
// //                 onClick={() => setShowDeleteModal(false)}
// //                 className="py-3 bg-gray-100 rounded-full font-bold"
// //               >
// //                 No, Go Back
// //               </button>
// //               <button
// //                 onClick={() => {
// //                   console.log("Delete event:", EventID);
// //                 }}
// //                 className="py-3 bg-red-600 text-white rounded-full font-bold"
// //               >
// //                 Yes, Delete Event
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default SettingsClient;

// "use client";

// import React, { useState, useCallback, FC } from "react";
// import {
//   Pencil,
//   Mail,
//   MessageSquareText,
//   Download,
//   Trash2,
//   ChevronLeft,
//   LucideProps,
//   Lock // ✅ Added Lock Icon
// } from "lucide-react";
// import { useRouter } from "next/navigation";
// import { useSelector } from "react-redux";
// import { RootState } from "@/lib/store";
// // ✅ Added Tooltip Import
// import { Tooltip } from "@mui/material";
// // ✅ Added Access Hook
// import { useAccess } from "@/hooks/useAccess"; // Adjust path if needed

// // ---------------- TYPES ----------------

// interface SettingsItemData {
//   icon: FC<LucideProps>;
//   title: string;
//   subtitle: string;
//   path: string;
//   section: string;
//   isDestructive?: boolean;
//   requireWrite?: boolean; // ✅ New property for RBAC
// }

// interface SettingsItemProps extends SettingsItemData {
//   action: (title: string, path: string) => void;
//   canWrite: boolean; // ✅ Pass permission down
// }

// // ---------------- COMPONENT ----------------

// const SettingsClient: FC = () => {
//   const router = useRouter();
  
//   // ✅ GET PERMISSION STATUS
//   const { canWrite } = useAccess();
//   const disabledTooltip = "You need 'Write' access to change settings.";

//   const [showDeleteModal, setShowDeleteModal] = useState(false);
//   const [itemToDelete, setItemToDelete] =
//     useState<{ title: string; path: string } | null>(null);

//   const { selectedEvent } = useSelector((state: RootState) => state.event);
//   const EventID = selectedEvent?.id;

//   const handleAction = useCallback(
//     (title: string, path: string) => {
//       if (path === "/event/delete") {
//         setShowDeleteModal(true);
//         setItemToDelete({ title, path });
//       } else {
//         router.push(path);
//       }
//     },
//     [router]
//   );

//   // ---------------- UI SUB COMPONENTS ----------------

//   const SettingsItem: FC<SettingsItemProps> = ({
//     icon: Icon,
//     title,
//     subtitle,
//     isDestructive = false,
//     requireWrite = false,
//     action,
//     path,
//     canWrite
//   }) => {
    
//     // Determine if this specific item should be locked
//     const isLocked = requireWrite && !canWrite;

//     const Content = (
//         <button
//         className={`flex items-center w-full text-left p-5 border-b border-gray-100 last:border-b-0 transition-all group
//             ${isLocked ? "cursor-not-allowed bg-gray-50 opacity-70" : "hover:bg-gray-50 cursor-pointer"}
//         `}
//         onClick={() => !isLocked && action(title, path)}
//         disabled={isLocked}
//         >
//         <div
//             className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${
//             isLocked 
//                 ? "bg-gray-200 text-gray-400" // Locked Style
//                 : isDestructive
//                 ? "bg-red-50 text-red-500"
//                 : "bg-pink-500 text-white"
//             }`}
//         >
//             {isLocked ? <Lock size={20} /> : <Icon size={20} />}
//         </div>

//         <div className="flex-1">
//             <h3
//             className={`font-bold text-sm md:text-base ${
//                 isLocked ? "text-gray-500" : isDestructive ? "text-red-600" : "text-gray-800"
//             }`}
//             >
//             {title}
//             </h3>
//             <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>
//         </div>

//         {/* Hide Chevron if locked, or keep it consistent? Usually remove it or show lock */}
//         {!isLocked && <ChevronLeft size={20} className="rotate-180 text-gray-300" />}
//         </button>
//     );

//     // Wrap in Tooltip if locked
//     if (isLocked) {
//         return (
//             <Tooltip title={disabledTooltip} placement="top">
//                 <div className="w-full">{Content}</div>
//             </Tooltip>
//         )
//     }

//     return Content;
//   };

//   const SettingsSection: FC<{ title?: string; children: React.ReactNode }> = ({
//     title,
//     children,
//   }) => (
//     <div className="mb-8">
//       {title && (
//         <h2 className="text-xl font-bold text-gray-800 mb-4 px-1">
//           {title}
//         </h2>
//       )}
//       <div className="bg-white rounded-lg shadow-sm overflow-hidden">
//         {children}
//       </div>
//     </div>
//   );

// const whatsappIcon: FC<LucideProps> = ({ size = 20, ...props }) => (
//   <svg
//     {...props}
//     width={size}
//     height={size}
//     viewBox="0 0 24 24"
//     fill="currentColor" // This ensures it uses the white text color from your button
//     xmlns="http://www.w3.org/2000/svg"
//   >
//     <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.438 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.445 0 .081 5.391.079 11.99c0 2.108.552 4.165 1.6 6.004L0 24l6.149-1.613a11.817 11.817 0 005.9 1.532h.005c6.605 0 11.97-5.391 11.972-11.991a11.82 11.82 0 00-3.414-8.475" />
//   </svg>
// );

//   // ---------------- STATIC CONFIG (WITH RBAC RULES) ----------------

//   const settingsItems: SettingsItemData[] = [
//     {
//       icon: Pencil,
//       title: "Wedding Information",
//       subtitle: "Edit wedding information, dates/venues, and contact details",
//       path: "/event/edit",
//       section: "Event Details",
//       requireWrite: true, // 🔒 Protected
//     },
//     {
//       icon: Mail,
//       title: "Email Notifications",
//       subtitle: "Manage email notification preferences",
//       path: "/settings/notifications/email",
//       section: "Notifications",
//       requireWrite: true, // 🔒 Protected
//     },
//     {
//       icon: MessageSquareText,
//       title: "SMS Notifications",
//       subtitle: "Manage SMS notification preferences",
//       path: "/settings/notifications/sms",
//       section: "Notifications",
//       requireWrite: true, // 🔒 Protected
//     },
//     {
//       icon: whatsappIcon,
//       title: "WhatsApp Notifications",
//       subtitle: "Manage WhatsApp notification preferences",
//       path: "/settings/notifications/whatsapp",
//       section: "Notifications",
//       requireWrite: true, // 🔒 Protected
//     },
//     {
//       icon: Download,
//       title: "Export Data",
//       subtitle: "Export all event data for your records",
//       path: "/reports",
//       section: "Data Management",
//       requireWrite: false, // ✅ Open to Readers
//     },
//     {
//       icon: Trash2,
//       title: "Delete Event",
//       subtitle: "Permanently delete this event and all associated data",
//       path: "/event/delete",
//       section: "Danger Zone",
//       isDestructive: true,
//       requireWrite: true, // 🔒 Protected
//     },
//   ];

//   const filter = (section: string) =>
//     settingsItems.filter((i) => i.section === section);

//   // ---------------- RENDER ----------------

//   return (
//     <div
//       className="p-6 bg-gray-50 min-h-screen"
//       style={{ marginLeft: "var(--drawer-width, 240px)" }}
//     >
//       <div className="max-w-4xl">
//         <header className="mb-8">
//           <h1 className="text-4xl font-bold text-gray-800 mb-2">
//             Settings
//           </h1>
//           <p className="text-gray-500 text-sm">
//             Manage your account preferences and event configurations
//           </p>
//         </header>

//         <SettingsSection title="Event Details">
//           {filter("Event Details").map((item, i) => (
//             <SettingsItem key={i} {...item} action={handleAction} canWrite={canWrite} />
//           ))}
//         </SettingsSection>

//         <SettingsSection title="Notifications">
//           {filter("Notifications").map((item, i) => (
//             <SettingsItem key={i} {...item} action={handleAction} canWrite={canWrite} />
//           ))}
//         </SettingsSection>

//         <SettingsSection title="Data Management">
//           {filter("Data Management").map((item, i) => (
//             <SettingsItem key={i} {...item} action={handleAction} canWrite={canWrite} />
//           ))}
//         </SettingsSection>

//         <SettingsSection title="Danger Zone">
//           {filter("Danger Zone").map((item, i) => (
//             <SettingsItem key={i} {...item} action={handleAction} canWrite={canWrite} />
//           ))}
//         </SettingsSection>
//       </div>

//       {showDeleteModal && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
//           <div className="bg-white rounded-xl p-8 max-w-sm w-full">
//             <h3 className="text-2xl font-bold mb-2">Confirm Deletion</h3>
//             <p className="text-sm text-gray-500 mb-6">
//               This action cannot be undone.
//             </p>

//             <div className="flex flex-col gap-3">
//               <button
//                 onClick={() => setShowDeleteModal(false)}
//                 className="py-3 bg-gray-100 rounded-full font-bold"
//               >
//                 No, Go Back
//               </button>
//               <button
//                 onClick={() => {
//                   console.log("Delete event:", EventID);
//                 }}
//                 className="py-3 bg-red-600 text-white rounded-full font-bold"
//               >
//                 Yes, Delete Event
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default SettingsClient;

"use client";

import React, { useState, useCallback, FC } from "react";
import {
  Pencil,
  Mail,
  MessageSquareText,
  Download,
  Trash2,
  ChevronLeft,
  LucideProps,
  Lock,
  Users // ✅ Added Users Icon
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/lib/store";
import { Tooltip } from "@mui/material";
import { useAccess } from "@/hooks/useAccess";

// ---------------- TYPES ----------------

interface SettingsItemData {
  icon: FC<LucideProps>;
  title: string;
  subtitle: string;
  path: string;
  section: string;
  isDestructive?: boolean;
  requireWrite?: boolean;
  requireFull?: boolean; // ✅ NEW: For Admin-only items
}

interface SettingsItemProps extends SettingsItemData {
  action: (title: string, path: string) => void;
  canWrite: boolean;
  isFullAccess: boolean; // ✅ Pass this down
}

// ---------------- COMPONENT ----------------

const SettingsClient: FC = () => {
  const router = useRouter();
  
  // ✅ GET PERMISSIONS
  const { canWrite, isFullAccess } = useAccess();
  const writeTooltip = "You need 'Write' access to change settings.";
  const fullTooltip = "You need 'Full' access to manage the team.";

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [itemToDelete, setItemToDelete] =
    useState<{ title: string; path: string } | null>(null);

  const { selectedEvent } = useSelector((state: RootState) => state.event);
  const EventID = selectedEvent?.id;

  const handleAction = useCallback(
    (title: string, path: string) => {
      if (path === "/event/delete") {
        setShowDeleteModal(true);
        setItemToDelete({ title, path });
      } else {
        router.push(path);
      }
    },
    [router]
  );

  // ---------------- UI SUB COMPONENTS ----------------

  const SettingsItem: FC<SettingsItemProps> = ({
    icon: Icon,
    title,
    subtitle,
    isDestructive = false,
    requireWrite = false,
    requireFull = false,
    action,
    path,
    canWrite,
    isFullAccess
  }) => {
    
    // ✅ LOGIC: Determine lock state based on requirements
    let isLocked = false;
    let tooltipText = "";

    if (requireFull && !isFullAccess) {
        isLocked = true;
        tooltipText = fullTooltip;
    } else if (requireWrite && !canWrite) {
        isLocked = true;
        tooltipText = writeTooltip;
    }

    const Content = (
        <button
        className={`flex items-center w-full text-left p-5 border-b border-gray-100 last:border-b-0 transition-all group
            ${isLocked ? "cursor-not-allowed bg-gray-50 opacity-70" : "hover:bg-gray-50 cursor-pointer"}
        `}
        onClick={() => !isLocked && action(title, path)}
        disabled={isLocked}
        >
        <div
            className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${
            isLocked 
                ? "bg-gray-200 text-gray-400" 
                : isDestructive
                ? "bg-red-50 text-red-500"
                : "bg-pink-500 text-white"
            }`}
        >
            {isLocked ? <Lock size={20} /> : <Icon size={20} />}
        </div>

        <div className="flex-1">
            <h3
            className={`font-bold text-sm md:text-base ${
                isLocked ? "text-gray-500" : isDestructive ? "text-red-600" : "text-gray-800"
            }`}
            >
            {title}
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>
        </div>

        {!isLocked && <ChevronLeft size={20} className="rotate-180 text-gray-300" />}
        </button>
    );

    if (isLocked) {
        return (
            <Tooltip title={tooltipText} placement="top">
                <div className="w-full">{Content}</div>
            </Tooltip>
        )
    }

    return Content;
  };

  const SettingsSection: FC<{ title?: string; children: React.ReactNode }> = ({
    title,
    children,
  }) => (
    <div className="mb-8">
      {title && (
        <h2 className="text-xl font-bold text-gray-800 mb-4 px-1">
          {title}
        </h2>
      )}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        {children}
      </div>
    </div>
  );

const whatsappIcon: FC<LucideProps> = ({ size = 20, ...props }) => (
  <svg {...props} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.438 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.445 0 .081 5.391.079 11.99c0 2.108.552 4.165 1.6 6.004L0 24l6.149-1.613a11.817 11.817 0 005.9 1.532h.005c6.605 0 11.97-5.391 11.972-11.991a11.82 11.82 0 00-3.414-8.475" />
  </svg>
);

  const settingsItems: SettingsItemData[] = [
    {
      icon: Pencil,
      title: "Wedding Information",
      subtitle: "Edit wedding information, dates/venues, and contact details",
      path: "/event/edit",
      section: "Event Details",
      requireWrite: true,
    },
    // ✅ NEW OPTION: Manage Team
    {
      icon: Users,
      title: "Manage Team",
      subtitle: "Invite users and assign permissions",
      path: "/settings/team",
      section: "Event Details",
      requireFull: true, // 🔒 Strict FULL access only
    },
    {
      icon: Mail,
      title: "Email Notifications",
      subtitle: "Manage email notification preferences",
      path: "/settings/notifications/email",
      section: "Notifications",
      requireWrite: true,
    },
    {
      icon: MessageSquareText,
      title: "SMS Notifications",
      subtitle: "Manage SMS notification preferences",
      path: "/settings/notifications/sms",
      section: "Notifications",
      requireWrite: true,
    },
    {
      icon: whatsappIcon,
      title: "WhatsApp Notifications",
      subtitle: "Manage WhatsApp notification preferences",
      path: "/settings/notifications/whatsapp",
      section: "Notifications",
      requireWrite: true,
    },
    {
      icon: Download,
      title: "Export Data",
      subtitle: "Export all event data for your records",
      path: "/reports",
      section: "Data Management",
      requireWrite: false,
    },
    {
      icon: Trash2,
      title: "Delete Event",
      subtitle: "Permanently delete this event and all associated data",
      path: "/event/delete",
      section: "Danger Zone",
      isDestructive: true,
      requireWrite: true,
    },
  ];

  const filter = (section: string) =>
    settingsItems.filter((i) => i.section === section);

  return (
    <div
      className="p-6 bg-gray-50 min-h-screen"
      style={{ marginLeft: "var(--drawer-width, 240px)" }}
    >
      <div className="max-w-4xl">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Settings</h1>
          <p className="text-gray-500 text-sm">Manage your account preferences and event configurations</p>
        </header>

        <SettingsSection title="Event Details">
          {filter("Event Details").map((item, i) => (
            <SettingsItem key={i} {...item} action={handleAction} canWrite={canWrite} isFullAccess={isFullAccess} />
          ))}
        </SettingsSection>

        <SettingsSection title="Notifications">
          {filter("Notifications").map((item, i) => (
            <SettingsItem key={i} {...item} action={handleAction} canWrite={canWrite} isFullAccess={isFullAccess} />
          ))}
        </SettingsSection>

        <SettingsSection title="Data Management">
          {filter("Data Management").map((item, i) => (
            <SettingsItem key={i} {...item} action={handleAction} canWrite={canWrite} isFullAccess={isFullAccess} />
          ))}
        </SettingsSection>

        <SettingsSection title="Danger Zone">
          {filter("Danger Zone").map((item, i) => (
            <SettingsItem key={i} {...item} action={handleAction} canWrite={canWrite} isFullAccess={isFullAccess} />
          ))}
        </SettingsSection>
      </div>

      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 max-w-sm w-full">
            <h3 className="text-2xl font-bold mb-2">Confirm Deletion</h3>
            <p className="text-sm text-gray-500 mb-6">This action cannot be undone.</p>
            <div className="flex flex-col gap-3">
              <button onClick={() => setShowDeleteModal(false)} className="py-3 bg-gray-100 rounded-full font-bold">No, Go Back</button>
              <button onClick={() => console.log("Delete event:", EventID)} className="py-3 bg-red-600 text-white rounded-full font-bold">Yes, Delete Event</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsClient;