// // "use client";

// // import React, { useState, useEffect } from "react";
// // import { LocalizationProvider, TimePicker, DatePicker } from "@mui/x-date-pickers";
// // import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
// // import { format, parse } from "date-fns";
// // import AccessTimeIcon from "@mui/icons-material/AccessTime";
// // import { useRouter, useParams } from "next/navigation";
// // import { useSession } from "next-auth/react";
// // import { CircularProgress, Dialog, DialogActions, DialogTitle, Button } from '@mui/material';
// // import { useSelector } from 'react-redux';
// // import { RootState } from '../../../lib/store';
// // import CustomSnackbar from "../../../components/CustomSnackbar"; 

// // const ViewEditSubEvent: React.FC = () => {
// //     const router = useRouter();
// //     const params = useParams<{ id: string }>();
// //     const id = params?.id;

// //     const { data: session } = useSession();
// //     const { selectedEvent } = useSelector((state: RootState) => state.event);

// //     // States
// //     const [loading, setLoading] = useState(true);
// //     const [submitting, setSubmitting] = useState(false);
// //     const [isEditing, setIsEditing] = useState(false);
// //     const [openConfirmDelete, setOpenConfirmDelete] = useState(false);
// //     const [isMobile, setIsMobile] = useState(false);

// //     // Form Data
// //     const [eventName, setEventName] = useState("");
// //     const [venue, setVenue] = useState("");
// //     const [date, setDate] = useState<Date | null>(null);
// //     const [time, setTime] = useState<Date | null>(null);
// //     const [dressCode, setDressCode] = useState("");
// //     const [notes, setNotes] = useState("");

// //     // Store original data to revert on Cancel
// //     const [originalData, setOriginalData] = useState<any>(null);

// //     const [snackbar, setSnackbar] = useState<{ 
// //         open: boolean; 
// //         message: string; 
// //         severity: 'success' | 'error' | 'warning' | 'info' 
// //     }>({ 
// //         open: false, 
// //         message: '', 
// //         severity: 'success' 
// //     });

// //     // Detect mobile
// //     useEffect(() => {
// //         const handleResize = () => setIsMobile(window.innerWidth < 640);
// //         handleResize();
// //         window.addEventListener("resize", handleResize);
// //         return () => window.removeEventListener("resize", handleResize);
// //     }, []);

// //     // Fetch Data
// //     useEffect(() => {
// //         const fetchSubEvent = async () => {
// //             if (!id || !session?.accessToken) return;

// //             try {
// //                 setLoading(true);
// //                 const res = await fetch(
// //                     `${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/single/${id}`,
// //                     {
// //                         headers: { Authorization: `Bearer ${session.accessToken}` },
// //                     }
// //                 );

// //                 if (!res.ok) throw new Error("Failed to fetch sub-event");

// //                 const data = await res.json();
// //                 setOriginalData(data);

// //                 // Populate State
// //                 setEventName(data.name || "");
// //                 setVenue(data.venue || "");
// //                 setDressCode(data.dressCode || "");
// //                 setNotes(data.notes || "");

// //                 if (data.date) {
// //                     setDate(new Date(data.date));
// //                 }

// //                 if (data.time) {
// //                     // Convert "HH:mm" string to Date object for MUI Picker
// //                     const parsedTime = parse(data.time, 'HH:mm', new Date());
// //                     setTime(parsedTime);
// //                 }

// //             } catch (e: any) {
// //                 console.error(e);
// //                 setSnackbar({ open: true, message: "Error loading data", severity: "error" });
// //             } finally {
// //                 setLoading(false);
// //             }
// //         };

// //         fetchSubEvent();
// //     }, [id, session]);

// //     // Handle Update
// //     const handleSubmit = async (e: React.FormEvent) => {
// //         e.preventDefault();

// //         // Double check to prevent accidental submits
// //         if (!isEditing) return;

// //         if (!eventName || !date || !time) {
// //             setSnackbar({ open: true, message: "Name, Date, and Time are required.", severity: "error" });
// //             return;
// //         }

// //         setSubmitting(true);

// //         const formattedDate = date ? format(date, "yyyy-MM-dd") : "";
// //         const formattedTime = time ? format(time, "HH:mm") : "";

// //         const payload = {
// //             id,
// //             eventId: selectedEvent?.id,
// //             name: eventName,
// //             venue,
// //             date: formattedDate,
// //             time: formattedTime,
// //             dressCode,
// //             notes,
// //         };

// //         try {
// //             const res = await fetch(
// //                 `${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/single/update/${id}`,
// //                 {
// //                     method: "PUT",
// //                     headers: {
// //                         "Content-Type": "application/json",
// //                         Authorization: `Bearer ${session?.accessToken}`,
// //                     },
// //                     body: JSON.stringify(payload),
// //                 }
// //             );

// //             if (!res.ok) throw new Error("Update failed");

// //             setSnackbar({ open: true, message: "Sub-event updated successfully!", severity: "success" });
            
// //             // Update original data to new state
// //             setOriginalData({ ...payload }); 
// //             setIsEditing(false);

// //         } catch (e: any) {
// //             setSnackbar({ open: true, message: e.message || "Update failed", severity: "error" });
// //         } finally {
// //             setSubmitting(false);
// //         }
// //     };

// //     // Handle Delete
// //     const handleDelete = async () => {
// //         setOpenConfirmDelete(false);
// //         setSubmitting(true);

// //         try {
// //             const res = await fetch(
// //                 `${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/single/delete/${id}`,
// //                 {
// //                     method: "DELETE",
// //                     headers: { Authorization: `Bearer ${session?.accessToken}` },
// //                 }
// //             );

// //             if (!res.ok) throw new Error("Delete failed");

// //             setSnackbar({ open: true, message: "Deleted successfully", severity: "success" });
// //             setTimeout(() => router.push("/subEvent/schedule"), 1000);

// //         } catch (e: any) {
// //             setSnackbar({ open: true, message: e.message || "Delete failed", severity: "error" });
// //             setSubmitting(false);
// //         }
// //     };

// //     // Cancel Edit - Revert to original
// //     const handleCancel = () => {
// //         if (originalData) {
// //             setEventName(originalData.name || "");
// //             setVenue(originalData.venue || "");
// //             setDressCode(originalData.dressCode || "");
// //             setNotes(originalData.notes || "");
// //             setDate(originalData.date ? new Date(originalData.date) : null);
// //             setTime(originalData.time ? parse(originalData.time, 'HH:mm', new Date()) : null);
// //         }
// //         setIsEditing(false);
// //     };

// //     if (loading) {
// //         return <div className="flex h-screen items-center justify-center"><CircularProgress /></div>;
// //     }

// //     return (
// //         <LocalizationProvider dateAdapter={AdapterDateFns}>
// //             <div className="flex items-start xl:items-center justify-start xl:justify-center min-h-screen bg-gray-50 p-3 sm:p-4 md:p-5 lg:p-6 xl:p-8 xl:pl-[calc(var(--drawer-width,0px)+1rem)]">
// //                 <div className="w-full max-w-2xl bg-white rounded-xl shadow-md p-3 sm:p-4 md:p-5 lg:p-6 xl:p-8 relative">
                    
// //                     {/* Header */}
// //                     <div className="flex justify-between items-center border-b pb-2 sm:pb-3 mb-3 sm:mb-4">
// //                         <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800">
// //                             {isEditing ? "Edit Sub-Event" : "Sub-Event Details"}
// //                         </h2>
// //                         <button 
// //                             type="button" 
// //                             onClick={() => router.push('/subEvent/schedule')} 
// //                             className="text-gray-500 hover:text-gray-700 text-xl sm:text-2xl p-1"
// //                         >
// //                             ✕
// //                         </button>
// //                     </div>

// //                     {/* Form */}
// //                     <form className="space-y-3 sm:space-y-4 md:space-y-5" onSubmit={handleSubmit}>
                        
// //                         {/* Event Name & Venue */}
// //                         <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
// //                             <div>
// //                                 <label className="text-xs sm:text-sm font-medium text-black">Sub Event Name</label>
// //                                 <input
// //                                     type="text"
// //                                     value={eventName}
// //                                     onChange={(e) => setEventName(e.target.value)}
// //                                     readOnly={!isEditing}
// //                                     className={`w-full px-3 py-2 sm:py-2.5 mt-1 rounded-md text-[#4B5563]
// //                                     placeholder-gray-500 text-sm sm:text-base h-10 sm:h-11 md:h-auto
// //                                     ${isEditing ? "bg-gray-100 focus:ring-2 focus:ring-pink-500 focus:bg-white" : "bg-transparent border-none p-0 font-medium text-gray-800"}`}
// //                                 />
// //                             </div>
// //                             <div>
// //                                 <label className="text-xs sm:text-sm font-medium text-black">Venue</label>
// //                                 <input
// //                                     type="text"
// //                                     value={venue}
// //                                     onChange={(e) => setVenue(e.target.value)}
// //                                     readOnly={!isEditing}
// //                                     className={`w-full px-3 py-2 sm:py-2.5 mt-1 rounded-md text-[#4B5563]
// //                                     placeholder-gray-500 text-sm sm:text-base h-10 sm:h-11 md:h-auto
// //                                     ${isEditing ? "bg-gray-100 focus:ring-2 focus:ring-pink-500 focus:bg-white" : "bg-transparent border-none p-0 text-gray-800"}`}
// //                                 />
// //                             </div>
// //                         </div>

// //                         {/* Date & Time */}
// //                         {/* Date & Time */}
// //                         <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
// //                             {/* Date */}
// //                             <div>
// //                                 <label className="text-xs sm:text-sm font-medium text-black">Date</label>
// //                                 <div className="relative mt-1 w-full">
// //                                     <DatePicker
// //                                         value={date} 
// //                                         onChange={(newValue) => setDate(newValue)}
// //                                         readOnly={!isEditing}
// //                                         disabled={!isEditing}
// //                                         format="MM/dd/yyyy"
// //                                         sx={{
// //                                             width: '100%',
// //                                             '& .MuiInputBase-root': { 
// //                                                 width: '100%',
// //                                                 backgroundColor: isEditing ? '#f3f4f6' : 'transparent',
// //                                             },
// //                                             '& .MuiOutlinedInput-notchedOutline': {
// //                                                 border: isEditing ? undefined : 'none'
// //                                             }
// //                                         }}
// //                                         slotProps={{
// //                                             textField: {
// //                                                 variant: isEditing ? "outlined" : "standard",
// //                                                 // ✅ FIX: Only pass disableUnderline if NOT editing
// //                                                 InputProps: isEditing ? {} : { disableUnderline: true }
// //                                             }
// //                                         }}
// //                                     />
// //                                 </div>
// //                             </div>

// //                             {/* Time */}
// //                             <div>
// //                                 <label className="text-xs sm:text-sm font-medium text-black">Time</label>
// //                                 <div className="relative mt-1 w-full">
// //                                     <TimePicker 
// //                                         value={time}
// //                                         onChange={(newValue) => setTime(newValue)}
// //                                         readOnly={!isEditing}
// //                                         disabled={!isEditing}
// //                                         format="hh:mm aa"
// //                                         sx={{
// //                                             width: '100%',
// //                                             '& .MuiInputBase-root': { 
// //                                                 width: '100%',
// //                                                 backgroundColor: isEditing ? '#f3f4f6' : 'transparent',
// //                                             },
// //                                             '& .MuiOutlinedInput-notchedOutline': {
// //                                                 border: isEditing ? undefined : 'none'
// //                                             }
// //                                         }}
// //                                         slotProps={{
// //                                             textField: {
// //                                                 variant: isEditing ? "outlined" : "standard",
// //                                                 // ✅ FIX: Only pass disableUnderline if NOT editing
// //                                                 InputProps: isEditing ? {} : { disableUnderline: true }
// //                                             }
// //                                         }}
// //                                     />
// //                                 </div>
// //                             </div>
// //                         </div>

// //                         {/* Dress Code */}
// //                         <div>
// //                             <label className="text-xs sm:text-sm font-medium text-black">Dress Code</label>
// //                             <input
// //                                 type="text"
// //                                 value={dressCode}
// //                                 onChange={(e) => setDressCode(e.target.value)}
// //                                 readOnly={!isEditing}
// //                                 className={`w-full px-3 py-2 sm:py-2.5 mt-1 rounded-md text-[#4B5563]
// //                                 placeholder-gray-500 text-sm sm:text-base h-10 sm:h-11 md:h-auto
// //                                 ${isEditing ? "bg-gray-100 focus:ring-2 focus:ring-pink-500 focus:bg-white" : "bg-transparent border-none p-0 text-gray-800"}`}
// //                             />
// //                         </div>

// //                         {/* Notes */}
// //                         <div>
// //                             <label className="text-xs sm:text-sm font-medium text-black">Notes for Event Manager</label>
// //                             <textarea
// //                                 value={notes}
// //                                 onChange={(e) => setNotes(e.target.value)}
// //                                 readOnly={!isEditing}
// //                                 className={`w-full px-3 py-2 sm:py-2.5 mt-1 rounded-md text-[#4B5563]
// //                                 placeholder-gray-500 h-20 sm:h-24 md:h-28 resize-none text-sm sm:text-base
// //                                 ${isEditing ? "bg-gray-100 focus:ring-2 focus:ring-pink-500 focus:bg-white" : "bg-transparent border-none p-0 text-gray-800"}`}
// //                             />
// //                         </div>

// //                         {/* Button Section */}
// //                         <div className="flex flex-col sm:flex-row justify-end gap-3 mt-4 pt-4 border-t">
// //                             {!isEditing ? (
// //                                 <>
// //                                     <button
// //                                         type="button"
// //                                         onClick={() => setOpenConfirmDelete(true)}
// //                                         className="w-full sm:w-auto px-4 py-2 rounded-md text-red-600 font-medium hover:bg-red-50 transition-colors"
// //                                     >
// //                                         Delete
// //                                     </button>
// //                                     <button
// //                                         type="button" // Explicitly type="button" prevents form submission
// //                                         onClick={(e) => {
// //                                             e.preventDefault();
// //                                             setIsEditing(true);
// //                                         }}
// //                                         className="w-full sm:w-auto px-6 py-2 rounded-md text-white font-medium bg-pink-500 hover:bg-pink-600 transition-colors"
// //                                     >
// //                                         Edit Sub Event
// //                                     </button>
// //                                 </>
// //                             ) : (
// //                                 <>
// //                                     <button
// //                                         type="button"
// //                                         onClick={handleCancel}
// //                                         className="w-full sm:w-auto px-4 py-2 rounded-md text-gray-600 font-medium hover:bg-gray-100 border border-gray-300 transition-colors"
// //                                     >
// //                                         Cancel
// //                                     </button>
// //                                     <button
// //                                         type="submit" // This triggers handleSubmit
// //                                         disabled={submitting}
// //                                         className={`w-full sm:w-auto px-6 py-2 rounded-md text-white font-medium transition-colors
// //                                         ${submitting ? 'bg-pink-400 cursor-not-allowed' : 'bg-pink-500 hover:bg-pink-600'}`}
// //                                     >
// //                                         {submitting ? <CircularProgress size={20} color="inherit" /> : "Save Changes"}
// //                                     </button>
// //                                 </>
// //                             )}
// //                         </div>
// //                     </form>
// //                 </div>

// //                 <CustomSnackbar
// //                     open={snackbar.open}
// //                     message={snackbar.message}
// //                     severity={snackbar.severity}
// //                     onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
// //                 />

// //                 {/* Delete Confirmation Dialog */}
// //                 <Dialog
// //                     open={openConfirmDelete}
// //                     onClose={() => setOpenConfirmDelete(false)}
// //                 >
// //                     <DialogTitle>Are you sure you want to delete this sub-event?</DialogTitle>
// //                     <DialogActions>
// //                         <Button onClick={() => setOpenConfirmDelete(false)}>Cancel</Button>
// //                         <Button color="error" onClick={handleDelete}>Delete</Button>
// //                     </DialogActions>
// //                 </Dialog>
// //             </div>
// //         </LocalizationProvider>
// //     );
// // };

// // export default ViewEditSubEvent;

// "use client";

// import React, { useState, useEffect } from "react";
// import { LocalizationProvider, TimePicker, DatePicker } from "@mui/x-date-pickers";
// import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
// import { format, parse } from "date-fns";
// import AccessTimeIcon from "@mui/icons-material/AccessTime";
// import { useRouter, useParams } from "next/navigation";
// import { useSession } from "next-auth/react";
// import { CircularProgress, Dialog, DialogActions, DialogTitle, Button } from '@mui/material';
// import { useSelector } from 'react-redux';
// import { RootState } from '../../../lib/store';
// import CustomSnackbar from "../../../components/CustomSnackbar"; 

// const ViewEditSubEvent: React.FC = () => {
//     const router = useRouter();
//     const params = useParams<{ id: string }>();
//     const id = params?.id;

//     const { data: session } = useSession();
//     const { selectedEvent } = useSelector((state: RootState) => state.event);

//     // States
//     const [loading, setLoading] = useState(true);
//     const [submitting, setSubmitting] = useState(false);
//     const [isEditing, setIsEditing] = useState(false);
//     const [openConfirmDelete, setOpenConfirmDelete] = useState(false);
//     const [isMobile, setIsMobile] = useState(false); // Used for rendering logic if needed

//     // Form Data
//     const [eventName, setEventName] = useState("");
//     const [venue, setVenue] = useState("");
//     const [date, setDate] = useState<Date | null>(null);
//     const [time, setTime] = useState<Date | null>(null);
//     const [dressCode, setDressCode] = useState("");
//     const [notes, setNotes] = useState("");

//     // Store original data to revert on Cancel
//     const [originalData, setOriginalData] = useState<any>(null);

//     const [snackbar, setSnackbar] = useState<{ 
//         open: boolean; 
//         message: string; 
//         severity: 'success' | 'error' | 'warning' | 'info' 
//     }>({ 
//         open: false, 
//         message: '', 
//         severity: 'success' 
//     });

//     // Detect mobile (mostly for specific mobile rendering if needed)
//     useEffect(() => {
//         const handleResize = () => setIsMobile(window.innerWidth < 640);
//         handleResize();
//         window.addEventListener("resize", handleResize);
//         return () => window.removeEventListener("resize", handleResize);
//     }, []);

//     // Fetch Data
//     useEffect(() => {
//         const fetchSubEvent = async () => {
//             if (!id || !session?.accessToken) return;

//             try {
//                 setLoading(true);
//                 const res = await fetch(
//                     `${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/single/${id}`,
//                     {
//                         headers: { Authorization: `Bearer ${session.accessToken}` },
//                     }
//                 );

//                 if (!res.ok) throw new Error("Failed to fetch sub-event");

//                 const data = await res.json();
//                 setOriginalData(data);

//                 // Populate State
//                 setEventName(data.name || "");
//                 setVenue(data.venue || "");
//                 setDressCode(data.dressCode || "");
//                 setNotes(data.notes || "");

//                 if (data.date) {
//                     setDate(new Date(data.date));
//                 }

//                 if (data.time) {
//                     // Convert "HH:mm" string to Date object for MUI Picker
//                     const parsedTime = parse(data.time, 'HH:mm', new Date());
//                     setTime(parsedTime);
//                 }

//             } catch (e: any) {
//                 console.error(e);
//                 setSnackbar({ open: true, message: "Error loading data", severity: "error" });
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchSubEvent();
//     }, [id, session]);

//     // Handle Update
//     const handleSubmit = async (e: React.FormEvent) => {
//         e.preventDefault();

//         // Double check to prevent accidental submits
//         if (!isEditing) return;

//         if (!eventName || !date || !time) {
//             setSnackbar({ open: true, message: "Name, Date, and Time are required.", severity: "error" });
//             return;
//         }

//         setSubmitting(true);

//         const formattedDate = date ? format(date, "yyyy-MM-dd") : "";
//         const formattedTime = time ? format(time, "HH:mm") : "";

//         const payload = {
//             id,
//             eventId: selectedEvent?.id,
//             name: eventName,
//             venue,
//             date: formattedDate,
//             time: formattedTime,
//             dressCode,
//             notes,
//         };

//         try {
//             const res = await fetch(
//                 `${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/single/update/${id}`,
//                 {
//                     method: "PUT",
//                     headers: {
//                         "Content-Type": "application/json",
//                         Authorization: `Bearer ${session?.accessToken}`,
//                     },
//                     body: JSON.stringify(payload),
//                 }
//             );

//             if (!res.ok) throw new Error("Update failed");

//             setSnackbar({ open: true, message: "Sub-event updated successfully!", severity: "success" });
            
//             // Update original data to new state
//             setOriginalData({ ...payload }); 
//             setIsEditing(false);

//         } catch (e: any) {
//             setSnackbar({ open: true, message: e.message || "Update failed", severity: "error" });
//         } finally {
//             setSubmitting(false);
//         }
//     };

//     // Handle Delete
//     const handleDelete = async () => {
//         setOpenConfirmDelete(false);
//         setSubmitting(true);

//         try {
//             const res = await fetch(
//                 `${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/single/delete/${id}`,
//                 {
//                     method: "DELETE",
//                     headers: { Authorization: `Bearer ${session?.accessToken}` },
//                 }
//             );

//             if (!res.ok) throw new Error("Delete failed");

//             setSnackbar({ open: true, message: "Deleted successfully", severity: "success" });
//             setTimeout(() => router.push("/subEvent/schedule"), 1000);

//         } catch (e: any) {
//             setSnackbar({ open: true, message: e.message || "Delete failed", severity: "error" });
//             setSubmitting(false);
//         }
//     };

//     // Cancel Edit - Revert to original
//     const handleCancel = () => {
//         if (originalData) {
//             setEventName(originalData.name || "");
//             setVenue(originalData.venue || "");
//             setDressCode(originalData.dressCode || "");
//             setNotes(originalData.notes || "");
//             setDate(originalData.date ? new Date(originalData.date) : null);
//             setTime(originalData.time ? parse(originalData.time, 'HH:mm', new Date()) : null);
//         }
//         setIsEditing(false);
//     };

//     if (loading) {
//         return <div className="flex h-screen items-center justify-center"><CircularProgress /></div>;
//     }

//     return (
//         <LocalizationProvider dateAdapter={AdapterDateFns}>
//             <div className="flex items-start xl:items-center justify-start xl:justify-center min-h-screen bg-gray-50 p-3 sm:p-4 md:p-5 lg:p-6 xl:p-8 xl:pl-[calc(var(--drawer-width,0px)+1rem)]">
//                 <div className="w-full max-w-2xl bg-white rounded-xl shadow-md p-3 sm:p-4 md:p-5 lg:p-6 xl:p-8 relative">
                    
//                     {/* Header */}
//                     <div className="flex justify-between items-center border-b pb-2 sm:pb-3 mb-3 sm:mb-4">
//                         <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800">
//                             {isEditing ? "Edit Sub-Event" : "Sub-Event Details"}
//                         </h2>
//                         <button 
//                             type="button" 
//                             onClick={() => router.push('/subEvent/schedule')} 
//                             className="text-gray-500 hover:text-gray-700 text-xl sm:text-2xl p-1"
//                         >
//                             ✕
//                         </button>
//                     </div>

//                     {/* Form */}
//                     <form className="space-y-3 sm:space-y-4 md:space-y-5" onSubmit={handleSubmit}>
                        
//                         {/* Event Name & Venue */}
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
//                             <div>
//                                 <label className="text-xs sm:text-sm font-medium text-black">Sub Event Name</label>
//                                 <input
//                                     type="text"
//                                     value={eventName}
//                                     onChange={(e) => setEventName(e.target.value)}
//                                     readOnly={!isEditing}
//                                     className={`w-full px-3 py-2 sm:py-2.5 mt-1 rounded-md text-[#4B5563]
//                                     placeholder-gray-500 text-sm sm:text-base h-10 sm:h-11 md:h-auto
//                                     ${isEditing ? "bg-gray-100 focus:ring-2 focus:ring-pink-500 focus:bg-white" : "bg-transparent border-none p-0 font-medium text-gray-800"}`}
//                                 />
//                             </div>
//                             <div>
//                                 <label className="text-xs sm:text-sm font-medium text-black">Venue</label>
//                                 <input
//                                     type="text"
//                                     value={venue}
//                                     onChange={(e) => setVenue(e.target.value)}
//                                     readOnly={!isEditing}
//                                     className={`w-full px-3 py-2 sm:py-2.5 mt-1 rounded-md text-[#4B5563]
//                                     placeholder-gray-500 text-sm sm:text-base h-10 sm:h-11 md:h-auto
//                                     ${isEditing ? "bg-gray-100 focus:ring-2 focus:ring-pink-500 focus:bg-white" : "bg-transparent border-none p-0 text-gray-800"}`}
//                                 />
//                             </div>
//                         </div>

//                         {/* Date & Time (with the fix) */}
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
//                             {/* Date */}
//                             <div>
//                                 <label className="text-xs sm:text-sm font-medium text-black">Date</label>
//                                 <div className="relative mt-1 w-full">
//                                     <DatePicker
//                                         value={date} 
//                                         onChange={(newValue) => setDate(newValue)}
//                                         readOnly={!isEditing}
//                                         disabled={!isEditing}
//                                         format="MM/dd/yyyy"
//                                         sx={{
//                                             width: '100%',
//                                             '& .MuiInputBase-root': { 
//                                                 width: '100%',
//                                                 backgroundColor: isEditing ? '#f3f4f6' : 'transparent',
//                                             },
//                                             '& .MuiOutlinedInput-notchedOutline': {
//                                                 border: isEditing ? undefined : 'none'
//                                             }
//                                         }}
//                                         slotProps={{
//                                             textField: {
//                                                 variant: isEditing ? "outlined" : "standard",
//                                                 InputProps: isEditing ? {} : { disableUnderline: true }
//                                             }
//                                         }}
//                                     />
//                                 </div>
//                             </div>

//                             {/* Time */}
//                             <div>
//                                 <label className="text-xs sm:text-sm font-medium text-black">Time</label>
//                                 <div className="relative mt-1 w-full">
//                                     <TimePicker 
//                                         value={time}
//                                         onChange={(newValue) => setTime(newValue)}
//                                         readOnly={!isEditing}
//                                         disabled={!isEditing}
//                                         format="hh:mm aa"
//                                         sx={{
//                                             width: '100%',
//                                             '& .MuiInputBase-root': { 
//                                                 width: '100%',
//                                                 backgroundColor: isEditing ? '#f3f4f6' : 'transparent',
//                                             },
//                                             '& .MuiOutlinedInput-notchedOutline': {
//                                                 border: isEditing ? undefined : 'none'
//                                             }
//                                         }}
//                                         slotProps={{
//                                             textField: {
//                                                 variant: isEditing ? "outlined" : "standard",
//                                                 InputProps: isEditing ? {} : { disableUnderline: true }
//                                             }
//                                         }}
//                                     />
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Dress Code */}
//                         <div>
//                             <label className="text-xs sm:text-sm font-medium text-black">Dress Code</label>
//                             <input
//                                 type="text"
//                                 value={dressCode}
//                                 onChange={(e) => setDressCode(e.target.value)}
//                                 readOnly={!isEditing}
//                                 className={`w-full px-3 py-2 sm:py-2.5 mt-1 rounded-md text-[#4B5563]
//                                 placeholder-gray-500 text-sm sm:text-base h-10 sm:h-11 md:h-auto
//                                 ${isEditing ? "bg-gray-100 focus:ring-2 focus:ring-pink-500 focus:bg-white" : "bg-transparent border-none p-0 text-gray-800"}`}
//                             />
//                         </div>

//                         {/* Notes */}
//                         <div>
//                             <label className="text-xs sm:text-sm font-medium text-black">Notes for Event Manager</label>
//                             <textarea
//                                 value={notes}
//                                 onChange={(e) => setNotes(e.target.value)}
//                                 readOnly={!isEditing}
//                                 className={`w-full px-3 py-2 sm:py-2.5 mt-1 rounded-md text-[#4B5563]
//                                 placeholder-gray-500 h-20 sm:h-24 md:h-28 resize-none text-sm sm:text-base
//                                 ${isEditing ? "bg-gray-100 focus:ring-2 focus:ring-pink-500 focus:bg-white" : "bg-transparent border-none p-0 text-gray-800"}`}
//                             />
//                         </div>

//                         {/* Button Section */}
//                         <div className="flex flex-col sm:flex-row justify-end gap-3 mt-4 pt-4 border-t">
//                             {!isEditing ? (
//                                 <>
//                                     <button
//                                         type="button"
//                                         onClick={() => setOpenConfirmDelete(true)}
//                                         className="w-full sm:w-auto px-4 py-2 rounded-md text-red-600 font-medium hover:bg-red-50 transition-colors"
//                                     >
//                                         Delete
//                                     </button>
//                                     <button
//                                         type="button" // Explicitly type="button" prevents form submission
//                                         onClick={(e) => {
//                                             e.preventDefault();
//                                             setIsEditing(true);
//                                         }}
//                                         className="w-full sm:w-auto px-6 py-2 rounded-md text-white font-medium bg-pink-500 hover:bg-pink-600 transition-colors"
//                                     >
//                                         Edit Sub Event
//                                     </button>
//                                 </>
//                             ) : (
//                                 <>
//                                     <button
//                                         type="button"
//                                         onClick={handleCancel}
//                                         className="w-full sm:w-auto px-4 py-2 rounded-md text-gray-600 font-medium hover:bg-gray-100 border border-gray-300 transition-colors"
//                                     >
//                                         Cancel
//                                     </button>
//                                     <button
//                                         type="submit" // This triggers handleSubmit
//                                         disabled={submitting}
//                                         className={`w-full sm:w-auto px-6 py-2 rounded-md text-white font-medium transition-colors
//                                         ${submitting ? 'bg-pink-400 cursor-not-allowed' : 'bg-pink-500 hover:bg-pink-600'}`}
//                                     >
//                                         {submitting ? <CircularProgress size={20} color="inherit" /> : "Save Changes"}
//                                     </button>
//                                 </>
//                             )}
//                         </div>
//                     </form>
//                 </div>

//                 <CustomSnackbar
//                     open={snackbar.open}
//                     message={snackbar.message}
//                     severity={snackbar.severity}
//                     onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
//                 />

//                 {/* Delete Confirmation Dialog */}
//                 <Dialog
//                     open={openConfirmDelete}
//                     onClose={() => setOpenConfirmDelete(false)}
//                 >
//                     <DialogTitle>Are you sure you want to delete this sub-event?</DialogTitle>
//                     <DialogActions>
//                         <Button onClick={() => setOpenConfirmDelete(false)}>Cancel</Button>
//                         <Button color="error" onClick={handleDelete}>Delete</Button>
//                     </DialogActions>
//                 </Dialog>
//             </div>
//         </LocalizationProvider>
//     );
// };

// export default ViewEditSubEvent;
"use client";

import React, { useState, useEffect } from "react";
import { LocalizationProvider, TimePicker, DatePicker } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { format, parse } from "date-fns";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { useRouter, useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { CircularProgress, Dialog, DialogActions, DialogTitle, Button } from '@mui/material';
import { useSelector } from 'react-redux';
import { RootState } from '../../../lib/store';
import CustomSnackbar from "../../../components/CustomSnackbar"; 

const ViewEditSubEvent: React.FC = () => {
    const router = useRouter();
    const params = useParams<{ id: string }>();
    const id = params?.id;

    const { data: session } = useSession();
    const { selectedEvent } = useSelector((state: RootState) => state.event);

    // States
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [openConfirmDelete, setOpenConfirmDelete] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    // Form Data
    const [eventName, setEventName] = useState("");
    const [venue, setVenue] = useState("");
    const [date, setDate] = useState<Date | null>(null);
    const [time, setTime] = useState<Date | null>(null);
    const [dressCode, setDressCode] = useState("");
    const [notes, setNotes] = useState("");

    // Store original data to revert on Cancel
    const [originalData, setOriginalData] = useState<any>(null);

    const [snackbar, setSnackbar] = useState<{ 
        open: boolean; 
        message: string; 
        severity: 'success' | 'error' | 'warning' | 'info' 
    }>({ 
        open: false, 
        message: '', 
        severity: 'success' 
    });

    // Detect mobile
    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 640);
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    // Fetch Data
    useEffect(() => {
        const fetchSubEvent = async () => {
            if (!id || !session?.accessToken) return;

            try {
                setLoading(true);
                const res = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/single/${id}`,
                    {
                        headers: { Authorization: `Bearer ${session.accessToken}` },
                    }
                );

                if (!res.ok) throw new Error("Failed to fetch sub-event");

                const data = await res.json();
                setOriginalData(data);

                // Populate State
                setEventName(data.name || "");
                setVenue(data.venue || "");
                setDressCode(data.dressCode || "");
                setNotes(data.notes || "");

                if (data.date) {
                    setDate(new Date(data.date));
                }

                if (data.time) {
                    // Convert "HH:mm" string to Date object for MUI Picker
                    const parsedTime = parse(data.time, 'HH:mm', new Date());
                    setTime(parsedTime);
                }

            } catch (e: any) {
                console.error(e);
                setSnackbar({ open: true, message: "Error loading data", severity: "error" });
            } finally {
                setLoading(false);
            }
        };

        fetchSubEvent();
    }, [id, session]);

    // Handle Update
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Double check to prevent accidental submits
        if (!isEditing) return;

        if (!eventName || !date || !time) {
            setSnackbar({ open: true, message: "Name, Date, and Time are required.", severity: "error" });
            return;
        }

        setSubmitting(true);

        const formattedDate = date ? format(date, "yyyy-MM-dd") : "";
        const formattedTime = time ? format(time, "HH:mm") : "";

        const payload = {
            id,
            eventId: selectedEvent?.id,
            name: eventName,
            venue,
            date: formattedDate,
            time: formattedTime,
            dressCode,
            notes,
        };

        try {
            const res = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/single/update/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${session?.accessToken}`,
                    },
                    body: JSON.stringify(payload),
                }
            );

            if (!res.ok) throw new Error("Update failed");

            setSnackbar({ open: true, message: "Sub-event updated successfully!", severity: "success" });
            
            // Update original data to new state
            setOriginalData({ ...payload }); 
            setIsEditing(false);

        } catch (e: any) {
            setSnackbar({ open: true, message: e.message || "Update failed", severity: "error" });
        } finally {
            setSubmitting(false);
        }
    };

    // Handle Delete
    const handleDelete = async () => {
        setOpenConfirmDelete(false);
        setSubmitting(true);

        try {
            const res = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/single/delete/${id}`,
                {
                    method: "DELETE",
                    headers: { Authorization: `Bearer ${session?.accessToken}` },
                }
            );

            if (!res.ok) throw new Error("Delete failed");

            setSnackbar({ open: true, message: "Deleted successfully", severity: "success" });
            setTimeout(() => router.push("/subEvent/schedule"), 1000);

        } catch (e: any) {
            setSnackbar({ open: true, message: e.message || "Delete failed", severity: "error" });
            setSubmitting(false);
        }
    };

    // Cancel Edit - Revert to original
    const handleCancel = () => {
        if (originalData) {
            setEventName(originalData.name || "");
            setVenue(originalData.venue || "");
            setDressCode(originalData.dressCode || "");
            setNotes(originalData.notes || "");
            setDate(originalData.date ? new Date(originalData.date) : null);
            setTime(originalData.time ? parse(originalData.time, 'HH:mm', new Date()) : null);
        }
        setIsEditing(false);
    };

    if (loading) {
        return <div className="flex h-screen items-center justify-center"><CircularProgress /></div>;
    }

    return (
        <LocalizationProvider dateAdapter={AdapterDateFns}>
            {/* UPDATED: Added justify-center and items-center for better tablet centering */}
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8 xl:pl-[calc(var(--drawer-width,0px)+2rem)]">
                
                {/* UPDATED: Increased max-width to 3xl/4xl for iPads to use more screen space */}
                <div className="w-full max-w-lg md:max-w-3xl lg:max-w-4xl bg-white rounded-xl shadow-lg p-5 sm:p-6 md:p-10 relative">
                    
                    {/* Header */}
                    <div className="flex justify-between items-center border-b pb-3 mb-5 md:mb-8">
                        {/* UPDATED: Increased font size for tablets */}
                        <h2 className="text-lg md:text-2xl font-bold text-gray-800">
                            {isEditing ? "Edit Sub-Event" : "Sub-Event Details"}
                        </h2>
                        <button 
                            type="button" 
                            onClick={() => router.push('/subEvent/schedule')} 
                            className="text-gray-500 hover:text-gray-700 text-2xl md:text-3xl p-2 rounded-full hover:bg-gray-100 transition-colors"
                        >
                            ✕
                        </button>
                    </div>

                    {/* Form */}
                    <form className="space-y-5 md:space-y-8" onSubmit={handleSubmit}>
                        
                        {/* Event Name & Venue */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
                            <div>
                                <label className="text-sm md:text-base font-semibold text-gray-700">Sub Event Name</label>
                                <input
                                    type="text"
                                    value={eventName}
                                    onChange={(e) => setEventName(e.target.value)}
                                    readOnly={!isEditing}
                                    // UPDATED: Increased height (h-12) and padding for touch targets
                                    className={`w-full px-4 py-2 mt-2 rounded-lg text-gray-700
                                    placeholder-gray-400 text-base md:text-lg h-12
                                    transition-all duration-200
                                    ${isEditing 
                                        ? "bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-pink-500 focus:bg-white focus:outline-none" 
                                        : "bg-transparent border-none p-0 font-medium cursor-default"}`}
                                />
                            </div>
                            <div>
                                <label className="text-sm md:text-base font-semibold text-gray-700">Venue</label>
                                <input
                                    type="text"
                                    value={venue}
                                    onChange={(e) => setVenue(e.target.value)}
                                    readOnly={!isEditing}
                                    className={`w-full px-4 py-2 mt-2 rounded-lg text-gray-700
                                    placeholder-gray-400 text-base md:text-lg h-12
                                    transition-all duration-200
                                    ${isEditing 
                                        ? "bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-pink-500 focus:bg-white focus:outline-none" 
                                        : "bg-transparent border-none p-0 font-medium cursor-default"}`}
                                />
                            </div>
                        </div>

                        {/* Date & Time */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
                            {/* Date */}
                            <div>
                                <label className="text-sm md:text-base font-semibold text-gray-700">Date</label>
                                <div className="relative mt-2 w-full">
                                    <DatePicker
                                        value={date} 
                                        onChange={(newValue) => setDate(newValue)}
                                        readOnly={!isEditing}
                                        disabled={!isEditing}
                                        format="MM/dd/yyyy"
                                        sx={{
                                            width: '100%',
                                            '& .MuiInputBase-root': { 
                                                width: '100%',
                                                height: isEditing ? '48px' : 'auto', // Match h-12
                                                fontSize: isMobile ? '1rem' : '1.125rem', // Match text-lg
                                                backgroundColor: isEditing ? '#f9fafb' : 'transparent',
                                                borderRadius: '0.5rem',
                                            },
                                            '& .MuiOutlinedInput-notchedOutline': {
                                                border: isEditing ? '1px solid #e5e7eb' : 'none'
                                            }
                                        }}
                                        slotProps={{
                                            textField: {
                                                variant: isEditing ? "outlined" : "standard",
                                                InputProps: isEditing ? {} : { disableUnderline: true }
                                            }
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Time */}
                            <div>
                                <label className="text-sm md:text-base font-semibold text-gray-700">Time</label>
                                <div className="relative mt-2 w-full">
                                    <TimePicker 
                                        value={time}
                                        onChange={(newValue) => setTime(newValue)}
                                        readOnly={!isEditing}
                                        disabled={!isEditing}
                                        format="hh:mm aa"
                                        sx={{
                                            width: '100%',
                                            '& .MuiInputBase-root': { 
                                                width: '100%',
                                                height: isEditing ? '48px' : 'auto', // Match h-12
                                                fontSize: isMobile ? '1rem' : '1.125rem',
                                                backgroundColor: isEditing ? '#f9fafb' : 'transparent',
                                                borderRadius: '0.5rem',
                                            },
                                            '& .MuiOutlinedInput-notchedOutline': {
                                                border: isEditing ? '1px solid #e5e7eb' : 'none'
                                            }
                                        }}
                                        slotProps={{
                                            textField: {
                                                variant: isEditing ? "outlined" : "standard",
                                                InputProps: isEditing ? {} : { disableUnderline: true }
                                            }
                                        }}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Dress Code */}
                        <div>
                            <label className="text-sm md:text-base font-semibold text-gray-700">Dress Code</label>
                            <input
                                type="text"
                                value={dressCode}
                                onChange={(e) => setDressCode(e.target.value)}
                                readOnly={!isEditing}
                                className={`w-full px-4 py-2 mt-2 rounded-lg text-gray-700
                                placeholder-gray-400 text-base md:text-lg h-12
                                transition-all duration-200
                                ${isEditing 
                                    ? "bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-pink-500 focus:bg-white focus:outline-none" 
                                    : "bg-transparent border-none p-0 font-medium cursor-default"}`}
                            />
                        </div>

                        {/* Notes */}
                        <div>
                            <label className="text-sm md:text-base font-semibold text-gray-700">Notes for Event Manager</label>
                            <textarea
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                readOnly={!isEditing}
                                className={`w-full px-4 py-3 mt-2 rounded-lg text-gray-700
                                placeholder-gray-400 h-24 md:h-32 resize-none text-base md:text-lg
                                transition-all duration-200
                                ${isEditing 
                                    ? "bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-pink-500 focus:bg-white focus:outline-none" 
                                    : "bg-transparent border-none p-0 font-medium cursor-default"}`}
                            />
                        </div>

                        {/* Button Section */}
                        <div className="flex flex-col sm:flex-row justify-end gap-4 mt-6 pt-6 border-t border-gray-100">
                            {!isEditing ? (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => setOpenConfirmDelete(true)}
                                        className="w-full sm:w-auto px-6 py-3 rounded-lg text-red-600 font-medium hover:bg-red-50 transition-colors text-base md:text-lg"
                                    >
                                        Delete
                                    </button>
                                    <button
                                        type="button" 
                                        onClick={(e) => {
                                            e.preventDefault();
                                            setIsEditing(true);
                                        }}
                                        className="w-full sm:w-auto px-8 py-3 rounded-lg text-white font-medium bg-pink-500 hover:bg-pink-600 transition-colors shadow-sm text-base md:text-lg"
                                    >
                                        Edit Sub Event
                                    </button>
                                </>
                            ) : (
                                <>
                                    <button
                                        type="button"
                                        onClick={handleCancel}
                                        className="w-full sm:w-auto px-6 py-3 rounded-lg text-gray-600 font-medium hover:bg-gray-100 border border-gray-300 transition-colors text-base md:text-lg"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit" 
                                        disabled={submitting}
                                        className={`w-full sm:w-auto px-8 py-3 rounded-lg text-white font-medium transition-colors shadow-sm text-base md:text-lg
                                        ${submitting ? 'bg-pink-400 cursor-not-allowed' : 'bg-pink-500 hover:bg-pink-600'}`}
                                    >
                                        {submitting ? <CircularProgress size={24} color="inherit" /> : "Save Changes"}
                                    </button>
                                </>
                            )}
                        </div>
                    </form>
                </div>

                <CustomSnackbar
                    open={snackbar.open}
                    message={snackbar.message}
                    severity={snackbar.severity}
                    onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
                />

                {/* Delete Confirmation Dialog */}
                <Dialog
                    open={openConfirmDelete}
                    onClose={() => setOpenConfirmDelete(false)}
                >
                    <DialogTitle>Are you sure you want to delete this sub-event?</DialogTitle>
                    <DialogActions>
                        <Button onClick={() => setOpenConfirmDelete(false)}>Cancel</Button>
                        <Button color="error" onClick={handleDelete}>Delete</Button>
                    </DialogActions>
                </Dialog>
            </div>
        </LocalizationProvider>
    );
};

export default ViewEditSubEvent;