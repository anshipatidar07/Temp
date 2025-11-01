// "use client";

// import React, { useState, useEffect } from "react";
// import { LocalizationProvider, TimePicker, DatePicker } from "@mui/x-date-pickers";
// import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
// import { format } from "date-fns";
// import AccessTimeIcon from "@mui/icons-material/AccessTime";
// import { useRouter } from "next/navigation";
// import { useSession } from "next-auth/react";
// import { Snackbar, Alert, CircularProgress } from '@mui/material';
// import { useSelector } from 'react-redux';
// import { RootState } from '../../../lib/store';


// const NewEventForm: React.FC = () => {
//       const router = useRouter();
//     const { data: session } = useSession();
   
//     const [date, setDate] = useState<Date | null>(null);
//     const [time, setTime] = useState<Date | null>(null);
//     const [eventName, setEventName] = useState("");
//     const [venue, setVenue] = useState("");
//     const [dressCode, setDressCode] = useState("");
//     const [notes, setNotes] = useState("");
//     const [isMobile, setIsMobile] = useState(false);
//     const [submitting, setSubmitting] = useState(false);
//     const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({ open: false, message: '', severity: 'success' });
//     const { selectedEvent } = useSelector((state: RootState) => state.event);

    
//     // Detect if viewport is mobile
//     useEffect(() => {
//           const fetchEventDetails = async () => {
//             if (selectedEvent?.id && session?.accessToken) {
//                 try {
//                     const response = await fetch(`http://localhost:5000/api/events/single/${selectedEvent.id}`, {
//                         headers: {
//                             Authorization: `Bearer ${session.accessToken}`,
//                         },
//                     });

//                     if (!response.ok) {
//                         const errorData = await response.json();
//                         throw new Error(errorData.message || 'Failed to fetch event details');
//                     }

//                     const data = await response.json();
//                     if (data.event && data.event.date) {
//                         setDate(new Date(data.event.date)); // Set the date from the fetched event
//                     }
//                     // You can also set other fields here if needed, like eventName, venue etc.
//                     // setEventName(data.event.name || "");
//                     // setVenue(data.event.venue || "");

//                 } catch (error) {
//                     console.error("Error fetching event details:", error);
//                     setSnackbar({ open: true, message: "Failed to load event details.", severity: "error" });
//                 }
//             }
//         };
//         const handleResize = () => {
//             setIsMobile(window.innerWidth < 640);
//         };
        
//         handleResize(); // Check on initial load
//         window.addEventListener('resize', handleResize);
        
//         return () => {
//             window.removeEventListener('resize', handleResize);
//         };

//          fetchEventDetails();
//     }, [selectedEvent, session]); ;

//     const handleSubmit = async (e: React.FormEvent) => {
//         if (!eventName || !date || !time) {
//     setSnackbar({ open: true, message: "Please fill in all required fields.", severity: "error" });
//     setSubmitting(false);
//     return;
// }
//   e.preventDefault();
//   setSubmitting(true);

//   const token = session?.accessToken;
//   const eventId = selectedEvent?.id

//   if (!token) {
//     setSnackbar({ open: true, message: 'Authentication token not found. Please log in again.', severity: 'error' });
//     setSubmitting(false);
//     return;
//   }

//   if (!eventId) {
//     setSnackbar({ open: true, message: 'Event ID not found in session. Cannot create sub-event.', severity: 'error' });
//     setSubmitting(false);
//     return;
//   }

//   const formattedTime = time ? format(time, "HH:mm") : "";
//   const formattedDate = date ? format(date, "yyyy-MM-dd") : "";

//   const payload = {
//     eventId,
//     name: eventName,
//     venue,
//     date: formattedDate,
//     time: formattedTime,
//     dressCode,
//     notes,
//   };

//   try {
//     const response = await fetch('http://localhost:5000/api/subEvent/create', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//         'Authorization': `Bearer ${token}`,
//       },
//       body: JSON.stringify(payload),
//     });

//     if (!response.ok) {
//       const errorData = await response.json().catch(() => ({}));
//       throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
//     }

//     const result = await response.json();
//     setSnackbar({ open: true, message: 'Sub-event created successfully!', severity: 'success' });
//     router.push('/subEvent/schedule');
//   } catch (e: unknown) {
//     let errorMessage = 'An unexpected error occurred.';
//     if (e instanceof Error) {
//       errorMessage = e.message;
//     } else if (typeof e === 'string') {
//       errorMessage = e;
//     }
//     console.error('Error creating sub-event:', e);
//     setSnackbar({ open: true, message: errorMessage, severity: 'error' });
//   } finally {
//     setSubmitting(false);
//   }
// };

//     return (
//         <LocalizationProvider dateAdapter={AdapterDateFns}>
//             <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8" style={{ paddingLeft: 'calc(var(--drawer-width, 0px) + 1rem)' }}>
//                 <div className="w-full max-w-2xl bg-white rounded-xl shadow-md p-4 sm:p-6 relative">
//                     {/* Header */}
//                     <div className="flex justify-between items-center border-b pb-3 mb-4">
//                         <h2 className="text-xl font-semibold text-gray-800">New Sub-Event</h2>
//                         <button 
//                             type="button" 
//                             onClick={() => router.push('/subEvent/schedule')} 
//                             className="text-gray-500 hover:text-gray-700"
//                         >
//                             ✕
//                         </button>
//                     </div>

//                     {/* Form */}
//                     <form className="space-y-4" onSubmit={handleSubmit}>
//                         {/* Event Name & Venue */}
//                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                             <div>
//                                 <label className="text-sm font-medium text-black">
//                                     Sub Event Name
//                                 </label>
//                                 <input
//                                     type="text"
//                                      placeholder="Sub Event Name"
//                                       required
//                                     value={eventName}
//                                     onChange={(e) => setEventName(e.target.value)}
//                                     className="w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563]
//                   placeholder-gray-500 focus:outline-none focus:ring-2
//                   focus:ring-pink-500 focus:bg-white sm:text-base text-sm h-10 sm:h-auto"
//                                 />
//                             </div>
//                             <div>
//                                 <label className="text-sm font-medium text-black">Venue</label>
//                                 <input
//                                     type="text"
//                                     placeholder="Venue"
//                                     value={venue}
//                                     onChange={(e) => setVenue(e.target.value)}
//                                     className="w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563]
//                   placeholder-gray-500 focus:outline-none focus:ring-2
//                   focus:ring-pink-500 focus:bg-white sm:text-base text-sm h-10 sm:h-auto"
//                                 />
//                             </div>
//                         </div>

//                         {/* Date & Time */}
//                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                             {/* Date */}
//                             <div>
//                                 <label className="text-sm font-medium text-black">Date</label>
//                                 <div className="relative mt-1 w-full">
//                                     <DatePicker
//                                         value={date}
                                      
//                                         onChange={(newValue) => setDate(newValue)}
//                                         format="MM/dd/yyyy"
//                                         sx={{
//                                             width: '100%',
//                                             '& .MuiInputBase-root': {
//                                                 width: '100%'
//                                             },
//                                             '& .MuiFormControl-root': {
//                                                 width: '100%'
//                                             }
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
//                                                 sx: {
//                                                     '& .MuiInput-root': {
//                                                         borderRadius: '0.375rem',
//                                                         backgroundColor: '#f3f4f6',
//                                                         '&:before, &:after': {
//                                                             display: 'none', // remove underline completely
//                                                         },
//                                                         '&:hover:before, &:hover:after': {
//                                                             display: 'none', // remove underline on hover
//                                                         },
//                                                         '&.Mui-focused': {
//                                                             backgroundColor: 'white',
//                                                             outline: '2px solid #ec4899',
//                                                             outlineOffset: '-2px',
//                                                         }
//                                                     },
//                                                 },
//                                                 InputProps: {
//                                                     disableUnderline: true,
//                                                     sx: {
//                                                         backgroundColor: "#f3f4f6",
//                                                         height: "42px",
//                                                         px: "12px",
//                                                         width: "100%",
//                                                         fontSize: "1rem",
//                                                         borderRadius: '0.375rem',
//                                                         color: "#4B5563",
//                                                         "& .MuiInputBase-input": {
//                                                             padding: "0 !important",
//                                                             height: "100%",
//                                                             display: "flex",
//                                                             alignItems: "center",
//                                                             fontSize: "1rem",
//                                                             color: "#4B5563",
//                                                         },
//                                                     },
//                                                 },
//                                             },
//                                         }}
//                                     />
//                                 </div>
//                             </div>

//                             {/* Time (styled same as Date) */}
//                             <div>
//                                 <label className="text-sm font-medium text-black">Time</label>
//                                 <div className="relative mt-1 w-full">
//                                     <TimePicker 
                          
//                                         sx={{
//                                             width: '100%',
//                                             '& .MuiInputBase-root': {
//                                                 width: '100%'
//                                             },
//                                             '& .MuiFormControl-root': {
//                                                 width: '100%'
//                                             }
//                                         }}
//                                         ampm
//                                         value={time}
//                                         onChange={(newValue) => setTime(newValue)}
//                                         format="hh:mm aa"
//                                         slots={{
//                                             openPickerIcon: () => (
//                                                 <AccessTimeIcon
//                                                     sx={{ fontSize: 22, color: "#6b7280" }}
//                                                 />
//                                             ),
//                                         }}
//                                         slotProps={{
//                                             textField: {
//                                                 fullWidth: true,
//                                                 placeholder: "hh:mm aa",
//                                                 variant: "standard",
//                                                 sx: {
//                                                     '& .MuiInput-root': {
//                                                         borderRadius: '0.375rem',
//                                                         backgroundColor: '#f3f4f6',
//                                                         '&:before, &:after': {
//                                                             display: 'none', // remove underline completely
//                                                         },
//                                                         '&:hover:before, &:hover:after': {
//                                                             display: 'none', // remove underline on hover
//                                                         },
//                                                         '&.Mui-focused': {
//                                                             backgroundColor: 'white',
//                                                             outline: '2px solid #ec4899',
//                                                             outlineOffset: '-2px',
//                                                         }
//                                                     },
//                                                 },
//                                                 InputProps: {
//                                                     disableUnderline: true, // disable the underline
//                                                     sx: {
//                                                         backgroundColor: "#f3f4f6", // match other inputs' bg-gray-100
//                                                         height: "42px",
//                                                         px: "12px",
//                                                         width: "100%",
//                                                         fontSize: "1rem", // increased font size
//                                                         borderRadius: '0.375rem',
//                                                         color: "#4B5563", // text-gray-600 equivalent
//                                                         "& .MuiInputBase-input": {
//                                                             padding: "0 !important",
//                                                             height: "100%",
//                                                             display: "flex",
//                                                             alignItems: "center",
//                                                             fontSize: "1rem", // increased font size
//                                                             color: "#4B5563", // text-gray-600 equivalent
//                                                         },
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
//                                  placeholder="Dress Code"
//                                 value={dressCode}
//                                 onChange={(e) => setDressCode(e.target.value)}
//                                 className="w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563]
//                 placeholder-gray-500 focus:outline-none focus:ring-2
//                 focus:ring-pink-500 focus:bg-white sm:text-base text-sm h-10 sm:h-auto"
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
//                                 onChange={(e) => setNotes(e.target.value)}
//                                 className="w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563]
//                 placeholder-gray-500 focus:outline-none focus:ring-2
//                 focus:ring-pink-500 focus:bg-white h-24 resize-none sm:text-base text-sm"
//                             />
//                         </div>

//                         {/* Button */}
//                         <button
//                             type="submit"
//                             className="w-full py-3 rounded-md text-white font-medium
//               bg-pink-500 hover:bg-pink-600 transition-colors duration-200 text-sm sm:text-base mt-2"
//                         >
//                             Create Sub Event
//                         </button>
//                     </form>
//                 </div>
//             </div>
//         </LocalizationProvider>
//     );
// };

// export default NewEventForm;

"use client";

import React, { useState, useEffect } from "react";
import { LocalizationProvider, TimePicker, DatePicker } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { format } from "date-fns";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Snackbar, Alert, CircularProgress } from '@mui/material';
import { useSelector } from 'react-redux';
import { RootState } from '../../../lib/store';

interface EventDetails {
  id: string;
  name: string;
  description: string | null;
  startDate: string; // ISO date string (e.g., '2024-12-31T00:00:00.000Z')
  endDate: string; // ISO date string
  contactPerson: string;
  contactNo: string;
  checkInTime: string | null;
  checkOutTime: string | null;
}
 

const NewEventForm: React.FC = () => {
    const router = useRouter();
    const { data: session } = useSession();
   
    const [date, setDate] = useState<Date | null>(null);
    const [time, setTime] = useState<Date | null>(null);
    const [eventName, setEventName] = useState("");
    const [venue, setVenue] = useState("");
    const [dressCode, setDressCode] = useState("");
    const [notes, setNotes] = useState("");
    const [isMobile, setIsMobile] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({ open: false, message: '', severity: 'success' });
    const { selectedEvent } = useSelector((state: RootState) => state.event);

    // New state to hold the placeholder date string
    const [placeholderDateString, setPlaceholderDateString] = useState<string | null>(null);

    // Detect if viewport is mobile
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 640);
        };
        
        handleResize(); // Check on initial load
        window.addEventListener('resize', handleResize);
        
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    // Fetch event details and set placeholder date
    useEffect(() => {
        const fetchEventDetails = async () => {
            if (selectedEvent?.id && session?.accessToken) {
                try {
                    const response = await fetch(`http://localhost:5000/api/events/single/${selectedEvent.id}`, {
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

                // ✅ Set both placeholder and picker date
                setPlaceholderDateString(format(localDate, "MM/dd/yyyy"));
                setDate(localDate);
 
                } catch (error) {
                    console.error("Error fetching event details:", error);
                    setSnackbar({ open: true, message: "Failed to load event details for placeholder.", severity: "error" });
                }
            }
        };

        fetchEventDetails();
    }, [selectedEvent, session]); // Re-run when selectedEvent or session changes

    const handleSubmit = async (e: React.FormEvent) => {
        if (!eventName || !date || !time) {
    setSnackbar({ open: true, message: "Please fill in all required fields.", severity: "error" });
    setSubmitting(false);
    return;
}
  e.preventDefault();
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
    const response = await fetch('http://localhost:5000/api/subEvent/create', {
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

    const result = await response.json();
    setSnackbar({ open: true, message: 'Sub-event created successfully!', severity: 'success' });
    router.push('/subEvent/schedule');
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
            <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8" style={{ paddingLeft: 'calc(var(--drawer-width, 0px) + 1rem)' }}>
                <div className="w-full max-w-2xl bg-white rounded-xl shadow-md p-4 sm:p-6 relative">
                    {/* Header */}
                    <div className="flex justify-between items-center border-b pb-3 mb-4">
                        <h2 className="text-xl font-semibold text-gray-800">New Sub-Event</h2>
                        <button 
                            type="button" 
                            onClick={() => router.push('/subEvent/schedule')} 
                            className="text-gray-500 hover:text-gray-700"
                        >
                            ✕
                        </button>
                    </div>

                    {/* Form */}
                    <form className="space-y-4" onSubmit={handleSubmit}>
                        {/* Event Name & Venue */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-medium text-black">
                                    Sub Event Name
                                </label>
                                <input
                                    type="text"
                                     placeholder="Sub Event Name"
                                      required
                                    value={eventName}
                                    onChange={(e) => setEventName(e.target.value)}
                                    className="w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563]
                  placeholder-gray-500 focus:outline-none focus:ring-2
                  focus:ring-pink-500 focus:bg-white sm:text-base text-sm h-10 sm:h-auto"
                                />
                            </div>
                            <div>
                                <label className="text-sm font-medium text-black">Venue</label>
                                <input
                                    type="text"
                                    placeholder="Venue"
                                    value={venue}
                                    onChange={(e) => setVenue(e.target.value)}
                                    className="w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563]
                  placeholder-gray-500 focus:outline-none focus:ring-2
                  focus:ring-pink-500 focus:bg-white sm:text-base text-sm h-10 sm:h-auto"
                                />
                            </div>
                        </div>

                        {/* Date & Time */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {/* Date */}
                            <div>
                                <label className="text-sm font-medium text-black">Date</label>
                                <div className="relative mt-1 w-full">
                                    <DatePicker
                                        value={date} // Keep this null initially
                                        onChange={(newValue) => setDate(newValue)}
                                        format="MM/dd/yyyy"
                                        sx={{
                                            width: '100%',
                                            '& .MuiInputBase-root': {
                                                width: '100%'
                                            },
                                            '& .MuiFormControl-root': {
                                                width: '100%'
                                            }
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
                                                // Add the placeholder here
                                                placeholder: placeholderDateString || "MM/dd/yyyy", 
                                                sx: {
                                                    '& .MuiInput-root': {
                                                        borderRadius: '0.375rem',
                                                        backgroundColor: '#f3f4f6',
                                                        '&:before, &:after': {
                                                            display: 'none', // remove underline completely
                                                        },
                                                        '&:hover:before, &:hover:after': {
                                                            display: 'none', // remove underline on hover
                                                        },
                                                        '&.Mui-focused': {
                                                            backgroundColor: 'white',
                                                            outline: '2px solid #ec4899',
                                                            outlineOffset: '-2px',
                                                        }
                                                    },
                                                },
                                                InputProps: {
                                                    disableUnderline: true,
                                                    sx: {
                                                        backgroundColor: "#f3f4f6",
                                                        height: "42px",
                                                        px: "12px",
                                                        width: "100%",
                                                        fontSize: "1rem",
                                                        borderRadius: '0.375rem',
                                                        color: "#4B5563",
                                                        "& .MuiInputBase-input": {
                                                            padding: "0 !important",
                                                            height: "100%",
                                                            display: "flex",
                                                            alignItems: "center",
                                                            fontSize: "1rem",
                                                            color: "#4B5563",
                                                        },
                                                    },
                                                },
                                            },
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Time (styled same as Date) */}
                            <div>
                                <label className="text-sm font-medium text-black">Time</label>
                                <div className="relative mt-1 w-full">
                                    <TimePicker 
                          
                                        sx={{
                                            width: '100%',
                                            '& .MuiInputBase-root': {
                                                width: '100%'
                                            },
                                            '& .MuiFormControl-root': {
                                                width: '100%'
                                            }
                                        }}
                                        ampm
                                        value={time}
                                        onChange={(newValue) => setTime(newValue)}
                                        format="hh:mm aa"
                                        slots={{
                                            openPickerIcon: () => (
                                                <AccessTimeIcon
                                                    sx={{ fontSize: 22, color: "#6b7280" }}
                                                />
                                            ),
                                        }}
                                        slotProps={{
                                            textField: {
                                                fullWidth: true,
                                                placeholder: "hh:mm aa", // Existing placeholder
                                                variant: "standard",
                                                sx: {
                                                    '& .MuiInput-root': {
                                                        borderRadius: '0.375rem',
                                                        backgroundColor: '#f3f4f6',
                                                        '&:before, &:after': {
                                                            display: 'none', // remove underline completely
                                                        },
                                                        '&:hover:before, &:hover:after': {
                                                            display: 'none', // remove underline on hover
                                                        },
                                                        '&.Mui-focused': {
                                                            backgroundColor: 'white',
                                                            outline: '2px solid #ec4899',
                                                            outlineOffset: '-2px',
                                                        }
                                                    },
                                                },
                                                InputProps: {
                                                    disableUnderline: true, // disable the underline
                                                    sx: {
                                                        backgroundColor: "#f3f4f6", // match other inputs' bg-gray-100
                                                        height: "42px",
                                                        px: "12px",
                                                        width: "100%",
                                                        fontSize: "1rem", // increased font size
                                                        borderRadius: '0.375rem',
                                                        color: "#4B5563", // text-gray-600 equivalent
                                                        "& .MuiInputBase-input": {
                                                            padding: "0 !important",
                                                            height: "100%",
                                                            display: "flex",
                                                            alignItems: "center",
                                                            fontSize: "1rem", // increased font size
                                                            color: "#4B5563", // text-gray-600 equivalent
                                                        },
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
                                onChange={(e) => setDressCode(e.target.value)}
                                className="w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563]
                placeholder-gray-500 focus:outline-none focus:ring-2
                focus:ring-pink-500 focus:bg-white sm:text-base text-sm h-10 sm:h-auto"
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
                                onChange={(e) => setNotes(e.target.value)}
                                className="w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563]
                placeholder-gray-500 focus:outline-none focus:ring-2
                focus:ring-pink-500 focus:bg-white h-24 resize-none sm:text-base text-sm"
                            />
                        </div>

                        {/* Button */}
                        <button
                            type="submit"
                            className="w-full py-3 rounded-md text-white font-medium
              bg-pink-500 hover:bg-pink-600 transition-colors duration-200 text-sm sm:text-base mt-2"
                        >
                            Create Sub Event
                        </button>
                    </form>
                </div>
            </div>
        </LocalizationProvider>
    );
};

export default NewEventForm;