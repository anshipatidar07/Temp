// // // "use client";

// // // import React, { useState, useEffect } from "react";
// // // import { LocalizationProvider, TimePicker, DatePicker } from "@mui/x-date-pickers";
// // // import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
// // // import { format, startOfToday } from "date-fns";

// // // import AccessTimeIcon from "@mui/icons-material/AccessTime";
// // // import { useRouter } from "next/navigation";
// // // import { useSession } from "next-auth/react";
// // // import { CircularProgress, Alert } from '@mui/material'; 
// // // import { useSelector } from 'react-redux';
// // // import { RootState } from '../../../lib/store';
// // // import CustomSnackbar from "../../../components/CustomSnackbar"; 
// // // import { useAccess } from "../../../hooks/useAccess"; 

// // // interface EventDetails {
// // //   id: string;
// // //   name: string;
// // //   description: string | null;
// // //   startDate: string; 
// // //   endDate: string; 
// // //   contactPerson: string;
// // //   contactNo: string;
// // //   checkInTime: string | null;
// // //   checkOutTime: string | null;
// // // }

// // // const NewEventForm: React.FC = () => {
// // //     const router = useRouter();
// // //     const { data: session } = useSession();
    
// // //     // ✅ RBAC Logic
// // //     const { role } = useAccess();
// // //     const isReadOnly = role === "READ";

// // //     const [date, setDate] = useState<Date | null>(null);
// // //     const [time, setTime] = useState<Date | null>(null);
// // //     const [eventName, setEventName] = useState("");
// // //     const [venue, setVenue] = useState("");
// // //     const [dressCode, setDressCode] = useState("");
// // //     const [notes, setNotes] = useState("");
// // //     const [isMobile, setIsMobile] = useState(false);
// // //     const [submitting, setSubmitting] = useState(false);
    
// // //     const [snackbar, setSnackbar] = useState<{ 
// // //         open: boolean; 
// // //         message: string; 
// // //         severity: 'success' | 'error' | 'warning' | 'info' 
// // //     }>({ 
// // //         open: false, 
// // //         message: '', 
// // //         severity: 'success' 
// // //     });
    
// // //     const { selectedEvent } = useSelector((state: RootState) => state.event);
// // //     const [placeholderDateString, setPlaceholderDateString] = useState<string | null>(null);

// // //     useEffect(() => {
// // //         const handleResize = () => {
// // //             setIsMobile(window.innerWidth < 640);
// // //         };
        
// // //         handleResize(); 
// // //         window.addEventListener('resize', handleResize);
        
// // //         return () => {
// // //             window.removeEventListener('resize', handleResize);
// // //         };
// // //     }, []);

// // //     useEffect(() => {
// // //         const fetchEventDetails = async () => {
// // //             if (selectedEvent?.id && session?.accessToken) {
// // //                 try {
// // //                     const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/events/single/${selectedEvent.id}`, {
// // //                         headers: {
// // //                             Authorization: `Bearer ${session.accessToken}`,
// // //                         },
// // //                     });

// // //                     if (!response.ok) {
// // //                         const errorData = await response.json();
// // //                         throw new Error(errorData.message || 'Failed to fetch event details');
// // //                     }

// // //                     const data: EventDetails = await response.json();
                    
// // //                     const utcDate = new Date(data.startDate);
// // //                     const localDate = new Date(
// // //                         utcDate.getUTCFullYear(),
// // //                         utcDate.getUTCMonth(),
// // //                         utcDate.getUTCDate(),
// // //                         utcDate.getUTCHours(),
// // //                         utcDate.getUTCMinutes(),
// // //                         utcDate.getUTCSeconds()
// // //                     );

// // //                     setPlaceholderDateString(format(localDate, "MM/dd/yyyy"));
// // //                     setDate(localDate);
 
// // //                 } catch (error) {
// // //                     console.error("Error fetching event details:", error);
// // //                     setSnackbar({ open: true, message: "Failed to load event details for placeholder.", severity: "error" });
// // //                 }
// // //             }
// // //         };

// // //         fetchEventDetails();
// // //     }, [selectedEvent, session]); 

// // //     const handleSubmit = async (e: React.FormEvent) => {
// // //         e.preventDefault();

// // //         // ✅ RBAC Protection
// // //         if (isReadOnly) return;

// // //         if (!eventName || !date || !time) {
// // //             setSnackbar({ open: true, message: "Please fill in all required fields.", severity: "error" });
// // //             setSubmitting(false);
// // //             return;
// // //         }
        
// // //         setSubmitting(true);

// // //         const token = session?.accessToken;
// // //         const eventId = selectedEvent?.id

// // //         if (!token) {
// // //             setSnackbar({ open: true, message: 'Authentication token not found. Please log in again.', severity: 'error' });
// // //             setSubmitting(false);
// // //             return;
// // //         }

// // //         if (!eventId) {
// // //             setSnackbar({ open: true, message: 'Event ID not found in session. Cannot create sub-event.', severity: 'error' });
// // //             setSubmitting(false);
// // //             return;
// // //         }

// // //         const formattedTime = time ? format(time, "HH:mm") : "";
// // //         const formattedDate = date ? format(date, "yyyy-MM-dd") : "";

// // //         const payload = {
// // //             eventId,
// // //             name: eventName,
// // //             venue,
// // //             date: formattedDate,
// // //             time: formattedTime,
// // //             dressCode,
// // //             notes,
// // //         };

// // //         try {
// // //             const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/create`, {
// // //                 method: 'POST',
// // //                 headers: {
// // //                     'Content-Type': 'application/json',
// // //                     'Authorization': `Bearer ${token}`,
// // //                 },
// // //                 body: JSON.stringify(payload),
// // //             });

// // //             if (!response.ok) {
// // //                 const errorData = await response.json().catch(() => ({}));
// // //                 throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
// // //             }

// // //             setSnackbar({ open: true, message: 'Sub-event created successfully!', severity: 'success' });
            
// // //             setTimeout(() => {
// // //                 router.push('/subEvent/schedule');
// // //             }, 1000);

// // //         } catch (e: unknown) {
// // //             let errorMessage = 'An unexpected error occurred.';
// // //             if (e instanceof Error) {
// // //                 errorMessage = e.message;
// // //             } else if (typeof e === 'string') {
// // //                 errorMessage = e;
// // //             }
// // //             console.error('Error creating sub-event:', e);
// // //             setSnackbar({ open: true, message: errorMessage, severity: 'error' });
// // //         } finally {
// // //             setSubmitting(false);
// // //         }
// // //     };

// // //     return (
// // //         <LocalizationProvider dateAdapter={AdapterDateFns}>
// // //             <div className="flex items-start xl:items-center justify-start xl:justify-center min-h-screen bg-gray-50 p-3 sm:p-4 md:p-5 lg:p-6 xl:p-8 xl:pl-[calc(var(--drawer-width,0px)+1rem)]">
// // //                 <div className="w-full max-w-2xl bg-white rounded-xl shadow-md p-3 sm:p-4 md:p-5 lg:p-6 xl:p-8 relative">
                    
// // //                     {/* ✅ RBAC Alert */}
// // //                     {isReadOnly && (
// // //                         <div className="mb-4">
// // //                             <Alert severity="warning" sx={{ borderRadius: 2 }}>
// // //                                 <strong>Read Only Access:</strong> You cannot create new sub-events.
// // //                             </Alert>
// // //                         </div>
// // //                     )}

// // //                     {/* Header */}
// // //                     <div className="flex justify-between items-center border-b pb-2 sm:pb-3 mb-3 sm:mb-4">
// // //                         <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800">New Sub-Event</h2>
// // //                     </div>

// // //                     {/* Form */}
// // //                     <form className="space-y-3 sm:space-y-4 md:space-y-5" onSubmit={handleSubmit}>
// // //                         {/* Event Name & Venue */}
// // //                         <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
// // //                             <div>
// // //                                 <label className="text-xs sm:text-sm font-medium text-black">
// // //                                     Sub Event Name
// // //                                 </label>
// // //                                 <input
// // //                                     type="text"
// // //                                     placeholder="Sub Event Name"
// // //                                     required
// // //                                     value={eventName}
// // //                                     disabled={isReadOnly}
// // //                                     onChange={(e) => setEventName(e.target.value)}
// // //                                     className={`w-full px-3 py-2 sm:py-2.5 mt-1 rounded-md text-[#4B5563]
// // //                                     placeholder-gray-500 focus:outline-none focus:ring-2
// // //                                     focus:ring-pink-500 text-sm sm:text-base h-10 sm:h-11 md:h-auto
// // //                                     ${isReadOnly ? 'bg-gray-200 cursor-not-allowed' : 'bg-gray-100 focus:bg-white'}`}
// // //                                 />
// // //                             </div>
// // //                             <div>
// // //                                 <label className="text-xs sm:text-sm font-medium text-black">Venue</label>
// // //                                 <input
// // //                                     type="text"
// // //                                     placeholder="Venue"
// // //                                     value={venue}
// // //                                     disabled={isReadOnly}
// // //                                     onChange={(e) => setVenue(e.target.value)}
// // //                                     className={`w-full px-3 py-2 sm:py-2.5 mt-1 rounded-md text-[#4B5563]
// // //                                     placeholder-gray-500 focus:outline-none focus:ring-2
// // //                                     focus:ring-pink-500 text-sm sm:text-base h-10 sm:h-11 md:h-auto
// // //                                     ${isReadOnly ? 'bg-gray-200 cursor-not-allowed' : 'bg-gray-100 focus:bg-white'}`}
// // //                                 />
// // //                             </div>
// // //                         </div>

// // //                         {/* Date & Time */}
// // //                         <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
// // //                             {/* Date */}
// // //                             <div>
// // //                                 <label className="text-xs sm:text-sm font-medium text-black">Date</label>
// // //                                 <div className="relative mt-1 w-full">
// // //                                     <DatePicker
// // //                                         value={date} 
// // //                                         onChange={(newValue) => setDate(newValue)}
// // //                                         format="dd/MM/yyyy"
// // //                                         minDate={startOfToday()}
// // //                                         disabled={isReadOnly}
// // //                                         sx={{
// // //                                             width: '100%',
// // //                                             '& .MuiInputBase-root': { width: '100%' },
// // //                                             '& .MuiFormControl-root': { width: '100%' }
// // //                                         }}
// // //                                         slots={{
// // //                                             openPickerIcon: () => (
// // //                                                 <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500">
// // //                                                     <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
// // //                                                     <line x1="16" y1="2" x2="16" y2="6"></line>
// // //                                                     <line x1="8" y1="2" x2="8" y2="6"></line>
// // //                                                     <line x1="3" y1="10" x2="21" y2="10"></line>
// // //                                                 </svg>
// // //                                             ),
// // //                                         }}
// // //                                         slotProps={{
// // //                                             textField: {
// // //                                                 fullWidth: true,
// // //                                                 variant: "standard",
// // //                                                 placeholder: placeholderDateString || "MM/dd/yyyy", 
// // //                                                 // ✅ FIXED: InputProps moved OUT of 'sx'
// // //                                                 InputProps: {
// // //                                                     disableUnderline: true,
// // //                                                     sx: {
// // //                                                         backgroundColor: isReadOnly ? '#e5e7eb' : '#f3f4f6', 
// // //                                                         height: isMobile ? "40px" : "42px",
// // //                                                         minHeight: "40px",
// // //                                                         px: "12px",
// // //                                                         width: "100%",
// // //                                                         fontSize: isMobile ? "0.875rem" : "1rem",
// // //                                                         borderRadius: '0.375rem',
// // //                                                         color: "#4B5563",
// // //                                                         "@media (min-width: 768px)": {
// // //                                                             height: "auto",
// // //                                                             minHeight: "42px",
// // //                                                         },
// // //                                                         "& .MuiInputBase-input": {
// // //                                                             padding: "0 !important",
// // //                                                             height: "100%",
// // //                                                             display: "flex",
// // //                                                             alignItems: "center",
// // //                                                             fontSize: isMobile ? "0.875rem" : "1rem",
// // //                                                             color: "#4B5563",
// // //                                                         },
// // //                                                     },
// // //                                                 },
// // //                                                 sx: {
// // //                                                     '& .MuiInput-root': {
// // //                                                         borderRadius: '0.375rem',
// // //                                                         backgroundColor: isReadOnly ? '#e5e7eb' : '#f3f4f6',
// // //                                                         '&:before, &:after': { display: 'none' },
// // //                                                         '&:hover:before, &:hover:after': { display: 'none' },
// // //                                                         '&.Mui-focused': {
// // //                                                             backgroundColor: 'white',
// // //                                                             outline: '2px solid #ec4899',
// // //                                                             outlineOffset: '-2px',
// // //                                                         }
// // //                                                     },
// // //                                                 },
// // //                                             },
// // //                                         }}
// // //                                     />
// // //                                 </div>
// // //                             </div>

// // //                             {/* Time */}
// // //                             <div>
// // //                                 <label className="text-xs sm:text-sm font-medium text-black">Time</label>
// // //                                 <div className="relative mt-1 w-full">
// // //                                     <TimePicker 
// // //                                         sx={{
// // //                                             width: '100%',
// // //                                             '& .MuiInputBase-root': { width: '100%' },
// // //                                             '& .MuiFormControl-root': { width: '100%' }
// // //                                         }}
// // //                                         ampm
// // //                                         value={time}
// // //                                         onChange={(newValue) => setTime(newValue)}
// // //                                         format="hh:mm aa"
// // //                                         disabled={isReadOnly}
// // //                                         slots={{
// // //                                             openPickerIcon: () => (
// // //                                                 <AccessTimeIcon sx={{ fontSize: 22, color: "#6b7280" }} />
// // //                                             ),
// // //                                         }}
// // //                                         slotProps={{
// // //                                             textField: {
// // //                                                 fullWidth: true,
// // //                                                 placeholder: "hh:mm aa",
// // //                                                 variant: "standard",
// // //                                                 // ✅ FIXED: InputProps moved OUT of 'sx'
// // //                                                 InputProps: {
// // //                                                     disableUnderline: true,
// // //                                                     sx: {
// // //                                                         backgroundColor: isReadOnly ? '#e5e7eb' : '#f3f4f6',
// // //                                                         height: isMobile ? "40px" : "42px",
// // //                                                         minHeight: "40px",
// // //                                                         px: "12px",
// // //                                                         width: "100%",
// // //                                                         fontSize: isMobile ? "0.875rem" : "1rem",
// // //                                                         borderRadius: '0.375rem',
// // //                                                         color: "#4B5563",
// // //                                                         "@media (min-width: 768px)": {
// // //                                                             height: "auto",
// // //                                                             minHeight: "42px",
// // //                                                         },
// // //                                                         "& .MuiInputBase-input": {
// // //                                                             padding: "0 !important",
// // //                                                             height: "100%",
// // //                                                             display: "flex",
// // //                                                             alignItems: "center",
// // //                                                             fontSize: isMobile ? "0.875rem" : "1rem",
// // //                                                             color: "#4B5563",
// // //                                                         },
// // //                                                     },
// // //                                                 },
// // //                                                 sx: {
// // //                                                     '& .MuiInput-root': {
// // //                                                         borderRadius: '0.375rem',
// // //                                                         backgroundColor: isReadOnly ? '#e5e7eb' : '#f3f4f6',
// // //                                                         '&:before, &:after': { display: 'none' },
// // //                                                         '&:hover:before, &:hover:after': { display: 'none' },
// // //                                                         '&.Mui-focused': {
// // //                                                             backgroundColor: 'white',
// // //                                                             outline: '2px solid #ec4899',
// // //                                                             outlineOffset: '-2px',
// // //                                                         }
// // //                                                     },
// // //                                                 },
// // //                                             },
// // //                                         }}
// // //                                     />
// // //                                 </div>
// // //                             </div>
// // //                         </div>

// // //                         {/* Dress Code */}
// // //                         <div>
// // //                             <label className="text-xs sm:text-sm font-medium text-black">Dress Code</label>
// // //                             <input
// // //                                 type="text"
// // //                                 placeholder="Dress Code"
// // //                                 value={dressCode}
// // //                                 disabled={isReadOnly}
// // //                                 onChange={(e) => setDressCode(e.target.value)}
// // //                                 className={`w-full px-3 py-2 sm:py-2.5 mt-1 rounded-md text-[#4B5563]
// // //                                 placeholder-gray-500 focus:outline-none focus:ring-2
// // //                                 focus:ring-pink-500 text-sm sm:text-base h-10 sm:h-11 md:h-auto
// // //                                 ${isReadOnly ? 'bg-gray-200 cursor-not-allowed' : 'bg-gray-100 focus:bg-white'}`}
// // //                             />
// // //                         </div>

// // //                         {/* Notes */}
// // //                         <div>
// // //                             <label className="text-xs sm:text-sm font-medium text-black">
// // //                                 Notes for Event Manager
// // //                             </label>
// // //                             <textarea
// // //                                 placeholder="Add any special notes or requirements..."
// // //                                 value={notes}
// // //                                 disabled={isReadOnly}
// // //                                 onChange={(e) => setNotes(e.target.value)}
// // //                                 className={`w-full px-3 py-2 sm:py-2.5 mt-1 rounded-md text-[#4B5563]
// // //                                 placeholder-gray-500 focus:outline-none focus:ring-2
// // //                                 focus:ring-pink-500 h-20 sm:h-24 md:h-28 resize-none text-sm sm:text-base
// // //                                 ${isReadOnly ? 'bg-gray-200 cursor-not-allowed' : 'bg-gray-100 focus:bg-white'}`}
// // //                             />
// // //                         </div>

// // //                         {/* Button */}
// // //                         <button
// // //                             type="submit"
// // //                             disabled={submitting || isReadOnly}
// // //                             className={`w-full py-2.5 sm:py-3 md:py-3.5 rounded-md text-white font-medium
// // //                             transition-colors duration-200 text-sm sm:text-base md:text-lg mt-2 sm:mt-3
// // //                             ${submitting || isReadOnly ? 'bg-pink-400 cursor-not-allowed' : 'bg-pink-500 hover:bg-pink-600'}`}
// // //                         >
// // //                             {submitting ? (
// // //                                 <div className="flex items-center justify-center gap-2">
// // //                                     <CircularProgress size={20} color="inherit" />
// // //                                     Creating...
// // //                                 </div>
// // //                             ) : "Create Sub Event"}
// // //                         </button>
// // //                     </form>
// // //                 </div>
                
// // //                 <CustomSnackbar
// // //                     open={snackbar.open}
// // //                     message={snackbar.message}
// // //                     severity={snackbar.severity}
// // //                     onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
// // //                 />
// // //             </div>
// // //         </LocalizationProvider>
// // //     );
// // // };

// // // export default NewEventForm;

// // "use client";

// // import React, { useState, useEffect } from "react";
// // import { LocalizationProvider, TimePicker, DatePicker } from "@mui/x-date-pickers";
// // import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
// // import { format, startOfToday } from "date-fns";

// // import AccessTimeIcon from "@mui/icons-material/AccessTime";
// // import { useRouter } from "next/navigation";
// // import { useSession } from "next-auth/react";
// // import { CircularProgress, Alert } from '@mui/material'; 
// // import { useSelector } from 'react-redux';
// // import { RootState } from '../../../lib/store';
// // import CustomSnackbar from "../../../components/CustomSnackbar"; 
// // import { useAccess } from "../../../hooks/useAccess"; 

// // interface EventDetails {
// //   id: string;
// //   name: string;
// //   description: string | null;
// //   startDate: string; 
// //   endDate: string; 
// //   contactPerson: string;
// //   contactNo: string;
// //   checkInTime: string | null;
// //   checkOutTime: string | null;
// // }

// // const NewEventForm: React.FC = () => {
// //     const router = useRouter();
// //     const { data: session } = useSession();
    
// //     // ✅ RBAC Logic
// //     const { role } = useAccess();
// //     const isReadOnly = role === "READ";

// //     const [date, setDate] = useState<Date | null>(null);
// //     const [time, setTime] = useState<Date | null>(null);
// //     const [eventName, setEventName] = useState("");
// //     const [venue, setVenue] = useState("");
// //     const [dressCode, setDressCode] = useState("");
// //     const [notes, setNotes] = useState("");
// //     const [isMobile, setIsMobile] = useState(false);
// //     const [submitting, setSubmitting] = useState(false);
    
// //     const [snackbar, setSnackbar] = useState<{ 
// //         open: boolean; 
// //         message: string; 
// //         severity: 'success' | 'error' | 'warning' | 'info' 
// //     }>({ 
// //         open: false, 
// //         message: '', 
// //         severity: 'success' 
// //     });
    
// //     const { selectedEvent } = useSelector((state: RootState) => state.event);
// //     const [placeholderDateString, setPlaceholderDateString] = useState<string | null>(null);

// //     useEffect(() => {
// //         const handleResize = () => {
// //             setIsMobile(window.innerWidth < 640);
// //         };
        
// //         handleResize(); 
// //         window.addEventListener('resize', handleResize);
        
// //         return () => {
// //             window.removeEventListener('resize', handleResize);
// //         };
// //     }, []);

// //     useEffect(() => {
// //         const fetchEventDetails = async () => {
// //             if (selectedEvent?.id && session?.accessToken) {
// //                 try {
// //                     const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/events/single/${selectedEvent.id}`, {
// //                         headers: {
// //                             Authorization: `Bearer ${session.accessToken}`,
// //                         },
// //                     });

// //                     if (!response.ok) {
// //                         const errorData = await response.json();
// //                         throw new Error(errorData.message || 'Failed to fetch event details');
// //                     }

// //                     const data: EventDetails = await response.json();
                    
// //                     const utcDate = new Date(data.startDate);
// //                     const localDate = new Date(
// //                         utcDate.getUTCFullYear(),
// //                         utcDate.getUTCMonth(),
// //                         utcDate.getUTCDate(),
// //                         utcDate.getUTCHours(),
// //                         utcDate.getUTCMinutes(),
// //                         utcDate.getUTCSeconds()
// //                     );

// //                     setPlaceholderDateString(format(localDate, "MM/dd/yyyy"));
// //                     setDate(localDate);
 
// //                 } catch (error) {
// //                     console.error("Error fetching event details:", error);
// //                     setSnackbar({ open: true, message: "Failed to load event details for placeholder.", severity: "error" });
// //                 }
// //             }
// //         };

// //         fetchEventDetails();
// //     }, [selectedEvent, session]); 

// //     const handleSubmit = async (e: React.FormEvent) => {
// //         e.preventDefault();

// //         // ✅ RBAC Protection
// //         if (isReadOnly) return;

// //         if (!eventName || !date || !time) {
// //             setSnackbar({ open: true, message: "Please fill in all required fields.", severity: "error" });
// //             setSubmitting(false);
// //             return;
// //         }
        
// //         setSubmitting(true);

// //         const token = session?.accessToken;
// //         const eventId = selectedEvent?.id

// //         if (!token) {
// //             setSnackbar({ open: true, message: 'Authentication token not found. Please log in again.', severity: 'error' });
// //             setSubmitting(false);
// //             return;
// //         }

// //         if (!eventId) {
// //             setSnackbar({ open: true, message: 'Event ID not found in session. Cannot create sub-event.', severity: 'error' });
// //             setSubmitting(false);
// //             return;
// //         }

// //         const formattedTime = time ? format(time, "HH:mm") : "";
// //         const formattedDate = date ? format(date, "yyyy-MM-dd") : "";

// //         const payload = {
// //             eventId,
// //             name: eventName,
// //             venue,
// //             date: formattedDate,
// //             time: formattedTime,
// //             dressCode,
// //             notes,
// //         };

// //         try {
// //             const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/create`, {
// //                 method: 'POST',
// //                 headers: {
// //                     'Content-Type': 'application/json',
// //                     'Authorization': `Bearer ${token}`,
// //                 },
// //                 body: JSON.stringify(payload),
// //             });

// //             if (!response.ok) {
// //                 const errorData = await response.json().catch(() => ({}));
// //                 throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
// //             }

// //             setSnackbar({ open: true, message: 'Sub-event created successfully!', severity: 'success' });
            
// //             setTimeout(() => {
// //                 router.push('/subEvent/schedule');
// //             }, 1000);

// //         } catch (e: unknown) {
// //             let errorMessage = 'An unexpected error occurred.';
// //             if (e instanceof Error) {
// //                 errorMessage = e.message;
// //             } else if (typeof e === 'string') {
// //                 errorMessage = e;
// //             }
// //             console.error('Error creating sub-event:', e);
// //             setSnackbar({ open: true, message: errorMessage, severity: 'error' });
// //         } finally {
// //             setSubmitting(false);
// //         }
// //     };

// //     return (
// //         <LocalizationProvider dateAdapter={AdapterDateFns}>
// //             {/* ✅ UPDATED CONTAINER: Vertically and Horizontally centered on Tablet/Desktop */}
// //             <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8 xl:pl-[calc(var(--drawer-width,0px)+2rem)]">
                
// //                 {/* ✅ UPDATED CARD: Responsive max-width for tablets (md:max-w-2xl) */}
// //                 <div className="w-full max-w-lg md:max-w-2xl lg:max-w-3xl bg-white rounded-xl shadow-md p-4 md:p-8 relative">
                    
// //                     {/* ✅ RBAC Alert */}
// //                     {isReadOnly && (
// //                         <div className="mb-4">
// //                             <Alert severity="warning" sx={{ borderRadius: 2 }}>
// //                                 <strong>Read Only Access:</strong> You cannot create new sub-events.
// //                             </Alert>
// //                         </div>
// //                     )}

// //                     {/* Header */}
// //                     <div className="flex justify-between items-center border-b pb-3 mb-5">
// //                         <h2 className="text-lg md:text-2xl font-semibold text-gray-800">New Sub-Event</h2>
// //                     </div>

// //                     {/* Form */}
// //                     <form className="space-y-4 md:space-y-6" onSubmit={handleSubmit}>
                        
// //                         {/* Event Name & Venue - Grid on Tablet */}
// //                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
// //                             <div>
// //                                 <label className="text-sm font-medium text-black">
// //                                     Sub Event Name
// //                                 </label>
// //                                 <input
// //                                     type="text"
// //                                     placeholder="Sub Event Name"
// //                                     required
// //                                     value={eventName}
// //                                     disabled={isReadOnly}
// //                                     onChange={(e) => setEventName(e.target.value)}
// //                                     className={`w-full px-3 py-2.5 mt-1 rounded-md text-[#4B5563]
// //                                     placeholder-gray-500 focus:outline-none focus:ring-2
// //                                     focus:ring-pink-500 text-sm md:text-base
// //                                     ${isReadOnly ? 'bg-gray-200 cursor-not-allowed' : 'bg-gray-100 focus:bg-white'}`}
// //                                 />
// //                             </div>
// //                             <div>
// //                                 <label className="text-sm font-medium text-black">Venue</label>
// //                                 <input
// //                                     type="text"
// //                                     placeholder="Venue"
// //                                     value={venue}
// //                                     disabled={isReadOnly}
// //                                     onChange={(e) => setVenue(e.target.value)}
// //                                     className={`w-full px-3 py-2.5 mt-1 rounded-md text-[#4B5563]
// //                                     placeholder-gray-500 focus:outline-none focus:ring-2
// //                                     focus:ring-pink-500 text-sm md:text-base
// //                                     ${isReadOnly ? 'bg-gray-200 cursor-not-allowed' : 'bg-gray-100 focus:bg-white'}`}
// //                                 />
// //                             </div>
// //                         </div>

// //                         {/* Date & Time - Grid on Tablet */}
// //                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
// //                             {/* Date */}
// //                             <div>
// //                                 <label className="text-sm font-medium text-black">Date</label>
// //                                 <div className="relative mt-1 w-full">
// //                                     <DatePicker
// //                                         value={date} 
// //                                         onChange={(newValue) => setDate(newValue)}
// //                                         format="dd/MM/yyyy"
// //                                         minDate={startOfToday()}
// //                                         disabled={isReadOnly}
// //                                         sx={{
// //                                             width: '100%',
// //                                             '& .MuiInputBase-root': { width: '100%' },
// //                                             '& .MuiFormControl-root': { width: '100%' }
// //                                         }}
// //                                         slots={{
// //                                             openPickerIcon: () => (
// //                                                 <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500">
// //                                                     <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
// //                                                     <line x1="16" y1="2" x2="16" y2="6"></line>
// //                                                     <line x1="8" y1="2" x2="8" y2="6"></line>
// //                                                     <line x1="3" y1="10" x2="21" y2="10"></line>
// //                                                 </svg>
// //                                             ),
// //                                         }}
// //                                         slotProps={{
// //                                             textField: {
// //                                                 fullWidth: true,
// //                                                 variant: "standard",
// //                                                 placeholder: placeholderDateString || "MM/dd/yyyy", 
// //                                                 InputProps: {
// //                                                     disableUnderline: true,
// //                                                     sx: {
// //                                                         backgroundColor: isReadOnly ? '#e5e7eb' : '#f3f4f6', 
// //                                                         height: "42px",
// //                                                         minHeight: "42px",
// //                                                         px: "12px",
// //                                                         width: "100%",
// //                                                         fontSize: isMobile ? "0.875rem" : "1rem",
// //                                                         borderRadius: '0.375rem',
// //                                                         color: "#4B5563",
// //                                                         "& .MuiInputBase-input": {
// //                                                             padding: "0 !important",
// //                                                             height: "100%",
// //                                                             display: "flex",
// //                                                             alignItems: "center",
// //                                                             fontSize: isMobile ? "0.875rem" : "1rem",
// //                                                             color: "#4B5563",
// //                                                         },
// //                                                     },
// //                                                 },
// //                                                 sx: {
// //                                                     '& .MuiInput-root': {
// //                                                         borderRadius: '0.375rem',
// //                                                         backgroundColor: isReadOnly ? '#e5e7eb' : '#f3f4f6',
// //                                                         '&:before, &:after': { display: 'none' },
// //                                                         '&:hover:before, &:hover:after': { display: 'none' },
// //                                                         '&.Mui-focused': {
// //                                                             backgroundColor: 'white',
// //                                                             outline: '2px solid #ec4899',
// //                                                             outlineOffset: '-2px',
// //                                                         }
// //                                                     },
// //                                                 },
// //                                             },
// //                                         }}
// //                                     />
// //                                 </div>
// //                             </div>

// //                             {/* Time */}
// //                             <div>
// //                                 <label className="text-sm font-medium text-black">Time</label>
// //                                 <div className="relative mt-1 w-full">
// //                                     <TimePicker 
// //                                         sx={{
// //                                             width: '100%',
// //                                             '& .MuiInputBase-root': { width: '100%' },
// //                                             '& .MuiFormControl-root': { width: '100%' }
// //                                         }}
// //                                         ampm
// //                                         value={time}
// //                                         onChange={(newValue) => setTime(newValue)}
// //                                         format="hh:mm aa"
// //                                         disabled={isReadOnly}
// //                                         slots={{
// //                                             openPickerIcon: () => (
// //                                                 <AccessTimeIcon sx={{ fontSize: 22, color: "#6b7280" }} />
// //                                             ),
// //                                         }}
// //                                         slotProps={{
// //                                             textField: {
// //                                                 fullWidth: true,
// //                                                 placeholder: "hh:mm aa",
// //                                                 variant: "standard",
// //                                                 InputProps: {
// //                                                     disableUnderline: true,
// //                                                     sx: {
// //                                                         backgroundColor: isReadOnly ? '#e5e7eb' : '#f3f4f6',
// //                                                         height: "42px",
// //                                                         minHeight: "42px",
// //                                                         px: "12px",
// //                                                         width: "100%",
// //                                                         fontSize: isMobile ? "0.875rem" : "1rem",
// //                                                         borderRadius: '0.375rem',
// //                                                         color: "#4B5563",
// //                                                         "& .MuiInputBase-input": {
// //                                                             padding: "0 !important",
// //                                                             height: "100%",
// //                                                             display: "flex",
// //                                                             alignItems: "center",
// //                                                             fontSize: isMobile ? "0.875rem" : "1rem",
// //                                                             color: "#4B5563",
// //                                                         },
// //                                                     },
// //                                                 },
// //                                                 sx: {
// //                                                     '& .MuiInput-root': {
// //                                                         borderRadius: '0.375rem',
// //                                                         backgroundColor: isReadOnly ? '#e5e7eb' : '#f3f4f6',
// //                                                         '&:before, &:after': { display: 'none' },
// //                                                         '&:hover:before, &:hover:after': { display: 'none' },
// //                                                         '&.Mui-focused': {
// //                                                             backgroundColor: 'white',
// //                                                             outline: '2px solid #ec4899',
// //                                                             outlineOffset: '-2px',
// //                                                         }
// //                                                     },
// //                                                 },
// //                                             },
// //                                         }}
// //                                     />
// //                                 </div>
// //                             </div>
// //                         </div>

// //                         {/* Dress Code */}
// //                         <div>
// //                             <label className="text-sm font-medium text-black">Dress Code</label>
// //                             <input
// //                                 type="text"
// //                                 placeholder="Dress Code"
// //                                 value={dressCode}
// //                                 disabled={isReadOnly}
// //                                 onChange={(e) => setDressCode(e.target.value)}
// //                                 className={`w-full px-3 py-2.5 mt-1 rounded-md text-[#4B5563]
// //                                 placeholder-gray-500 focus:outline-none focus:ring-2
// //                                 focus:ring-pink-500 text-sm md:text-base
// //                                 ${isReadOnly ? 'bg-gray-200 cursor-not-allowed' : 'bg-gray-100 focus:bg-white'}`}
// //                             />
// //                         </div>

// //                         {/* Notes */}
// //                         <div>
// //                             <label className="text-sm font-medium text-black">
// //                                 Notes for Event Manager
// //                             </label>
// //                             <textarea
// //                                 placeholder="Add any special notes or requirements..."
// //                                 value={notes}
// //                                 disabled={isReadOnly}
// //                                 onChange={(e) => setNotes(e.target.value)}
// //                                 className={`w-full px-3 py-2.5 mt-1 rounded-md text-[#4B5563]
// //                                 placeholder-gray-500 focus:outline-none focus:ring-2
// //                                 focus:ring-pink-500 h-24 md:h-28 resize-none text-sm md:text-base
// //                                 ${isReadOnly ? 'bg-gray-200 cursor-not-allowed' : 'bg-gray-100 focus:bg-white'}`}
// //                             />
// //                         </div>

// //                         {/* Button */}
// //                         <button
// //                             type="submit"
// //                             disabled={submitting || isReadOnly}
// //                             className={`w-full py-3 md:py-3.5 rounded-md text-white font-medium
// //                             transition-colors duration-200 text-base md:text-lg mt-3
// //                             ${submitting || isReadOnly ? 'bg-pink-400 cursor-not-allowed' : 'bg-pink-500 hover:bg-pink-600'}`}
// //                         >
// //                             {submitting ? (
// //                                 <div className="flex items-center justify-center gap-2">
// //                                     <CircularProgress size={20} color="inherit" />
// //                                     Creating...
// //                                 </div>
// //                             ) : "Create Sub Event"}
// //                         </button>
// //                     </form>
// //                 </div>
                
// //                 <CustomSnackbar
// //                     open={snackbar.open}
// //                     message={snackbar.message}
// //                     severity={snackbar.severity}
// //                     onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
// //                 />
// //             </div>
// //         </LocalizationProvider>
// //     );
// // };

// // export default NewEventForm;
// "use client";

// import React, { useState, useEffect } from "react";
// import { LocalizationProvider, TimePicker, DatePicker } from "@mui/x-date-pickers";
// import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
// import { format, startOfToday } from "date-fns";

// import AccessTimeIcon from "@mui/icons-material/AccessTime";
// import { useRouter } from "next/navigation";
// import { useSession } from "next-auth/react";
// import { CircularProgress, Alert } from '@mui/material'; 
// import { useSelector } from 'react-redux';
// import { RootState } from '../../../lib/store';
// import CustomSnackbar from "../../../components/CustomSnackbar"; 
// import { useAccess } from "../../../hooks/useAccess"; 

// interface EventDetails {
//   id: string;
//   name: string;
//   description: string | null;
//   startDate: string; 
//   endDate: string; 
//   contactPerson: string;
//   contactNo: string;
//   checkInTime: string | null;
//   checkOutTime: string | null;
// }

// const NewEventForm: React.FC = () => {
//     const router = useRouter();
//     const { data: session } = useSession();
    
//     // ✅ RBAC Logic
//     const { role } = useAccess();
//     const isReadOnly = role === "READ";

//     const [date, setDate] = useState<Date | null>(null);
//     const [time, setTime] = useState<Date | null>(null);
//     const [eventName, setEventName] = useState("");
//     const [venue, setVenue] = useState("");
//     const [dressCode, setDressCode] = useState("");
//     const [notes, setNotes] = useState("");
//     const [isMobile, setIsMobile] = useState(false);
//     const [submitting, setSubmitting] = useState(false);
    
//     const [snackbar, setSnackbar] = useState<{ 
//         open: boolean; 
//         message: string; 
//         severity: 'success' | 'error' | 'warning' | 'info' 
//     }>({ 
//         open: false, 
//         message: '', 
//         severity: 'success' 
//     });
    
//     const { selectedEvent } = useSelector((state: RootState) => state.event);
//     const [placeholderDateString, setPlaceholderDateString] = useState<string | null>(null);

//     useEffect(() => {
//         const handleResize = () => {
//             setIsMobile(window.innerWidth < 640);
//         };
        
//         handleResize(); 
//         window.addEventListener('resize', handleResize);
        
//         return () => {
//             window.removeEventListener('resize', handleResize);
//         };
//     }, []);

//     useEffect(() => {
//         const fetchEventDetails = async () => {
//             if (selectedEvent?.id && session?.accessToken) {
//                 try {
//                     const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/events/single/${selectedEvent.id}`, {
//                         headers: {
//                             Authorization: `Bearer ${session.accessToken}`,
//                         },
//                     });

//                     if (!response.ok) {
//                         const errorData = await response.json();
//                         throw new Error(errorData.message || 'Failed to fetch event details');
//                     }

//                     const data: EventDetails = await response.json();
                    
//                     const utcDate = new Date(data.startDate);
//                     const localDate = new Date(
//                         utcDate.getUTCFullYear(),
//                         utcDate.getUTCMonth(),
//                         utcDate.getUTCDate(),
//                         utcDate.getUTCHours(),
//                         utcDate.getUTCMinutes(),
//                         utcDate.getUTCSeconds()
//                     );

//                     setPlaceholderDateString(format(localDate, "MM/dd/yyyy"));
//                     setDate(localDate);
 
//                 } catch (error) {
//                     console.error("Error fetching event details:", error);
//                     setSnackbar({ open: true, message: "Failed to load event details for placeholder.", severity: "error" });
//                 }
//             }
//         };

//         fetchEventDetails();
//     }, [selectedEvent, session]); 

//     const handleSubmit = async (e: React.FormEvent) => {
//         e.preventDefault();

//         // ✅ RBAC Protection
//         if (isReadOnly) return;

//         if (!eventName || !date || !time) {
//             setSnackbar({ open: true, message: "Please fill in all required fields.", severity: "error" });
//             setSubmitting(false);
//             return;
//         }
        
//         setSubmitting(true);

//         const token = session?.accessToken;
//         const eventId = selectedEvent?.id

//         if (!token) {
//             setSnackbar({ open: true, message: 'Authentication token not found. Please log in again.', severity: 'error' });
//             setSubmitting(false);
//             return;
//         }

//         if (!eventId) {
//             setSnackbar({ open: true, message: 'Event ID not found in session. Cannot create sub-event.', severity: 'error' });
//             setSubmitting(false);
//             return;
//         }

//         const formattedTime = time ? format(time, "HH:mm") : "";
//         const formattedDate = date ? format(date, "yyyy-MM-dd") : "";

//         const payload = {
//             eventId,
//             name: eventName,
//             venue,
//             date: formattedDate,
//             time: formattedTime,
//             dressCode,
//             notes,
//         };

//         try {
//             const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/create`, {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                     'Authorization': `Bearer ${token}`,
//                 },
//                 body: JSON.stringify(payload),
//             });

//             if (!response.ok) {
//                 const errorData = await response.json().catch(() => ({}));
//                 throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
//             }

//             setSnackbar({ open: true, message: 'Sub-event created successfully!', severity: 'success' });
            
//             setTimeout(() => {
//                 router.push('/subEvent/schedule');
//             }, 1000);

//         } catch (e: unknown) {
//             let errorMessage = 'An unexpected error occurred.';
//             if (e instanceof Error) {
//                 errorMessage = e.message;
//             } else if (typeof e === 'string') {
//                 errorMessage = e;
//             }
//             console.error('Error creating sub-event:', e);
//             setSnackbar({ open: true, message: errorMessage, severity: 'error' });
//         } finally {
//             setSubmitting(false);
//         }
//     };

//     return (
//         <LocalizationProvider dateAdapter={AdapterDateFns}>
//             {/* ✅ UPDATED CONTAINER: 
//                 - Uses 'style' for dynamic padding-left based on navbar width 
//                 - Transition added for smooth resizing
//             */}
//             <div 
//                 className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8"
//                 style={{ 
//                     paddingLeft: "calc(var(--drawer-width, 0px) + 1rem)", 
//                     transition: "padding-left 0.3s ease-in-out" 
//                 }}
//             >
                
//                 {/* ✅ CARD: Responsive max-width */}
//                 <div className="w-full max-w-lg md:max-w-2xl lg:max-w-3xl bg-white rounded-xl shadow-md p-4 md:p-8 relative">
                    
//                     {/* ✅ RBAC Alert */}
//                     {isReadOnly && (
//                         <div className="mb-4">
//                             <Alert severity="warning" sx={{ borderRadius: 2 }}>
//                                 <strong>Read Only Access:</strong> You cannot create new sub-events.
//                             </Alert>
//                         </div>
//                     )}

//                     {/* Header */}
//                     <div className="flex justify-between items-center border-b pb-3 mb-5">
//                         <h2 className="text-lg md:text-2xl font-semibold text-gray-800">New Sub-Event</h2>
//                     </div>

//                     {/* Form */}
//                     <form className="space-y-4 md:space-y-6" onSubmit={handleSubmit}>
                        
//                         {/* Event Name & Venue - Grid on Tablet */}
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
//                             <div>
//                                 <label className="text-sm font-medium text-black">
//                                     Sub Event Name
//                                 </label>
//                                 <input
//                                     type="text"
//                                     placeholder="Sub Event Name"
//                                     required
//                                     value={eventName}
//                                     disabled={isReadOnly}
//                                     onChange={(e) => setEventName(e.target.value)}
//                                     className={`w-full px-3 py-2.5 mt-1 rounded-md text-[#4B5563]
//                                     placeholder-gray-500 focus:outline-none focus:ring-2
//                                     focus:ring-pink-500 text-sm md:text-base
//                                     ${isReadOnly ? 'bg-gray-200 cursor-not-allowed' : 'bg-gray-100 focus:bg-white'}`}
//                                 />
//                             </div>
//                             <div>
//                                 <label className="text-sm font-medium text-black">Venue</label>
//                                 <input
//                                     type="text"
//                                     placeholder="Venue"
//                                     value={venue}
//                                     disabled={isReadOnly}
//                                     onChange={(e) => setVenue(e.target.value)}
//                                     className={`w-full px-3 py-2.5 mt-1 rounded-md text-[#4B5563]
//                                     placeholder-gray-500 focus:outline-none focus:ring-2
//                                     focus:ring-pink-500 text-sm md:text-base
//                                     ${isReadOnly ? 'bg-gray-200 cursor-not-allowed' : 'bg-gray-100 focus:bg-white'}`}
//                                 />
//                             </div>
//                         </div>

//                         {/* Date & Time - Grid on Tablet */}
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
//                             {/* Date */}
//                             <div>
//                                 <label className="text-sm font-medium text-black">Date</label>
//                                 <div className="relative mt-1 w-full">
//                                     <DatePicker
//                                         value={date} 
//                                         onChange={(newValue) => setDate(newValue)}
//                                         format="dd/MM/yyyy"
//                                         minDate={startOfToday()}
//                                         disabled={isReadOnly}
//                                         sx={{
//                                             width: '100%',
//                                             '& .MuiInputBase-root': { width: '100%' },
//                                             '& .MuiFormControl-root': { width: '100%' }
//                                         }}
//                                         slots={{
//                                             openPickerIcon: () => (
//                                                 <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500">
//                                                     <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
//                                                     <line x1="16" y1="2" x2="16" y2="6"></line>
//                                                     <line x1="8" y1="2" x2="8" y2="6"></line>
//                                                     <line x1="3" y1="10" x2="21" y2="10"></line>
//                                                 </svg>
//                                             ),
//                                         }}
//                                         slotProps={{
//                                             textField: {
//                                                 fullWidth: true,
//                                                 variant: "standard",
//                                                 placeholder: placeholderDateString || "MM/dd/yyyy", 
//                                                 InputProps: {
//                                                     disableUnderline: true,
//                                                     sx: {
//                                                         backgroundColor: isReadOnly ? '#e5e7eb' : '#f3f4f6', 
//                                                         height: "42px",
//                                                         minHeight: "42px",
//                                                         px: "12px",
//                                                         width: "100%",
//                                                         fontSize: isMobile ? "0.875rem" : "1rem",
//                                                         borderRadius: '0.375rem',
//                                                         color: "#4B5563",
//                                                         "& .MuiInputBase-input": {
//                                                             padding: "0 !important",
//                                                             height: "100%",
//                                                             display: "flex",
//                                                             alignItems: "center",
//                                                             fontSize: isMobile ? "0.875rem" : "1rem",
//                                                             color: "#4B5563",
//                                                         },
//                                                     },
//                                                 },
//                                                 sx: {
//                                                     '& .MuiInput-root': {
//                                                         borderRadius: '0.375rem',
//                                                         backgroundColor: isReadOnly ? '#e5e7eb' : '#f3f4f6',
//                                                         '&:before, &:after': { display: 'none' },
//                                                         '&:hover:before, &:hover:after': { display: 'none' },
//                                                         '&.Mui-focused': {
//                                                             backgroundColor: 'white',
//                                                             outline: '2px solid #ec4899',
//                                                             outlineOffset: '-2px',
//                                                         }
//                                                     },
//                                                 },
//                                             },
//                                         }}
//                                     />
//                                 </div>
//                             </div>

//                             {/* Time */}
//                             <div>
//                                 <label className="text-sm font-medium text-black">Time</label>
//                                 <div className="relative mt-1 w-full">
//                                     <TimePicker 
//                                         sx={{
//                                             width: '100%',
//                                             '& .MuiInputBase-root': { width: '100%' },
//                                             '& .MuiFormControl-root': { width: '100%' }
//                                         }}
//                                         ampm
//                                         value={time}
//                                         onChange={(newValue) => setTime(newValue)}
//                                         format="hh:mm aa"
//                                         disabled={isReadOnly}
//                                         slots={{
//                                             openPickerIcon: () => (
//                                                 <AccessTimeIcon sx={{ fontSize: 22, color: "#6b7280" }} />
//                                             ),
//                                         }}
//                                         slotProps={{
//                                             textField: {
//                                                 fullWidth: true,
//                                                 placeholder: "hh:mm aa",
//                                                 variant: "standard",
//                                                 InputProps: {
//                                                     disableUnderline: true,
//                                                     sx: {
//                                                         backgroundColor: isReadOnly ? '#e5e7eb' : '#f3f4f6',
//                                                         height: "42px",
//                                                         minHeight: "42px",
//                                                         px: "12px",
//                                                         width: "100%",
//                                                         fontSize: isMobile ? "0.875rem" : "1rem",
//                                                         borderRadius: '0.375rem',
//                                                         color: "#4B5563",
//                                                         "& .MuiInputBase-input": {
//                                                             padding: "0 !important",
//                                                             height: "100%",
//                                                             display: "flex",
//                                                             alignItems: "center",
//                                                             fontSize: isMobile ? "0.875rem" : "1rem",
//                                                             color: "#4B5563",
//                                                         },
//                                                     },
//                                                 },
//                                                 sx: {
//                                                     '& .MuiInput-root': {
//                                                         borderRadius: '0.375rem',
//                                                         backgroundColor: isReadOnly ? '#e5e7eb' : '#f3f4f6',
//                                                         '&:before, &:after': { display: 'none' },
//                                                         '&:hover:before, &:hover:after': { display: 'none' },
//                                                         '&.Mui-focused': {
//                                                             backgroundColor: 'white',
//                                                             outline: '2px solid #ec4899',
//                                                             outlineOffset: '-2px',
//                                                         }
//                                                     },
//                                                 },
//                                             },
//                                         }}
//                                     />
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Dress Code */}
//                         <div>
//                             <label className="text-sm font-medium text-black">Dress Code</label>
//                             <input
//                                 type="text"
//                                 placeholder="Dress Code"
//                                 value={dressCode}
//                                 disabled={isReadOnly}
//                                 onChange={(e) => setDressCode(e.target.value)}
//                                 className={`w-full px-3 py-2.5 mt-1 rounded-md text-[#4B5563]
//                                 placeholder-gray-500 focus:outline-none focus:ring-2
//                                 focus:ring-pink-500 text-sm md:text-base
//                                 ${isReadOnly ? 'bg-gray-200 cursor-not-allowed' : 'bg-gray-100 focus:bg-white'}`}
//                             />
//                         </div>

//                         {/* Notes */}
//                         <div>
//                             <label className="text-sm font-medium text-black">
//                                 Notes for Event Manager
//                             </label>
//                             <textarea
//                                 placeholder="Add any special notes or requirements..."
//                                 value={notes}
//                                 disabled={isReadOnly}
//                                 onChange={(e) => setNotes(e.target.value)}
//                                 className={`w-full px-3 py-2.5 mt-1 rounded-md text-[#4B5563]
//                                 placeholder-gray-500 focus:outline-none focus:ring-2
//                                 focus:ring-pink-500 h-24 md:h-28 resize-none text-sm md:text-base
//                                 ${isReadOnly ? 'bg-gray-200 cursor-not-allowed' : 'bg-gray-100 focus:bg-white'}`}
//                             />
//                         </div>

//                         {/* Button */}
//                         <button
//                             type="submit"
//                             disabled={submitting || isReadOnly}
//                             className={`w-full py-3 md:py-3.5 rounded-md text-white font-medium
//                             transition-colors duration-200 text-base md:text-lg mt-3
//                             ${submitting || isReadOnly ? 'bg-pink-400 cursor-not-allowed' : 'bg-pink-500 hover:bg-pink-600'}`}
//                         >
//                             {submitting ? (
//                                 <div className="flex items-center justify-center gap-2">
//                                     <CircularProgress size={20} color="inherit" />
//                                     Creating...
//                                 </div>
//                             ) : "Create Sub Event"}
//                         </button>
//                     </form>
//                 </div>
                
//                 <CustomSnackbar
//                     open={snackbar.open}
//                     message={snackbar.message}
//                     severity={snackbar.severity}
//                     onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
//                 />
//             </div>
//         </LocalizationProvider>
//     );
// };

// export default NewEventForm;
"use client";

import React, { useState, useEffect } from "react";
import { LocalizationProvider, TimePicker, DatePicker } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { format, startOfToday } from "date-fns";

import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { CircularProgress, Alert } from '@mui/material'; 
import { useSelector } from 'react-redux';
import { RootState } from '../../../lib/store';
import CustomSnackbar from "../../../components/CustomSnackbar"; 
import { useAccess } from "../../../hooks/useAccess"; 

interface EventDetails {
  id: string;
  name: string;
  description: string | null;
  startDate: string; 
  endDate: string; 
  contactPerson: string;
  contactNo: string;
  checkInTime: string | null;
  checkOutTime: string | null;
}

const NewEventForm: React.FC = () => {
    const router = useRouter();
    const { data: session } = useSession();
    
    // ✅ RBAC Logic
    const { role } = useAccess();
    const isReadOnly = role === "READ";

    const [date, setDate] = useState<Date | null>(null);
    const [time, setTime] = useState<Date | null>(null);
    const [eventName, setEventName] = useState("");
    const [venue, setVenue] = useState("");
    const [dressCode, setDressCode] = useState("");
    const [notes, setNotes] = useState("");
    const [isMobile, setIsMobile] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    
    const [snackbar, setSnackbar] = useState<{ 
        open: boolean; 
        message: string; 
        severity: 'success' | 'error' | 'warning' | 'info' 
    }>({ 
        open: false, 
        message: '', 
        severity: 'success' 
    });
    
    const { selectedEvent } = useSelector((state: RootState) => state.event);
    const [placeholderDateString, setPlaceholderDateString] = useState<string | null>(null);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 640);
        };
        
        handleResize(); 
        window.addEventListener('resize', handleResize);
        
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    useEffect(() => {
        const fetchEventDetails = async () => {
            if (selectedEvent?.id && session?.accessToken) {
                try {
                    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/events/single/${selectedEvent.id}`, {
                        headers: {
                            Authorization: `Bearer ${session.accessToken}`,
                        },
                    });

                    if (!response.ok) {
                        const errorData = await response.json();
                        throw new Error(errorData.message || 'Failed to fetch event details');
                    }

                    const data: EventDetails = await response.json();
                    
                    const utcDate = new Date(data.startDate);
                    const localDate = new Date(
                        utcDate.getUTCFullYear(),
                        utcDate.getUTCMonth(),
                        utcDate.getUTCDate(),
                        utcDate.getUTCHours(),
                        utcDate.getUTCMinutes(),
                        utcDate.getUTCSeconds()
                    );

                    setPlaceholderDateString(format(localDate, "MM/dd/yyyy"));
                    setDate(localDate);
 
                } catch (error) {
                    console.error("Error fetching event details:", error);
                    setSnackbar({ open: true, message: "Failed to load event details for placeholder.", severity: "error" });
                }
            }
        };

        fetchEventDetails();
    }, [selectedEvent, session]); 

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // ✅ RBAC Protection
        if (isReadOnly) return;

        if (!eventName || !date || !time) {
            setSnackbar({ open: true, message: "Please fill in all required fields.", severity: "error" });
            setSubmitting(false);
            return;
        }
        
        setSubmitting(true);

        const token = session?.accessToken;
        const eventId = selectedEvent?.id

        if (!token) {
            setSnackbar({ open: true, message: 'Authentication token not found. Please log in again.', severity: 'error' });
            setSubmitting(false);
            return;
        }

        if (!eventId) {
            setSnackbar({ open: true, message: 'Event ID not found in session. Cannot create sub-event.', severity: 'error' });
            setSubmitting(false);
            return;
        }

        const formattedTime = time ? format(time, "HH:mm") : "";
        const formattedDate = date ? format(date, "yyyy-MM-dd") : "";

        const payload = {
            eventId,
            name: eventName,
            venue,
            date: formattedDate,
            time: formattedTime,
            dressCode,
            notes,
        };

        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/create`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify(payload),
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
            }

            setSnackbar({ open: true, message: 'Sub-event created successfully!', severity: 'success' });
            
            setTimeout(() => {
                router.push('/subEvent/schedule');
            }, 1000);

        } catch (e: unknown) {
            let errorMessage = 'An unexpected error occurred.';
            if (e instanceof Error) {
                errorMessage = e.message;
            } else if (typeof e === 'string') {
                errorMessage = e;
            }
            console.error('Error creating sub-event:', e);
            setSnackbar({ open: true, message: errorMessage, severity: 'error' });
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <LocalizationProvider dateAdapter={AdapterDateFns}>
            {/* ✅ UPDATED CONTAINER */}
            <div 
                className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8"
                style={{ 
                    // Only apply the sidebar margin if NOT on mobile
                    paddingLeft: !isMobile ? "calc(var(--drawer-width, 0px) + 2rem)" : undefined, 
                    transition: "padding-left 0.3s ease-in-out" 
                }}
            >
                
                {/* ✅ CARD */}
                <div className="w-full max-w-lg md:max-w-2xl lg:max-w-3xl bg-white rounded-xl shadow-md p-4 md:p-8 relative">
                    
                    {/* ✅ RBAC Alert */}
                    {isReadOnly && (
                        <div className="mb-4">
                            <Alert severity="warning" sx={{ borderRadius: 2 }}>
                                <strong>Read Only Access:</strong> You cannot create new sub-events.
                            </Alert>
                        </div>
                    )}

                    {/* Header */}
                    <div className="flex justify-between items-center border-b pb-3 mb-5">
                        <h2 className="text-lg md:text-2xl font-semibold text-gray-800">New Sub-Event</h2>
                    </div>

                    {/* Form */}
                    <form className="space-y-4 md:space-y-6" onSubmit={handleSubmit}>
                        
                        {/* Event Name & Venue - Grid on Tablet */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                            <div>
                                <label className="text-sm font-medium text-black">
                                    Sub Event Name
                                </label>
                                <input
                                    type="text"
                                    placeholder="Sub Event Name"
                                    required
                                    value={eventName}
                                    disabled={isReadOnly}
                                    onChange={(e) => setEventName(e.target.value)}
                                    className={`w-full px-3 py-2.5 mt-1 rounded-md text-[#4B5563]
                                    placeholder-gray-500 focus:outline-none focus:ring-2
                                    focus:ring-pink-500 text-sm md:text-base
                                    ${isReadOnly ? 'bg-gray-200 cursor-not-allowed' : 'bg-gray-100 focus:bg-white'}`}
                                />
                            </div>
                            <div>
                                <label className="text-sm font-medium text-black">Venue</label>
                                <input
                                    type="text"
                                    placeholder="Venue"
                                    value={venue}
                                    disabled={isReadOnly}
                                    onChange={(e) => setVenue(e.target.value)}
                                    className={`w-full px-3 py-2.5 mt-1 rounded-md text-[#4B5563]
                                    placeholder-gray-500 focus:outline-none focus:ring-2
                                    focus:ring-pink-500 text-sm md:text-base
                                    ${isReadOnly ? 'bg-gray-200 cursor-not-allowed' : 'bg-gray-100 focus:bg-white'}`}
                                />
                            </div>
                        </div>

                        {/* Date & Time - Grid on Tablet */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                            {/* Date */}
                            <div>
                                <label className="text-sm font-medium text-black">Date</label>
                                <div className="relative mt-1 w-full">
                                    <DatePicker
                                        value={date} 
                                        onChange={(newValue) => setDate(newValue)}
                                        format="dd/MM/yyyy"
                                        minDate={startOfToday()}
                                        disabled={isReadOnly}
                                        sx={{
                                            width: '100%',
                                            '& .MuiInputBase-root': { width: '100%' },
                                            '& .MuiFormControl-root': { width: '100%' }
                                        }}
                                        slots={{
                                            openPickerIcon: () => (
                                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500">
                                                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                                    <line x1="16" y1="2" x2="16" y2="6"></line>
                                                    <line x1="8" y1="2" x2="8" y2="6"></line>
                                                    <line x1="3" y1="10" x2="21" y2="10"></line>
                                                </svg>
                                            ),
                                        }}
                                        slotProps={{
                                            textField: {
                                                fullWidth: true,
                                                variant: "standard",
                                                placeholder: placeholderDateString || "MM/dd/yyyy", 
                                                InputProps: {
                                                    disableUnderline: true,
                                                    sx: {
                                                        backgroundColor: isReadOnly ? '#e5e7eb' : '#f3f4f6', 
                                                        height: "42px",
                                                        minHeight: "42px",
                                                        px: "12px",
                                                        width: "100%",
                                                        fontSize: isMobile ? "0.875rem" : "1rem",
                                                        borderRadius: '0.375rem',
                                                        color: "#4B5563",
                                                        "& .MuiInputBase-input": {
                                                            padding: "0 !important",
                                                            height: "100%",
                                                            display: "flex",
                                                            alignItems: "center",
                                                            fontSize: isMobile ? "0.875rem" : "1rem",
                                                            color: "#4B5563",
                                                        },
                                                    },
                                                },
                                                sx: {
                                                    '& .MuiInput-root': {
                                                        borderRadius: '0.375rem',
                                                        backgroundColor: isReadOnly ? '#e5e7eb' : '#f3f4f6',
                                                        '&:before, &:after': { display: 'none' },
                                                        '&:hover:before, &:hover:after': { display: 'none' },
                                                        '&.Mui-focused': {
                                                            backgroundColor: 'white',
                                                            outline: '2px solid #ec4899',
                                                            outlineOffset: '-2px',
                                                        }
                                                    },
                                                },
                                            },
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Time */}
                            <div>
                                <label className="text-sm font-medium text-black">Time</label>
                                <div className="relative mt-1 w-full">
                                    <TimePicker 
                                        sx={{
                                            width: '100%',
                                            '& .MuiInputBase-root': { width: '100%' },
                                            '& .MuiFormControl-root': { width: '100%' }
                                        }}
                                        ampm
                                        value={time}
                                        onChange={(newValue) => setTime(newValue)}
                                        format="hh:mm aa"
                                        disabled={isReadOnly}
                                        slots={{
                                            openPickerIcon: () => (
                                                <AccessTimeIcon sx={{ fontSize: 22, color: "#6b7280" }} />
                                            ),
                                        }}
                                        slotProps={{
                                            textField: {
                                                fullWidth: true,
                                                placeholder: "hh:mm aa",
                                                variant: "standard",
                                                InputProps: {
                                                    disableUnderline: true,
                                                    sx: {
                                                        backgroundColor: isReadOnly ? '#e5e7eb' : '#f3f4f6',
                                                        height: "42px",
                                                        minHeight: "42px",
                                                        px: "12px",
                                                        width: "100%",
                                                        fontSize: isMobile ? "0.875rem" : "1rem",
                                                        borderRadius: '0.375rem',
                                                        color: "#4B5563",
                                                        "& .MuiInputBase-input": {
                                                            padding: "0 !important",
                                                            height: "100%",
                                                            display: "flex",
                                                            alignItems: "center",
                                                            fontSize: isMobile ? "0.875rem" : "1rem",
                                                            color: "#4B5563",
                                                        },
                                                    },
                                                },
                                                sx: {
                                                    '& .MuiInput-root': {
                                                        borderRadius: '0.375rem',
                                                        backgroundColor: isReadOnly ? '#e5e7eb' : '#f3f4f6',
                                                        '&:before, &:after': { display: 'none' },
                                                        '&:hover:before, &:hover:after': { display: 'none' },
                                                        '&.Mui-focused': {
                                                            backgroundColor: 'white',
                                                            outline: '2px solid #ec4899',
                                                            outlineOffset: '-2px',
                                                        }
                                                    },
                                                },
                                            },
                                        }}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Dress Code */}
                        <div>
                            <label className="text-sm font-medium text-black">Dress Code</label>
                            <input
                                type="text"
                                placeholder="Dress Code"
                                value={dressCode}
                                disabled={isReadOnly}
                                onChange={(e) => setDressCode(e.target.value)}
                                className={`w-full px-3 py-2.5 mt-1 rounded-md text-[#4B5563]
                                placeholder-gray-500 focus:outline-none focus:ring-2
                                focus:ring-pink-500 text-sm md:text-base
                                ${isReadOnly ? 'bg-gray-200 cursor-not-allowed' : 'bg-gray-100 focus:bg-white'}`}
                            />
                        </div>

                        {/* Notes */}
                        <div>
                            <label className="text-sm font-medium text-black">
                                Notes for Event Manager
                            </label>
                            <textarea
                                placeholder="Add any special notes or requirements..."
                                value={notes}
                                disabled={isReadOnly}
                                onChange={(e) => setNotes(e.target.value)}
                                className={`w-full px-3 py-2.5 mt-1 rounded-md text-[#4B5563]
                                placeholder-gray-500 focus:outline-none focus:ring-2
                                focus:ring-pink-500 h-24 md:h-28 resize-none text-sm md:text-base
                                ${isReadOnly ? 'bg-gray-200 cursor-not-allowed' : 'bg-gray-100 focus:bg-white'}`}
                            />
                        </div>

                        {/* Button */}
                        <button
                            type="submit"
                            disabled={submitting || isReadOnly}
                            className={`w-full py-3 md:py-3.5 rounded-md text-white font-medium
                            transition-colors duration-200 text-base md:text-lg mt-3
                            ${submitting || isReadOnly ? 'bg-pink-400 cursor-not-allowed' : 'bg-pink-500 hover:bg-pink-600'}`}
                        >
                            {submitting ? (
                                <div className="flex items-center justify-center gap-2">
                                    <CircularProgress size={20} color="inherit" />
                                    Creating...
                                </div>
                            ) : "Create Sub Event"}
                        </button>
                    </form>
                </div>
                
                <CustomSnackbar
                    open={snackbar.open}
                    message={snackbar.message}
                    severity={snackbar.severity}
                    onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
                />
            </div>
        </LocalizationProvider>
    );
};

export default NewEventForm;