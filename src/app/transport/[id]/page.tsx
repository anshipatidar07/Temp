 

// "use client";

// import React, { useEffect, useState } from "react";
// import { useParams, useRouter } from "next/navigation";
// import { useSession } from "next-auth/react";
// import { 
//   Calendar, 
//   Clock, 
//   Users, 
//   Bus, 
//   Car, 
//   Train, 
//   Plane,
//   MapPin,
//   Edit,
//   Trash2
// } from 'lucide-react';

// const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}`;
// import { TransportDetailsSkeleton } from "../../../components/ui/skeletons/transport-id-skeleton"; 

// // ... Interfaces ...
// interface Member { _id?: string; id?: string; first_name: string; last_name?: string; }

// // ✅ UPDATED: Interface matches new Prisma schema
// interface TransportData {
//   id: string; 
//   eventId: string; 
//   date: string;         // ISO String for Date
//   pickupTime: string;   // "HH:mm" String
//   dropTime: string;     // "HH:mm" String
//   transportId?: string;
//   transportMode: string; 
//   title: string; 
//   pickupPoint: string; 
//   dropPoint: string;
//   notes?: string; 
//   guests: Member[];
// }

// const TransportDetailsPage: React.FC = () => {
//   const params = useParams<{ id: string }>();
//   const id = params?.id;
//   const router = useRouter();
//   const { data: session } = useSession();
  
//   const [transport, setTransport] = useState<TransportData | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [showDeletePopup, setShowDeletePopup] = useState(false);
//   const [deleting, setDeleting] = useState(false);

//   const [isMobileView, setIsMobileView] = useState(false);

// useEffect(() => {
//   const handleResize = () => {
//     setIsMobileView(window.innerWidth < 640); // Tailwind sm breakpoint
//   };

//   handleResize();
//   window.addEventListener("resize", handleResize);
//   return () => window.removeEventListener("resize", handleResize);
// }, []);

//   useEffect(() => {
//     const fetchTransport = async () => {
//         if (!id || !session?.accessToken) return;
//       try {
//         const response = await fetch(`${API_BASE_URL}/api/transport/single/${id}`, {
//             headers: { "Authorization": `Bearer ${session.accessToken}` }
//         });
//         const data = await response.json();
//         console.log("data from the backend: ",data);
//         setTransport(data);
//       } catch (err) { console.error(err); } finally { setLoading(false); }
//     };
//     fetchTransport();
//   }, [id, session?.accessToken]);

//   const getTransportIcon = (mode: string) => {
//     const iconClass = "w-6 h-6";
//     switch (mode.toLowerCase()) {
//       case 'bus': return <Bus className={iconClass} />;
//       case 'train': return <Train className={iconClass} />;
//       case 'flight': return <Plane className={iconClass} />;
//       default: return <Car className={iconClass} />;
//     }
//   };

//   const getTransportColor = (mode: string) => {
//     switch (mode.toLowerCase()) {
//       case 'bus': return 'bg-blue-100 text-blue-700 border-blue-200';
//       case 'cab': return 'bg-purple-100 text-purple-700 border-purple-200';
//       case 'train': return 'bg-green-100 text-green-700 border-green-200';
//       default: return 'bg-gray-100 text-gray-700 border-gray-200';
//     }
//   };

//   // ✅ NEW: Helper to format "HH:mm" into "h:mm A"
//   const formatTime = (timeStr?: string) => {
//     if (!timeStr) return "N/A";
//     const [hours, minutes] = timeStr.split(':');
//     const date = new Date();
//     date.setHours(parseInt(hours), parseInt(minutes));
//     return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
//   };

//   const handleDelete = async () => {
//     if (!id || !session?.accessToken) return;
//     try {
//       setDeleting(true);
//       const response = await fetch(`${API_BASE_URL}/api/transport/delete/${id}`, {
//         method: "DELETE",
//         headers: { "Authorization": `Bearer ${session.accessToken}` }
//       });
//       if (response.ok) router.push("/transport/list");
//     } finally { setDeleting(false); setShowDeletePopup(false); }
//   };

//   if (loading) {
//     return <TransportDetailsSkeleton />;
//   }

//   const InfoRow = ({
//   icon,
//   label,
//   children,
// }: {
//   icon: React.ReactNode;
//   label: string;
//   children: React.ReactNode;
// }) => (
//   <div className="flex items-start gap-4">
//     <div className="p-2 bg-gray-100 border rounded-lg text-gray-500">
//       {icon}
//     </div>
//     <div>
//       <p className="text-xs uppercase text-gray-400 font-semibold">{label}</p>
//       <p className="text-sm font-medium text-gray-900">{children}</p>
//     </div>
//   </div>
// );

// const MobileTransportView = () => (
//     <div className="min-h-screen bg-gray-50 pb-10 px-4 font-['Inter',_sans-serif]">
//       {/* Added 'relative' here to position the icons absolutely within the card */}
//       <div className="bg-white rounded-2xl shadow border mt-4 p-5 relative">
        
//         {/* --- Top Right Action Buttons (Copied from Desktop View) --- */}
//         <div className="absolute top-4 right-4 flex items-center space-x-1">
//           <button 
//             onClick={() => router.push(`/transport/${id}/edit`)} 
//             className="p-2 text-gray-400 hover:text-[#e91e63] transition-colors bg-white rounded-full hover:bg-gray-50"
//             title="Edit"
//           >
//             <Edit className="w-5 h-5" />
//           </button>
//           <button 
//             onClick={() => setShowDeletePopup(true)} 
//             className="p-2 text-gray-400 hover:text-red-600 transition-colors bg-white rounded-full hover:bg-gray-50"
//             title="Delete"
//           >
//             <Trash2 className="w-5 h-5" />
//           </button>
//         </div>

//         {/* Header - Added 'pr-14' to prevent text from overlapping with the absolute icons */}
//         <div className="flex items-center gap-3 mb-6 pr-14">
//           <div className={`p-3 rounded-xl border ${getTransportColor(transport?.transportMode || "cab")}`}>
//             {getTransportIcon(transport?.transportMode || "cab")}
//           </div>
//           <div>
//             <h1 className="text-xl font-bold text-gray-900 line-clamp-1">
//               {transport?.title}
//             </h1>
//             <p className="text-sm text-gray-500 capitalize">
//               {transport?.transportMode} · {transport?.transportId}
//             </p>
//           </div>
//         </div>

//         {/* Details */}
//         <div className="space-y-5">
//           <InfoRow icon={<Calendar />} label="Date">
//             {transport?.date ? new Date(transport.date).toLocaleDateString("en-GB") : "N/A"}
//           </InfoRow>

//           <InfoRow icon={<Clock />} label="Schedule">
//             {formatTime(transport?.pickupTime)} to {formatTime(transport?.dropTime)}
//           </InfoRow>

//           <InfoRow icon={<MapPin />} label="Route">
//             {transport?.pickupPoint} → {transport?.dropPoint}
//           </InfoRow>

//           <InfoRow icon={<Users />} label="Guests">
//             {transport?.guests.length} People
//           </InfoRow>
//         </div>

//         {/* Notes */}
//         {transport?.notes && (
//           <div className="mt-6">
//             <p className="text-xs text-gray-400 uppercase font-semibold mb-2">Notes</p>
//             <div className="bg-gray-100 rounded-xl p-4 text-sm text-gray-700">
//               {transport.notes}
//             </div>
//           </div>
//         )}

//         {/* Passenger List */}
//         <div className="mt-6">
//           <p className="text-xs text-gray-400 uppercase font-semibold mb-3">
//             Passenger List
//           </p>
//           <div className="space-y-2">
//             {transport?.guests.map(member => (
//               <div
//                 key={member._id || member.id}
//                 className="flex items-center gap-3 bg-gray-50 border rounded-lg px-3 py-2"
//               >
//                 <div className="w-2 h-2 bg-[#e91e63] rounded-full"></div>
//                 <span className="text-sm font-medium">
//                   {member.first_name} {member.last_name || ""}
//                 </span>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
      
//       {/* Note: The sticky bottom bar has been removed */}
//     </div>
//   );

// if (isMobileView) {
//   return <MobileTransportView />;
// }


//   return (
//     <div className="min-h-screen bg-gray-50 py-10 font-['Inter',_sans-serif]">
//       <div className="max-w-[900px] mx-auto px-4">
        
//         <div className="bg-white border border-[#e0e0e0] rounded-[16px] shadow-[0_8px_30px_rgba(0,0,0,0.05)] overflow-hidden relative">
          
//           {/* Action Buttons */}
//           <div className="absolute top-6 right-6 flex items-center space-x-2">
//             <button 
//               onClick={() => router.push(`/transport/${id}/edit`)} 
//               className="p-2 text-gray-400 hover:text-[#e91e63] transition-colors"
//               title="Edit"
//             >
//               <Edit className="w-5 h-5" />
//             </button>
//             <button 
//               onClick={() => setShowDeletePopup(true)} 
//               className="p-2 text-gray-400 hover:text-red-600 transition-colors"
//               title="Delete"
//             >
//               <Trash2 className="w-5 h-5" />
//             </button>
//           </div>

//           {/* Header Section */}
//           <div className="p-8 pb-2">
//             <div className="flex items-center gap-4">
//               <div className={`p-4 rounded-2xl border ${getTransportColor(transport?.transportMode || "cab")}`}>
//                 {getTransportIcon(transport?.transportMode || "cab")}
//               </div>
//               <div>
//                 <h1 className="text-3xl font-bold text-gray-900">{transport?.title}</h1>
//                 <div className="flex items-center gap-3 mt-1">
//                   <span className="text-gray-500 capitalize">{transport?.transportMode}</span>
//                   <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
//                   <span className="font-medium text-gray-700">{transport?.transportId}</span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Content Section */}
//           <div className="p-8">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
//               <div className="space-y-6">
                
//                 {/* ✅ UPDATED: Date Field */}
//                 <div className="flex items-center space-x-4">
//                   <div className="p-3 rounded-xl bg-[#f5f5f5] text-gray-500 border border-[#e0e0e0]">
//                     <Calendar className="w-5 h-5" />
//                   </div>
//                   <div>
//                     <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Date</p>
//                     <p className="text-lg font-medium text-gray-900">
//                         {transport?.date ? new Date(transport.date).toLocaleDateString('en-GB') : 'N/A'}
//                     </p>
//                   </div>
//                 </div>

//                 {/* ✅ UPDATED: Time Fields (Pickup & Drop) */}
//                 <div className="flex items-center space-x-4">
//                   <div className="p-3 rounded-xl bg-[#f5f5f5] text-gray-500 border border-[#e0e0e0]">
//                     <Clock className="w-5 h-5" />
//                   </div>
//                   <div>
//                     <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Schedule</p>
//                     <div className="flex items-center gap-2">
//                         <p className="text-lg font-medium text-gray-900">
//                             {formatTime(transport?.pickupTime)} 
//                         </p>
//                         <span className="text-gray-400 text-sm">to</span>
//                         <p className="text-lg font-medium text-gray-900">
//                             {formatTime(transport?.dropTime)}
//                         </p>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Route Field */}
//                 <div className="flex items-center space-x-4">
//                   <div className="p-3 rounded-xl bg-[#f5f5f5] text-gray-500 border border-[#e0e0e0]">
//                     <MapPin className="w-5 h-5" />
//                   </div>
//                   <div>
//                     <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Route</p>
//                     <p className="text-lg font-medium text-gray-900">
//                       {transport?.pickupPoint} <span className="text-gray-300 mx-1">→</span> {transport?.dropPoint}
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               <div className="space-y-6">
//                 <div className="flex items-center space-x-4">
//                   <div className="p-3 rounded-xl bg-[#f5f5f5] text-gray-500 border border-[#e0e0e0]">
//                     <Users className="w-5 h-5" />
//                   </div>
//                   <div>
//                     <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Guests</p>
//                     <p className=" font-bold text-gray-900">{transport?.guests.length} People</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Notes Section */}
//             {transport?.notes && (
//               <div className="mt-8 pt-8 border-t border-gray-100">
//                 <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Notes</h3>
//                 <div className="bg-[#f5f5f5] p-5 rounded-xl border border-[#e0e0e0]">
//                   <p className="text-gray-700 leading-relaxed">{transport?.notes}</p>
//                 </div>
//               </div>
//             )}

//             {/* Members List */}
//             <div className="mt-8">
//               <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Passenger List</h3>
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
//                 {transport?.guests.map((member) => (
//                   <div key={member._id || member.id} className="bg-white border border-[#f0f0f0] rounded-lg px-4 py-2 flex items-center gap-3">
//                     <div className="w-2 h-2 rounded-full bg-[#e91e63]"></div>
//                     <span className="text-sm text-gray-700 font-medium">
//                         {member.first_name} {member.last_name || ''}
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Delete Popup */}
//       {showDeletePopup && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 backdrop-blur-sm z-50">
//           <div className="bg-white rounded-2xl p-8 w-[400px] shadow-2xl border border-gray-100">
//             <h2 className="text-xl font-bold text-gray-900 mb-2">Delete Transport</h2>
//             <p className="text-gray-500 mb-8">
//               Are you sure you want to delete <b>{transport?.title}</b>? This action is permanent.
//             </p>
//             <div className="flex justify-end gap-3">
//               <button
//                 onClick={() => setShowDeletePopup(false)}
//                 className="px-5 py-2 rounded-xl text-gray-500 hover:bg-gray-100 font-medium transition-colors"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleDelete}
//                 disabled={deleting}
//                 className="px-5 py-2 rounded-xl bg-red-600 text-white hover:bg-red-700 font-medium transition-all shadow-md hover:shadow-lg disabled:opacity-50"
//               >
//                 {deleting ? "Deleting..." : "Confirm Delete"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default TransportDetailsPage;

"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { 
  Calendar, 
  Clock, 
  Users, 
  Bus, 
  Car, 
  Train, 
  Plane,
  MapPin,
  Edit,
  Trash2,
  Lock // ✅ Added Lock Icon
} from 'lucide-react';
// ✅ Added Tooltip Import
import { Tooltip } from "@mui/material";
// ✅ Added Access Hook
import { useAccess } from "../../../hooks/useAccess"; // Adjust path if needed

import { TransportDetailsSkeleton } from "../../../components/ui/skeletons/transport-id-skeleton"; 

const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}`;

// ... Interfaces ...
interface Member { _id?: string; id?: string; first_name: string; last_name?: string; }

interface TransportData {
  id: string; 
  eventId: string; 
  date: string;       
  pickupTime: string; 
  dropTime: string;   
  transportId?: string;
  transportMode: string; 
  title: string; 
  pickupPoint: string; 
  dropPoint: string;
  notes?: string; 
  guests: Member[];
}

const TransportDetailsPage: React.FC = () => {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const router = useRouter();
  const { data: session } = useSession();
  
  // ✅ GET PERMISSION STATUS
  const { canWrite } = useAccess();
  const disabledTooltip = "You need 'Write' access to manage transport.";

  const [transport, setTransport] = useState<TransportData | null>(null);
  const [loading, setLoading] = useState(true);
  const [showDeletePopup, setShowDeletePopup] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [isMobileView, setIsMobileView] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth < 640); // Tailwind sm breakpoint
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const fetchTransport = async () => {
        if (!id || !session?.accessToken) return;
      try {
        const response = await fetch(`${API_BASE_URL}/api/transport/single/${id}`, {
            headers: { "Authorization": `Bearer ${session.accessToken}` }
        });
        const data = await response.json();
        console.log("data from the backend: ",data);
        setTransport(data);
      } catch (err) { console.error(err); } finally { setLoading(false); }
    };
    fetchTransport();
  }, [id, session?.accessToken]);

  const getTransportIcon = (mode: string) => {
    const iconClass = "w-6 h-6";
    switch (mode.toLowerCase()) {
      case 'bus': return <Bus className={iconClass} />;
      case 'train': return <Train className={iconClass} />;
      case 'flight': return <Plane className={iconClass} />;
      default: return <Car className={iconClass} />;
    }
  };

  const getTransportColor = (mode: string) => {
    switch (mode.toLowerCase()) {
      case 'bus': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'cab': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'train': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const formatTime = (timeStr?: string) => {
    if (!timeStr) return "N/A";
    const [hours, minutes] = timeStr.split(':');
    const date = new Date();
    date.setHours(parseInt(hours), parseInt(minutes));
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  };

  const handleDelete = async () => {
    // 🔒 Guard
    if (!canWrite) return;
    
    if (!id || !session?.accessToken) return;
    try {
      setDeleting(true);
      const response = await fetch(`${API_BASE_URL}/api/transport/delete/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${session.accessToken}` }
      });
      if (response.ok) router.push("/transport/list");
    } finally { setDeleting(false); setShowDeletePopup(false); }
  };

  if (loading) {
    return <TransportDetailsSkeleton />;
  }

  const InfoRow = ({
    icon,
    label,
    children,
  }: {
    icon: React.ReactNode;
    label: string;
    children: React.ReactNode;
  }) => (
    <div className="flex items-start gap-4">
      <div className="p-2 bg-gray-100 border rounded-lg text-gray-500">
        {icon}
      </div>
      <div>
        <p className="text-xs uppercase text-gray-400 font-semibold">{label}</p>
        <p className="text-sm font-medium text-gray-900">{children}</p>
      </div>
    </div>
  );

  const MobileTransportView = () => (
    <div className="min-h-screen bg-gray-50 pb-10 px-4 font-['Inter',_sans-serif]">
      <div className="bg-white rounded-2xl shadow border mt-4 p-5 relative">
        
        {/* ✅ SECURED Top Right Action Buttons (Mobile) */}
        <div className="absolute top-4 right-4 flex items-center space-x-1">
          <Tooltip title={!canWrite ? disabledTooltip : "Edit"}>
            <span>
              <button 
                onClick={() => router.push(`/transport/${id}/edit`)} 
                disabled={!canWrite}
                className={`p-2 transition-colors rounded-full 
                  ${!canWrite 
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed" 
                    : "bg-white text-gray-400 hover:text-[#e91e63] hover:bg-gray-50"}`}
              >
                {!canWrite ? <Lock className="w-4 h-4" /> : <Edit className="w-5 h-5" />}
              </button>
            </span>
          </Tooltip>

          <Tooltip title={!canWrite ? disabledTooltip : "Delete"}>
            <span>
              <button 
                onClick={() => setShowDeletePopup(true)} 
                disabled={!canWrite}
                className={`p-2 transition-colors rounded-full 
                  ${!canWrite 
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed" 
                    : "bg-white text-gray-400 hover:text-red-600 hover:bg-gray-50"}`}
              >
                {!canWrite ? <Lock className="w-4 h-4" /> : <Trash2 className="w-5 h-5" />}
              </button>
            </span>
          </Tooltip>
        </div>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6 pr-14">
          <div className={`p-3 rounded-xl border ${getTransportColor(transport?.transportMode || "cab")}`}>
            {getTransportIcon(transport?.transportMode || "cab")}
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 line-clamp-1">
              {transport?.title}
            </h1>
            <p className="text-sm text-gray-500 capitalize">
              {transport?.transportMode} · {transport?.transportId}
            </p>
          </div>
        </div>

        {/* Details */}
        <div className="space-y-5">
          <InfoRow icon={<Calendar />} label="Date">
            {transport?.date ? new Date(transport.date).toLocaleDateString("en-GB") : "N/A"}
          </InfoRow>

          <InfoRow icon={<Clock />} label="Schedule">
            {formatTime(transport?.pickupTime)} to {formatTime(transport?.dropTime)}
          </InfoRow>

          <InfoRow icon={<MapPin />} label="Route">
            {transport?.pickupPoint} → {transport?.dropPoint}
          </InfoRow>

          <InfoRow icon={<Users />} label="Guests">
            {transport?.guests.length} People
          </InfoRow>
        </div>

        {/* Notes */}
        {transport?.notes && (
          <div className="mt-6">
            <p className="text-xs text-gray-400 uppercase font-semibold mb-2">Notes</p>
            <div className="bg-gray-100 rounded-xl p-4 text-sm text-gray-700">
              {transport.notes}
            </div>
          </div>
        )}

        {/* Passenger List */}
        <div className="mt-6">
          <p className="text-xs text-gray-400 uppercase font-semibold mb-3">
            Passenger List
          </p>
          <div className="space-y-2">
            {transport?.guests.map(member => (
              <div
                key={member._id || member.id}
                className="flex items-center gap-3 bg-gray-50 border rounded-lg px-3 py-2"
              >
                <div className="w-2 h-2 bg-[#e91e63] rounded-full"></div>
                <span className="text-sm font-medium">
                  {member.first_name} {member.last_name || ""}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  if (isMobileView) {
    return <MobileTransportView />;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 font-['Inter',_sans-serif]">
      <div className="max-w-[900px] mx-auto px-4">
        
        <div className="bg-white border border-[#e0e0e0] rounded-[16px] shadow-[0_8px_30px_rgba(0,0,0,0.05)] overflow-hidden relative">
          
          {/* ✅ SECURED Action Buttons (Desktop) */}
          <div className="absolute top-6 right-6 flex items-center space-x-2">
            <Tooltip title={!canWrite ? disabledTooltip : "Edit"}>
              <span>
                <button 
                  onClick={() => router.push(`/transport/${id}/edit`)} 
                  disabled={!canWrite}
                  className={`p-2 transition-colors 
                    ${!canWrite 
                      ? "text-gray-300 cursor-not-allowed" 
                      : "text-gray-400 hover:text-[#e91e63]"}`}
                >
                  {!canWrite ? <Lock className="w-5 h-5" /> : <Edit className="w-5 h-5" />}
                </button>
              </span>
            </Tooltip>

            <Tooltip title={!canWrite ? disabledTooltip : "Delete"}>
              <span>
                <button 
                  onClick={() => setShowDeletePopup(true)} 
                  disabled={!canWrite}
                  className={`p-2 transition-colors 
                    ${!canWrite 
                      ? "text-gray-300 cursor-not-allowed" 
                      : "text-gray-400 hover:text-red-600"}`}
                >
                  {!canWrite ? <Lock className="w-5 h-5" /> : <Trash2 className="w-5 h-5" />}
                </button>
              </span>
            </Tooltip>
          </div>

          {/* Header Section */}
          <div className="p-8 pb-2">
            <div className="flex items-center gap-4">
              <div className={`p-4 rounded-2xl border ${getTransportColor(transport?.transportMode || "cab")}`}>
                {getTransportIcon(transport?.transportMode || "cab")}
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{transport?.title}</h1>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-gray-500 capitalize">{transport?.transportMode}</span>
                  <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                  <span className="font-medium text-gray-700">{transport?.transportId}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              <div className="space-y-6">
                
                {/* Date Field */}
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-xl bg-[#f5f5f5] text-gray-500 border border-[#e0e0e0]">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Date</p>
                    <p className="text-lg font-medium text-gray-900">
                        {transport?.date ? new Date(transport.date).toLocaleDateString('en-GB') : 'N/A'}
                    </p>
                  </div>
                </div>

                {/* Time Fields */}
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-xl bg-[#f5f5f5] text-gray-500 border border-[#e0e0e0]">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Schedule</p>
                    <div className="flex items-center gap-2">
                        <p className="text-lg font-medium text-gray-900">
                            {formatTime(transport?.pickupTime)} 
                        </p>
                        <span className="text-gray-400 text-sm">to</span>
                        <p className="text-lg font-medium text-gray-900">
                            {formatTime(transport?.dropTime)}
                        </p>
                    </div>
                  </div>
                </div>

                {/* Route Field */}
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-xl bg-[#f5f5f5] text-gray-500 border border-[#e0e0e0]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Route</p>
                    <p className="text-lg font-medium text-gray-900">
                      {transport?.pickupPoint} <span className="text-gray-300 mx-1">→</span> {transport?.dropPoint}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-xl bg-[#f5f5f5] text-gray-500 border border-[#e0e0e0]">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Guests</p>
                    <p className=" font-bold text-gray-900">{transport?.guests.length} People</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Notes Section */}
            {transport?.notes && (
              <div className="mt-8 pt-8 border-t border-gray-100">
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Notes</h3>
                <div className="bg-[#f5f5f5] p-5 rounded-xl border border-[#e0e0e0]">
                  <p className="text-gray-700 leading-relaxed">{transport?.notes}</p>
                </div>
              </div>
            )}

            {/* Members List */}
            <div className="mt-8">
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Passenger List</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {transport?.guests.map((member) => (
                  <div key={member._id || member.id} className="bg-white border border-[#f0f0f0] rounded-lg px-4 py-2 flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#e91e63]"></div>
                    <span className="text-sm text-gray-700 font-medium">
                        {member.first_name} {member.last_name || ''}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Popup */}
      {showDeletePopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 backdrop-blur-sm z-50">
          <div className="bg-white rounded-2xl p-8 w-[400px] shadow-2xl border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-2">Delete Transport</h2>
            <p className="text-gray-500 mb-8">
              Are you sure you want to delete <b>{transport?.title}</b>? This action is permanent.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeletePopup(false)}
                className="px-5 py-2 rounded-xl text-gray-500 hover:bg-gray-100 font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="px-5 py-2 rounded-xl bg-red-600 text-white hover:bg-red-700 font-medium transition-all shadow-md hover:shadow-lg disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "Confirm Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TransportDetailsPage;