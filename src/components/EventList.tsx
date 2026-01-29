// "use client";

// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { RootState, AppDispatch } from "../lib/store";
// import {
//   fetchEventsStart,
//   fetchEventsSuccess,
//   fetchEventsFailure,
//   selectEvent,
//   Event,
// } from "../lib/features/event/eventSlice";
// import { useRouter } from "next/navigation";
// import Link from "next/link"; // Changed: Added Link for prefetching
// import { useSession } from "next-auth/react";
// import Image from "next/image";

// // MUI imports
// import Snackbar from "@mui/material/Snackbar";
// import MuiAlert, { AlertProps } from "@mui/material/Alert";
// import { EventListSkeleton } from "./ui/skeletons/event-list-skeleton";

// const Alert = React.forwardRef<HTMLDivElement, AlertProps>(function Alert(
//   props,
//   ref
// ) {
//   return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
// });

// const EventList: React.FC = () => {
//   const dispatch: AppDispatch = useDispatch();
//   const { userEvents, selectedEvent, loading, error } = useSelector(
//     (state: RootState) => state.event
//   );
//   const router = useRouter();
//   const { data: session } = useSession();

//   // Snackbar state
//   const [openSnackbar, setOpenSnackbar] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
  
//   // NEW: State to track which specific card is currently navigating
//   const [navigatingId, setNavigatingId] = useState<string | null>(null);

//   // Fetch all events for the user
//   useEffect(() => {
//     const fetchUserEvents = async () => {
//       if (!session?.accessToken || !session.user.adminId) {
//         console.warn("No access token or adminId found, cannot fetch events.");
//         dispatch(fetchEventsFailure("Authentication required."));
//         return;
//       }

//       dispatch(fetchEventsStart());
//       try {
//         const response = await fetch(
//           `${process.env.NEXT_PUBLIC_API_URL}/api/events?adminId=${session.user.adminId}`,
//           {
//             method: "GET",
//             headers: {
//               "Content-Type": "application/json",
//               Authorization: `Bearer ${session.accessToken}`,
//             },
//           }
//         );

//         if (!response.ok) {
//           const errorData = await response.json();
//           throw new Error(errorData.error || "Failed to fetch events");
//         }

//         const data = await response.json();
//         dispatch(fetchEventsSuccess(data.events));
//       } catch (err: unknown) {
//         const errorMessage =
//           err instanceof Error ? err.message : "An unknown error occurred";
//         dispatch(fetchEventsFailure(errorMessage));
//       }
//     };

//     if (session) {
//       fetchUserEvents();
//     }
//   }, [dispatch, session]);

//   // Handle empty state redirect or default selection
//   useEffect(() => {
//     if (!loading && userEvents.length === 0) {
//       const timer = setTimeout(() => {
//         setOpenSnackbar(true);
//       }, 1500);

//       return () => clearTimeout(timer);
//     } else if (!loading && userEvents.length > 0 && !selectedEvent) {
//       dispatch(selectEvent(userEvents[0]));
//     }
//   }, [loading, userEvents, selectedEvent, dispatch, router]);

//   const handleSnackbarClose = (
//     _event: React.SyntheticEvent | globalThis.Event,
//     reason?: string
//   ) => {
//     if (reason === "clickaway") return;
//     setOpenSnackbar(false);
//     router.push("/event/create");
//   };

//   // NEW: Optimized Handler
//   // We don't use router.push here anymore. We just update state.
//   // The <Link> wrapper handles the actual navigation.
//   const handleCardClick = (event: Event) => {
//     setNavigatingId(event.id); // Trigger loading spinner immediately
//     dispatch(selectEvent(event)); // Update Redux
//   };

//   const handleAddNewWedding = () => {
//     router.push("/event/create");
//   };

//   const getEventStatusColor = (event: Event) => {
//     const now = new Date();
//     if (!event.startDate) return "bg-gray-400";

//     const start = new Date(event.startDate);
//     const end = event.endDate ? new Date(event.endDate) : null;

//     if (end && now > end) return "bg-red-500"; // past
//     if (now >= start && (!end || now <= end)) return "bg-green-500"; // current
//     if (now < start) return "bg-yellow-500"; // future

//     return "bg-gray-400";
//   };

//   // Filter events based on search query
//   const filteredEvents = userEvents.filter(
//     (event) =>
//       event.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       (event.description &&
//         event.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
//       (event.startDate &&
//         new Date(event.startDate)
//           .toLocaleDateString()
//           .toLowerCase()
//           .includes(searchQuery.toLowerCase()))
//   );

//   const getEventImage = (event: Event) => {
//     const idHash = [...event.id].reduce(
//       (sum, char) => sum + char.charCodeAt(0),
//       0
//     );
//     const imageIndex = (idHash % 7) + 1; // 1–10
//     return `/${imageIndex}.jpg`;
//   };

//   if (loading) {
//     return <EventListSkeleton />;
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="text-lg text-red-600">Error: {error}</div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen p-8">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="flex justify-between items-center mb-8">
//           <h1 className="text-3xl font-bold text-gray-900">My Events</h1>
//           <button
//             onClick={handleAddNewWedding}
//             className="bg-pink-500 hover:bg-pink-600 text-white flex items-center gap-2 transition-colors text-sm md:text-base lg:text-lg px-3 md:px-4 lg:px-6 py-1.5 md:py-2 rounded-lg"
//           >
//             <span className="text-lg md:text-xl">+</span>
//             <span className="hidden sm:inline">Add New Event</span>
//           </button>
//         </div>

//         {/* Search Bar */}
//         <div className="mb-8">
//           <div className="relative">
//             <svg
//               className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
//               />
//             </svg>
//             <input
//               type="text"
//               placeholder="Search by wedding name or dates"
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent"
//             />
//           </div>
//         </div>

//         {/* Events Grid */}
//         {filteredEvents.length === 0 ? (
//           <div className="text-center py-12">
//             <p className="text-gray-500 text-lg">
//               {searchQuery
//                 ? "No events match your search."
//                 : "No events created yet."}
//             </p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {filteredEvents.map((event) => (
//               /* CHANGED: Use Link instead of div + onClick + router.push 
//                  Link automatically prefetches the /dashboard route 
//               */
//               <Link
//                 key={event.id}
//                 href="/dashboard"
//                 onClick={() => handleCardClick(event)}
//                 className={`relative block bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden h-full 
//                   ${selectedEvent?.id === event.id ? "ring-2 ring-blue-500" : ""}
//                   ${navigatingId === event.id ? "pointer-events-none scale-[0.99]" : ""} 
//                 `}
//               >
//                 {/* 1. Loading Spinner Overlay (Only shows on the clicked card) */}
//                 {navigatingId === event.id && (
//                   <div className="absolute inset-0 z-50 bg-white/60 backdrop-blur-[1px] flex items-center justify-center">
//                     <div className="flex flex-col items-center">
//                       <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pink-500"></div>
//                     </div>
//                   </div>
//                 )}

//                 <div
//                   className={`flex items-center p-4 gap-4 h-full ${
//                     navigatingId === event.id ? "opacity-50" : ""
//                   }`}
//                 >
//                   {/* Event Image */}
//                   <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-gray-200">
//                     <Image
//                       src={getEventImage(event)}
//                       alt={event.name}
//                       fill
//                       className="object-cover"
//                       sizes="80px"
//                     />
//                   </div>

//                   {/* Event Details */}
//                   <div className="flex-1 min-w-0">
//                     <div className="flex items-start justify-between gap-2">
//                       <h3 className="font-semibold text-gray-900 text-base truncate">
//                         {event.name}
//                       </h3>
//                       {/* Active Indicator */}
//                       <div
//                         className={`w-2 h-2 rounded-full flex-shrink-0 mt-1.5 ${getEventStatusColor(
//                           event
//                         )}`}
//                       ></div>
//                     </div>
//                     <p className="text-sm text-gray-500 mt-1">
//                       {event.startDate
//                         ? new Date(event.startDate).toLocaleDateString("en-GB")
//                         : "Date not set"}
//                     </p>
//                   </div>
//                 </div>
//               </Link>
//             ))}

//             {/* Add New Event Card (Also converted to Link for speed) */}
//             <Link
//               href="/event/create"
//               className="block bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden h-full border-2 border-dashed border-gray-300 hover:border-gray-400 group"
//             >
//               <div className="flex flex-col items-center justify-center p-4 h-full">
//                 <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3 group-hover:bg-gray-200 transition-colors">
//                   <span className="text-2xl text-gray-600">+</span>
//                 </div>
//                 <p className="text-gray-600 font-medium">Add New Event</p>
//               </div>
//             </Link>
//           </div>
//         )}
//       </div>

//       {/* Material UI Snackbar + Alert */}
//       <Snackbar
//         open={openSnackbar}
//         autoHideDuration={4000}
//         onClose={handleSnackbarClose}
//         anchorOrigin={{ vertical: "top", horizontal: "center" }}
//       >
//         <Alert
//           onClose={handleSnackbarClose}
//           severity="info"
//           sx={{ width: "100%" }}
//         >
//           No events found. Redirecting to create event page...
//         </Alert>
//       </Snackbar>
//     </div>
//   );
// };

// export default EventList;
"use client";

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../lib/store";
import {
  fetchEventsStart,
  fetchEventsSuccess,
  fetchEventsFailure,
  selectEvent,
  Event,
} from "../lib/features/event/eventSlice";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useSession } from "next-auth/react";
import Image from "next/image";

// MUI imports
import Snackbar from "@mui/material/Snackbar";
import MuiAlert, { AlertProps } from "@mui/material/Alert";
import { Alert as MuiStandardAlert } from "@mui/material"; // ✅ Import standard alert for banner
import { EventListSkeleton } from "./ui/skeletons/event-list-skeleton";
import { useAccess } from "../hooks/useAccess"; // ✅ Import RBAC Hook

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(function Alert(
  props,
  ref
) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const EventList: React.FC = () => {
  const dispatch: AppDispatch = useDispatch();
  const { userEvents, selectedEvent, loading, error } = useSelector(
    (state: RootState) => state.event
  );
  const router = useRouter();
  const { data: session } = useSession();

  // ✅ RBAC Logic
  // Assuming useAccess() without params checks global/dashboard permissions
  const { role } = useAccess(); 
  const isReadOnly = role === "READ";

  // Snackbar state
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  
  // State to track which specific card is currently navigating
  const [navigatingId, setNavigatingId] = useState<string | null>(null);

  // Fetch all events for the user
  useEffect(() => {
    const fetchUserEvents = async () => {
      if (!session?.accessToken || !session.user.adminId) {
        console.warn("No access token or adminId found, cannot fetch events.");
        dispatch(fetchEventsFailure("Authentication required."));
        return;
      }

      dispatch(fetchEventsStart());
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/events?adminId=${session.user.adminId}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${session.accessToken}`,
            },
          }
        );

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || "Failed to fetch events");
        }

        const data = await response.json();
        dispatch(fetchEventsSuccess(data.events));
      } catch (err: unknown) {
        const errorMessage =
          err instanceof Error ? err.message : "An unknown error occurred";
        dispatch(fetchEventsFailure(errorMessage));
      }
    };

    if (session) {
      fetchUserEvents();
    }
  }, [dispatch, session]);

  // Handle empty state redirect or default selection
  useEffect(() => {
    if (!loading && userEvents.length === 0) {
      const timer = setTimeout(() => {
        setOpenSnackbar(true);
      }, 1500);

      return () => clearTimeout(timer);
    } else if (!loading && userEvents.length > 0 && !selectedEvent) {
      dispatch(selectEvent(userEvents[0]));
    }
  }, [loading, userEvents, selectedEvent, dispatch, router]);

  const handleSnackbarClose = (
    _event: React.SyntheticEvent | globalThis.Event,
    reason?: string
  ) => {
    if (reason === "clickaway") return;
    setOpenSnackbar(false);
    // Only redirect if allowed
    if (!isReadOnly) {
      router.push("/event/create");
    }
  };

  const handleCardClick = (event: Event) => {
    setNavigatingId(event.id); 
    dispatch(selectEvent(event)); 
  };

  const handleAddNewWedding = () => {
    if (isReadOnly) return; // ✅ Prevent action if Read Only
    router.push("/event/create");
  };

  const getEventStatusColor = (event: Event) => {
    const now = new Date();
    if (!event.startDate) return "bg-gray-400";

    const start = new Date(event.startDate);
    const end = event.endDate ? new Date(event.endDate) : null;

    if (end && now > end) return "bg-red-500"; 
    if (now >= start && (!end || now <= end)) return "bg-green-500"; 
    if (now < start) return "bg-yellow-500"; 

    return "bg-gray-400";
  };

  // Filter events based on search query
  const filteredEvents = userEvents.filter(
    (event) =>
      event.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (event.description &&
        event.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (event.startDate &&
        new Date(event.startDate)
          .toLocaleDateString()
          .toLowerCase()
          .includes(searchQuery.toLowerCase()))
  );

  const getEventImage = (event: Event) => {
    const idHash = [...event.id].reduce(
      (sum, char) => sum + char.charCodeAt(0),
      0
    );
    const imageIndex = (idHash % 7) + 1; 
    return `/${imageIndex}.jpg`;
  };

  if (loading) {
    return <EventListSkeleton />;
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg text-red-600">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        
        {/* ✅ RBAC Alert Banner */}
        {isReadOnly && (
          <div className="mb-6">
            <MuiStandardAlert severity="warning" sx={{ borderRadius: 2 }}>
              <strong>Read Only View:</strong> You do not have permission to create new events.
            </MuiStandardAlert>
          </div>
        )}

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Events</h1>
          
          {/* ✅ RBAC: Disable Add Button */}
          <button
            onClick={handleAddNewWedding}
            disabled={isReadOnly}
            className={`flex items-center gap-2 transition-colors text-sm md:text-base lg:text-lg px-3 md:px-4 lg:px-6 py-1.5 md:py-2 rounded-lg ${
              isReadOnly 
                ? "bg-gray-300 text-gray-500 cursor-not-allowed" 
                : "bg-pink-500 hover:bg-pink-600 text-white"
            }`}
          >
            <span className="text-lg md:text-xl">+</span>
            <span className="hidden sm:inline">Add New Event</span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <svg
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search by wedding name or dates"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent"
            />
          </div>
        </div>

        {/* Events Grid */}
        {filteredEvents.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              {searchQuery
                ? "No events match your search."
                : "No events created yet."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <Link
                key={event.id}
                href="/dashboard"
                onClick={() => handleCardClick(event)}
                className={`relative block bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden h-full 
                  ${selectedEvent?.id === event.id ? "ring-2 ring-blue-500" : ""}
                  ${navigatingId === event.id ? "pointer-events-none scale-[0.99]" : ""} 
                `}
              >
                {/* Loading Spinner Overlay */}
                {navigatingId === event.id && (
                  <div className="absolute inset-0 z-50 bg-white/60 backdrop-blur-[1px] flex items-center justify-center">
                    <div className="flex flex-col items-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pink-500"></div>
                    </div>
                  </div>
                )}

                <div
                  className={`flex items-center p-4 gap-4 h-full ${
                    navigatingId === event.id ? "opacity-50" : ""
                  }`}
                >
                  {/* Event Image */}
                  <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-gray-200">
                    <Image
                      src={getEventImage(event)}
                      alt={event.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>

                  {/* Event Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold text-gray-900 text-base truncate">
                        {event.name}
                      </h3>
                      {/* Active Indicator */}
                      <div
                        className={`w-2 h-2 rounded-full flex-shrink-0 mt-1.5 ${getEventStatusColor(
                          event
                        )}`}
                      ></div>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      {event.startDate
                        ? new Date(event.startDate).toLocaleDateString("en-GB")
                        : "Date not set"}
                    </p>
                  </div>
                </div>
              </Link>
            ))}

            {/* ✅ RBAC: Add New Event Card */}
            {isReadOnly ? (
              // Disabled Card for Read-Only Users
              <div className="block bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 cursor-not-allowed overflow-hidden h-full opacity-60">
                <div className="flex flex-col items-center justify-center p-4 h-full">
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mb-3">
                    <span className="text-2xl text-gray-400">+</span>
                  </div>
                  <p className="text-gray-400 font-medium">Add New Event</p>
                  <p className="text-xs text-gray-400 mt-1">(Restricted)</p>
                </div>
              </div>
            ) : (
              // Active Link for Allowed Users
              <Link
                href="/event/create"
                className="block bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden h-full border-2 border-dashed border-gray-300 hover:border-gray-400 group"
              >
                <div className="flex flex-col items-center justify-center p-4 h-full">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3 group-hover:bg-gray-200 transition-colors">
                    <span className="text-2xl text-gray-600">+</span>
                  </div>
                  <p className="text-gray-600 font-medium">Add New Event</p>
                </div>
              </Link>
            )}
          </div>
        )}
      </div>

      {/* Material UI Snackbar + Alert */}
      <Snackbar
        open={openSnackbar}
        autoHideDuration={4000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity="info"
          sx={{ width: "100%" }}
        >
          No events found. {isReadOnly ? "" : "Redirecting to create event page..."}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default EventList;