// "use client"
// import React, { useState, useEffect, useMemo } from 'react';
// import { Settings, Plus, Users, Hotel, Car, Eye, Bell,Send,FileText,BedDouble ,CalendarCheck, SquareMousePointer,BadgePlus,  } from 'lucide-react';
// import {
//   People, 
//   DirectionsCar,
//   CalendarToday
// } from '@mui/icons-material';
// import { withAuth } from '../../components/withAuth';
// import { useSession } from 'next-auth/react'; // Import useSession
// import { useSelector } from 'react-redux'; // Import useSelector
// import { RootState } from '../../lib/store'; // Import RootState+
// import { useRouter } from 'next/navigation';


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

// const REMINDER_STORAGE_KEY = 'pendingRsvpReminderLastShown';
// const ROOM_REMINDER_STORAGE_KEY = 'pendingRoomReminderLastShown';
// const THANKYOU_REMINDER_STORAGE_KEY = 'thankYouReminderLastShown';
// const REMINDER_INTERVAL_DAYS = 5;

// const Dashboard: React.FC = () => {
//   const [data, setData] = useState<DashboardData>({
//     totalGuests: 0,
//     roomsAllocated: 0,
//     roomsPending: 0,
//     transportArranged: 0,
//     pendingRSVPs: 0,
//     confirmedRSVPs: 0,
//     declinedRSVPs: 0,
//     unconfirmedGuests: 0
//   });
//   const [loading, setLoading] = useState(true);
//   const [showRsvpReminder, setShowRsvpReminder] = useState(false);
//   const [showRoomReminder, setShowRoomReminder] = useState(false);
//   const [showThankYouReminder, setShowThankYouReminder] = useState(false);
//  const { data: session } = useSession(); // Get session data
//   const { selectedEvent } = useSelector((state: RootState) => state.event); // Get selectedEvent from Redux
//   const router = useRouter();


//   useEffect(() => {
//   const fetchDashboardData = async () => {
//     try {
//       const EventID = selectedEvent?.id;
     
//        // Check if session or accessToken is missing
//       if (!session?.accessToken) {
//         console.warn('No access token found in session, cannot fetch dashboard data.');
//         setLoading(false);
//         // Optionally, you might want to redirect to login here or show a specific error
//         return;
//       }

//       const response = await fetch(
//         `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/event/${EventID}`,
//         {
//           method: 'GET',
//           headers: {
//             'Content-Type': 'application/json',
//              'Authorization': `Bearer ${session.accessToken}`, 
//           },
//         }
//       );

//       if (!response.ok) {
//         throw new Error(`Failed to fetch: ${response.statusText}`);
//       }

//       const data = await response.json();


//       const totalGuests = data.totalGuests || 0;
//       const roomsAllocated = data.roomsAllocated || 0;
//       const roomsPending = data.roomsPending ?? Math.max(totalGuests - roomsAllocated, 0);

//       const realData: DashboardData = {
//         totalGuests,
//         roomsAllocated,
//         roomsPending,
//         transportArranged: data.transportArranged || 0,
//         pendingRSVPs: data.pendingRSVPs ?? 0,
//         confirmedRSVPs: data.confirmedRSVPs ?? 0,
//         declinedRSVPs: data.declinedRSVPs ?? 0,
//         unconfirmedGuests: data.unconfirmedGuests ?? data.pendingRSVPs ?? 0
//       };

//         setData(realData);
//         setLoading(false);
//       } catch (err) {
//         console.error("Error:", err);
//         setData({
//           totalGuests: 0,
//           roomsAllocated: 0,
//           roomsPending: 0,
//           transportArranged: 0,
//           pendingRSVPs: 0,
//           confirmedRSVPs: 0,
//           declinedRSVPs: 0,
//           unconfirmedGuests: 0
//         });
//         setLoading(false);
//       }
//     };
//     fetchDashboardData();
//   }, []);

//   const pendingPercentage = useMemo(() => {
//     if (!data.totalGuests) return 0;
//     const cappedPending = Math.min(data.pendingRSVPs, data.totalGuests);
//     return Math.round((cappedPending / data.totalGuests) * 100);
//   }, [data.pendingRSVPs, data.totalGuests]);
//   console.log("Pending Percentage", pendingPercentage);
//   const roomPendingPercentage = useMemo(() => {
//     if (!data.totalGuests) return 0;
//     const pendingRooms = Math.min(
//       data.roomsPending ?? Math.max(data.totalGuests - data.roomsAllocated, 0),
//       data.totalGuests
//     );
//     return Math.round((pendingRooms / data.totalGuests) * 100);
//   }, [data.roomsPending, data.totalGuests, data.roomsAllocated]);

//   const eventEndDate = useMemo(() => {
//     if (!selectedEvent?.endDate) return null;
//     const parsed = new Date(selectedEvent.endDate);
//     return isNaN(parsed.getTime()) ? null : parsed;
//   }, [selectedEvent?.endDate]);

//   useEffect(() => {
//     if (loading) return;
//     if (typeof window === 'undefined') return;

//     const total = data.totalGuests || 0;
//     const pending = data.pendingRSVPs || 0;

//     if (total === 0) {
//       setShowRsvpReminder(false);
//       localStorage.removeItem(REMINDER_STORAGE_KEY);
//       return;
//     }

//     const ratio = Math.min(pending, total) / total;

//     if (ratio < 0.3) {
//       setShowRsvpReminder(false);
//       localStorage.removeItem(REMINDER_STORAGE_KEY);
//       return;
//     }

//     const lastShown = localStorage.getItem(REMINDER_STORAGE_KEY);
//     if (!lastShown) {
//       setShowRsvpReminder(true);
//       return;
//     }

//     const diffDays =
//       (Date.now() - new Date(lastShown).getTime()) / (1000 * 60 * 60 * 24);

//     setShowRsvpReminder(diffDays >= REMINDER_INTERVAL_DAYS);
//   }, [loading, data.pendingRSVPs, data.totalGuests]);

//   const handleDismissReminder = () => {
//     setShowRsvpReminder(false);
//     if (typeof window === 'undefined') return;
//     localStorage.setItem(REMINDER_STORAGE_KEY, new Date().toISOString());
//   };

//   useEffect(() => {
//     if (loading) return;
//     if (typeof window === 'undefined') return;

//     const total = data.totalGuests || 0;
//     const pending =
//       data.roomsPending ?? Math.max(total - (data.roomsAllocated || 0), 0);

//     if (total === 0) {
//       setShowRoomReminder(false);
//       localStorage.removeItem(ROOM_REMINDER_STORAGE_KEY);
//       return;
//     }

//     const ratio = Math.min(pending, total) / total;

//     if (ratio < 0.3) {
//       setShowRoomReminder(false);
//       localStorage.removeItem(ROOM_REMINDER_STORAGE_KEY);
//       return;
//     }

//     const lastShown = localStorage.getItem(ROOM_REMINDER_STORAGE_KEY);
//     if (!lastShown) {
//       setShowRoomReminder(true);
//       return;
//     }

//     const diffDays =
//       (Date.now() - new Date(lastShown).getTime()) / (1000 * 60 * 60 * 24);

//     setShowRoomReminder(diffDays >= REMINDER_INTERVAL_DAYS);
//   }, [loading, data.totalGuests, data.roomsPending, data.roomsAllocated]);

//   const handleDismissRoomReminder = () => {
//     setShowRoomReminder(false);
//     if (typeof window === 'undefined') return;
//     localStorage.setItem(ROOM_REMINDER_STORAGE_KEY, new Date().toISOString());
//   };

//   useEffect(() => {
//     if (loading) return;
//     if (typeof window === 'undefined') return;

//     if (!eventEndDate) {
//       setShowThankYouReminder(false);
//       localStorage.removeItem(THANKYOU_REMINDER_STORAGE_KEY);
//       return;
//     }

//     const now = new Date();
//     if (now <= eventEndDate) {
//       setShowThankYouReminder(false);
//       localStorage.removeItem(THANKYOU_REMINDER_STORAGE_KEY);
//       return;
//     }

//     const lastShown = localStorage.getItem(THANKYOU_REMINDER_STORAGE_KEY);
//     if (!lastShown) {
//       setShowThankYouReminder(true);
//       return;
//     }

//     const diffDays =
//       (Date.now() - new Date(lastShown).getTime()) / (1000 * 60 * 60 * 24);

//     setShowThankYouReminder(diffDays >= REMINDER_INTERVAL_DAYS);
//   }, [loading, eventEndDate?.getTime()]);

//   const handleDismissThankYouReminder = () => {
//     setShowThankYouReminder(false);
//     if (typeof window === 'undefined') return;
//     localStorage.setItem(THANKYOU_REMINDER_STORAGE_KEY, new Date().toISOString());
//   };

//  const quickActionButtons = [
//   { icon: BadgePlus, label: 'Create new event', sublabel: 'Guests', path: '/event/create' },
//   { icon: SquareMousePointer, label: 'Event Selection', sublabel: 'Rooms', path: '/event-selection' },
//   { icon: CalendarCheck, label: 'Sub Events Schedule', sublabel: 'Transport', path: '/subEvent/schedule' },
//   { icon: People, label: 'Manage Guests', sublabel: 'Itinerary', path: '/guest' },
//   { icon: Car, label: 'Arrange Transportation', sublabel: 'Itinerary', path: '/transport/list' },
//   { icon: BedDouble, label: 'Resorts', sublabel: 'Itinerary', path: '/resort' },
//   { icon: FileText, label: 'Reports', sublabel: 'Itinerary', path: '/reports' },
//   { icon: Send, label: 'Send Invitation', sublabel: 'Send Invitation', path: '/invitations/send' }
// ];

//   return (
//     <div>
//       {/* ================== DESKTOP VIEW ================== */}
//       <div className="hidden md:block p-6 bg-gray-50 min-h-svh" style={{ marginLeft: 'var(--drawer-width, 240px)' }}>
//         {/* Header */}
//         <div className="flex justify-between items-center mb-8">
//           <div>
//             <h1 className="text-4xl font-bold text-gray-800 mb-2">Dashboard</h1>
//             <p className="text-gray-500 text-sm">August 12, 2024 • 120 days until wedding</p>
//           </div>
//           <div className="flex items-center gap-3">
//             <button className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-full flex items-center gap-2 transition-colors">
//               <Plus size={16} /> Add Guest
//             </button>
//             <button className="border border-gray-300 text-gray-600 px-6 py-2 rounded-full hover:bg-gray-50 transition-colors">
//               Allocate Room
//             </button>
//             <button className="p-2 text-gray-500 hover:text-gray-700 transition-colors">
//               <Settings size={20} />
//             </button>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
//           {/* Left Column */}
//           <div className="lg:col-span-3">
//             {/* Key Metrics */}
//             <h2 className="text-xl font-bold text-gray-800 mb-4">Key Metrics</h2>
//             <div className="grid grid-cols-3 gap-4 mb-8">
//               <div className="bg-white rounded-lg shadow-sm p-6 text-center">
//                 <p className="text-gray-500 text-sm mb-2">Total Guests</p>
//                 <p className="text-4xl font-bold text-gray-800">
//                   {loading ? '...' : data.totalGuests}
//                 </p>
//               </div>
//               <div className="bg-white rounded-lg shadow-sm p-6 text-center">
//                 <p className="text-gray-500 text-sm mb-2">Rooms Allocated</p>
//                 <p className="text-4xl font-bold text-gray-800">
//                   {loading ? '...' : data.roomsAllocated}
//                 </p>
//               </div>
//               <div className="bg-white rounded-lg shadow-sm p-6 text-center">
//                 <p className="text-gray-500 text-sm mb-2">Transport</p>
//                 <p className="text-4xl font-bold text-gray-800">
//                   {loading ? '...' : data.transportArranged}
//                 </p>
//               </div>
//             </div>

//             {/* Quick Actions */}
//             <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
//             <div className="grid grid-cols-4 gap-4">
//               {quickActionButtons.map((action, i) => (
//                 <div key={i}
//       onClick={() => router.push(action.path)} 
//      className="bg-white rounded-lg shadow-sm p-6 text-center cursor-pointer hover:shadow-md hover:-translate-y-1 active:scale-95 transition-all"
// >
//                   <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center mx-auto mb-3">
//                     <action.icon className="text-white" size={24} />
//                   </div>
//                   <p className="text-gray-800 font-medium text-sm">{action.label}</p>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Right Column */}
//           <div className="lg:col-span-1">
//             <h2 className="text-xl font-bold text-gray-800 mb-4">Pending Tasks</h2>
//             <div className="bg-white rounded-lg shadow-sm p-4">
//               {showThankYouReminder && (
//                 <div className="mb-6 border border-green-200 rounded-lg p-3 bg-green-50">
//                   <div className="flex items-start mb-3">
//                     <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
//                       <Send className="text-green-600" size={16} />
//                     </div>
//                     <div>
//                       <p className="font-semibold text-gray-800 text-sm">
//                         Send Thank You Messages
//                       </p>
//                       <p className="text-gray-500 text-xs">
//                         {selectedEvent?.name ? `${selectedEvent.name} ` : 'Your event '}has ended.
//                         Share a thank you note with your guests.
//                       </p>
//                     </div>
//                   </div>
//                   <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
//                     <button
//                       onClick={() => router.push('/communication')}
//                       className="text-xs text-white bg-green-600 hover:bg-green-700 px-3 py-1 rounded-full font-semibold text-center"
//                     >
//                       Go to Communications
//                     </button>
//                     <button
//                       onClick={handleDismissThankYouReminder}
//                       className="text-xs text-pink-600 hover:text-pink-700 font-semibold text-center"
//                     >
//                       Remind later
//                     </button>
//                   </div>
//                 </div>
//               )}
//               {showRsvpReminder && (
//                 <div className="mb-6 border border-yellow-200 rounded-lg p-3 bg-yellow-50">
//                   <div className="flex items-start mb-3">
//                     <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
//                       <Bell className="text-yellow-600" size={16} />
//                     </div>
//                     <div>
//                       <p className="font-semibold text-gray-800 text-sm">
//                         Pending RSVP Reminder
//                       </p>
//                       <p className="text-gray-500 text-xs">
//                         {pendingPercentage}% of RSVPs are still pending. Send follow-ups to get responses.
//                       </p>
//                       <p className="text-gray-400 text-xs mt-1">
//                         This reminder returns every 10 days while 80% or more remain pending.
//                       </p>
//                     </div>
//                   </div>
//                   <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
//                     <button
//                       onClick={() => router.push('/communication')}
//                       className="text-xs text-white bg-pink-600 hover:bg-pink-700 px-3 py-1 rounded-full font-semibold text-center"
//                     >
//                       Go to Communications
//                     </button>
//                     <button
//                       onClick={handleDismissReminder}
//                       className="text-xs text-pink-600 hover:text-pink-700 font-semibold text-center"
//                     >
//                       Remind later
//                     </button>
//                   </div>
//                 </div>
//               )}
//               {showRoomReminder && (
//                 <div className="mb-6 border border-blue-200 rounded-lg p-3 bg-blue-50">
//                   <div className="flex items-start mb-3">
//                     <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
//                       <BedDouble className="text-blue-600" size={16} />
//                     </div>
//                     <div>
//                       <p className="font-semibold text-gray-800 text-sm">
//                         Room Allocation Reminder
//                       </p>
//                       <p className="text-gray-500 text-xs">
//                         {roomPendingPercentage}% of guests still waiting for rooms. Allocate accommodations soon.
//                       </p>
//                       <p className="text-gray-400 text-xs mt-1">
//                         This reminder returns every 10 days while 80% or more remain unallocated.
//                       </p>
//                     </div>
//                   </div>
//                   <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
//                     <button
//                       onClick={() => router.push('/roomAllocation')}
//                       className="text-xs text-white bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded-full font-semibold text-center"
//                     >
//                       Go to Room Allocation
//                     </button>
//                     <button
//                       onClick={handleDismissRoomReminder}
//                       className="text-xs text-pink-600 hover:text-pink-700 font-semibold text-center"
//                     >
//                       Remind later
//                     </button>
//                   </div>
//                 </div>
//               )}
//               {/* Send RSVP Reminders */}
//               {/* <div className="flex items-center justify-between mb-6">
//                 <div className="flex items-center">
//                   <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center mr-3">
//                     <Bell className="text-pink-500" size={16} />
//                   </div>
//                   <div>
//                     <p className="font-semibold text-gray-800 text-sm">Send RSVP Reminders</p>
//                     <p className="text-gray-500 text-xs">Deadline approaching</p>
//                   </div>
//                 </div>
//                 <button className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-1 rounded-full text-sm">
//                   Send
//                 </button>
//               </div> */}

//               {/* Follow Up */}
//               {/* <div className="flex items-center justify-between">
//                 <div className="flex items-center">
//                   <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center mr-3">
//                     <Bell className="text-pink-500" size={16} />
//                   </div>
//                   <div>
//                     <p className="font-semibold text-gray-800 text-sm">Follow Up on RSVPs</p>
//                     <p className="text-gray-500 text-xs">
//                       {loading ? '...' : data.unconfirmedGuests} guests not confirmed
//                     </p>
//                   </div>
//                 </div>
//                 <button className="border border-gray-300 text-gray-600 px-4 py-1 rounded-full text-sm hover:bg-gray-50">
//                   View
//                 </button>
//               </div> */}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ================== MOBILE VIEW ================== */}
//       <div className="block md:hidden max-w-md mx-auto bg-white min-h-screen">
//         {/* Header */}
//         <div className="flex items-center justify-between p-4 border-b border-gray-100">
//           <div>
//             <h1 className="text-xl font-semibold text-gray-900">The Smiths</h1>
//             <p className="text-sm text-gray-500">August 17, 2024 • 129 Days until wedding</p>
//           </div>
//           <Settings className="text-gray-400 w-6 h-6" />
//         </div>

//         {/* Buttons */}
//         <div className="flex gap-3 p-4">
//           <button className="flex-1 bg-pink-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-pink-600">
//             Add Guest
//           </button>
//           <button className="flex-1 border border-gray-200 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-50">
//             Add Room
//           </button>
//         </div>

//         {/* Key Metrics */}
//         <div className="p-4">
//           <h2 className="text-lg font-semibold text-gray-900 mb-4">Key Metrics</h2>
//           <div className="grid grid-cols-2 gap-4 mb-4">
//             <div className="bg-gray-50 p-4 rounded-lg">
//               <p className="text-sm text-gray-600 mb-1">Total Guests</p>
//               <p className="text-2xl font-bold text-gray-900">{loading ? '...' : data.totalGuests}</p>
//             </div>
//             <div className="bg-gray-50 p-4 rounded-lg">
//               <p className="text-sm text-gray-600 mb-1">Rooms Allocated</p>
//               <p className="text-2xl font-bold text-gray-900">{loading ? '...' : data.roomsAllocated}</p>
//             </div>
//           </div>
//           <div className="bg-gray-50 p-4 rounded-lg">
//             <p className="text-sm text-gray-600 mb-1">Transport Arranged</p>
//             <p className="text-2xl font-bold text-gray-900">{loading ? '...' : data.transportArranged}</p>
//           </div>
//         </div>

//         {/* Pending Tasks */}
//         <div className="p-4">
//           <h2 className="text-lg font-semibold text-gray-900 mb-4">Pending Tasks</h2>
//           <div className="space-y-3">
//             {showThankYouReminder && (
//               <div className="p-3 bg-green-50 rounded-lg border border-green-200">
//                 <p className="font-medium text-gray-900 text-sm mb-1">Send Thank You Messages</p>
//                 <p className="text-sm text-gray-600 mb-2">
//                   Event concluded. Share appreciation with your guests.
//                 </p>
//                 <div className="flex items-center justify-between text-xs text-gray-500">
//                   <button
//                     onClick={() => router.push('/communication')}
//                     className="text-white bg-green-600 hover:bg-green-700 px-3 py-1 rounded-full font-semibold"
//                   >
//                     Go
//                   </button>
//                   <button
//                     onClick={handleDismissThankYouReminder}
//                     className="text-pink-600 font-semibold hover:text-pink-700"
//                   >
//                     Remind later
//                   </button>
//                 </div>
//               </div>
//             )}
//             {showRsvpReminder && (
//               <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
//                 <p className="font-medium text-gray-900 text-sm mb-1">Pending RSVP Reminder</p>
//                 <p className="text-sm text-gray-600 mb-2">
//                   {pendingPercentage}% of RSVPs are pending. Follow up with guests soon.
//                 </p>
//                 <div className="flex items-center justify-between text-xs text-gray-500">
//                   <span>Repeats every 10 days while pending ≥ 80%</span>
//                   <div className="flex flex-col gap-2 items-stretch xs:flex-row xs:items-center">
//                     <button
//                       onClick={() => router.push('/communication')}
//                       className="text-white bg-pink-600 hover:bg-pink-700 px-3 py-1 rounded-full font-semibold text-center"
//                     >
//                       Go
//                     </button>
//                     <button
//                       onClick={handleDismissReminder}
//                       className="text-pink-600 font-semibold hover:text-pink-700 text-center"
//                     >
//                       Remind later
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             )}
//             {showRoomReminder && (
//               <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
//                 <p className="font-medium text-gray-900 text-sm mb-1">Room Allocation Reminder</p>
//                 <p className="text-sm text-gray-600 mb-2">
//                   {roomPendingPercentage}% of guests still need rooms assigned.
//                 </p>
//                 <div className="flex items-center justify-between text-xs text-gray-500">
//                   <span>Repeats every 10 days while unallocated ≥ 80%</span>
//                   <div className="flex flex-col gap-2 items-stretch xs:flex-row xs:items-center">
//                     <button
//                       onClick={() => router.push('/roomAllocation')}
//                       className="text-white bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded-full font-semibold text-center"
//                     >
//                       Go
//                     </button>
//                     <button
//                       onClick={handleDismissRoomReminder}
//                       className="text-pink-600 font-semibold hover:text-pink-700 text-center"
//                     >
//                       Remind later
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             )}
//             {/* <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
//               <div>
//                 <p className="font-medium text-gray-900">Send RSVP Reminders</p>
//                 <p className="text-sm text-gray-500">Deadline approaching</p>
//               </div>
//               <button className="text-blue-600 text-sm font-medium hover:text-blue-700">Send</button>
//             </div> */}
//             {/* <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
//               <div>
//                 <p className="font-medium text-gray-900">Follow Up on RSVPs</p>
//                 <p className="text-sm text-gray-500">{loading ? '...' : data.unconfirmedGuests} not confirmed</p>
//               </div>
//               <button className="text-blue-600 text-sm font-medium hover:text-blue-700">View</button>
//             </div> */}
//           </div>
//         </div>

//         {/* Quick Actions */}
//         <div className="p-4">
//   <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
//   <div className="grid grid-cols-2 gap-3 overflow-y-auto max-h-[400px]">
//     {quickActionButtons.map((action, i) => (
//       <div
//         key={i}
//         onClick={() => router.push(action.path)}
//         className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 active:scale-95 transition-all cursor-pointer"
//       >
//         <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center mb-2">
//           <action.icon className="text-white" size={20} />
//         </div>
//         <span className="text-sm font-medium text-gray-900 text-center">{action.label}</span>
//       </div>
//     ))}
//   </div>
// </div>
//       </div>
//     </div>
//   );
// };

// export default withAuth(Dashboard);

"use client";
import React, { useState, useEffect, useMemo } from "react";
import {
  Settings,
  Plus,
  Car,
  Eye,
  Bell,
  Send,
  FileText,
  BedDouble,
  CalendarCheck,
  SquareMousePointer,
  BadgePlus,
} from "lucide-react";
import { People } from "@mui/icons-material";
import { withAuth } from "../../components/withAuth";
import { useSession } from "next-auth/react";
import { useSelector } from "react-redux";
import { RootState } from "../../lib/store";
import { useRouter } from "next/navigation";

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

  const { data: session } = useSession();
  const { selectedEvent } = useSelector((state: RootState) => state.event);
  const router = useRouter();

  // ---------------- FETCH DASHBOARD ----------------
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const EventID = selectedEvent?.id;

        if (!session?.accessToken) {
          setLoading(false);
          return;
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/event/${EventID}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${session.accessToken}`,
            },
          }
        );

        if (!response.ok) throw new Error("Failed to fetch");

        const d = await response.json();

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

        setLoading(false);
      } catch (err) {
        console.error("Error:", err);
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const pendingPercentage = useMemo(() => {
    if (!data.totalGuests) return 0;
    return Math.round((data.pendingRSVPs / data.totalGuests) * 100);
  }, [data.pendingRSVPs, data.totalGuests]);

  const roomPendingPercentage = useMemo(() => {
    if (!data.totalGuests) return 0;
    return Math.round((data.roomsPending / data.totalGuests) * 100);
  }, [data.roomsPending, data.totalGuests]);

  // ---------------- REMINDERS WE ALWAYS SHOW ----------------
  const showRsvpReminder = data.pendingRSVPs > 0;
  const showRoomReminder = data.roomsPending > 0;

  const eventHasEnded = selectedEvent?.endDate
    ? new Date() > new Date(selectedEvent.endDate)
    : false;

  const showThankYouReminder = eventHasEnded;

  // ---------------- QUICK ACTION BUTTONS ----------------
  const quickActionButtons = [
    { icon: BadgePlus, label: "Create new event", path: "/event/create" },
    { icon: SquareMousePointer, label: "Event Selection", path: "/event-selection" },
    { icon: CalendarCheck, label: "Sub Events Schedule", path: "/subEvent/schedule" },
    { icon: People, label: "Manage Guests", path: "/guest" },
    { icon: Car, label: "Arrange Transportation", path: "/transport/list" },
    { icon: BedDouble, label: "Resorts", path: "/resort" },
    { icon: FileText, label: "Reports", path: "/reports" },
    { icon: Send, label: "Send Invitation", path: "/invitations/send" },
  ];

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
              August 12, 2024 • 120 days until wedding
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-full flex items-center gap-2 transition-colors">
              <Plus size={16} /> Add Guest
            </button>
            <button className="border border-gray-300 text-gray-600 px-6 py-2 rounded-full hover:bg-gray-50 transition-colors">
              Allocate Room
            </button>
            <button className="p-2 text-gray-500 hover:text-gray-700 transition-colors">
              <Settings size={20} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-3">
            {/* Key Metrics */}
            <h2 className="text-xl font-bold text-gray-800 mb-4">Key Metrics</h2>
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-white rounded-lg shadow-sm p-6 text-center">
                <p className="text-gray-500 text-sm mb-2">Total Guests</p>
                <p className="text-4xl font-bold text-gray-800">
                  {loading ? "..." : data.totalGuests}
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-sm p-6 text-center">
                <p className="text-gray-500 text-sm mb-2">Rooms Allocated</p>
                <p className="text-4xl font-bold text-gray-800">
                  {loading ? "..." : data.roomsAllocated}
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-sm p-6 text-center">
                <p className="text-gray-500 text-sm mb-2">Transport</p>
                <p className="text-4xl font-bold text-gray-800">
                  {loading ? "..." : data.transportArranged}
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-4 gap-4">
              {quickActionButtons.map((action, i) => (
                <div
                  key={i}
                  onClick={() => router.push(action.path)}
                  className="bg-white rounded-lg shadow-sm p-6 text-center cursor-pointer hover:shadow-md hover:-translate-y-1 active:scale-95 transition-all"
                >
                  <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center mx-auto mb-3">
                    <action.icon className="text-white" size={24} />
                  </div>
                  <p className="text-gray-800 font-medium text-sm">{action.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-1">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Pending Tasks</h2>
            <div className="bg-white rounded-lg shadow-sm p-4">

              {/* THANK YOU */}
              {showThankYouReminder && (
                <div
                  onClick={() => router.push("/communication")}
                  className="mb-6 border border-green-200 rounded-lg p-3 bg-green-50 cursor-pointer hover:bg-green-100 transition"
                >
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                      <Send className="text-green-600" size={16} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">
                        Send Thank You Messages
                      </p>
                      <p className="text-gray-500 text-xs">
                        Your event has ended. Share appreciation.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* RSVP */}
              {showRsvpReminder && (
                <div
                  onClick={() => router.push("/communication")}
                  className="mb-6 border border-yellow-200 rounded-lg p-3 bg-yellow-50 cursor-pointer hover:bg-yellow-100 transition"
                >
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center mr-3">
                      <Bell className="text-yellow-600" size={16} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">
                        Pending RSVP Reminder
                      </p>
                      <p className="text-gray-500 text-xs">
                        {pendingPercentage}% RSVPs still pending.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* ROOM */}
              {showRoomReminder && (
                <div
                  onClick={() => router.push("/roomAllocation")}
                  className="mb-6 border border-blue-200 rounded-lg p-3 bg-blue-50 cursor-pointer hover:bg-blue-100 transition"
                >
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                      <BedDouble className="text-blue-600" size={16} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">
                        Room Allocation Reminder
                      </p>
                      <p className="text-gray-500 text-xs">
                        {roomPendingPercentage}% guests still need rooms.
                      </p>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>

      {/* ================== MOBILE VIEW (simplified) ================== */}
      {/* ================== MOBILE VIEW ================== */}
<div className="block md:hidden max-w-md mx-auto bg-white min-h-screen">

{/* Header */}
<div className="flex items-center justify-between p-4 border-b border-gray-100">
  <div>
    <h1 className="text-xl font-semibold text-gray-900">
      {selectedEvent?.name || "Your Event"}
    </h1>
    <p className="text-sm text-gray-500">
      {selectedEvent?.startDate ? new Date(selectedEvent.startDate).toDateString() : ""}
    </p>
  </div>
  <Settings className="text-gray-400 w-6 h-6" />
</div>

{/* Buttons */}
<div className="flex gap-3 p-4">
  <button className="flex-1 bg-pink-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-pink-600">
    Add Guest
  </button>
  <button className="flex-1 border border-gray-200 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-50">
    Add Room
  </button>
</div>

{/* ================== KEY METRICS ================== */}
<div className="p-4">
  <h2 className="text-lg font-semibold text-gray-900 mb-4">Key Metrics</h2>

  <div className="grid grid-cols-2 gap-4 mb-4">
    <div className="bg-gray-50 p-4 rounded-lg">
      <p className="text-sm text-gray-600 mb-1">Total Guests</p>
      <p className="text-2xl font-bold text-gray-900">
        {loading ? "..." : data.totalGuests}
      </p>
    </div>
    <div className="bg-gray-50 p-4 rounded-lg">
      <p className="text-sm text-gray-600 mb-1">Rooms Allocated</p>
      <p className="text-2xl font-bold text-gray-900">
        {loading ? "..." : data.roomsAllocated}
      </p>
    </div>
  </div>

  <div className="bg-gray-50 p-4 rounded-lg">
    <p className="text-sm text-gray-600 mb-1">Transport Arranged</p>
    <p className="text-2xl font-bold text-gray-900">
      {loading ? "..." : data.transportArranged}
    </p>
  </div>
</div>

{/* ================== PENDING TASKS CAROUSEL ================== */}
<div className="p-4">
  <h2 className="text-lg font-semibold text-gray-900 mb-4">Pending Tasks</h2>

  <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2">

    {/* Thank You Card */}
    {showThankYouReminder && (
      <div
        className="min-w-[250px] snap-start bg-green-50 border border-green-200 rounded-lg p-4 cursor-pointer hover:bg-green-100 transition"
        onClick={() => router.push("/communication")}
      >
        <p className="font-semibold text-gray-900 text-sm mb-1">
          Send Thank You Messages
        </p>
        <p className="text-xs text-gray-600">
          Event concluded. Share appreciation.
        </p>
      </div>
    )}

    {/* RSVP Card */}
    {showRsvpReminder && (
      <div
        className="min-w-[250px] snap-start bg-yellow-50 border border-yellow-200 rounded-lg p-4 cursor-pointer hover:bg-yellow-100 transition"
        onClick={() => router.push("/communication")}
      >
        <p className="font-semibold text-gray-900 text-sm mb-1">
          Pending RSVP Reminder
        </p>
        <p className="text-xs text-gray-600">
          {pendingPercentage}% RSVPs pending.
        </p>
      </div>
    )}

    {/* Room Allocation Card */}
    {showRoomReminder && (
      <div
        className="min-w-[250px] snap-start bg-blue-50 border border-blue-200 rounded-lg p-4 cursor-pointer hover:bg-blue-100 transition"
        onClick={() => router.push("/roomAllocation")}
      >
        <p className="font-semibold text-gray-900 text-sm mb-1">
          Room Allocation Reminder
        </p>
        <p className="text-xs text-gray-600">
          {roomPendingPercentage}% need rooms.
        </p>
      </div>
    )}
  </div>
</div>

{/* ================== QUICK ACTIONS ================== */}
<div className="p-4">
  <h2 className="text-lg font-semibold text-gray-900 mb-4">
    Quick Actions
  </h2>
  <div className="grid grid-cols-2 gap-3 max-h-[400px] overflow-y-auto">
    {quickActionButtons.map((action, i) => (
      <div
        key={i}
        onClick={() => router.push(action.path)}
        className="flex flex-col items-center p-4 bg-gray-50 rounded-lg 
                   hover:bg-gray-100 cursor-pointer active:scale-95 transition"
      >
        <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center mb-2">
          <action.icon className="text-white" size={20} />
        </div>
        <span className="text-sm font-medium text-gray-900 text-center">
          {action.label}
        </span>
      </div>
    ))}
  </div>
</div>
</div>

    </div>
  );
};

export default withAuth(Dashboard);
