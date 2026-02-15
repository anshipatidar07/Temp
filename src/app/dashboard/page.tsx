// "use client";
// import React, { useState, useEffect, useMemo } from "react";
// import Link from "next/link";
// import { DashboardSkeleton } from "../../components/ui/skeletons/dashboard-skeleton";
// import {
//   Settings,
//   Plus,
//   Car,
//   Bell,
//   Send,
//   FileText,
//   BedDouble,
//   CalendarCheck,
//   SquareMousePointer,
//   BadgePlus,
//   Lock // ✅ Import Lock Icon
// } from "lucide-react";
// import { People } from "@mui/icons-material";
// import { withAuth } from "../../components/withAuth";
// import { useSession } from "next-auth/react";
// import { useSelector, useDispatch } from "react-redux";
// import { RootState } from "../../lib/store";
// import { setUserRole } from "../../lib/features/event/eventSlice";
// // ✅ Import Tooltip
// import { Tooltip } from "@mui/material"; 
// // ✅ Import Access Hook (Cleanest way to check permissions)
// import { useAccess } from "../../hooks/useAccess";

// interface DashboardData {
//   totalGuests: number;
//   roomsAllocated: number;
//   roomsPending: number;
//   transportArranged: number;
//   pendingRSVPs: number;
//   confirmedRSVPs: number;
//   declinedRSVPs: number;
//   unconfirmedGuests: number;
// }

// const Dashboard: React.FC = () => {
//   const dispatch = useDispatch();
  
//   // ✅ USE ACCESS HOOK
//   const { canWrite } = useAccess(); 
//   const disabledTooltip = "You need 'Write' access to perform this action.";

//   const [data, setData] = useState<DashboardData>({
//     totalGuests: 0,
//     roomsAllocated: 0,
//     roomsPending: 0,
//     transportArranged: 0,
//     pendingRSVPs: 0,
//     confirmedRSVPs: 0,
//     declinedRSVPs: 0,
//     unconfirmedGuests: 0,
//   });

//   const [loading, setLoading] = useState(true);
//   const [navigatingPath, setNavigatingPath] = useState<string | null>(null);

//   const { data: session } = useSession();
//   const { selectedEvent } = useSelector((state: RootState) => state.event);
  
//  // ---------------- FETCH DASHBOARD ----------------
//  useEffect(() => {
//   const fetchDashboardData = async () => {
//     if (!session || !session.user || !session.accessToken) return;

//     const EventID = selectedEvent?.id;
//     const UserID = session?.user?.adminId; 

//     if (!EventID || !UserID) return;

//     setLoading(true);

//     try {
//       const response = await fetch(
//         `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/event/${EventID}?userId=${UserID}`,
//         {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${session.accessToken}`,
//           },   
//         }
//       );

//       if (!response.ok) {
//          const errorText = await response.text();
//          console.error(`Backend Error (${response.status}):`, errorText);
//          throw new Error(`Server responded with ${response.status}`);
//       }

//       const d = JSON.parse(await response.text());
      
//       if (d.userRole) {
//         dispatch(setUserRole(d.userRole));
//       }

//       const totalGuests = d.totalGuests || 0;
//       const roomsAllocated = d.roomsAllocated || 0;

//       setData({
//         totalGuests,
//         roomsAllocated,
//         roomsPending: Math.max(totalGuests - roomsAllocated, 0),
//         transportArranged: d.transportArranged || 0,
//         pendingRSVPs: d.pendingRSVPs || 0,
//         confirmedRSVPs: d.confirmedRSVPs || 0,
//         declinedRSVPs: d.declinedRSVPs || 0,
//         unconfirmedGuests: d.unconfirmedGuests || d.pendingRSVPs || 0,
//       });

//     } catch (err) {
//       console.error("Dashboard Fetch Error:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   fetchDashboardData();
// }, [session, selectedEvent?.id, dispatch]);

//   const pendingPercentage = useMemo(() => {
//     if (!data.totalGuests) return 0;
//     return Math.round((data.pendingRSVPs / data.totalGuests) * 100);
//   }, [data.pendingRSVPs, data.totalGuests]);

//   const roomPendingPercentage = useMemo(() => {
//     if (!data.totalGuests) return 0;
//     return Math.round((data.roomsPending / data.totalGuests) * 100);
//   }, [data.roomsPending, data.totalGuests]);

//   const daysUntilWedding = useMemo(() => {
//     if (!selectedEvent?.startDate) return null;
//     const today = new Date();
//     const eventDate = new Date(selectedEvent.startDate);
//     const diffTime = eventDate.getTime() - today.getTime();
//     const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
//     return diffDays;
//   }, [selectedEvent?.startDate]);

//   const showRsvpReminder = data.pendingRSVPs > 0;
//   const showRoomReminder = data.roomsPending > 0;
//   const eventHasEnded = selectedEvent?.endDate
//     ? new Date() > new Date(selectedEvent.endDate)
//     : false;
//   const showThankYouReminder = eventHasEnded;

//   // ---------------- QUICK ACTION BUTTONS ----------------
//   const quickActionButtons = [
//     { icon: BadgePlus, label: "Create new event", path: "/event/create", require: "WRITE" }, // 🔒 PROTECTED
//     { icon: SquareMousePointer, label: "Event Selection", path: "/event-selection" },
//     { icon: CalendarCheck, label: "Sub Events Schedule", path: "/subEvent/schedule" },
//     { icon: People, label: "Manage Guests", path: "/guest" },
//     { icon: Car, label: "Arrange Transportation", path: "/transport/list" },
//     { icon: BedDouble, label: "Resorts", path: "/resort" },
//     { icon: FileText, label: "Reports", path: "/reports" },
//     { icon: Send, label: "Send Invitation", path: "/communication" },
//   ];

//   const LoadingOverlay = () => (
//     <div className="absolute inset-0 z-50 bg-white/60 backdrop-blur-[1px] flex items-center justify-center rounded-lg">
//       <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-pink-500"></div>
//     </div>
//   );

//   if (loading) {
//     return <DashboardSkeleton />;
//   }

//   return (
//     <div>
//       {/* ================== DESKTOP VIEW ================== */}
//       <div
//         className="hidden md:block p-6 bg-gray-50 min-h-svh"
//         style={{ marginLeft: "var(--drawer-width, 240px)" }}
//       >
//         {/* Header */}
//         <div className="flex justify-between items-center mb-8">
//           <div>
//             <h1 className="text-4xl font-bold text-gray-800 mb-2">Dashboard</h1>
//             <p className="text-gray-500 text-sm">
//               {selectedEvent?.startDate
//                 ? new Date(selectedEvent.startDate).toLocaleDateString("en-US", {
//                     month: "long",
//                     day: "numeric",
//                     year: "numeric",
//                   })
//                 : "N/A"}{" "}
//               •{" "}
//               {daysUntilWedding !== null
//                 ? daysUntilWedding > 0
//                   ? `${daysUntilWedding} days until wedding`
//                   : "Wedding has passed"
//                 : "Calculating..."}
//             </p>
//           </div>
//           <div className="flex items-center gap-3">

//             {/* ✅ PROTECTED ADD GUEST BUTTON (DESKTOP) */}
//             {canWrite ? (
//               // Active State
//               <Link 
//                 href="/guest/single"
//                 onClick={() => setNavigatingPath("/guest/single")}
//                 className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-full flex items-center gap-2 transition-colors relative overflow-hidden"
//               >
//                 {navigatingPath === "/guest/single" && <div className="absolute inset-0 bg-white/20 flex items-center justify-center"><div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"/></div>}
//                 <Plus size={16} /> Add Guest
//               </Link>
//             ) : (
//               // Locked State
//               <Tooltip title={disabledTooltip}>
//                 <div className="bg-gray-300 text-gray-500 cursor-not-allowed px-6 py-2 rounded-full flex items-center gap-2 relative overflow-hidden select-none">
//                   <Lock size={16} /> Add Guest
//                 </div>
//               </Tooltip>
//             )}

// {canWrite ? (
//               // Active State
//               <Link 
//                 href="/roomAllocation"
//                 onClick={() => setNavigatingPath("/roomAllocation")}
//                 className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-full flex items-center gap-2 transition-colors relative overflow-hidden"
//               >
//                 {navigatingPath === "/guest/single" && <div className="absolute inset-0 bg-white/20 flex items-center justify-center"><div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"/></div>}
//                 <Plus size={16} /> Allocate Room
//               </Link>
//             ) : (
//               // Locked State
//               <Tooltip title={disabledTooltip}>
//                 <div className="bg-gray-300 text-gray-500 cursor-not-allowed px-6 py-2 rounded-full flex items-center gap-2 relative overflow-hidden select-none">
//                   <Lock size={16} /> Allocate Room
//                 </div>
//               </Tooltip>
//             )}

//             {/* <Link 
//               href="/roomAllocation"
//               onClick={() => setNavigatingPath("/roomAllocation")}
//               className="border border-gray-300 text-gray-600 px-6 py-2 rounded-full hover:bg-gray-50 transition-colors relative overflow-hidden"
//             >
//                {navigatingPath === "/roomAllocation" && <div className="absolute inset-0 bg-gray-100/50 flex items-center justify-center"><div className="animate-spin h-4 w-4 border-2 border-gray-500 border-t-transparent rounded-full"/></div>}
//               Allocate Room
//             </Link> */}

//             <Link href="/settings" className="p-2 text-gray-500 hover:text-gray-700 transition-colors">
//               <Settings size={20} />
//             </Link>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
//           {/* Left Column */}
//           <div className="lg:col-span-3">
//             <h2 className="text-xl font-bold text-gray-800 mb-4">Key Metrics</h2>
//             <div className="grid grid-cols-3 gap-4 mb-8">
//               <div className="bg-white rounded-lg shadow-sm p-6 text-center">
//                 <p className="text-gray-500 text-sm mb-2">Total Guests</p>
//                 <p className="text-4xl font-bold text-gray-800">{data.totalGuests}</p>
//               </div>
//               <div className="bg-white rounded-lg shadow-sm p-6 text-center">
//                 <p className="text-gray-500 text-sm mb-2">Rooms Allocated</p>
//                 <p className="text-4xl font-bold text-gray-800">{data.roomsAllocated}</p>
//               </div>
//               <div className="bg-white rounded-lg shadow-sm p-6 text-center">
//                 <p className="text-gray-500 text-sm mb-2">Transport</p>
//                 <p className="text-4xl font-bold text-gray-800">{data.transportArranged}</p>
//               </div>
//             </div>

//             {/* ✅ PROTECTED QUICK ACTIONS (DESKTOP) */}
//             <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
//             <div className="grid grid-cols-4 gap-4">
//               {quickActionButtons.map((action, i) => {
//                 // Determine if this specific button should be locked
//                 const isLocked = action.require === "WRITE" && !canWrite;

//                 if (isLocked) {
//                   return (
//                     <Tooltip key={i} title={disabledTooltip}>
//                       <div className="bg-gray-50 border border-gray-100 rounded-lg p-6 text-center relative cursor-not-allowed opacity-70">
//                         <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center mx-auto mb-3">
//                            <Lock className="text-white" size={24} />
//                         </div>
//                         <p className="text-gray-500 font-medium text-sm">{action.label}</p>
//                       </div>
//                     </Tooltip>
//                   );
//                 }

//                 // Normal Active Button
//                 return (
//                   <Link
//                     key={i}
//                     href={action.path}
//                     onClick={() => setNavigatingPath(action.path)}
//                     className={`bg-white rounded-lg shadow-sm p-6 text-center relative
//                       hover:shadow-md hover:-translate-y-1 active:scale-95 transition-all
//                       ${navigatingPath === action.path ? "pointer-events-none" : ""}
//                     `}
//                   >
//                     {navigatingPath === action.path && <LoadingOverlay />}
//                     <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center mx-auto mb-3">
//                       <action.icon className="text-white" size={24} />
//                     </div>
//                     <p className="text-gray-800 font-medium text-sm">{action.label}</p>
//                   </Link>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Right Column */}
//           <div className="lg:col-span-1">
//             <h2 className="text-xl font-bold text-gray-800 mb-4">Pending Tasks</h2>
//             <div className="bg-white rounded-lg shadow-sm p-4">
//               {!showThankYouReminder && !showRsvpReminder && !showRoomReminder && (
//                 <div className="text-center py-4 text-gray-500 text-sm">
//                   No pending tasks for right now! 🎉
//                 </div>
//               )}
              
//               {showThankYouReminder && (
//                 <Link
//                   href="/communication"
//                   onClick={() => setNavigatingPath("task-thankyou")}
//                   className="block mb-6 border border-green-200 rounded-lg p-3 bg-green-50 relative hover:bg-green-100 transition"
//                 >
//                   {navigatingPath === "task-thankyou" && <LoadingOverlay />}
//                   <div className="flex items-start">
//                     <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
//                       <Send className="text-green-600" size={16} />
//                     </div>
//                     <div>
//                       <p className="font-semibold text-gray-800 text-sm">Send Thank You Messages</p>
//                       <p className="text-gray-500 text-xs">Your event has ended. Share appreciation.</p>
//                     </div>
//                   </div>
//                 </Link>
//               )}

//               {showRsvpReminder && (
//                 <Link
//                   href="/communication"
//                   onClick={() => setNavigatingPath("task-rsvp")}
//                   className="block mb-6 border border-yellow-200 rounded-lg p-3 bg-yellow-50 relative hover:bg-yellow-100 transition"
//                 >
//                   {navigatingPath === "task-rsvp" && <LoadingOverlay />}
//                   <div className="flex items-start">
//                     <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center mr-3">
//                       <Bell className="text-yellow-600" size={16} />
//                     </div>
//                     <div>
//                       <p className="font-semibold text-gray-800 text-sm">Pending RSVP Reminder</p>
//                       <p className="text-gray-500 text-xs">{pendingPercentage}% RSVPs still pending.</p>
//                     </div>
//                   </div>
//                 </Link>
//               )}

//               {showRoomReminder && (
//                 <Link
//                   href="/roomAllocation"
//                   onClick={() => setNavigatingPath("task-room")}
//                   className="block mb-6 border border-blue-200 rounded-lg p-3 bg-blue-50 relative hover:bg-blue-100 transition"
//                 >
//                   {navigatingPath === "task-room" && <LoadingOverlay />}
//                   <div className="flex items-start">
//                     <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
//                       <BedDouble className="text-blue-600" size={16} />
//                     </div>
//                     <div>
//                       <p className="font-semibold text-gray-800 text-sm">Room Allocation Reminder</p>
//                       <p className="text-gray-500 text-xs">{roomPendingPercentage}% guests still need rooms.</p>
//                     </div>
//                   </div>
//                 </Link>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ================== MOBILE VIEW ================== */}
//       <div className="block md:hidden max-w-md mx-auto bg-white min-h-screen">
//         {/* Header */}
//         <div className="flex items-center justify-between p-4 border-b border-gray-100">
//           <div>
//             <h1 className="text-xl font-semibold text-gray-900">{selectedEvent?.name || "Your Event"}</h1>
//             <p className="text-sm text-gray-500">
//               {selectedEvent?.startDate ? new Date(selectedEvent.startDate).toDateString() : ""}
//             </p>
//           </div>
//           <Link href="/settings">
//              <Settings className="text-gray-400 w-6 h-6" />
//           </Link>
//         </div>

//         {/* Buttons (Optimized Links) */}
//         <div className="flex gap-3 p-4">
          
//           {/* ✅ PROTECTED ADD GUEST BUTTON (MOBILE) */}
//           {canWrite ? (
//              <Link 
//               href="/guest/single" 
//               className="flex-1 bg-pink-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-pink-600 text-center"
//              >
//                Add Guest
//              </Link>
//           ) : (
//             <Tooltip title={disabledTooltip}>
//               <div className="flex-1 bg-gray-300 text-gray-500 py-3 px-4 rounded-lg font-medium text-center cursor-not-allowed flex items-center justify-center gap-2">
//                 <Lock size={16} /> Add Guest
//               </div>
//             </Tooltip>
//           )}

//           <Link 
//             href="/roomAllocation"
//             className="flex-1 border border-gray-200 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-50 text-center"
//           >
//             Add Room
//           </Link>
//         </div>

//         {/* Key Metrics */}
//         <div className="p-4">
//           <h2 className="text-lg font-semibold text-gray-900 mb-4">Key Metrics</h2>
//           <div className="grid grid-cols-2 gap-4 mb-4">
//             <div className="bg-gray-50 p-4 rounded-lg">
//               <p className="text-sm text-gray-600 mb-1">Total Guests</p>
//               <p className="text-2xl font-bold text-gray-900">{data.totalGuests}</p>
//             </div>
//             <div className="bg-gray-50 p-4 rounded-lg">
//               <p className="text-sm text-gray-600 mb-1">Rooms Allocated</p>
//               <p className="text-2xl font-bold text-gray-900">{data.roomsAllocated}</p>
//             </div>
//           </div>
//           <div className="bg-gray-50 p-4 rounded-lg">
//             <p className="text-sm text-gray-600 mb-1">Transport Arranged</p>
//             <p className="text-2xl font-bold text-gray-900">{data.transportArranged}</p>
//           </div>
//         </div>

//         {/* Pending Tasks Carousel */}
//         <div className="p-4">
//           <h2 className="text-lg font-semibold text-gray-900 mb-4">Pending Tasks</h2>
//           <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2">
//             {showThankYouReminder && (
//               <Link
//                 href="/communication"
//                 className="min-w-[250px] snap-start bg-green-50 border border-green-200 rounded-lg p-4 block hover:bg-green-100 transition"
//               >
//                 <p className="font-semibold text-gray-900 text-sm mb-1">Send Thank You Messages</p>
//                 <p className="text-xs text-gray-600">Event concluded. Share appreciation.</p>
//               </Link>
//             )}
//             {showRsvpReminder && (
//               <Link
//                 href="/communication"
//                 className="min-w-[250px] snap-start bg-yellow-50 border border-yellow-200 rounded-lg p-4 block hover:bg-yellow-100 transition"
//               >
//                 <p className="font-semibold text-gray-900 text-sm mb-1">Pending RSVP Reminder</p>
//                 <p className="text-xs text-gray-600">{pendingPercentage}% RSVPs pending.</p>
//               </Link>
//             )}
//             {showRoomReminder && (
//               <Link
//                 href="/roomAllocation"
//                 className="min-w-[250px] snap-start bg-blue-50 border border-blue-200 rounded-lg p-4 block hover:bg-blue-100 transition"
//               >
//                 <p className="font-semibold text-gray-900 text-sm mb-1">Room Allocation Reminder</p>
//                 <p className="text-xs text-gray-600">{roomPendingPercentage}% need rooms.</p>
//               </Link>
//             )}
//           </div>
//         </div>

//         {/* ✅ PROTECTED QUICK ACTIONS (MOBILE) */}
//         <div className="p-4">
//           <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
//           <div className="grid grid-cols-2 gap-3 max-h-[400px] overflow-y-auto">
//             {quickActionButtons.map((action, i) => {
//                // Locked State
//                const isLocked = action.require === "WRITE" && !canWrite;
               
//                if (isLocked) {
//                  return (
//                   <Tooltip key={i} title={disabledTooltip}>
//                     <div className="flex flex-col items-center p-4 bg-gray-100 rounded-lg relative cursor-not-allowed opacity-70 border border-gray-200">
//                       <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center mb-2">
//                         <Lock className="text-white" size={20} />
//                       </div>
//                       <span className="text-sm font-medium text-gray-500 text-center">{action.label}</span>
//                     </div>
//                   </Tooltip>
//                  )
//                }

//                // Normal Active State
//                return (
//                 <Link
//                   key={i}
//                   href={action.path}
//                   onClick={() => setNavigatingPath(`mob-${action.path}`)}
//                   className={`flex flex-col items-center p-4 bg-gray-50 rounded-lg relative
//                     hover:bg-gray-100 active:scale-95 transition
//                     ${navigatingPath === `mob-${action.path}` ? "pointer-events-none" : ""}
//                   `}
//                 >
//                   {navigatingPath === `mob-${action.path}` && <LoadingOverlay />}
//                   <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center mb-2">
//                     <action.icon className="text-white" size={20} />
//                   </div>
//                   <span className="text-sm font-medium text-gray-900 text-center">{action.label}</span>
//                 </Link>
//                );
//             })}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default withAuth(Dashboard);

"use client";
import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { DashboardSkeleton } from "../../components/ui/skeletons/dashboard-skeleton";
import {
  Settings,
  Plus,
  Car,
  Bell,
  Send,
  FileText,
  BedDouble,
  CalendarCheck,
  SquareMousePointer,
  BadgePlus,
  Lock // ✅ Import Lock Icon
} from "lucide-react";
import { People } from "@mui/icons-material";
import { withAuth } from "../../components/withAuth";
import { useSession } from "next-auth/react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../lib/store";
import { setUserRole } from "../../lib/features/event/eventSlice";
// ✅ Import Tooltip
import { Tooltip } from "@mui/material"; 
// ✅ Import Access Hook (Cleanest way to check permissions)
import { useAccess } from "../../hooks/useAccess";

interface DashboardData {
  totalGuests: number;
  roomsAllocated: number;
  roomsPending: number;
  transportArranged: number;
  pendingRSVPs: number;
  confirmedRSVPs: number;
  declinedRSVPs: number;
  unconfirmedGuests: number;
}

const Dashboard: React.FC = () => {
  const dispatch = useDispatch();
  
  // ✅ USE ACCESS HOOK
  const { canWrite } = useAccess(); 
  const disabledTooltip = "You need 'Write' access to perform this action.";

  const [data, setData] = useState<DashboardData>({
    totalGuests: 0,
    roomsAllocated: 0,
    roomsPending: 0,
    transportArranged: 0,
    pendingRSVPs: 0,
    confirmedRSVPs: 0,
    declinedRSVPs: 0,
    unconfirmedGuests: 0,
  });

  const [loading, setLoading] = useState(true);
  const [navigatingPath, setNavigatingPath] = useState<string | null>(null);

  const { data: session } = useSession();
  const { selectedEvent } = useSelector((state: RootState) => state.event);
  
 // ---------------- FETCH DASHBOARD ----------------
 useEffect(() => {
  const fetchDashboardData = async () => {
    if (!session || !session.user || !session.accessToken) return;

    const EventID = selectedEvent?.id;
    const UserID = session?.user?.adminId; 

    if (!EventID || !UserID) return;

    setLoading(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/event/${EventID}?userId=${UserID}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.accessToken}`,
          },   
        }
      );

      if (!response.ok) {
          const errorText = await response.text();
          console.error(`Backend Error (${response.status}):`, errorText);
          throw new Error(`Server responded with ${response.status}`);
      }

      const d = JSON.parse(await response.text());
      
      if (d.userRole) {
        dispatch(setUserRole(d.userRole));
      }

      const totalGuests = d.totalGuests || 0;
      const roomsAllocated = d.roomsAllocated || 0;

      setData({
        totalGuests,
        roomsAllocated,
        roomsPending: Math.max(totalGuests - roomsAllocated, 0),
        transportArranged: d.transportArranged || 0,
        pendingRSVPs: d.pendingRSVPs || 0,
        confirmedRSVPs: d.confirmedRSVPs || 0,
        declinedRSVPs: d.declinedRSVPs || 0,
        unconfirmedGuests: d.unconfirmedGuests || d.pendingRSVPs || 0,
      });

    } catch (err) {
      console.error("Dashboard Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  fetchDashboardData();
}, [session, selectedEvent?.id, dispatch]);

  const pendingPercentage = useMemo(() => {
    if (!data.totalGuests) return 0;
    return Math.round((data.pendingRSVPs / data.totalGuests) * 100);
  }, [data.pendingRSVPs, data.totalGuests]);

  const roomPendingPercentage = useMemo(() => {
    if (!data.totalGuests) return 0;
    return Math.round((data.roomsPending / data.totalGuests) * 100);
  }, [data.roomsPending, data.totalGuests]);

  const daysUntilWedding = useMemo(() => {
    if (!selectedEvent?.startDate) return null;
    const today = new Date();
    const eventDate = new Date(selectedEvent.startDate);
    const diffTime = eventDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  }, [selectedEvent?.startDate]);

  const showRsvpReminder = data.pendingRSVPs > 0;
  const showRoomReminder = data.roomsPending > 0;
  const eventHasEnded = selectedEvent?.endDate
    ? new Date() > new Date(selectedEvent.endDate)
    : false;
  const showThankYouReminder = eventHasEnded;

  // ---------------- QUICK ACTION BUTTONS ----------------
  const quickActionButtons = [
    { icon: BadgePlus, label: "Create new event", path: "/event/create", require: "WRITE" }, // 🔒 PROTECTED
    { icon: SquareMousePointer, label: "Event Selection", path: "/event-selection" },
    { icon: CalendarCheck, label: "Sub Events Schedule", path: "/subEvent/schedule" },
    { icon: People, label: "Manage Guests", path: "/guest" },
    { icon: Car, label: "Arrange Transportation", path: "/transport/list" },
    { icon: BedDouble, label: "Resorts", path: "/resort" },
    { icon: FileText, label: "Reports", path: "/reports" },
    { icon: Send, label: "Send Invitation", path: "/communication" },
  ];

  const LoadingOverlay = () => (
    <div className="absolute inset-0 z-50 bg-white/60 backdrop-blur-[1px] flex items-center justify-center rounded-lg">
      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-pink-500"></div>
    </div>
  );

  if (loading) {
    return <DashboardSkeleton />;
  }

  return (
    <div>
      {/* ================== DESKTOP VIEW ================== */}
      <div
        className="hidden md:block p-6 bg-gray-50 min-h-svh"
        style={{ marginLeft: "var(--drawer-width, 240px)" }}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Dashboard</h1>
            <p className="text-gray-500 text-sm">
              {selectedEvent?.startDate
                ? new Date(selectedEvent.startDate).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })
                : "N/A"}{" "}
              •{" "}
              {daysUntilWedding !== null
                ? daysUntilWedding > 0
                  ? `${daysUntilWedding} days until wedding`
                  : "Wedding has passed"
                : "Calculating..."}
            </p>
          </div>
          <div className="flex items-center gap-3">

            {/* ✅ PROTECTED ADD GUEST BUTTON (DESKTOP) */}
            {/* UPDATED STYLE: rounded-md, px-4 py-2, text-sm, font-medium, shadow-sm */}
            {canWrite ? (
              // Active State
              <Link 
                href="/guest/single"
                onClick={() => setNavigatingPath("/guest/single")}
                className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-md text-sm font-medium shadow-sm inline-flex items-center justify-center gap-2 transition-colors relative overflow-hidden"
              >
                {navigatingPath === "/guest/single" && <div className="absolute inset-0 bg-white/20 flex items-center justify-center"><div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"/></div>}
                <Plus size={18} /> Add Guest
              </Link>
            ) : (
              // Locked State
              <Tooltip title={disabledTooltip}>
                <div className="bg-gray-300 text-gray-500 cursor-not-allowed px-4 py-2 rounded-md text-sm font-medium shadow-sm inline-flex items-center justify-center gap-2 relative overflow-hidden select-none">
                  <Lock size={18} /> Add Guest
                </div>
              </Tooltip>
            )}

            {/* ✅ PROTECTED ALLOCATE ROOM BUTTON (DESKTOP) */}
            {/* UPDATED STYLE: rounded-md, px-4 py-2, text-sm, font-medium, shadow-sm */}
            {canWrite ? (
              // Active State
              <Link 
                href="/roomAllocation"
                onClick={() => setNavigatingPath("/roomAllocation")}
                className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-md text-sm font-medium shadow-sm inline-flex items-center justify-center gap-2 transition-colors relative overflow-hidden"
              >
                {navigatingPath === "/roomAllocation" && <div className="absolute inset-0 bg-white/20 flex items-center justify-center"><div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"/></div>}
                <Plus size={18} /> Allocate Room
              </Link>
            ) : (
              // Locked State
              <Tooltip title={disabledTooltip}>
                <div className="bg-gray-300 text-gray-500 cursor-not-allowed px-4 py-2 rounded-md text-sm font-medium shadow-sm inline-flex items-center justify-center gap-2 relative overflow-hidden select-none">
                  <Lock size={18} /> Allocate Room
                </div>
              </Tooltip>
            )}

            <Link href="/settings" className="p-2 text-gray-500 hover:text-gray-700 transition-colors">
              <Settings size={20} />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-3">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Key Metrics</h2>
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-white rounded-lg shadow-sm p-6 text-center">
                <p className="text-gray-500 text-sm mb-2">Total Guests</p>
                <p className="text-4xl font-bold text-gray-800">{data.totalGuests}</p>
              </div>
              <div className="bg-white rounded-lg shadow-sm p-6 text-center">
                <p className="text-gray-500 text-sm mb-2">Rooms Allocated</p>
                <p className="text-4xl font-bold text-gray-800">{data.roomsAllocated}</p>
              </div>
              <div className="bg-white rounded-lg shadow-sm p-6 text-center">
                <p className="text-gray-500 text-sm mb-2">Transport</p>
                <p className="text-4xl font-bold text-gray-800">{data.transportArranged}</p>
              </div>
            </div>

            {/* ✅ PROTECTED QUICK ACTIONS (DESKTOP) */}
            <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-4 gap-4">
              {quickActionButtons.map((action, i) => {
                // Determine if this specific button should be locked
                const isLocked = action.require === "WRITE" && !canWrite;

                if (isLocked) {
                  return (
                    <Tooltip key={i} title={disabledTooltip}>
                      <div className="bg-gray-50 border border-gray-100 rounded-lg p-6 text-center relative cursor-not-allowed opacity-70">
                        <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center mx-auto mb-3">
                           <Lock className="text-white" size={24} />
                        </div>
                        <p className="text-gray-500 font-medium text-sm">{action.label}</p>
                      </div>
                    </Tooltip>
                  );
                }

                // Normal Active Button
                return (
                  <Link
                    key={i}
                    href={action.path}
                    onClick={() => setNavigatingPath(action.path)}
                    className={`bg-white rounded-lg shadow-sm p-6 text-center relative
                      hover:shadow-md hover:-translate-y-1 active:scale-95 transition-all
                      ${navigatingPath === action.path ? "pointer-events-none" : ""}
                    `}
                  >
                    {navigatingPath === action.path && <LoadingOverlay />}
                    <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center mx-auto mb-3">
                      <action.icon className="text-white" size={24} />
                    </div>
                    <p className="text-gray-800 font-medium text-sm">{action.label}</p>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-1">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Pending Tasks</h2>
            <div className="bg-white rounded-lg shadow-sm p-4">
              {!showThankYouReminder && !showRsvpReminder && !showRoomReminder && (
                <div className="text-center py-4 text-gray-500 text-sm">
                  No pending tasks for right now! 🎉
                </div>
              )}
              
              {showThankYouReminder && (
                <Link
                  href="/communication"
                  onClick={() => setNavigatingPath("task-thankyou")}
                  className="block mb-6 border border-green-200 rounded-lg p-3 bg-green-50 relative hover:bg-green-100 transition"
                >
                  {navigatingPath === "task-thankyou" && <LoadingOverlay />}
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                      <Send className="text-green-600" size={16} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">Send Thank You Messages</p>
                      <p className="text-gray-500 text-xs">Your event has ended. Share appreciation.</p>
                    </div>
                  </div>
                </Link>
              )}

              {showRsvpReminder && (
                <Link
                  href="/communication"
                  onClick={() => setNavigatingPath("task-rsvp")}
                  className="block mb-6 border border-yellow-200 rounded-lg p-3 bg-yellow-50 relative hover:bg-yellow-100 transition"
                >
                  {navigatingPath === "task-rsvp" && <LoadingOverlay />}
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center mr-3">
                      <Bell className="text-yellow-600" size={16} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">Pending RSVP Reminder</p>
                      <p className="text-gray-500 text-xs">{pendingPercentage}% RSVPs still pending.</p>
                    </div>
                  </div>
                </Link>
              )}

              {showRoomReminder && (
                <Link
                  href="/roomAllocation"
                  onClick={() => setNavigatingPath("task-room")}
                  className="block mb-6 border border-blue-200 rounded-lg p-3 bg-blue-50 relative hover:bg-blue-100 transition"
                >
                  {navigatingPath === "task-room" && <LoadingOverlay />}
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                      <BedDouble className="text-blue-600" size={16} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">Room Allocation Reminder</p>
                      <p className="text-gray-500 text-xs">{roomPendingPercentage}% guests still need rooms.</p>
                    </div>
                  </div>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ================== MOBILE VIEW ================== */}
      <div className="block md:hidden max-w-md mx-auto bg-white min-h-screen">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <div>
            <h1 className="text-xl font-semibold text-gray-900">{selectedEvent?.name || "Your Event"}</h1>
            <p className="text-sm text-gray-500">
              {selectedEvent?.startDate ? new Date(selectedEvent.startDate).toDateString() : ""}
            </p>
          </div>
          <Link href="/settings">
             <Settings className="text-gray-400 w-6 h-6" />
          </Link>
        </div>

        {/* Buttons (Optimized Links) */}
        <div className="flex gap-3 p-4">
          
          {/* ✅ PROTECTED ADD GUEST BUTTON (MOBILE) */}
          {canWrite ? (
             <Link 
              href="/guest/single" 
              className="flex-1 bg-pink-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-pink-600 text-center"
             >
               Add Guest
             </Link>
          ) : (
            <Tooltip title={disabledTooltip}>
              <div className="flex-1 bg-gray-300 text-gray-500 py-3 px-4 rounded-lg font-medium text-center cursor-not-allowed flex items-center justify-center gap-2">
                <Lock size={16} /> Add Guest
              </div>
            </Tooltip>
          )}

          <Link 
            href="/roomAllocation"
            className="flex-1 border border-gray-200 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-50 text-center"
          >
            Add Room
          </Link>
        </div>

        {/* Key Metrics */}
        <div className="p-4">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Key Metrics</h2>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Total Guests</p>
              <p className="text-2xl font-bold text-gray-900">{data.totalGuests}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Rooms Allocated</p>
              <p className="text-2xl font-bold text-gray-900">{data.roomsAllocated}</p>
            </div>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Transport Arranged</p>
            <p className="text-2xl font-bold text-gray-900">{data.transportArranged}</p>
          </div>
        </div>

        {/* Pending Tasks Carousel */}
        <div className="p-4">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Pending Tasks</h2>
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2">
            {showThankYouReminder && (
              <Link
                href="/communication"
                className="min-w-[250px] snap-start bg-green-50 border border-green-200 rounded-lg p-4 block hover:bg-green-100 transition"
              >
                <p className="font-semibold text-gray-900 text-sm mb-1">Send Thank You Messages</p>
                <p className="text-xs text-gray-600">Event concluded. Share appreciation.</p>
              </Link>
            )}
            {showRsvpReminder && (
              <Link
                href="/communication"
                className="min-w-[250px] snap-start bg-yellow-50 border border-yellow-200 rounded-lg p-4 block hover:bg-yellow-100 transition"
              >
                <p className="font-semibold text-gray-900 text-sm mb-1">Pending RSVP Reminder</p>
                <p className="text-xs text-gray-600">{pendingPercentage}% RSVPs pending.</p>
              </Link>
            )}
            {showRoomReminder && (
              <Link
                href="/roomAllocation"
                className="min-w-[250px] snap-start bg-blue-50 border border-blue-200 rounded-lg p-4 block hover:bg-blue-100 transition"
              >
                <p className="font-semibold text-gray-900 text-sm mb-1">Room Allocation Reminder</p>
                <p className="text-xs text-gray-600">{roomPendingPercentage}% need rooms.</p>
              </Link>
            )}
          </div>
        </div>

        {/* ✅ PROTECTED QUICK ACTIONS (MOBILE) */}
        <div className="p-4">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3 max-h-[400px] overflow-y-auto">
            {quickActionButtons.map((action, i) => {
               // Locked State
               const isLocked = action.require === "WRITE" && !canWrite;
               
               if (isLocked) {
                 return (
                  <Tooltip key={i} title={disabledTooltip}>
                    <div className="flex flex-col items-center p-4 bg-gray-100 rounded-lg relative cursor-not-allowed opacity-70 border border-gray-200">
                      <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center mb-2">
                        <Lock className="text-white" size={20} />
                      </div>
                      <span className="text-sm font-medium text-gray-500 text-center">{action.label}</span>
                    </div>
                  </Tooltip>
                 )
               }

               // Normal Active State
               return (
                <Link
                  key={i}
                  href={action.path}
                  onClick={() => setNavigatingPath(`mob-${action.path}`)}
                  className={`flex flex-col items-center p-4 bg-gray-50 rounded-lg relative
                    hover:bg-gray-100 active:scale-95 transition
                    ${navigatingPath === `mob-${action.path}` ? "pointer-events-none" : ""}
                  `}
                >
                  {navigatingPath === `mob-${action.path}` && <LoadingOverlay />}
                  <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center mb-2">
                    <action.icon className="text-white" size={20} />
                  </div>
                  <span className="text-sm font-medium text-gray-900 text-center">{action.label}</span>
                </Link>
               );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default withAuth(Dashboard);