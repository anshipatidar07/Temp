// "use client";
// import React, { useState, useEffect } from "react";
// import { RootState } from "../../../lib/store";
// import {
//   Calendar,
//   Clock,
//   Users,
//   Bus,
//   Car,
//   Train,
//   Plane,
//   MapPin,
//   ChevronRight,
//   Search,
//   Filter,
//   Plus,
//   MoreVertical,
// } from "lucide-react";
// import { useRouter } from "next/navigation";
// import { useNavbar } from "../../../contexts/NavbarContext";
// import { withAuth } from "../../../components/withAuth";
// import { useSession } from "next-auth/react"; // Import useSession
// import { useSelector } from "react-redux";
// import Link from "next/link"; // Add this import
// import { TransportListSkeleton } from "@/components/ui/skeletons/transport-list-skeleton";

// const API_BASE_URL = "http://localhost:5000";



// interface Member {
//   id: string;
//   first_name: string;
//   last_name?: string;
// }

// interface TransportData {
//   id: string;
//   eventId: string;
//   date: Date | null; 
//   transportId?: string;
//   transportMode: string;
//   title: string;
//   pickupPoint: string;
//   dropPoint: string;
//   notes?: string;
//   guests: Member[];
//   isDraft?: boolean;
//   createdAt?: string;
// }

// interface GroupedTransport {
//   title: string;
//   transports: TransportData[];
//   totalMembers: number;
//   uniqueMembers: Member[];
//   transportModes: string[];
//   dateRange: {
//     earliest: string;
//     latest: string;
//   };
// }


// const TransportList: React.FC = () => {
//   const router = useRouter();
//   const { drawerOpen, isMobile } = useNavbar();
//  const selectedEvent = useSelector(
//     (state: RootState) => state.event.selectedEvent
//   );
//   const { data: session } = useSession(); // Get session data

//   const [transports, setTransports] = useState<TransportData[]>([]);
//   const [groupedTransports, setGroupedTransports] = useState<
//     GroupedTransport[]
//   >([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [filterMode, setFilterMode] = useState("all");
//   const [expandedCard, setExpandedCard] = useState<string | null>(null);

//   const [device, setDevice] = React.useState<
//   "mobile" | "tablet" | "desktop"
// >("desktop");

// React.useEffect(() => {
//   const updateDevice = () => {
//     const w = window.innerWidth;

//     if (w < 640) setDevice("mobile");        // phones
//     else if (w < 1024) setDevice("tablet");  // iPads
//     else setDevice("desktop");               // laptops
//   };

//   updateDevice();
//   window.addEventListener("resize", updateDevice);
//   return () => window.removeEventListener("resize", updateDevice);
// }, []);



//   // Function to group transports by title
//   const groupTransportsByTitle = (
//     transports: TransportData[]

    
//   ): GroupedTransport[] => {
//     // console.log("🚚 Incoming transports:", transports);
//     const grouped = transports.reduce((acc, transport) => {
//       const title = transport.title;

//      const parsedDate = new Date(transport.date);
// if (isNaN(parsedDate.getTime())) {
//    return acc; // skip transports with invalid dates
// }

//       if (!acc[title]) {
//         acc[title] = {
//           title,
//           transports: [],
//           totalMembers: 0,
//           uniqueMembers: [],
//           transportModes: [],
          
//           dateRange: {
//             earliest: transport.date,
//             latest: transport.date,
//           },
//         };
//       }

//       acc[title].transports.push(transport);
//       acc[title].totalMembers += transport.guests.length;

//       // Add unique members (avoid duplicates)
//       transport.guests.forEach((guest) => {
//         if (
//           !acc[title].uniqueMembers.find((member) => member.id === guest.id)
//         ) {
//           acc[title].uniqueMembers.push(guest);
//           // console.log(`✅ Added guest ${guest.first_name} (${guest.id}) to ${title}`);
//         }
//       });

//       // Add unique transport modes
//       if (!acc[title].transportModes.includes(transport.transportMode)) {
//         acc[title].transportModes.push(transport.transportMode);
//       }

//       // Update date range
//     const transportDate = transport.date
//   ? new Date(transport.date)
//   : null;

// if (!transportDate || isNaN(transportDate.getTime())) {
//   return acc; // skip invalid dates completely
// }

//       const earliestDate = new Date(acc[title].dateRange.earliest);
//       const latestDate = new Date(acc[title].dateRange.latest);

//       if (transportDate < earliestDate) {
//         acc[title].dateRange.earliest = transport.date;
//       }
//       if (transportDate > latestDate) {
//         acc[title].dateRange.latest = transport.date;
//       }

//       return acc;
//     }, {} as Record<string, GroupedTransport>);

//     // Sort transports within each group by creation date (newest first)
//     Object.values(grouped).forEach((group) => {
//       group.transports.sort((a, b) => {
//         const dateA = new Date(a.createdAt || a.date).getTime();
//         const dateB = new Date(b.createdAt || b.date).getTime();
//         return dateB - dateA; // Newest first
//       });
//     });

//     // Sort groups by the most recent transport in each group (newest first)
//     const sortedGroups = Object.values(grouped).sort((a, b) => {
//       const mostRecentA = new Date(
//         a.transports[0].createdAt || a.transports[0].date
//       ).getTime();
//       const mostRecentB = new Date(
//         b.transports[0].createdAt || b.transports[0].date
//       ).getTime();
//       return mostRecentB - mostRecentA; // Newest first
//     });

//     return sortedGroups;
//   };

//   useEffect(() => {
//     const fetchTransports = async () => {
//       try {
//         const response = await fetch(
//           `${API_BASE_URL}/api/transport/event/${selectedEvent?.id}`,
//           {
//             method: "GET",
//             headers: {
//               "Content-Type": "application/json",
//               Authorization: `Bearer ${session?.accessToken || ""}`, // safer null check
//             },
//           }
//         );
//         if (!response.ok) throw new Error("Failed to fetch transports");
//         const data = await response.json();
//         console.log("Transport data received:", data);
//         console.log("First transport ID:", data[0]?.id);
//         setTransports(data); // API should return an array of transports

//         // Sort transports by creation date (newest first) before grouping
//         const sortedData = data.sort((a: TransportData, b: TransportData) => {
//           const dateA = new Date(a.createdAt || a.date).getTime();
//           const dateB = new Date(b.createdAt || b.date).getTime();
//           return dateB - dateA; // Newest first
//         });

//         // Group transports by title
//         const grouped = groupTransportsByTitle(sortedData);
//         setGroupedTransports(grouped);
//       } catch (err) {
//         console.error("Error fetching transports:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchTransports();
//   }, []);

//   const getTransportIcon = (mode: string) => {
//     const iconClass = "w-5 h-5";
//     switch (mode) {
//       case "bus":
//         return <Bus className={iconClass} />;
//       case "cab":
//         return <Car className={iconClass} />;
//       case "train":
//         return <Train className={iconClass} />;
//       case "flight":
//         return <Plane className={iconClass} />;
//       default:
//         return <Car className={iconClass} />;
//     }
//   };

//   const getTransportColor = (mode: string) => {
//     switch (mode) {
//       case "bus":
//         return "bg-blue-100 text-blue-700 border-blue-200";
//       case "cab":
//         return "bg-purple-100 text-purple-700 border-purple-200";
//       case "train":
//         return "bg-green-100 text-green-700 border-green-200";
//       case "flight":
//         return "bg-orange-100 text-orange-700 border-orange-200";
//       default:
//         return "bg-gray-100 text-gray-700 border-gray-200";
//     }
//   };

//   const formatDate = (dateString?: string) => {
//   if (!dateString) return "—";

//   const date = new Date(dateString);
//   if (isNaN(date.getTime())) return "—";

//   return date.toLocaleDateString("en-US", {
//     weekday: "short",
//     month: "short",
//     day: "numeric",
//     year: "numeric",
//   });
// };

//   const formatTime = (timeString: string) => {
//     if (!timeString) return "";

//     // If it looks like plain "HH:mm"
//     if (/^\d{2}:\d{2}$/.test(timeString)) {
//       return timeString;
//     }

//     // Otherwise, try parsing as Date
//     const date = new Date(timeString);
//     if (isNaN(date.getTime())) return timeString; // fallback if invalid

//     return date.toLocaleTimeString("en-US", {
//       hour: "2-digit",
//       minute: "2-digit",
//       hour12: true,
//     });
//   };

//   const filteredGroupedTransports = groupedTransports.filter((group) => {
//     const title = group.title?.toLowerCase() || "";
//     const matchesSearch = title.includes(searchTerm.toLowerCase());
//     const matchesFilter =
//       filterMode === "all" || group.transportModes.includes(filterMode);
//     return matchesSearch && matchesFilter;
//   });

//   //-----------------------LOADING SCREEN ------------------------------------
//   if (loading) {
//     return <TransportListSkeleton />;
//   }

//   function MobileStat({
//   label,
//   value,
//   icon,
//   bg,
// }: {
//   label: string;
//   value: number;
//   icon: React.ReactNode;
//   bg: string;
// }) {
//   return (
//     <div className="bg-white border border-gray-200 rounded-xl p-3 flex items-center justify-between">
//       <div>
//         <p className="text-xs text-gray-500">{label}</p>
//         <p className="text-lg font-bold text-gray-900">{value}</p>
//       </div>
//       <div className={`p-2 rounded-lg ${bg}`}>{icon}</div>
//     </div>
//   );
// }



//   //-----------------------Mobile view ------------------------------------
//   if (device === "mobile") {
//     return (
//       <div className="min-h-screen bg-gray-50 px-4 pb-28">
//         {/* Header */}
//         <div className="flex flex-col">
//           <div>
//             <h1 className="text-xl font-bold text-gray-900 text-center py-4">
//               Manage Transport
//             </h1>
//           </div>

//           {/* Primary Actions */}
//           <div className="space-y-3 mb-6 ">
//             <Link
//               href="/transport/create"
//               className="w-full bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 shadow-sm"
//             >
//               <Plus className="w-4 h-4" /> {/* Added icon for better mobile UX */}
//               New Transport
//               <ChevronRight className="w-4 h-4" />
//             </Link>

//             <Link
//               href="/transport/grid"
//               className="w-full bg-pink-100 text-pink-700 py-3 rounded-xl font-medium flex items-center justify-center gap-2"
//             >
//               Edit Bulk Transport
//               <ChevronRight className="w-4 h-4" />
//             </Link>
//           </div>
//         </div>

//         {/* Search & Filter */}
//         <div className="space-y-3 mb-6">
//           <div className="relative">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
//             <input
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               placeholder="Search transports..."
//               className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-pink-500"
//             />
//           </div>

//           <div className="relative">
//             <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
//             <select
//               value={filterMode}
//               onChange={(e) => setFilterMode(e.target.value)}
//               className="w-full pl-10 pr-8 py-3 rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-pink-500"
//             >
//               <option value="all">All Modes</option>
//               <option value="flight">Flight</option>
//               <option value="train">Train</option>
//               <option value="bus">Bus</option>
//               <option value="cab">Cab</option>
//             </select>
//           </div>
//         </div>

//         {/* Stats Cards */}
//         <div className="grid grid-cols-2 gap-3 mb-6">
//           <MobileStat
//             label="Groups"
//             value={groupedTransports.length}
//             icon={<Bus className="w-5 h-5 text-blue-600" />}
//             bg="bg-blue-100"
//           />
//           <MobileStat
//             label="Transports"
//             value={transports.length}
//             icon={<MapPin className="w-5 h-5 text-green-600" />}
//             bg="bg-green-100"
//           />
//           <MobileStat
//             label="Drafts"
//             value={transports.filter((t) => t.isDraft).length}
//             icon={<Clock className="w-5 h-5 text-yellow-600" />}
//             bg="bg-yellow-100"
//           />
//           <MobileStat
//             label="Members"
//             value={groupedTransports.reduce((t, g) => t + g.uniqueMembers.length, 0)}
//             icon={<Users className="w-5 h-5 text-purple-600" />}
//             bg="bg-purple-100"
//           />
//         </div>

//         {/* Transport Groups */}
//         <div className="space-y-4">
//           {filteredGroupedTransports.map((group) => (
//             <div
//               key={group.title}
//               className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm"
//             >
//               <button
//                 onClick={() =>
//                   setExpandedCard(expandedCard === group.title ? null : group.title)
//                 }
//                 className="w-full flex justify-between items-center"
//               >
//                 <div className="text-left">
//                   <p className="font-semibold text-gray-900">{group.title}</p>
//                   <p className="text-xs text-gray-500 mt-0.5">
//                     {group.transports.length} transports ·{" "}
//                     {group.uniqueMembers.length} members
//                   </p>
//                 </div>
//                 <ChevronRight
//                   className={`w-5 h-5 text-gray-400 transition-transform ${
//                     expandedCard === group.title ? "rotate-90" : ""
//                   }`}
//                 />
//               </button>

//               {expandedCard === group.title && (
//                 <div className="mt-4 space-y-3">
//                   {group.transports.map((t) => (
//                     <div
//                       key={t.id}
//                       className="bg-gray-50 rounded-lg p-3 border border-gray-200"
//                     >
//                       <div className="flex justify-between items-start">
//                         <div className="flex gap-3">
//                           {/* Transport Icon */}
//                           <div className={`p-2 rounded-lg border h-fit ${getTransportColor(t.transportMode)}`}>
//                             {getTransportIcon(t.transportMode)}
//                           </div>
                          
//                           <div className="flex-1">
//                             <p className="text-sm font-bold text-gray-900">
//                               {t.transportId || "No ID"}
//                             </p>
//                             <p className="text-xs text-gray-600 mt-1 uppercase font-medium">
//                               {t.transportMode}
//                             </p>
//                             <p className="text-xs text-gray-500 mt-1">
//                               {t.pickupPoint} → {t.dropPoint}
//                             </p>
//                             <p className="text-[10px] text-blue-600 font-semibold mt-2">
//                               {formatDate(t.date)} {/* Fixed: Use date instead of date */}
//                             </p>
//                           </div>
//                         </div>

//                         {/* Explicit View Details Button */}
//                         <Link
//                           href={`/transport/${t.id}`}
//                           className="px-3 py-1.5 bg-blue-600 text-white text-xs font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
//                         >
//                           View Details
//                         </Link>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//       </div>
//     );
//   }

//   //-----------------------Desktop view ------------------------------------
//   return (

//    <> 
   
//   <div
//     className={`min-h-screen bg-gray-50 transition-all duration-300 ${
//       !isMobile ? `ml-[var(--drawer-width)]` : "ml-0"
//     }`}
//   >
//     {/* Header */}
//     <div className="bg-gray-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="py-8">
//           {/* Title + Actions */}
//           <div className="flex items-center justify-between">
//             <h1 className="text-2xl font-bold text-gray-900">
//               Manage Transport
//             </h1>

//             <div className="flex items-center gap-x-4">
//               <Link
//                 href="/transport/create"
//                 className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2"
//               >
//                 <span>New Transport</span>
//                 <ChevronRight className="w-4 h-4" />
//               </Link>

//               <Link
//                 href="/transport/grid"
//                 className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2"
//               >
//                 <span>Edit Bulk Transport</span>
//                 <ChevronRight className="w-4 h-4" />
//               </Link>
//             </div>
//           </div>

//           {/* Search and Filter */}
//           <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
//             <div className="flex-1 relative">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//               <input
//                 type="text"
//                 placeholder="Search transports..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//               />
//             </div>

//             <div className="relative">
//               <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//               <select
//                 value={filterMode}
//                 onChange={(e) => setFilterMode(e.target.value)}
//                 className="appearance-none pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white min-w-[160px]"
//               >
//                 <option value="all">All Modes</option>
//                 <option value="flight">Flight</option>
//                 <option value="train">Train</option>
//                 <option value="bus">Bus</option>
//                 <option value="cab">Cab</option>
//               </select>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>

//     {/* Summary Stats */}
//     <div className="mt-0.5 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-3 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//       <div className="bg-white p-6 rounded-xl border border-gray-200">
//         <div className="flex items-center justify-between">
//           <div>
//             <p className="text-sm font-medium text-gray-600">
//               Transport Groups
//             </p>
//             <p className="text-2xl font-bold text-gray-900">
//               {groupedTransports.length}
//             </p>
//           </div>
//           <div className="p-3 bg-blue-100 rounded-lg">
//             <Bus className="w-6 h-6 text-blue-600" />
//           </div>
//         </div>
//       </div>

//       <div className="bg-white p-6 rounded-xl border border-gray-200">
//         <div className="flex items-center justify-between">
//           <div>
//             <p className="text-sm font-medium text-gray-600">
//               Total Transports
//             </p>
//             <p className="text-2xl font-bold text-gray-900">
//               {transports.length}
//             </p>
//           </div>
//           <div className="p-3 bg-green-100 rounded-lg">
//             <MapPin className="w-6 h-6 text-green-600" />
//           </div>
//         </div>
//       </div>

       

//       <div className="bg-white p-6 rounded-xl border border-gray-200">
//         <div className="flex items-center justify-between">
//           <div>
//             <p className="text-sm font-medium text-gray-600">
//               Total Members
//             </p>
//             <p className="text-2xl font-bold text-gray-900">
//               {groupedTransports.reduce(
//                 (total, group) => total + group.uniqueMembers.length,
//                 0
//               )}
//             </p>
//           </div>
//           <div className="p-3 bg-purple-100 rounded-lg">
//             <Users className="w-6 h-6 text-purple-600" />
//           </div>
//         </div>
//       </div>
//     </div>

//     {/* Content */}
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//     {filteredGroupedTransports.length === 0 ? (
//           <div className="text-center py-16">
//             <div className="mx-auto h-24 w-24 text-gray-400 mb-4">
//               <Bus className="w-full h-full" />
//             </div>
//             <h3 className="text-lg font-medium text-gray-900 mb-2">
//               No transports found
//             </h3>
//             <p className="text-gray-600">
//               {searchTerm || filterMode !== "all"
//                 ? "Try adjusting your search or filter criteria"
//                 : "Get started by creating your first transport arrangement"}
//             </p>
//           </div>
//         ) : (
//           <div className="space-y-4">
//             {filteredGroupedTransports.map((group) => (
//               <div
//                 key={group.title}
//                 className={`bg-white rounded-xl border border-gray-200 hover:border-gray-300 transition-all duration-200 hover:shadow-lg ${
//                   expandedCard === group.title ? "shadow-lg" : "shadow-sm"
//                 }`}
//               >
//                 {/* Main Card Content */}
//                 <div className="p-6">
//                   <div className="flex items-start justify-between">
//                     {/* Left Content */}
//                     <div className="flex-1">
//                       {/* Title and Status */}
//                       <div className="flex items-center gap-3 mb-4">
//                         <h3 className="text-xl font-semibold text-gray-900">
//                           {group.title}
//                         </h3>
//                         <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
//                           {group.transports.length} transport
//                           {group.transports.length > 1 ? "s" : ""}
//                         </span>
//                         {group.transports.some((t) => t.isDraft) && (
//                           <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
//                             Has Drafts
//                           </span>
//                         )}
//                       </div>

//                       {/* Transport Details Row */}
//                       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
//                         {/* Transport Modes */}
//                         <div className="flex items-center space-x-3">
//                           <div className="flex space-x-1">
//                             {group.transportModes
//                               .slice(0, 2)
//                               .map((mode, index) => (
//                                 <div
//                                   key={index}
//                                   className={`p-2 rounded-lg border ${getTransportColor(
//                                     mode
//                                   )}`}
//                                 >
//                                   {getTransportIcon(mode)}
//                                 </div>
//                               ))}
//                             {group.transportModes.length > 2 && (
//                               <div className="p-2 rounded-lg border bg-gray-100 text-gray-600">
//                                 <span className="text-xs">
//                                   +{group.transportModes.length - 2}
//                                 </span>
//                               </div>
//                             )}
//                           </div>
//                           <div>
//                             <p className="text-sm text-gray-500">
//                               Transport Modes
//                             </p>
//                             <p className="font-medium text-gray-900">
//                               {group.transportModes.join(", ")}
//                             </p>
//                           </div>
//                         </div>

//                         {/* Date Range */}
//                         <div className="flex items-center space-x-3">
//                           <div className="p-3 rounded-lg bg-gray-100 text-gray-600">
//                             <Calendar className="w-5 h-5" />
//                           </div>
//                           <div>
//                             <p className="text-sm text-gray-500">Date</p>
//                             <p className="font-medium text-gray-900">
//                               {group.dateRange.earliest ===
//                               group.dateRange.latest
//                                 ? formatDate(group.dateRange.earliest)
//                                 : `${formatDate(
//                                     group.dateRange.earliest
//                                   )} - ${formatDate(group.dateRange.latest)}`}
//                             </p>
//                           </div>
//                         </div>

//                         {/* Total Transports */}
//                         <div className="flex items-center space-x-3">
//                           <div className="p-3 rounded-lg bg-gray-100 text-gray-600">
//                             <Bus className="w-5 h-5" />
//                           </div>
//                           <div>
//                             <p className="text-sm text-gray-500">
//                               Total Transports
//                             </p>
//                             <p className="font-medium text-gray-900">
//                               {group.transports.length}
//                             </p>
//                           </div>
//                         </div>

//                         {/* Members */}
//                         <div className="flex items-center space-x-3">
//                           <div className="p-3 rounded-lg bg-gray-100 text-gray-600">
//                             <Users className="w-5 h-5" />
//                           </div>
//                           <div>
//                             <p className="text-sm text-gray-500">
//                               Total Members
//                             </p>
//                             <div className="flex items-center space-x-2">
//                               <p className="font-medium text-gray-900">
//                                 {group.uniqueMembers.length} people
//                               </p>
//                               <div className="flex -space-x-1">
//                                 {group.uniqueMembers
//                                   .slice(0, 3)
//                                   .map((member, index) => (
//                                     <div
//                                       key={member.id}
//                                       className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs font-medium border-2 border-white"
//                                       title={`${member.first_name} ${
//                                         member.last_name || ""
//                                       }`}
//                                     >
//                                       {member.first_name
//                                         ?.charAt(0)
//                                         .toUpperCase() || "?"}
//                                     </div>
//                                   ))}
//                                 {group.uniqueMembers.length > 3 && (
//                                   <div className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 text-xs font-medium border-2 border-white">
//                                     +{group.uniqueMembers.length - 3}
//                                   </div>
//                                 )}
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Right Actions */}
//                     <div className="flex items-center space-x-2 ml-4">
//                       <button
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           setExpandedCard(
//                             expandedCard === group.title ? null : group.title
//                           );
//                         }}
//                         className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors duration-200"
//                       >
//                         <ChevronRight
//                           className={`w-5 h-5 transition-transform duration-200 ${
//                             expandedCard === group.title ? "rotate-90" : ""
//                           }`}
//                         />
//                       </button>
//                       {/* <button
//                         onClick={(e) => e.stopPropagation()}
//                         className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors duration-200"
//                       >
//                         <MoreVertical className="w-5 h-5" />
//                       </button> */}
//                     </div>
//                   </div>

//                   {/* Expanded Details */}
//                   {expandedCard === group.title && (
//                     <div className="mt-6 pt-6 border-t border-gray-200 space-y-6">
//                       {/* Individual Transports */}
//                       <div>
//                         <h4 className="text-sm font-medium text-gray-900 mb-4">
//                           Individual Transports ({group.transports.length})
//                         </h4>
//                         <div className="space-y-4">
//                           {group.transports.map((transport) => (
//                             <div
//                               key={transport.id}
//                               className="p-4 bg-gray-50 rounded-lg border border-gray-200"
//                             >
//                               <div className="flex items-start justify-between">
//                                 <div className="flex-1">
//                                   <div className="flex items-center gap-3 mb-3">
//                                     <div
//                                       className={`p-2 rounded-lg border ${getTransportColor(
//                                         transport.transportMode
//                                       )}`}
//                                     >
//                                       {getTransportIcon(
//                                         transport.transportMode
//                                       )}
//                                     </div>
//                                     <div>
//                                       <p className="font-medium text-gray-900">
//                                         {transport.transportId || "No ID"}
//                                       </p>
//                                       <p className="text-sm text-gray-500 capitalize">
//                                         {transport.transportMode}
//                                       </p>
//                                     </div>
//                                     {transport.isDraft && (
//                                       <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2 py-1 rounded-full">
//                                         Draft
//                                       </span>
//                                     )}
//                                   </div>

//                                   <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
//                                     <div>
//                                       <p className="text-gray-500">Date</p>
//                                       <p className="font-medium">
//                                         {formatDate(transport.date)}
//                                       </p>
//                                     </div>
//                                     <div>
//                                       <p className="text-gray-500">Route</p>
//                                       <p className="font-medium">
//                                         {transport.pickupPoint} →{" "}
//                                         {transport.dropPoint}
//                                       </p>
//                                     </div>
//                                     <div>
//                                       <p className="text-gray-500">Members</p>
//                                       <p className="font-medium">
//                                         {transport.guests.length} people
//                                       </p>
//                                     </div>
//                                   </div>

//                                   {transport.notes && (
//                                     <div className="mt-3">
//                                       <p className="text-gray-500 text-sm">
//                                         Notes
//                                       </p>
//                                       <p className="text-sm text-gray-700 mt-1">
//                                         {transport.notes}
//                                       </p>
//                                     </div>
//                                   )}
//                                 </div>

//                                 <Link
//                                   href={`/transport/${transport.id}`}
//                                   onClick={(e) => e.stopPropagation()} // Prevents clicking the link from triggering any parent click events
//                                   className="ml-4 px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors duration-200"
//                                 >
//                                   View Details
//                                 </Link>
//                               </div>
//                             </div>
//                           ))}
//                         </div>
//                       </div>

//                       {/* All Total Members */}
//                       <div>
//                         <h4 className="text-sm font-medium text-gray-900 mb-3">
//                           Total Members ({group.uniqueMembers.length})
//                         </h4>
//                         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
//                           {group.uniqueMembers.map((member) => (
//                             <div
//                               key={member.id}
//                               className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg"
//                             >
//                               <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-sm font-medium">
//                                 {member.first_name?.charAt(0).toUpperCase() ||
//                                   "?"}
//                               </div>
//                               <div className="min-w-0">
//                                 <p className="text-sm font-medium text-gray-900 truncate">
//                                   {member.first_name} {member.last_name || ""}
//                                 </p>
//                               </div>
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//     </div>
//   </div>

//   </> 
// );

// };

// export default withAuth(TransportList);
// 

"use client";
import React, { useState, useEffect } from "react";
import { RootState } from "../../../lib/store";
import {
  Calendar,
  Clock,
  Users,
  Bus,
  Car,
  Train,
  Plane,
  MapPin,
  ChevronRight,
  Search,
  Filter,
  Plus,
  Lock, // ✅ Added Lock Icon
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useNavbar } from "../../../contexts/NavbarContext";
import { withAuth } from "../../../components/withAuth";
import { useSession } from "next-auth/react";
import { useSelector } from "react-redux";
import Link from "next/link";
import { TransportListSkeleton } from "@/components/ui/skeletons/transport-list-skeleton";
// ✅ Added Tooltip Import
import { Tooltip } from "@mui/material";
// ✅ Added Access Hook
import { useAccess } from "../../../hooks/useAccess"; 

const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}`;

interface Member {
  id: string;
  first_name: string;
  last_name?: string;
}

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
  isDraft?: boolean;
  createdAt?: string;
}

interface GroupedTransport {
  title: string;
  transports: TransportData[];
  totalMembers: number;
  uniqueMembers: Member[];
  transportModes: string[];
  dateRange: {
    earliest: string;
    latest: string;
  };
}

const TransportList: React.FC = () => {
  const router = useRouter();
  const { isMobile } = useNavbar(); 
  const selectedEvent = useSelector(
    (state: RootState) => state.event.selectedEvent
  );
  const { data: session } = useSession();

  // ✅ GET PERMISSION STATUS
  const { canWrite } = useAccess();
  const disabledTooltip = "You need 'Write' access to manage transport.";

  const [transports, setTransports] = useState<TransportData[]>([]);
  const [groupedTransports, setGroupedTransports] = useState<GroupedTransport[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterMode, setFilterMode] = useState("all");
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const [device, setDevice] = React.useState<"mobile" | "tablet" | "desktop">("desktop");

  useEffect(() => {
    const updateDevice = () => {
      const w = window.innerWidth;
      if (w < 640) setDevice("mobile");
      else if (w < 1024) setDevice("tablet");
      else setDevice("desktop");
    };

    updateDevice();
    window.addEventListener("resize", updateDevice);
    return () => window.removeEventListener("resize", updateDevice);
  }, []);

  const groupTransportsByTitle = (transports: TransportData[]): GroupedTransport[] => {
    const grouped = transports.reduce((acc, transport) => {
      const title = transport.title;
      const parsedDate = new Date(transport.date);
      if (isNaN(parsedDate.getTime())) {
        return acc; 
      }

      if (!acc[title]) {
        acc[title] = {
          title,
          transports: [],
          totalMembers: 0,
          uniqueMembers: [],
          transportModes: [],
          dateRange: {
            earliest: transport.date,
            latest: transport.date,
          },
        };
      }

      acc[title].transports.push(transport);
      acc[title].totalMembers += transport.guests.length;

      transport.guests.forEach((guest) => {
        if (!acc[title].uniqueMembers.find((member) => member.id === guest.id)) {
          acc[title].uniqueMembers.push(guest);
        }
      });

      if (!acc[title].transportModes.includes(transport.transportMode)) {
        acc[title].transportModes.push(transport.transportMode);
      }

      const transportDate = new Date(transport.date);
      const earliestDate = new Date(acc[title].dateRange.earliest);
      const latestDate = new Date(acc[title].dateRange.latest);

      if (transportDate < earliestDate) {
        acc[title].dateRange.earliest = transport.date;
      }
      if (transportDate > latestDate) {
        acc[title].dateRange.latest = transport.date;
      }

      return acc;
    }, {} as Record<string, GroupedTransport>);

    Object.values(grouped).forEach((group) => {
      group.transports.sort((a, b) => {
        const dateA = new Date(a.createdAt || a.date).getTime();
        const dateB = new Date(b.createdAt || b.date).getTime();
        return dateB - dateA; 
      });
    });

    const sortedGroups = Object.values(grouped).sort((a, b) => {
      const mostRecentA = new Date(a.transports[0].createdAt || a.transports[0].date).getTime();
      const mostRecentB = new Date(b.transports[0].createdAt || b.transports[0].date).getTime();
      return mostRecentB - mostRecentA;
    });

    return sortedGroups;
  };

  useEffect(() => {
    const fetchTransports = async () => {
      if (!selectedEvent?.id || !session?.accessToken) {
        setLoading(false);
        return;
      }
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/transport/event/${selectedEvent.id}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${session.accessToken}`,
            },
          }
        );
        if (!response.ok) throw new Error("Failed to fetch transports");
        const data = await response.json();
        setTransports(data);

        const sortedData = data.sort((a: TransportData, b: TransportData) => {
          const dateA = new Date(a.createdAt || a.date).getTime();
          const dateB = new Date(b.createdAt || b.date).getTime();
          return dateB - dateA;
        });

        const grouped = groupTransportsByTitle(sortedData);
        setGroupedTransports(grouped);
      } catch (err) {
        console.error("Error fetching transports:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTransports();
  }, [selectedEvent?.id, session?.accessToken]);

  const getTransportIcon = (mode: string) => {
    const iconClass = "w-5 h-5";
    switch (mode) {
      case "bus": return <Bus className={iconClass} />;
      case "cab": return <Car className={iconClass} />;
      case "train": return <Train className={iconClass} />;
      case "flight": return <Plane className={iconClass} />;
      default: return <Car className={iconClass} />;
    }
  };

  const getTransportColor = (mode: string) => {
    switch (mode) {
      case "bus": return "bg-blue-100 text-blue-700 border-blue-200";
      case "cab": return "bg-purple-100 text-purple-700 border-purple-200";
      case "train": return "bg-green-100 text-green-700 border-green-200";
      case "flight": return "bg-orange-100 text-orange-700 border-orange-200";
      default: return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return "—";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "—";
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = (timeString?: string) => {
    if (!timeString) return "";
    
    if (/^\d{2}:\d{2}$/.test(timeString)) {
        const [hours, minutes] = timeString.split(':');
        const date = new Date();
        date.setHours(parseInt(hours), parseInt(minutes));
        return date.toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
            hour12: true
        });
    }

    const date = new Date(timeString);
    if (!isNaN(date.getTime())) {
        return date.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
        });
    }
    
    return timeString;
  };

  const filteredGroupedTransports = groupedTransports.filter((group) => {
    const title = group.title?.toLowerCase() || "";
    const matchesSearch = title.includes(searchTerm.toLowerCase());
    const matchesFilter = filterMode === "all" || group.transportModes.includes(filterMode);
    return matchesSearch && matchesFilter;
  });

  if (loading) return <TransportListSkeleton />;

  function MobileStat({ label, value, icon, bg }: { label: string; value: number; icon: React.ReactNode; bg: string; }) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-3 flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-500">{label}</p>
          <p className="text-lg font-bold text-gray-900">{value}</p>
        </div>
        <div className={`p-2 rounded-lg ${bg}`}>{icon}</div>
      </div>
    );
  }

  // ----------------------- MOBILE VIEW ------------------------------------
  if (device === "mobile") {
    return (
      <div className="min-h-screen bg-gray-50 px-4 pb-28">
        <div className="flex flex-col">
          <h1 className="text-xl font-bold text-gray-900 text-center py-4">Manage Transport</h1>
          <div className="space-y-3 mb-6 ">
            
            {/* ✅ PROTECTED MOBILE BUTTONS */}
            {canWrite ? (
              <>
                <Link href="/transport/create" className="w-full bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 shadow-sm">
                  <Plus className="w-4 h-4" /> New Transport <ChevronRight className="w-4 h-4" />
                </Link>
                <Link href="/transport/grid" className="w-full bg-pink-100 text-pink-700 py-3 rounded-xl font-medium flex items-center justify-center gap-2">
                  Edit Bulk Transport <ChevronRight className="w-4 h-4" />
                </Link>
              </>
            ) : (
              <>
                <Tooltip title={disabledTooltip}>
                  <div className="w-full bg-gray-300 text-gray-500 py-3 rounded-xl font-medium flex items-center justify-center gap-2 shadow-sm cursor-not-allowed">
                    <Lock className="w-4 h-4" /> New Transport
                  </div>
                </Tooltip>
                <Tooltip title={disabledTooltip}>
                  <div className="w-full bg-gray-200 text-gray-400 py-3 rounded-xl font-medium flex items-center justify-center gap-2 cursor-not-allowed">
                    <Lock className="w-4 h-4" /> Edit Bulk Transport
                  </div>
                </Tooltip>
              </>
            )}

          </div>
        </div>

        {/* Search & Filter */}
        <div className="space-y-3 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search transports..."
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-pink-500"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <select
              value={filterMode}
              onChange={(e) => setFilterMode(e.target.value)}
              className="w-full pl-10 pr-8 py-3 rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-pink-500"
            >
              <option value="all">All Modes</option>
              <option value="flight">Flight</option>
              <option value="train">Train</option>
              <option value="bus">Bus</option>
              <option value="cab">Cab</option>
            </select>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <MobileStat label="Groups" value={groupedTransports.length} icon={<Bus className="w-5 h-5 text-blue-600" />} bg="bg-blue-100" />
          <MobileStat label="Transports" value={transports.length} icon={<MapPin className="w-5 h-5 text-green-600" />} bg="bg-green-100" />
          <MobileStat label="Drafts" value={transports.filter((t) => t.isDraft).length} icon={<Clock className="w-5 h-5 text-yellow-600" />} bg="bg-yellow-100" />
          <MobileStat label="Members" value={groupedTransports.reduce((t, g) => t + g.uniqueMembers.length, 0)} icon={<Users className="w-5 h-5 text-purple-600" />} bg="bg-purple-100" />
        </div>

        {/* Transport Groups */}
        <div className="space-y-4">
          {filteredGroupedTransports.map((group) => (
            <div key={group.title} className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
              <button
                onClick={() => setExpandedCard(expandedCard === group.title ? null : group.title)}
                className="w-full flex justify-between items-center"
              >
                <div className="text-left">
                  <p className="font-semibold text-gray-900">{group.title}</p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {group.transports.length} transports · {group.uniqueMembers.length} members
                  </p>
                </div>
                <ChevronRight className={`w-5 h-5 text-gray-400 transition-transform ${expandedCard === group.title ? "rotate-90" : ""}`} />
              </button>

              {expandedCard === group.title && (
                <div className="mt-4 space-y-3">
                  {group.transports.map((t) => (
                    <div key={t.id} className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                      <div className="flex justify-between items-start">
                        <div className="flex gap-3">
                          <div className={`p-2 rounded-lg border h-fit ${getTransportColor(t.transportMode)}`}>
                            {getTransportIcon(t.transportMode)}
                          </div>
                          
                          <div className="flex-1">
                            <p className="text-sm font-bold text-gray-900">{t.transportId || "No ID"}</p>
                            <p className="text-xs text-gray-600 mt-1 uppercase font-medium">{t.transportMode}</p>
                            
                            <p className="text-xs text-gray-700 mt-2 font-medium">
                                {formatTime(t.pickupTime)} <span className="text-gray-400">•</span> {t.pickupPoint} 
                            </p>
                            <p className="text-xs text-gray-400 pl-1">↓</p>
                            <p className="text-xs text-gray-700 font-medium">
                                {formatTime(t.dropTime)} <span className="text-gray-400">•</span> {t.dropPoint}
                            </p>

                            <p className="text-[10px] text-blue-600 font-semibold mt-2">{formatDate(t.date)}</p>
                          </div>
                        </div>

                        <Link href={`/transport/${t.id}`} className="px-3 py-1.5 bg-blue-600 text-white text-xs font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
                          View
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ----------------------- DESKTOP VIEW ------------------------------------
  return (
    <> 
    <div className={`min-h-screen bg-gray-50 transition-all duration-300 ${!isMobile ? `ml-[var(--drawer-width)]` : "ml-0"}`}>
      {/* Header */}
      <div className="bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-8">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-gray-900">Manage Transport</h1>
              <div className="flex items-center gap-x-4">
                
                {/* ✅ PROTECTED DESKTOP BUTTONS */}
                {canWrite ? (
                  <>
                    <Link href="/transport/create" className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2">
                      <span>New Transport</span>
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                    <Link href="/transport/grid" className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2">
                      <span>Edit Bulk Transport</span>
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </>
                ) : (
                  <>
                    <Tooltip title={disabledTooltip}>
                      <div className="bg-gray-300 text-gray-500 px-6 py-3 rounded-lg font-medium cursor-not-allowed flex items-center space-x-2">
                        <Lock className="w-4 h-4" />
                        <span>New Transport</span>
                      </div>
                    </Tooltip>
                    <Tooltip title={disabledTooltip}>
                      <div className="bg-gray-300 text-gray-500 px-6 py-3 rounded-lg font-medium cursor-not-allowed flex items-center space-x-2">
                        <Lock className="w-4 h-4" />
                        <span>Edit Bulk Transport</span>
                      </div>
                    </Tooltip>
                  </>
                )}

              </div>
            </div>

            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search transports..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <select
                  value={filterMode}
                  onChange={(e) => setFilterMode(e.target.value)}
                  className="appearance-none pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white min-w-[160px]"
                >
                  <option value="all">All Modes</option>
                  <option value="flight">Flight</option>
                  <option value="train">Train</option>
                  <option value="bus">Bus</option>
                  <option value="cab">Cab</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="mt-0.5 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-3 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Transport Groups</p>
              <p className="text-2xl font-bold text-gray-900">{groupedTransports.length}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg"><Bus className="w-6 h-6 text-blue-600" /></div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Transports</p>
              <p className="text-2xl font-bold text-gray-900">{transports.length}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg"><MapPin className="w-6 h-6 text-green-600" /></div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Members</p>
              <p className="text-2xl font-bold text-gray-900">{groupedTransports.reduce((total, group) => total + group.uniqueMembers.length, 0)}</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg"><Users className="w-6 h-6 text-purple-600" /></div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {filteredGroupedTransports.length === 0 ? (
            <div className="text-center py-16">
              <div className="mx-auto h-24 w-24 text-gray-400 mb-4">
                <Bus className="w-full h-full" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No transports found</h3>
              <p className="text-gray-600">{searchTerm || filterMode !== "all" ? "Try adjusting your search or filter criteria" : "Get started by creating your first transport arrangement"}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredGroupedTransports.map((group) => (
                <div key={group.title} className={`bg-white rounded-xl border border-gray-200 hover:border-gray-300 transition-all duration-200 hover:shadow-lg ${expandedCard === group.title ? "shadow-lg" : "shadow-sm"}`}>
                  <div className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-4">
                          <h3 className="text-xl font-semibold text-gray-900">{group.title}</h3>
                          <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                            {group.transports.length} transport{group.transports.length > 1 ? "s" : ""}
                          </span>
                          {group.transports.some((t) => t.isDraft) && (
                            <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded-full">Has Drafts</span>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                          {/* Modes */}
                          <div className="flex items-center space-x-3">
                            <div className="flex space-x-1">
                              {group.transportModes.slice(0, 2).map((mode, index) => (
                                <div key={index} className={`p-2 rounded-lg border ${getTransportColor(mode)}`}>
                                  {getTransportIcon(mode)}
                                </div>
                              ))}
                              {group.transportModes.length > 2 && (
                                <div className="p-2 rounded-lg border bg-gray-100 text-gray-600"><span className="text-xs">+{group.transportModes.length - 2}</span></div>
                              )}
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">Transport Modes</p>
                              <p className="font-medium text-gray-900 capitalize">{group.transportModes.join(", ")}</p>
                            </div>
                          </div>

                          {/* Date Range */}
                          <div className="flex items-center space-x-3">
                            <div className="p-3 rounded-lg bg-gray-100 text-gray-600"><Calendar className="w-5 h-5" /></div>
                            <div>
                              <p className="text-sm text-gray-500">Date</p>
                              <p className="font-medium text-gray-900">
                                {group.dateRange.earliest === group.dateRange.latest
                                  ? formatDate(group.dateRange.earliest)
                                  : `${formatDate(group.dateRange.earliest)} - ${formatDate(group.dateRange.latest)}`}
                              </p>
                            </div>
                          </div>

                          {/* Stats */}
                          <div className="flex items-center space-x-3">
                            <div className="p-3 rounded-lg bg-gray-100 text-gray-600"><Bus className="w-5 h-5" /></div>
                            <div>
                              <p className="text-sm text-gray-500">Total Transports</p>
                              <p className="font-medium text-gray-900">{group.transports.length}</p>
                            </div>
                          </div>

                          <div className="flex items-center space-x-3">
                            <div className="p-3 rounded-lg bg-gray-100 text-gray-600"><Users className="w-5 h-5" /></div>
                            <div>
                              <p className="text-sm text-gray-500">Total Members</p>
                              <div className="flex items-center space-x-2">
                                <p className="font-medium text-gray-900">{group.uniqueMembers.length} people</p>
                                <div className="flex -space-x-1">
                                  {group.uniqueMembers.slice(0, 3).map((member) => (
                                    <div key={member.id} className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs font-medium border-2 border-white" title={`${member.first_name} ${member.last_name || ""}`}>
                                      {member.first_name?.charAt(0).toUpperCase() || "?"}
                                    </div>
                                  ))}
                                  {group.uniqueMembers.length > 3 && (
                                    <div className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 text-xs font-medium border-2 border-white">+{group.uniqueMembers.length - 3}</div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2 ml-4">
                        <button
                          onClick={(e) => { e.stopPropagation(); setExpandedCard(expandedCard === group.title ? null : group.title); }}
                          className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                        >
                          <ChevronRight className={`w-5 h-5 transition-transform duration-200 ${expandedCard === group.title ? "rotate-90" : ""}`} />
                        </button>
                      </div>
                    </div>

                    {/* Expanded Details */}
                    {expandedCard === group.title && (
                      <div className="mt-6 pt-6 border-t border-gray-200 space-y-6">
                        <div>
                          <h4 className="text-sm font-medium text-gray-900 mb-4">Individual Transports ({group.transports.length})</h4>
                          <div className="space-y-4">
                            {group.transports.map((transport) => (
                              <div key={transport.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                                <div className="flex items-start justify-between">
                                  <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-3">
                                      <div className={`p-2 rounded-lg border ${getTransportColor(transport.transportMode)}`}>
                                        {getTransportIcon(transport.transportMode)}
                                      </div>
                                      <div>
                                        <p className="font-medium text-gray-900">{transport.transportId || "No ID"}</p>
                                        <p className="text-sm text-gray-500 capitalize">{transport.transportMode}</p>
                                      </div>
                                      {transport.isDraft && (
                                        <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2 py-1 rounded-full">Draft</span>
                                      )}
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                                      <div>
                                        <p className="text-gray-500">Date</p>
                                        <p className="font-medium">{formatDate(transport.date)}</p>
                                      </div>
                                      {/* ✅ UPDATED: Route with Separate Times */}
                                      <div>
                                        <p className="text-gray-500">Route & Time</p>
                                        <div className="font-medium text-gray-900">
                                            <div className="flex items-center gap-2">
                                                <span className="w-16 text-xs text-gray-500">{formatTime(transport.pickupTime)}</span>
                                                <span>{transport.pickupPoint}</span>
                                            </div>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className="w-16 text-xs text-gray-500">{formatTime(transport.dropTime)}</span>
                                                <span>{transport.dropPoint}</span>
                                            </div>
                                        </div>
                                      </div>
                                      <div>
                                        <p className="text-gray-500">Members</p>
                                        <p className="font-medium">{transport.guests.length} people</p>
                                      </div>
                                    </div>

                                    {transport.notes && (
                                      <div className="mt-3">
                                        <p className="text-gray-500 text-sm">Notes</p>
                                        <p className="text-sm text-gray-700 mt-1">{transport.notes}</p>
                                      </div>
                                    )}
                                  </div>

                                  <Link
                                    href={`/transport/${transport.id}`}
                                    onClick={(e) => e.stopPropagation()}
                                    className="ml-4 px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors duration-200"
                                  >
                                    View Details
                                  </Link>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-sm font-medium text-gray-900 mb-3">Total Members ({group.uniqueMembers.length})</h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            {group.uniqueMembers.map((member) => (
                              <div key={member.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-sm font-medium">
                                  {member.first_name?.charAt(0).toUpperCase() || "?"}
                                </div>
                                <div className="min-w-0">
                                  <p className="text-sm font-medium text-gray-900 truncate">{member.first_name} {member.last_name || ""}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
      </div>
    </div>
    </> 
  );
};

export default withAuth(TransportList);