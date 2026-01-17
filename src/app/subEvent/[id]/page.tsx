// "use client";

// import React, { useState, useEffect } from "react";
// import { LocalizationProvider, TimePicker, DatePicker } from "@mui/x-date-pickers";
// import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
// import { format, parse } from "date-fns";
// import { useRouter, useParams } from "next/navigation";
// import { useSession } from "next-auth/react";
// import {
//   CircularProgress,
//   Dialog,
//   DialogActions,
//   DialogTitle,
//   Button,
// } from "@mui/material";
// import { useSelector } from "react-redux";
// import { RootState } from "../../../lib/store";
// import CustomSnackbar from "../../../components/CustomSnackbar";

// /* ---------------- STYLES ---------------- */
// const labelClass =
//   "block text-sm md:text-base font-semibold text-gray-700 mb-1";

// const inputBase =
//   "w-full mt-2 rounded-lg text-gray-700 text-base md:text-lg transition-all duration-200";

// const inputEdit =
//   "h-12 px-4 bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-pink-500 focus:bg-white focus:outline-none";

// const inputView =
//   "bg-transparent border-none p-0 font-medium cursor-default";

// /* --------------------------------------- */

// const ViewEditSubEvent: React.FC = () => {
//   const router = useRouter();
//   const params = useParams<{ id: string }>();
//   const id = params?.id;

//   const { data: session } = useSession();
//   const { selectedEvent } = useSelector(
//     (state: RootState) => state.event
//   );

//   /* ---------------- STATE ---------------- */
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [isEditing, setIsEditing] = useState(false);
//   const [openConfirmDelete, setOpenConfirmDelete] = useState(false);
//   const [isMobile, setIsMobile] = useState(false);

//   const [eventName, setEventName] = useState("");
//   const [venue, setVenue] = useState("");
//   const [date, setDate] = useState<Date | null>(null);
//   const [time, setTime] = useState<Date | null>(null);
//   const [dressCode, setDressCode] = useState("");
//   const [notes, setNotes] = useState("");

//   const [originalData, setOriginalData] = useState<any>(null);

//   const [snackbar, setSnackbar] = useState<{
//     open: boolean;
//     message: string;
//     severity: "success" | "error" | "warning" | "info";
//   }>({
//     open: false,
//     message: "",
//     severity: "success",
//   });

//   /* ---------------- EFFECTS ---------------- */
//   useEffect(() => {
//     const handleResize = () => setIsMobile(window.innerWidth < 640);
//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   useEffect(() => {
//     const fetchSubEvent = async () => {
//       if (!id || !session?.accessToken) return;

//       try {
//         setLoading(true);
//         const res = await fetch(
//           `${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/single/${id}`,
//           {
//             headers: { Authorization: `Bearer ${session.accessToken}` },
//           }
//         );

//         if (!res.ok) throw new Error();

//         const data = await res.json();
//         setOriginalData(data);

//         setEventName(data.name || "");
//         setVenue(data.venue || "");
//         setDressCode(data.dressCode || "");
//         setNotes(data.notes || "");

//         if (data.date) setDate(new Date(data.date));
//         if (data.time)
//           setTime(parse(data.time, "HH:mm", new Date()));
//       } catch {
//         setSnackbar({
//           open: true,
//           message: "Error loading data",
//           severity: "error",
//         });
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchSubEvent();
//   }, [id, session]);

//   /* ---------------- HANDLERS ---------------- */
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!isEditing) return;

//     if (!eventName || !date || !time) {
//       setSnackbar({
//         open: true,
//         message: "Name, Date, and Time are required.",
//         severity: "error",
//       });
//       return;
//     }

//     setSubmitting(true);

//     const payload = {
//       id,
//       eventId: selectedEvent?.id,
//       name: eventName,
//       venue,
//       date: format(date, "yyyy-MM-dd"),
//       time: format(time, "HH:mm"),
//       dressCode,
//       notes,
//     };

//     try {
//       const res = await fetch(
//         `${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/single/update/${id}`,
//         {
//           method: "PUT",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${session?.accessToken}`,
//           },
//           body: JSON.stringify(payload),
//         }
//       );

//       if (!res.ok) throw new Error();

//       setSnackbar({
//         open: true,
//         message: "Sub-event updated successfully!",
//         severity: "success",
//       });

//       setOriginalData(payload);
//       setIsEditing(false);
//     } catch {
//       setSnackbar({
//         open: true,
//         message: "Update failed",
//         severity: "error",
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleCancel = () => {
//     if (!originalData) return;

//     setEventName(originalData.name || "");
//     setVenue(originalData.venue || "");
//     setDressCode(originalData.dressCode || "");
//     setNotes(originalData.notes || "");
//     setDate(originalData.date ? new Date(originalData.date) : null);
//     setTime(
//       originalData.time
//         ? parse(originalData.time, "HH:mm", new Date())
//         : null
//     );

//     setIsEditing(false);
//   };

//   const handleDelete = async () => {
//     setOpenConfirmDelete(false);

//     try {
//       const res = await fetch(
//         `${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/single/delete/${id}`,
//         {
//           method: "DELETE",
//           headers: { Authorization: `Bearer ${session?.accessToken}` },
//         }
//       );

//       if (!res.ok) throw new Error();

//       setSnackbar({
//         open: true,
//         message: "Deleted successfully",
//         severity: "success",
//       });

//       setTimeout(() => router.push("/subEvent/schedule"), 1000);
//     } catch {
//       setSnackbar({
//         open: true,
//         message: "Delete failed",
//         severity: "error",
//       });
//     }
//   };

//   /* ---------------- LOADING ---------------- */
//   if (loading) {
//     return (
//       <div className="flex h-screen items-center justify-center">
//         <CircularProgress />
//       </div>
//     );
//   }

//   /* ---------------- RENDER ---------------- */
//   return (
//     <LocalizationProvider dateAdapter={AdapterDateFns}>
//       <div className="flex min-h-screen justify-center bg-gray-50 p-4 md:p-8 xl:pl-[calc(var(--drawer-width,0px)+2rem)]">
//         <div className="w-full max-w-4xl bg-white rounded-xl shadow-lg p-6 md:p-10">

//           {/* Header */}
//           <div className="mb-8">
//             {/* <p className="text-sm text-gray-500">Sub Events / Details</p> */}
//             <h2 className="text-xl md:text-2xl font-bold text-gray-800">
//               {isEditing ? "Edit Sub-Event" : "Sub-Event Details"}
//             </h2>
//           </div>

//           <form onSubmit={handleSubmit} className="space-y-8">

//             {/* Name + Venue */}
//             <div className="grid md:grid-cols-2 gap-8">
//               <div>
//                 <label className={labelClass}>Sub Event Name</label>
//                 <input
//                   value={eventName}
//                   onChange={(e) => setEventName(e.target.value)}
//                   readOnly={!isEditing}
//                   className={`${inputBase} ${isEditing ? inputEdit : inputView}`}
//                 />
//               </div>

//               <div>
//                 <label className={labelClass}>Venue</label>
//                 <input
//                   value={venue}
//                   onChange={(e) => setVenue(e.target.value)}
//                   readOnly={!isEditing}
//                   className={`${inputBase} ${isEditing ? inputEdit : inputView}`}
//                 />
//               </div>
//             </div>

//             {/* Date + Time (UNCHANGED LOGIC) */}
//             <div className="grid md:grid-cols-2 gap-8">
//   {/* Date */}
//   <div>
//     <label className={labelClass}>Date</label>
//     <DatePicker
//   value={date}
//   onChange={(v) => setDate(v)}
//   readOnly={!isEditing}
//   format="dd/MM/yyyy"
//   sx={{
//     width: "100%",
//     pointerEvents: isEditing ? "auto" : "none",
//     "& .MuiInputBase-root": {
//       height: "48px",
//       fontSize: "1rem",
//       backgroundColor: isEditing ? "#f9fafb" : "transparent",
//       borderRadius: "0.5rem",
//       paddingX: isEditing ? "12px" : "0px",
//       color: "#374151",
//     },
//     "& .MuiOutlinedInput-notchedOutline": {
//       border: isEditing ? "1px solid #e5e7eb" : "none",
//     },
//   }}
//   slotProps={{
//     textField: {
//       variant: isEditing ? "outlined" : "standard",
//       InputProps: isEditing ? {} : { disableUnderline: true },
//     },
//   }}
// />


//   </div>

//   {/* Time */}
//   <div>
//     <label className={labelClass}>Time</label>
//     <TimePicker
//   value={time}
//   onChange={(v) => setTime(v)}
//   readOnly={!isEditing}
//   format="hh:mm aa"
//   sx={{
//     width: "100%",
//     pointerEvents: isEditing ? "auto" : "none",
//     "& .MuiInputBase-root": {
//       height: "48px",
//       fontSize: "1rem",
//       backgroundColor: isEditing ? "#f9fafb" : "transparent",
//       borderRadius: "0.5rem",
//       paddingX: isEditing ? "12px" : "0px",
//       color: "#374151",
//     },
//     "& .MuiOutlinedInput-notchedOutline": {
//       border: isEditing ? "1px solid #e5e7eb" : "none",
//     },
//   }}
//   slotProps={{
//     textField: {
//       variant: isEditing ? "outlined" : "standard",
//       InputProps: isEditing ? {} : { disableUnderline: true },
//     },
//   }}
// />


//   </div>
// </div>


//             {/* Dress Code */}
//             <div>
//               <label className={labelClass}>Dress Code</label>
//               <input
//                 value={dressCode}
//                 onChange={(e) => setDressCode(e.target.value)}
//                 readOnly={!isEditing}
//                 className={`${inputBase} ${isEditing ? inputEdit : inputView}`}
//               />
//             </div>

//             {/* Notes */}
//             <div>
//               <label className={labelClass}>Notes for Event Manager</label>
//               <textarea
//                 value={notes}
//                 onChange={(e) => setNotes(e.target.value)}
//                 readOnly={!isEditing}
//                 className={`w-full mt-2 rounded-lg text-gray-700 text-base md:text-lg transition-all duration-200 resize-none ${
//                   isEditing
//                     ? "h-32 px-4 py-3 bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-pink-500"
//                     : "bg-transparent border-none p-0 font-medium"
//                 }`}
//               />
//             </div>

//             {/* Buttons */}
//             <div className="flex flex-col sm:flex-row justify-end gap-4 pt-6 border-t">
//   {!isEditing ? (
//     <>
//       <button
//         type="button"
//         onClick={() => setOpenConfirmDelete(true)}
//         className="px-8 py-3 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-colors"
//       >
//         Delete
//       </button>

//       <button
//         type="button"
//         onClick={() => {
//             console.log("EDIT CLICKED");
//             setIsEditing(true);
//           }}
//         className="px-8 py-3 rounded-lg bg-pink-500 text-white hover:bg-pink-600 transition-colors"
//       >
//         Edit Sub Event
//       </button>
//     </>
//   ) : (
//     <>
//       <button
//         type="button"
//         onClick={handleCancel}
//         className="px-6 py-3 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors"
//       >
//         Cancel
//       </button>

//       <button
//         type="submit"
//         disabled={submitting}
//         className={`px-8 py-3 rounded-lg text-white transition-colors ${
//           submitting
//             ? "bg-pink-400 cursor-not-allowed"
//             : "bg-pink-500 hover:bg-pink-600"
//         }`}
//       >
//         {submitting ? (
//           <CircularProgress size={22} color="inherit" />
//         ) : (
//           "Save Changes"
//         )}
//       </button>
//     </>
//   )}
// </div>

//           </form>
//         </div>

//         {/* Snackbar */}
//         <CustomSnackbar
//           open={snackbar.open}
//           message={snackbar.message}
//           severity={snackbar.severity}
//           onClose={() => setSnackbar((p) => ({ ...p, open: false }))}
//         />

//         {/* Delete Dialog */}
//         <Dialog
//           open={openConfirmDelete}
//           onClose={() => setOpenConfirmDelete(false)}
//         >
//           <DialogTitle>
//             Are you sure you want to delete this sub-event?
//           </DialogTitle>
//           <DialogActions>
//             <Button onClick={() => setOpenConfirmDelete(false)}>
//               Cancel
//             </Button>
//             <Button color="error" onClick={handleDelete}>
//               Delete
//             </Button>
//           </DialogActions>
//         </Dialog>
//       </div>
//     </LocalizationProvider>
//   );
// };

// export default ViewEditSubEvent;
"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { CircularProgress, Dialog, DialogActions, DialogTitle, Button } from "@mui/material";
import CustomSnackbar from "@/components/CustomSnackbar";
import { format } from "date-fns";


const labelClass = "block text-sm font-semibold text-gray-600";
const valueClass = "mt-1 text-base font-medium text-gray-800";

const ViewSubEvent = () => {
    const params = useParams();
    const id = params?.id as string;    
  const router = useRouter();
  const { data: session } = useSession();

  const [loading, setLoading] = useState(true);
  const [openDelete, setOpenDelete] = useState(false);

  const [data, setData] = useState<any>(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error",
  });

  useEffect(() => {
    const fetchData = async () => {
      if (!session?.accessToken) return;

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/single/${id}`,
        {
          headers: { Authorization: `Bearer ${session.accessToken}` },
        }
      );

      const json = await res.json();
      setData(json);
      setLoading(false);
    };

    fetchData();
  }, [id, session]);

  const handleDelete = async () => {
    setOpenDelete(false);

    await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/single/delete/${id}`,
      {
        method: "DELETE",
        headers: { Authorization: `Bearer ${session?.accessToken}` },
      }
    );

    setSnackbar({ open: true, message: "Deleted successfully", severity: "success" });
    setTimeout(() => router.push("/subEvent/schedule"), 1000);
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <CircularProgress />
      </div>
    );
  }

  return (
<div
  className="
    min-h-screen
    bg-gray-50
    p-3 sm:p-4 md:p-6 lg:p-8
    xl:pl-[calc(var(--drawer-width,0px)+1.5rem)]
    flex
    justify-start
    xl:justify-center
  "
>
      <div className="w-full max-w-3xl bg-white rounded-xl shadow p-8 space-y-6">

        <h2 className="text-2xl font-bold">Sub-Event Details</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <p className={labelClass}>Name</p>
            <p className={valueClass}>{data.name}</p>
          </div>

          <div>
            <p className={labelClass}>Venue</p>
            <p className={valueClass}>{data.venue}</p>
          </div>

          <div>
            <p className={labelClass}>Date</p>
            <p className={valueClass}>
                {data.date ? format(new Date(data.date), "dd/MM/yyyy") : "-"}
            </p>
          </div>

          <div>
            <p className={labelClass}>Time</p>
            <p className={valueClass}>
            {data.time
                ? format(
                    new Date(`1970-01-01T${data.time}`),
                    "hh:mm aa"
                )
                : "-"}
            </p>    
          </div>

          <div>
            <p className={labelClass}>Dress Code</p>
            <p className={valueClass}>{data.dressCode || "-"}</p>
          </div>
        </div>

        <div>
          <p className={labelClass}>Notes</p>
          <p className="mt-1 text-gray-700">{data.notes || "-"}</p>
        </div>

        <div className="flex justify-end gap-4 pt-6 border-t">
          <button
            onClick={() => setOpenDelete(true)}
            className="px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600"
          >
            Delete
          </button>

          <button
            onClick={() => router.push(`/subEvent/edit/${id}`)}
            className="px-6 py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600"
          >
            Edit Sub Event
          </button>
        </div>
      </div>

      <Dialog open={openDelete} onClose={() => setOpenDelete(false)}>
        <DialogTitle>Delete this sub-event?</DialogTitle>
        <DialogActions>
          <Button onClick={() => setOpenDelete(false)}>Cancel</Button>
          <Button color="error" onClick={handleDelete}>Delete</Button>
        </DialogActions>
      </Dialog>

      <CustomSnackbar
        open={snackbar.open}
        message={snackbar.message}
        severity={snackbar.severity}
        onClose={() => setSnackbar(p => ({ ...p, open: false }))}
      />
    </div>
  );
};

export default ViewSubEvent;
