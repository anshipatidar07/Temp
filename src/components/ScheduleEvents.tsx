// "use client";

// import React, { useState, useEffect } from "react";
// // ✅ 1. ADD LOCK ICON
// import { Utensils, Sun, Music, Lock } from "lucide-react";
// import { useRouter } from "next/navigation";
// import { useSession } from "next-auth/react";
// // ✅ 2. ADD TOOLTIP IMPORT
// import { Snackbar, Alert, Tooltip } from "@mui/material";
// import { format } from "date-fns";
// import { useSelector } from "react-redux";
// import { RootState } from "../../src/lib/store";
// import Image from "next/image";
// import { ScheduleEventsSkeleton } from "./ui/skeletons/schedule-events-skeleton";

// // ✅ 3. IMPORT SECURITY HOOK
// import { useAccess } from "../hooks/useAccess";

// interface SubEvent {
//     id: string;
//     name: string;
//     date: string;
//     time: string;
//     venue?: string;
//     dressCode?: string;
//     notes?: string;
//     eventId: string;
//     image?: string;
// }

// const ScheduleEvents: React.FC = () => {
//     const router = useRouter();
//     const { data: session, status } = useSession();

//     // ✅ 4. GET PERMISSION STATUS
//     const { canWrite } = useAccess();
//     const disabledTooltip = "You need 'Write' access to add events.";

//     const [subEvents, setSubEvents] = useState<SubEvent[]>([]);
//     const [loading, setLoading] = useState(true);
//     const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({ open: false, message: '', severity: 'success' });
//     const { selectedEvent } = useSelector((state: RootState) => state.event);

//     useEffect(() => {
//         const fetchSubEvents = async () => {
//             if (status === 'loading') return;
            
//             const eventId = selectedEvent?.id;
//             const token = session?.accessToken;

//             if (!eventId || !token) {
//                 setSnackbar({ open: true, message: 'Event ID or authentication token not found. Please log in again.', severity: 'error' });
//                 setLoading(false);
//                 return;
//             }

//             try {
//                 const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/${eventId}`, {
//                     method: 'GET',
//                     headers: {
//                         'Content-Type': 'application/json',
//                         'Authorization': `Bearer ${token}`,
//                     },
//                 });

//                 if (!response.ok) {
//                     const errorData = await response.json().catch(() => ({}));
//                     throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
//                 }

//                 const result = await response.json();
//                 setSubEvents(result);
//             } catch (e: unknown) {
//                 let errorMessage = 'Failed to fetch sub-events.';
//                 if (e instanceof Error) {
//                     errorMessage = e.message;
//                 } else if (typeof e === 'string') {
//                     errorMessage = e;
//                 }
//                 console.error('Error fetching sub-events:', e);
//                 setSnackbar({ open: true, message: errorMessage, severity: 'error' });
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchSubEvents();
//     }, [session, status, selectedEvent]);

//     const getSubEventImage = (event: SubEvent) => {
//         if (event.image) return event.image;
//         const source = event.id || event.name;
//         const hash = [...source].reduce((sum, char) => sum + char.charCodeAt(0), 0);
//         const imageIndex = (hash % 7) + 1;
//         return `/${imageIndex}.jpg`;
//     };

//     if (loading) {
//         return <ScheduleEventsSkeleton />;
//     }

//     return (
//         <div className="min-h-screen bg-gray-50 flex justify-start lg:justify-center items-start p-4 sm:p-6 md:p-8 lg:pl-[calc(var(--drawer-width,0px)+1rem)]">
//             <div className="w-full max-w-5xl bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
//                 <div className="flex flex-col gap-2 mb-6">
//                     <h2 className="text-2xl font-semibold text-gray-800">Sub events Schedule</h2>
//                 </div>
//                 <div className="max-h-[70vh] overflow-y-auto pr-1 space-y-4">
//                     {subEvents.length > 0 ? (
//                         subEvents.map((event) => (
//                             <div
//                                 key={event.id}
//                                 className="flex flex-col sm:flex-row gap-4 p-5 rounded-2xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-md transition cursor-pointer"
//                                 onClick={() => router.push(`/subEvent/${event.id}`)}
//                             >
//                                 <div className="relative w-full sm:w-48 h-40 rounded-xl overflow-hidden bg-gray-200">
//                                     <Image
//                                         src={getSubEventImage(event)}
//                                         alt={`${event.name} cover`}
//                                         fill
//                                         className="object-cover"
//                                         sizes="(max-width: 640px) 100vw, 192px"
//                                     />
//                                 </div>
//                                 <div className="flex-1 flex flex-col gap-3">
//                                     <div>
//                                         <div className="flex items-center gap-3">
//                                             <h3 className="text-xl font-semibold text-gray-900">
//                                                 {event.name}
//                                             </h3>
//                                         </div>
                                        
//                                         {/* Date and Time */}
//                                         <p className="text-sm text-gray-500 mt-1">
//                                             {format(new Date(event.date), "EEEE, MMM d")} • {event.time || "TBD"}
//                                         </p>

//                                         {/* Venue */}
//                                         <p className="text-sm text-gray-500 mt-1">
//                                             Venue - {event.venue || "TBD"}
//                                         </p>

//                                         {/* Dress Code */}
//                                         <p className="text-sm text-gray-500 mt-2">
//                                             Dress code - {event.dressCode || "Not specified"}
//                                         </p>
//                                     </div>
                                    
//                                     {event.notes && (
//                                         <div className="bg-white rounded-xl p-3 text-xs text-gray-500 border border-gray-100">
//                                             <p className="font-semibold text-pink-400 mb-1">Notes</p>
//                                             <p className="leading-relaxed">{event.notes}</p>
//                                         </div>
//                                     )}
//                                 </div>
//                             </div>
//                         ))
//                     ) : (
//                         <div className="flex flex-col items-center justify-center py-14 px-6 text-center border border-dashed border-gray-200 rounded-2xl bg-white">
//                             <div className="flex items-center justify-center w-14 h-14 rounded-full bg-pink-50 text-2xl text-pink-500 mb-4">
//                                 ✨
//                             </div>
//                             <p className="text-gray-700 text-lg font-medium mb-2">No sub-events scheduled yet</p>
//                             <p className="text-gray-500 mb-4">Add your first sub event to build the timeline.</p>
                            
//                             {/* ✅ 5. EMPTY STATE BUTTON (SECURED) */}
//                             <Tooltip title={!canWrite ? disabledTooltip : "Add new sub-event"}>
//                                 <span>
//                                     <button
//                                         disabled={!canWrite}
//                                         onClick={() => router.push('/subEvent/create')}
//                                         className={`inline-flex items-center gap-2 px-5 py-2 rounded-full transition
//                                             ${!canWrite 
//                                                 ? "bg-gray-300 text-gray-500 cursor-not-allowed" // Disabled Style
//                                                 : "bg-pink-500 text-white hover:bg-pink-600"      // Active Style
//                                             }`}
//                                     >
//                                         {!canWrite ? (
//                                             <Lock size={18} />
//                                         ) : (
//                                             <span className="text-xl leading-none">+</span>
//                                         )}
//                                         <span>Add first event</span>
//                                     </button>
//                                 </span>
//                             </Tooltip>
//                         </div>
//                     )}
//                 </div>

//                 {subEvents.length > 0 && (
//                     <div className="flex justify-end mt-6">
//                         {/* ✅ 6. BOTTOM BUTTON (SECURED) */}
//                         <Tooltip title={!canWrite ? disabledTooltip : "Add new sub-event"}>
//                             <span>
//                                 <button
//                                     disabled={!canWrite}
//                                     onClick={() => router.push('/subEvent/create')}
//                                     className={`flex items-center gap-2 rounded-full px-6 py-2 font-medium transition cursor-pointer
//                                         ${!canWrite 
//                                             ? "bg-gray-300 text-gray-500 cursor-not-allowed" 
//                                             : "bg-pink-500 text-white hover:bg-pink-600"
//                                         }`}
//                                 >
//                                     {!canWrite ? (
//                                         <Lock size={18} />
//                                     ) : (
//                                         <span className="text-xl">+</span>
//                                     )}
//                                     <span>Add Sub-Event</span>
//                                 </button>
//                             </span>
//                         </Tooltip>
//                     </div>
//                 )}
//             </div>
//             <Snackbar
//                 open={snackbar.open}
//                 autoHideDuration={6000}
//                 onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
//                 anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
//             >
//                 <Alert
//                     onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
//                     severity={snackbar.severity}
//                     variant="filled"
//                     sx={{ width: '100%' }}
//                 >
//                     {snackbar.message}
//                 </Alert>
//             </Snackbar>
//         </div>
//     );
// };

// export default ScheduleEvents;
"use client";

import React, { useState, useEffect } from "react";
// ✅ 1. ADD LOCK ICON, PLUS ICON
import { Utensils, Sun, Music, Lock, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
// ✅ 2. ADD TOOLTIP IMPORT
import { Snackbar, Alert, Tooltip } from "@mui/material";
import { format } from "date-fns";
import { useSelector } from "react-redux";
import { RootState } from "../../src/lib/store";
import Image from "next/image";
import { ScheduleEventsSkeleton } from "./ui/skeletons/schedule-events-skeleton";

// ✅ 3. IMPORT SECURITY HOOK
import { useAccess } from "../hooks/useAccess";

interface SubEvent {
    id: string;
    name: string;
    date: string;
    time: string;
    venue?: string;
    dressCode?: string;
    notes?: string;
    eventId: string;
    image?: string;
}

const ScheduleEvents: React.FC = () => {
    const router = useRouter();
    const { data: session, status } = useSession();

    // ✅ 4. GET PERMISSION STATUS
    const { canWrite } = useAccess();
    const disabledTooltip = "You need 'Write' access to add events.";

    const [subEvents, setSubEvents] = useState<SubEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({ open: false, message: '', severity: 'success' });
    const { selectedEvent } = useSelector((state: RootState) => state.event);

    useEffect(() => {
        const fetchSubEvents = async () => {
            if (status === 'loading') return;
            
            const eventId = selectedEvent?.id;
            const token = session?.accessToken;

            if (!eventId || !token) {
                setSnackbar({ open: true, message: 'Event ID or authentication token not found. Please log in again.', severity: 'error' });
                setLoading(false);
                return;
            }

            try {
                const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/${eventId}`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`,
                    },
                });

                if (!response.ok) {
                    const errorData = await response.json().catch(() => ({}));
                    throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
                }

                const result = await response.json();
                setSubEvents(result);
            } catch (e: unknown) {
                let errorMessage = 'Failed to fetch sub-events.';
                if (e instanceof Error) {
                    errorMessage = e.message;
                } else if (typeof e === 'string') {
                    errorMessage = e;
                }
                console.error('Error fetching sub-events:', e);
                setSnackbar({ open: true, message: errorMessage, severity: 'error' });
            } finally {
                setLoading(false);
            }
        };

        fetchSubEvents();
    }, [session, status, selectedEvent]);

    const getSubEventImage = (event: SubEvent) => {
        if (event.image) return event.image;
        const source = event.id || event.name;
        const hash = [...source].reduce((sum, char) => sum + char.charCodeAt(0), 0);
        const imageIndex = (hash % 7) + 1;
        return `/${imageIndex}.jpg`;
    };

    if (loading) {
        return <ScheduleEventsSkeleton />;
    }

    return (
        <div className="min-h-screen bg-gray-50 flex justify-start lg:justify-center items-start p-4 sm:p-6 md:p-8 lg:pl-[calc(var(--drawer-width,0px)+1rem)]">
            <div className="w-full max-w-5xl bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
                <div className="flex flex-col gap-2 mb-6">
                    <h2 className="text-2xl font-semibold text-gray-800">Sub events Schedule</h2>
                </div>
                <div className="max-h-[70vh] overflow-y-auto pr-1 space-y-4">
                    {subEvents.length > 0 ? (
                        subEvents.map((event) => (
                            <div
                                key={event.id}
                                className="flex flex-col sm:flex-row gap-4 p-5 rounded-2xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-md transition cursor-pointer"
                                onClick={() => router.push(`/subEvent/${event.id}`)}
                            >
                                <div className="relative w-full sm:w-48 h-40 rounded-xl overflow-hidden bg-gray-200">
                                    <Image
                                        src={getSubEventImage(event)}
                                        alt={`${event.name} cover`}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 640px) 100vw, 192px"
                                    />
                                </div>
                                <div className="flex-1 flex flex-col gap-3">
                                    <div>
                                        <div className="flex items-center gap-3">
                                            <h3 className="text-xl font-semibold text-gray-900">
                                                {event.name}
                                            </h3>
                                        </div>
                                        
                                        {/* Date and Time */}
                                        <p className="text-sm text-gray-500 mt-1">
                                            {format(new Date(event.date), "EEEE, MMM d")} • {event.time || "TBD"}
                                        </p>

                                        {/* Venue */}
                                        <p className="text-sm text-gray-500 mt-1">
                                            Venue - {event.venue || "TBD"}
                                        </p>

                                        {/* Dress Code */}
                                        <p className="text-sm text-gray-500 mt-2">
                                            Dress code - {event.dressCode || "Not specified"}
                                        </p>
                                    </div>
                                    
                                    {event.notes && (
                                        <div className="bg-white rounded-xl p-3 text-xs text-gray-500 border border-gray-100">
                                            <p className="font-semibold text-pink-400 mb-1">Notes</p>
                                            <p className="leading-relaxed">{event.notes}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="flex flex-col items-center justify-center py-14 px-6 text-center border border-dashed border-gray-200 rounded-2xl bg-white">
                            <div className="flex items-center justify-center w-14 h-14 rounded-full bg-pink-50 text-2xl text-pink-500 mb-4">
                                ✨
                            </div>
                            <p className="text-gray-700 text-lg font-medium mb-2">No sub-events scheduled yet</p>
                            <p className="text-gray-500 mb-4">Add your first sub event to build the timeline.</p>
                            
                            {/* ✅ 5. EMPTY STATE BUTTON (SECURED) - UPDATED STYLE */}
                            <Tooltip title={!canWrite ? disabledTooltip : "Add new sub-event"}>
                                <div>
                                    <button
                                        disabled={!canWrite}
                                        onClick={() => router.push('/subEvent/create')}
                                        className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md text-sm font-medium shadow-sm transition-colors relative overflow-hidden select-none
                                            ${!canWrite 
                                                ? "bg-gray-300 text-gray-500 cursor-not-allowed" // Disabled Style
                                                : "bg-pink-500 text-white hover:bg-pink-600"      // Active Style
                                            }`}
                                    >
                                        {!canWrite ? <Lock size={18} /> : <Plus size={18} />}
                                        Add Sub-Event
                                    </button>
                                </div>
                            </Tooltip>
                        </div>
                    )}
                </div>

                {subEvents.length > 0 && (
                    <div className="flex justify-end mt-6">
                        {/* ✅ 6. BOTTOM BUTTON (SECURED) - UPDATED STYLE */}
                        <Tooltip title={!canWrite ? disabledTooltip : "Add new sub-event"}>
                            <div>
                                <button
                                    disabled={!canWrite}
                                    onClick={() => router.push('/subEvent/create')}
                                    className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md text-sm font-medium shadow-sm transition-colors relative overflow-hidden select-none
                                        ${!canWrite 
                                            ? "bg-gray-300 text-gray-500 cursor-not-allowed" 
                                            : "bg-pink-500 text-white hover:bg-pink-600"
                                        }`}
                                >
                                    {!canWrite ? <Lock size={18} /> : <Plus size={18} />}
                                    Add Sub-Event
                                </button>
                            </div>
                        </Tooltip>
                    </div>
                )}
            </div>
            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert
                    onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
                    severity={snackbar.severity}
                    variant="filled"
                    sx={{ width: '100%' }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </div>
    );
};

export default ScheduleEvents;  