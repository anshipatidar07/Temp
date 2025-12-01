 

// "use client"
// import React, { useState, useEffect } from "react";
// import { LocalizationProvider, TimePicker, DatePicker } from "@mui/x-date-pickers";
// import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
// import { format } from "date-fns";
// import AccessTimeIcon from "@mui/icons-material/AccessTime";
// import { useRouter, useParams } from "next/navigation";
// import { useSession } from "next-auth/react";
// import { Snackbar, Alert, CircularProgress } from '@mui/material';
// import { useSelector } from 'react-redux';
// import { RootState } from '../../../lib/store';
// import Dialog from '@mui/material/Dialog';
// import DialogActions from '@mui/material/DialogActions';
// import DialogContent from '@mui/material/DialogContent';
// import DialogContentText from '@mui/material/DialogContentText';
// import DialogTitle from '@mui/material/DialogTitle';
// import Button from '@mui/material/Button';

// interface SubEvent {
//     id: string;
//     eventId: string;
//     name: string;
//     venue: string;
//     date: string;
//     time: string;
//     dressCode: string;
//     notes: string;
// }

// const ViewEditSubEvent: React.FC = () => {  
//     const router = useRouter();
//     const params = useParams<{ id: string }>();
//     const id = params?.id;

//     const { data: session } = useSession();
//     const [subEvent, setSubEvent] = useState<SubEvent | null>(null);
//     const [eventName, setEventName] = useState("");
//     const [venue, setVenue] = useState("");
//     const [date, setDate] = useState<Date | null>(null);
//     const [time, setTime] = useState<Date | null>(null);
//     const [dressCode, setDressCode] = useState("");
//     const [notes, setNotes] = useState("");
//     const [loading, setLoading] = useState(true);
//     const [isEditing, setIsEditing] = useState(false);
//     const [submitting, setSubmitting] = useState(false);
//     const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({ open: false, message: '', severity: 'success' });
//     const { selectedEvent } = useSelector((state: RootState) => state.event);
//     const [openConfirmDelete, setOpenConfirmDelete] = useState(false);


//     useEffect(() => {
//         if (id) {
//             fetchSubEvent();
//         }
//     }, [id, session]);

//     const fetchSubEvent = async () => {
//         if (!session?.accessToken) {
//             setSnackbar({ open: true, message: 'Authentication token not found. Please log in again.', severity: 'error' });
//             setLoading(false);
//             return;
//         }

//         try {
//             // console.log("hitting subevent id; ",id);
//             const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/single/${id}`, {
//                 headers: {
//                     'Authorization': `Bearer ${session.accessToken}`,
//                 },
//             });

//             if (!response.ok) {
//                 const errorData = await response.json().catch(() => ({}));
//                 throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
//             }

//             const data: SubEvent = await response.json();
//             setSubEvent(data);
//             setEventName(data.name);
//             setVenue(data.venue);
//             setDate(new Date(data.date));
//             const [hours, minutes] = data.time.split(':').map(Number);
//             const timeDate = new Date();
//             timeDate.setHours(hours, minutes, 0, 0);
//             setTime(timeDate);
//             setDressCode(data.dressCode);
//             setNotes(data.notes);
//         } catch (e: unknown) {
//             let errorMessage = 'Failed to fetch sub-event details.';
//             if (e instanceof Error) {
//                 errorMessage = e.message;
//             } else if (typeof e === 'string') {
//                 errorMessage = e;
//             }
//             console.error('Error fetching sub-event:', e);
//             setSnackbar({ open: true, message: errorMessage, severity: 'error' });
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleUpdate = async (e: React.FormEvent) => {
//         e.preventDefault();
//         setSubmitting(true);

//         const token = session?.accessToken;
//         const eventId = selectedEvent?.id;

//         if (!token) {
//             setSnackbar({ open: true, message: 'Authentication token not found. Please log in again.', severity: 'error' });
//             setSubmitting(false);
//             return;
//         }

//         if (!eventId) {
//             setSnackbar({ open: true, message: 'Event ID not found in session. Cannot update sub-event.', severity: 'error' });
//             setSubmitting(false);
//             return;
//         }

//         const formattedTime = time ? format(time, "HH:mm") : "";
//         const formattedDate = date ? format(date, "yyyy-MM-dd") : "";

//         const payload = {
//             id,
//             eventId,
//             name: eventName,
//             venue,
//             date: formattedDate,
//             time: formattedTime,
//             dressCode,
//             notes,
//         };

//         try {
//             const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/single/update/${id}`, {
//                 method: 'PUT',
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

//             const result = await response.json();
//             setSnackbar({ open: true, message: 'Sub-event updated successfully!', severity: 'success' });
//             setIsEditing(false); // Exit edit mode
//             fetchSubEvent(); // Re-fetch updated data
//         } catch (e: unknown) {
//             let errorMessage = 'An unexpected error occurred during update.';
//             if (e instanceof Error) {
//                 errorMessage = e.message;
//             } else if (typeof e === 'string') {
//                 errorMessage = e;
//             }
//             console.error('Error updating sub-event:', e);
//             setSnackbar({ open: true, message: errorMessage, severity: 'error' });
//         } finally {
//             setSubmitting(false);
//         }
//     };

//     const handleDelete = async () => {
//         setOpenConfirmDelete(false); // Close the confirmation dialog
//         setSubmitting(true);

//         const token = session?.accessToken;

//         if (!token) {
//             setSnackbar({ open: true, message: 'Authentication token not found. Please log in again.', severity: 'error' });
//             setSubmitting(false);
//             return;
//         }

//         try {
//             const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/single/delete/${id}`, {
//                 method: 'DELETE',
//                 headers: {
//                     'Authorization': `Bearer ${token}`,
//                 },
//             });

//             if (!response.ok) {
//                 const errorData = await response.json().catch(() => ({}));
//                 throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
//             }

//             setSnackbar({ open: true, message: 'Sub-event deleted successfully!', severity: 'success' });
//             router.push('/subEvent/schedule'); // Redirect after deletion
//         } catch (e: unknown) {
//             let errorMessage = 'An unexpected error occurred during deletion.';
//             if (e instanceof Error) {
//                 errorMessage = e.message;
//             } else if (typeof e === 'string') {
//                 errorMessage = e;
//             }
//             console.error('Error deleting sub-event:', e);
//             setSnackbar({ open: true, message: errorMessage, severity: 'error' });
//         } finally {
//             setSubmitting(false);
//         }
//     };

//     const handleCloseSnackbar = () => {
//         setSnackbar({ ...snackbar, open: false });
//     };

//     if (loading) {
//         return (
//             <div className="flex justify-center items-center min-h-screen">
//                 <CircularProgress />
//             </div>
//         );
//     }

//     if (!subEvent && !loading) {
//         return (
//             <div className="flex justify-center items-center min-h-screen">
//                 <Alert severity="error">Sub-event not found or failed to load.</Alert>
//             </div>
//         );
//     }

//     return (
//         <LocalizationProvider dateAdapter={AdapterDateFns}>
//             <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8" style={{ paddingLeft: 'calc(var(--drawer-width, 0px) + 1rem)' }}>
//                 <div className="w-full max-w-2xl bg-white rounded-xl shadow-md p-4 sm:p-6 relative">
//                     {/* Header */}
//                     <div className="flex justify-between items-center border-b pb-3 mb-4">
//                         <h2 className="text-xl font-semibold text-gray-800">
//                             {isEditing ? "Edit Sub-Event" : "Sub-Event Details"}
//                         </h2>
//                         <button
//                             type="button"
//                             onClick={() => router.push('/subEvent/schedule')}
//                             className="text-gray-500 hover:text-gray-700"
//                         >
//                             ✕
//                         </button>
//                     </div>

//                     {/* Form/Details */}
//                     <form className="space-y-4" onSubmit={handleUpdate}>
//                         <div>
//                             <label className="text-sm font-medium text-black">Event Name</label>
//                             {isEditing ? (
//                                 <input
//                                     type="text"
//                                     value={eventName}
//                                     onChange={(e) => setEventName(e.target.value)}
//                                     className="w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563]
//                                     placeholder-gray-500 focus:outline-none focus:ring-2
//                                     focus:ring-pink-500 focus:bg-white sm:text-base text-sm h-10 sm:h-auto"
//                                 />
//                             ) : (
//                                 <p className="mt-1 p-2 bg-gray-100 rounded-md text-[#4B5563]">{subEvent?.name}</p>
//                             )}
//                         </div>
//                         <div>
//                             <label className="text-sm font-medium text-black">Venue</label>
//                             {isEditing ? (
//                                 <input
//                                     type="text"
//                                     value={venue}
//                                     onChange={(e) => setVenue(e.target.value)}
//                                     className="w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563]
//                                     placeholder-gray-500 focus:outline-none focus:ring-2
//                                     focus:ring-pink-500 focus:bg-white sm:text-base text-sm h-10 sm:h-auto"
//                                 />
//                             ) : (
//                                 <p className="mt-1 p-2 bg-gray-100 rounded-md text-[#4B5563]">{subEvent?.venue}</p>
//                             )}
//                         </div>

//                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                             <div>
//                                 <label className="text-sm font-medium text-black">Date</label>
//                                 {isEditing ? (
//                                     <div className="relative mt-1 w-full">
//                                         <DatePicker
//                                             value={date}
//                                             onChange={(newValue) => setDate(newValue)}
//                                             format="MM/dd/yyyy"
//                                             sx={{
//                                                 width: '100%',
//                                                 '& .MuiInputBase-root': { width: '100%' },
//                                                 '& .MuiFormControl-root': { width: '100%' }
//                                             }}
//                                             slots={{
//                                                 openPickerIcon: () => (
//                                                     <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500">
//                                                         <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
//                                                         <line x1="16" y1="2" x2="16" y2="6"></line>
//                                                         <line x1="8" y1="2" x2="8" y2="6"></line>
//                                                         <line x1="3" y1="10" x2="21" y2="10"></line>
//                                                     </svg>
//                                                 ),
//                                             }}
//                                             slotProps={{
//                                                 textField: {
//                                                     fullWidth: true,
//                                                     variant: "standard",
//                                                     sx: {
//                                                         '& .MuiInput-root': {
//                                                             borderRadius: '0.375rem',
//                                                             backgroundColor: '#f3f4f6',
//                                                             '&:before, &:after': { display: 'none' },
//                                                             '&:hover:before, &:hover:after': { display: 'none' },
//                                                             '&.Mui-focused': {
//                                                                 backgroundColor: 'white',
//                                                                 outline: '2px solid #ec4899',
//                                                                 outlineOffset: '-2px',
//                                                             }
//                                                         },
//                                                     },
//                                                     InputProps: {
//                                                         disableUnderline: true,
//                                                         sx: {
//                                                             backgroundColor: "#f3f4f6",
//                                                             height: "42px",
//                                                             px: "12px",
//                                                             width: "100%",
//                                                             fontSize: "1rem",
//                                                             borderRadius: '0.375rem',
//                                                             color: "#4B5563",
//                                                             "& .MuiInputBase-input": {
//                                                                 padding: "0 !important",
//                                                                 height: "100%",
//                                                                 display: "flex",
//                                                                 alignItems: "center",
//                                                                 fontSize: "1rem",
//                                                                 color: "#4B5563",
//                                                             },
//                                                         },
//                                                     },
//                                                 },
//                                             }}
//                                         />
//                                     </div>
//                                 ) : (
//                                     <p className="mt-1 p-2 bg-gray-100 rounded-md text-[#4B5563]">
//                                         {subEvent?.date ? format(new Date(subEvent.date), "MM/dd/yyyy") : "N/A"}
//                                     </p>
//                                 )}
//                             </div>
//                             <div>
//                                 <label className="text-sm font-medium text-black">Time</label>
//                                 {isEditing ? (
//                                     <div className="relative mt-1 w-full">
//                                         <TimePicker
//                                             sx={{
//                                                 width: '100%',
//                                                 '& .MuiInputBase-root': { width: '100%' },
//                                                 '& .MuiFormControl-root': { width: '100%' }
//                                             }}
//                                             ampm
//                                             value={time}
//                                             onChange={(newValue) => setTime(newValue)}
//                                             format="hh:mm aa"
//                                             slots={{
//                                                 openPickerIcon: () => (
//                                                     <AccessTimeIcon
//                                                         sx={{ fontSize: 22, color: "#6b7280" }}
//                                                     />
//                                                 ),
//                                             }}
//                                             slotProps={{
//                                                 textField: {
//                                                     fullWidth: true,
//                                                     placeholder: "hh:mm aa",
//                                                     variant: "standard",
//                                                     sx: {
//                                                         '& .MuiInput-root': {
//                                                             borderRadius: '0.375rem',
//                                                             backgroundColor: '#f3f4f6',
//                                                             '&:before, &:after': { display: 'none' },
//                                                             '&:hover:before, &:hover:after': { display: 'none' },
//                                                             '&.Mui-focused': {
//                                                                 backgroundColor: 'white',
//                                                                 outline: '2px solid #ec4899',
//                                                                 outlineOffset: '-2px',
//                                                             }
//                                                         },
//                                                     },
//                                                     InputProps: {
//                                                         disableUnderline: true,
//                                                         sx: {
//                                                             backgroundColor: "#f3f4f6",
//                                                             height: "42px",
//                                                             px: "12px",
//                                                             width: "100%",
//                                                             fontSize: "1rem",
//                                                             borderRadius: '0.375rem',
//                                                             color: "#4B5563",
//                                                             "& .MuiInputBase-input": {
//                                                                 padding: "0 !important",
//                                                                 height: "100%",
//                                                                 display: "flex",
//                                                                 alignItems: "center",
//                                                                 fontSize: "1rem",
//                                                                 color: "#4B5563",
//                                                             },
//                                                         },
//                                                     },
//                                                 },
//                                             }}
//                                         />
//                                     </div>
//                                 ) : (
//                                     <p className="mt-1 p-2 bg-gray-100 rounded-md text-[#4B5563]">
//                                         {subEvent?.time ? format(new Date(`2000-01-01T${subEvent.time}`), "hh:mm aa") : "N/A"}
//                                     </p>
//                                 )}
//                             </div>
//                         </div>

//                         <div>
//                             <label className="text-sm font-medium text-black">Dress Code</label>
//                             {isEditing ? (
//                                 <input
//                                     type="text"
//                                     value={dressCode}
//                                     onChange={(e) => setDressCode(e.target.value)}
//                                     className="w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563]
//                                     placeholder-gray-500 focus:outline-none focus:ring-2
//                                     focus:ring-pink-500 focus:bg-white sm:text-base text-sm h-10 sm:h-auto"
//                                 />
//                             ) : (
//                                 <p className="mt-1 p-2 bg-gray-100 rounded-md text-[#4B5563]">{subEvent?.dressCode || "N/A"}</p>
//                             )}
//                         </div>

//                         <div>
//                             <label className="text-sm font-medium text-black">Notes for Event Manager</label>
//                             {isEditing ? (
//                                 <textarea
//                                     value={notes}
//                                     onChange={(e) => setNotes(e.target.value)}
//                                     className="w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563]
//                                     placeholder-gray-500 focus:outline-none focus:ring-2
//                                     focus:ring-pink-500 focus:bg-white h-24 resize-none sm:text-base text-sm"
//                                 />
//                             ) : (
//                                 <p className="mt-1 p-2 bg-gray-100 rounded-md text-[#4B5563]">{subEvent?.notes || "N/A"}</p>
//                             )}
//                         </div>

//                         <div className="flex justify-end space-x-2 mt-4">
//                             {isEditing ? (
//                                 <>
//                                     <button
//                                         type="button"
//                                         onClick={() => setIsEditing(false)}
//                                         className="px-4 py-2 rounded-md text-gray-700 border border-gray-300 bg-white
//                                         hover:bg-gray-100 transition-colors duration-200 text-sm sm:text-base"
//                                     >
//                                         Cancel
//                                     </button>
//                                     <button
//                                         type="submit"
//                                         className="px-4 py-2 rounded-md text-white font-medium
//                                         bg-pink-500 hover:bg-pink-600 transition-colors duration-200 text-sm sm:text-base"
//                                         disabled={submitting}
//                                     >
//                                         {submitting ? <CircularProgress size={20} color="inherit" /> : "Save Changes"}
//                                     </button>
//                                 </>
//                             ) : (
//                                 <>
//                                     <button
//                                         type="button"
//                                         onClick={() => setOpenConfirmDelete(true)}
//                                         className="px-4 py-2 rounded-md text-white font-medium
//                                         bg-red-500 hover:bg-red-600 transition-colors duration-200 text-sm sm:text-base"
//                                         disabled={submitting}
//                                     >
//                                         {submitting ? <CircularProgress size={20} color="inherit" /> : "Delete Sub-Event"}
//                                     </button>
//                                     <button
//                                         type="button"
//                                         onClick={() => setIsEditing(true)}
//                                         className="px-4 py-2 rounded-md text-white font-medium
//                                         bg-pink-500 hover:bg-pink-600 transition-colors duration-200 text-sm sm:text-base"
//                                     >
//                                         Edit Sub-Event
//                                     </button>
//                                 </>
//                             )}
//                         </div>
//                     </form>
//                 </div>
//             </div>

//             <Snackbar open={snackbar.open} autoHideDuration={6000} onClose={handleCloseSnackbar}>
//                 <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
//                     {snackbar.message}
//                 </Alert>
//             </Snackbar>

//             <Dialog
//                 open={openConfirmDelete}
//                 onClose={() => setOpenConfirmDelete(false)}
//                 aria-labelledby="alert-dialog-title"
//                 aria-describedby="alert-dialog-description"
//             >
//                 <DialogTitle id="alert-dialog-title">{"Confirm Deletion"}</DialogTitle>
//                 <DialogContent>
//                     <DialogContentText id="alert-dialog-description">
//                         Are you sure you want to delete this sub-event? This action cannot be undone.
//                     </DialogContentText>
//                 </DialogContent>
//                 <DialogActions>
//                     <Button onClick={() => setOpenConfirmDelete(false)}>Cancel</Button>
//                     <Button onClick={handleDelete} autoFocus color="error">
//                         Delete
//                     </Button>
//                 </DialogActions>
//             </Dialog>
//         </LocalizationProvider>
//     );
// };

// export default ViewEditSubEvent;

"use client"
import React, { useState, useEffect } from "react";
import { LocalizationProvider, TimePicker, DatePicker } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { format } from "date-fns";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { useRouter, useParams } from "next/navigation";
import { useSession } from "next-auth/react";
// Removed standard Snackbar/Alert, kept CircularProgress
import { CircularProgress } from '@mui/material';
import { useSelector } from 'react-redux';
import { RootState } from '../../../lib/store';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Button from '@mui/material/Button';
// Import your CustomSnackbar
import CustomSnackbar from "../../../components/CustomSnackbar"; 

interface SubEvent {
    id: string;
    eventId: string;
    name: string;
    venue: string;
    date: string;
    time: string;
    dressCode: string;
    notes: string;
}

const ViewEditSubEvent: React.FC = () => {  
    const router = useRouter();
    const params = useParams<{ id: string }>();
    const id = params?.id;

    const { data: session } = useSession();
    const [subEvent, setSubEvent] = useState<SubEvent | null>(null);
    const [eventName, setEventName] = useState("");
    const [venue, setVenue] = useState("");
    const [date, setDate] = useState<Date | null>(null);
    const [time, setTime] = useState<Date | null>(null);
    const [dressCode, setDressCode] = useState("");
    const [notes, setNotes] = useState("");
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    
    // Updated Snackbar State to match CustomSnackbar props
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
    const [openConfirmDelete, setOpenConfirmDelete] = useState(false);


    useEffect(() => {
        if (id) {
            fetchSubEvent();
        }
    }, [id, session]);

    const fetchSubEvent = async () => {
        if (!session?.accessToken) {
            setSnackbar({ open: true, message: 'Authentication token not found. Please log in again.', severity: 'error' });
            setLoading(false);
            return;
        }

        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/single/${id}`, {
                headers: {
                    'Authorization': `Bearer ${session.accessToken}`,
                },
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
            }

            const data: SubEvent = await response.json();
            setSubEvent(data);
            setEventName(data.name);
            setVenue(data.venue);
            setDate(new Date(data.date));
            const [hours, minutes] = data.time.split(':').map(Number);
            const timeDate = new Date();
            timeDate.setHours(hours, minutes, 0, 0);
            setTime(timeDate);
            setDressCode(data.dressCode);
            setNotes(data.notes);
        } catch (e: unknown) {
            let errorMessage = 'Failed to fetch sub-event details.';
            if (e instanceof Error) {
                errorMessage = e.message;
            } else if (typeof e === 'string') {
                errorMessage = e;
            }
            console.error('Error fetching sub-event:', e);
            setSnackbar({ open: true, message: errorMessage, severity: 'error' });
        } finally {
            setLoading(false);
        }
    };

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);

        const token = session?.accessToken;
        const eventId = selectedEvent?.id;

        if (!token) {
            setSnackbar({ open: true, message: 'Authentication token not found. Please log in again.', severity: 'error' });
            setSubmitting(false);
            return;
        }

        if (!eventId) {
            setSnackbar({ open: true, message: 'Event ID not found in session. Cannot update sub-event.', severity: 'error' });
            setSubmitting(false);
            return;
        }

        const formattedTime = time ? format(time, "HH:mm") : "";
        const formattedDate = date ? format(date, "yyyy-MM-dd") : "";

        const payload = {
            id,
            eventId,
            name: eventName,
            venue,
            date: formattedDate,
            time: formattedTime,
            dressCode,
            notes,
        };

        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/single/update/${id}`, {
                method: 'PUT',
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
            setSnackbar({ open: true, message: 'Sub-event updated successfully!', severity: 'success' });
            setIsEditing(false); // Exit edit mode
            fetchSubEvent(); // Re-fetch updated data
        } catch (e: unknown) {
            let errorMessage = 'An unexpected error occurred during update.';
            if (e instanceof Error) {
                errorMessage = e.message;
            } else if (typeof e === 'string') {
                errorMessage = e;
            }
            console.error('Error updating sub-event:', e);
            setSnackbar({ open: true, message: errorMessage, severity: 'error' });
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async () => {
        setOpenConfirmDelete(false); // Close the confirmation dialog
        setSubmitting(true);

        const token = session?.accessToken;

        if (!token) {
            setSnackbar({ open: true, message: 'Authentication token not found. Please log in again.', severity: 'error' });
            setSubmitting(false);
            return;
        }

        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/single/delete/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
            }

            // Show success message
            setSnackbar({ open: true, message: 'Sub-event deleted successfully!', severity: 'success' });
            
            // ✅ DELAY Redirect so the user sees the snackbar
            setTimeout(() => {
                router.push('/subEvent/schedule'); 
            }, 1000);

        } catch (e: unknown) {
            let errorMessage = 'An unexpected error occurred during deletion.';
            if (e instanceof Error) {
                errorMessage = e.message;
            } else if (typeof e === 'string') {
                errorMessage = e;
            }
            console.error('Error deleting sub-event:', e);
            setSnackbar({ open: true, message: errorMessage, severity: 'error' });
            setSubmitting(false); // Only stop submitting on error, otherwise wait for redirect
        } 
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <CircularProgress />
            </div>
        );
    }

    if (!subEvent && !loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                {/* Manual alert since we removed MUI Alert import, or reuse CustomSnackbar logic here if preferred */}
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
                    Sub-event not found or failed to load.
                </div>
            </div>
        );
    }

    return (
        <LocalizationProvider dateAdapter={AdapterDateFns}>
            <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8" style={{ paddingLeft: 'calc(var(--drawer-width, 0px) + 1rem)' }}>
                <div className="w-full max-w-2xl bg-white rounded-xl shadow-md p-4 sm:p-6 relative">
                    {/* Header */}
                    <div className="flex justify-between items-center border-b pb-3 mb-4">
                        <h2 className="text-xl font-semibold text-gray-800">
                            {isEditing ? "Edit Sub-Event" : "Sub-Event Details"}
                        </h2>
                        <button
                            type="button"
                            onClick={() => router.push('/subEvent/schedule')}
                            className="text-gray-500 hover:text-gray-700"
                        >
                            ✕
                        </button>
                    </div>

                    {/* Form/Details */}
                    <form className="space-y-4" onSubmit={handleUpdate}>
                        <div>
                            <label className="text-sm font-medium text-black">Event Name</label>
                            {isEditing ? (
                                <input
                                    type="text"
                                    value={eventName}
                                    onChange={(e) => setEventName(e.target.value)}
                                    className="w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563]
                                    placeholder-gray-500 focus:outline-none focus:ring-2
                                    focus:ring-pink-500 focus:bg-white sm:text-base text-sm h-10 sm:h-auto"
                                />
                            ) : (
                                <p className="mt-1 p-2 bg-gray-100 rounded-md text-[#4B5563]">{subEvent?.name}</p>
                            )}
                        </div>
                        <div>
                            <label className="text-sm font-medium text-black">Venue</label>
                            {isEditing ? (
                                <input
                                    type="text"
                                    value={venue}
                                    onChange={(e) => setVenue(e.target.value)}
                                    className="w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563]
                                    placeholder-gray-500 focus:outline-none focus:ring-2
                                    focus:ring-pink-500 focus:bg-white sm:text-base text-sm h-10 sm:h-auto"
                                />
                            ) : (
                                <p className="mt-1 p-2 bg-gray-100 rounded-md text-[#4B5563]">{subEvent?.venue}</p>
                            )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-medium text-black">Date</label>
                                {isEditing ? (
                                    <div className="relative mt-1 w-full">
                                        <DatePicker
                                            value={date}
                                            onChange={(newValue) => setDate(newValue)}
                                            format="MM/dd/yyyy"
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
                                                    sx: {
                                                        '& .MuiInput-root': {
                                                            borderRadius: '0.375rem',
                                                            backgroundColor: '#f3f4f6',
                                                            '&:before, &:after': { display: 'none' },
                                                            '&:hover:before, &:hover:after': { display: 'none' },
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
                                ) : (
                                    <p className="mt-1 p-2 bg-gray-100 rounded-md text-[#4B5563]">
                                        {subEvent?.date ? format(new Date(subEvent.date), "MM/dd/yyyy") : "N/A"}
                                    </p>
                                )}
                            </div>
                            <div>
                                <label className="text-sm font-medium text-black">Time</label>
                                {isEditing ? (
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
                                                    placeholder: "hh:mm aa",
                                                    variant: "standard",
                                                    sx: {
                                                        '& .MuiInput-root': {
                                                            borderRadius: '0.375rem',
                                                            backgroundColor: '#f3f4f6',
                                                            '&:before, &:after': { display: 'none' },
                                                            '&:hover:before, &:hover:after': { display: 'none' },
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
                                ) : (
                                    <p className="mt-1 p-2 bg-gray-100 rounded-md text-[#4B5563]">
                                        {subEvent?.time ? format(new Date(`2000-01-01T${subEvent.time}`), "hh:mm aa") : "N/A"}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div>
                            <label className="text-sm font-medium text-black">Dress Code</label>
                            {isEditing ? (
                                <input
                                    type="text"
                                    value={dressCode}
                                    onChange={(e) => setDressCode(e.target.value)}
                                    className="w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563]
                                    placeholder-gray-500 focus:outline-none focus:ring-2
                                    focus:ring-pink-500 focus:bg-white sm:text-base text-sm h-10 sm:h-auto"
                                />
                            ) : (
                                <p className="mt-1 p-2 bg-gray-100 rounded-md text-[#4B5563]">{subEvent?.dressCode || "N/A"}</p>
                            )}
                        </div>

                        <div>
                            <label className="text-sm font-medium text-black">Notes for Event Manager</label>
                            {isEditing ? (
                                <textarea
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                    className="w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563]
                                    placeholder-gray-500 focus:outline-none focus:ring-2
                                    focus:ring-pink-500 focus:bg-white h-24 resize-none sm:text-base text-sm"
                                />
                            ) : (
                                <p className="mt-1 p-2 bg-gray-100 rounded-md text-[#4B5563]">{subEvent?.notes || "N/A"}</p>
                            )}
                        </div>

                        <div className="flex justify-end space-x-2 mt-4">
                            {isEditing ? (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => setIsEditing(false)}
                                        className="px-4 py-2 rounded-md text-gray-700 border border-gray-300 bg-white
                                        hover:bg-gray-100 transition-colors duration-200 text-sm sm:text-base"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="px-4 py-2 rounded-md text-white font-medium
                                        bg-pink-500 hover:bg-pink-600 transition-colors duration-200 text-sm sm:text-base"
                                        disabled={submitting}
                                    >
                                        {submitting ? <CircularProgress size={20} color="inherit" /> : "Save Changes"}
                                    </button>
                                </>
                            ) : (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => setOpenConfirmDelete(true)}
                                        className="px-4 py-2 rounded-md text-white font-medium
                                        bg-red-500 hover:bg-red-600 transition-colors duration-200 text-sm sm:text-base"
                                        disabled={submitting}
                                    >
                                        {submitting ? <CircularProgress size={20} color="inherit" /> : "Delete Sub-Event"}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsEditing(true)}
                                        className="px-4 py-2 rounded-md text-white font-medium
                                        bg-pink-500 hover:bg-pink-600 transition-colors duration-200 text-sm sm:text-base"
                                    >
                                        Edit Sub-Event
                                    </button>
                                </>
                            )}
                        </div>
                    </form>
                </div>
            </div>

            {/* ✅ Replaced standard Snackbar with CustomSnackbar */}
            <CustomSnackbar
                open={snackbar.open}
                message={snackbar.message}
                severity={snackbar.severity}
                onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
            />

            <Dialog
                open={openConfirmDelete}
                onClose={() => setOpenConfirmDelete(false)}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >
                <DialogTitle id="alert-dialog-title">{"Confirm Deletion"}</DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-dialog-description">
                        Are you sure you want to delete this sub-event? This action cannot be undone.
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenConfirmDelete(false)}>Cancel</Button>
                    <Button onClick={handleDelete} autoFocus color="error">
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>
        </LocalizationProvider>
    );
};

export default ViewEditSubEvent;