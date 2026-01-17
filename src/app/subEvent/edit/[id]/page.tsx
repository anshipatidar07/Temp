// "use client";

// import React, { useEffect, useState } from "react";
// import { LocalizationProvider, DatePicker, TimePicker } from "@mui/x-date-pickers";
// import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
// import { format, parse } from "date-fns";
// import { useParams, useRouter } from "next/navigation";
// import { useSession } from "next-auth/react";
// import { CircularProgress } from "@mui/material";
// import CustomSnackbar from "@/components/CustomSnackbar";

// const EditSubEvent = () => {
//     const params = useParams();
//     const id = params?.id as string;    
//   const router = useRouter();
//   const { data: session } = useSession();

//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);

//   const [eventName, setEventName] = useState("");
//   const [venue, setVenue] = useState("");
//   const [date, setDate] = useState<Date | null>(null);
//   const [time, setTime] = useState<Date | null>(null);
//   const [dressCode, setDressCode] = useState("");
//   const [notes, setNotes] = useState("");

//   const [snackbar, setSnackbar] = useState({
//     open: false,
//     message: "",
//     severity: "success" as "success" | "error",
//   });

//   useEffect(() => {
//     const fetchData = async () => {
//       if (!session?.accessToken) return;

//       const res = await fetch(
//         `${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/single/${id}`,
//         {
//           headers: { Authorization: `Bearer ${session.accessToken}` },
//         }
//       );

//       const data = await res.json();

//       setEventName(data.name);
//       setVenue(data.venue);
//       setDate(new Date(data.date));
//       setTime(parse(data.time, "HH:mm", new Date()));
//       setDressCode(data.dressCode);
//       setNotes(data.notes);

//       setLoading(false);
//     };

//     fetchData();
//   }, [id, session]);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);

//     await fetch(
//       `${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/single/update/${id}`,
//       {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${session?.accessToken}`,
//         },
//         body: JSON.stringify({
//           name: eventName,
//           venue,
//           date: format(date!, "yyyy-MM-dd"),
//           time: format(time!, "HH:mm"),
//           dressCode,
//           notes,
//         }),
//       }
//     );

//     setSnackbar({ open: true, message: "Updated successfully", severity: "success" });
//     setTimeout(() => router.push(`/subEvent/${id}`), 1000);
//   };

//   if (loading) return <CircularProgress />;

//   return (
//     <LocalizationProvider dateAdapter={AdapterDateFns}>
//       <form
//         onSubmit={handleSubmit}
//         className="min-h-screen bg-gray-50 p-6 flex justify-center"
//       >
//         <div className="w-full max-w-2xl bg-white rounded-xl shadow p-8 space-y-5">

//           <h2 className="text-2xl font-bold">Edit Sub-Event</h2>

//           <input
//             className="w-full h-12 px-4 bg-gray-100 rounded-lg"
//             value={eventName}
//             onChange={(e) => setEventName(e.target.value)}
//             placeholder="Sub Event Name"
//             required
//           />

//           <input
//             className="w-full h-12 px-4 bg-gray-100 rounded-lg"
//             value={venue}
//             onChange={(e) => setVenue(e.target.value)}
//             placeholder="Venue"
//           />

//           <DatePicker value={date} onChange={setDate} />
//           <TimePicker value={time} onChange={setTime} />

//           <input
//             className="w-full h-12 px-4 bg-gray-100 rounded-lg"
//             value={dressCode}
//             onChange={(e) => setDressCode(e.target.value)}
//             placeholder="Dress Code"
//           />

//           <textarea
//             className="w-full h-28 px-4 py-3 bg-gray-100 rounded-lg"
//             value={notes}
//             onChange={(e) => setNotes(e.target.value)}
//             placeholder="Notes"
//           />

//           <button
//             type="submit"
//             disabled={submitting}
//             className="w-full py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600"
//           >
//             {submitting ? "Saving..." : "Save Changes"}
//           </button>
//         </div>

//         <CustomSnackbar
//           open={snackbar.open}
//           message={snackbar.message}
//           severity={snackbar.severity}
//           onClose={() => setSnackbar(p => ({ ...p, open: false }))}
//         />
//       </form>
//     </LocalizationProvider>
//   );
// };

// export default EditSubEvent;
"use client";

import React, { useEffect, useState } from "react";
import {
  LocalizationProvider,
  TimePicker,
  DatePicker,
} from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { format, parse } from "date-fns";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { useParams, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Button, DialogTitle, DialogActions, Dialog, CircularProgress } from "@mui/material";
import CustomSnackbar from "@/components/CustomSnackbar";

const EditSubEvent: React.FC = () => {
  const params = useParams();
  const id = params?.id as string;

  const router = useRouter();
  const { data: session } = useSession();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const [eventName, setEventName] = useState("");
  const [venue, setVenue] = useState("");
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<Date | null>(null);
  const [dressCode, setDressCode] = useState("");
  const [notes, setNotes] = useState("");
  const [originalData, setOriginalData] = useState<any>(null);
  const [openConfirmUpdate, setOpenConfirmUpdate] = useState(false);
  const hasChanges =
  !!originalData &&
  (
    eventName !== originalData.eventName ||
    venue !== originalData.venue ||
    dressCode !== originalData.dressCode ||
    notes !== originalData.notes ||
    (date ? format(date, "yyyy-MM-dd") : null) !== originalData.date ||
    (time ? format(time, "HH:mm") : null) !== originalData.time
  );



  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error";
  }>({
    open: false,
    message: "",
    severity: "success",
  });

  /* ---------------- Responsive ---------------- */
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* ---------------- Fetch Data ---------------- */
  useEffect(() => {
    const fetchData = async () => {
      if (!session?.accessToken || !id) return;

      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/single/${id}`,
          {
            headers: { Authorization: `Bearer ${session.accessToken}` },
          }
        );

        const data = await res.json();
        setOriginalData({
            eventName: data.name || "",
            venue: data.venue || "",
            date: data.date
              ? format(new Date(data.date), "yyyy-MM-dd")
              : null,
            time: data.time
              ? format(parse(data.time, "HH:mm", new Date()), "HH:mm")
              : null,
            dressCode: data.dressCode || "",
            notes: data.notes || "",
          });
                  
        setEventName(data.name || "");
        setVenue(data.venue || "");
        setDate(data.date ? new Date(data.date) : null);
        setTime(
          data.time ? parse(data.time, "HH:mm", new Date()) : null
        );
        setDressCode(data.dressCode || "");
        setNotes(data.notes || "");
      } catch {
        setSnackbar({
          open: true,
          message: "Failed to load sub-event",
          severity: "error",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, session]);

  /* ---------------- Submit ---------------- */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOpenConfirmUpdate(true);
  };

  const confirmUpdate = async () => {
    setOpenConfirmUpdate(false);
    setSubmitting(true);
  
    try {
      await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/single/update/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session?.accessToken}`,
          },
          body: JSON.stringify({
            name: eventName,
            venue,
            date: format(date!, "yyyy-MM-dd"),
            time: format(time!, "HH:mm"),
            dressCode,
            notes,
          }),
        }
      );
  
      setSnackbar({
        open: true,
        message: "Sub-event updated successfully!",
        severity: "success",
      });
  
      setTimeout(() => {
        router.push(`/subEvent/${id}`);
      }, 1000);
    } catch {
      setSnackbar({
        open: true,
        message: "Update failed",
        severity: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };
  

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <CircularProgress />
      </div>
    );
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <div className="flex items-start xl:items-center justify-start xl:justify-center min-h-screen bg-gray-50 p-3 sm:p-4 md:p-5 lg:p-6 xl:p-8 xl:pl-[calc(var(--drawer-width,0px)+1rem)]">
        <div className="w-full max-w-2xl bg-white rounded-xl shadow-md p-3 sm:p-4 md:p-5 lg:p-6 xl:p-8 relative">

          {/* Header */}
          <div className="flex justify-between items-center border-b pb-2 sm:pb-3 mb-3 sm:mb-4">
            <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800">
              Edit Sub-Event
            </h2>
            {/* <button
              type="button"
              onClick={() => router.push(`/subEvent/view/${id}`)}
              className="text-gray-500 hover:text-gray-700 text-xl sm:text-2xl p-1"
            >
              ✕
            </button> */}
          </div>

          {/* Form */}
          <form
            className="space-y-3 sm:space-y-4 md:space-y-5"
            onSubmit={handleSubmit}
          >
            {/* Name & Venue */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="text-xs sm:text-sm font-medium text-black">
                  Sub Event Name
                </label>
                <input
                  value={eventName}
                  onChange={(e) => setEventName(e.target.value)}
                  className="w-full px-3 py-2 sm:py-2.5 mt-1 rounded-md bg-gray-100 text-[#4B5563]
                  focus:outline-none focus:ring-2 focus:ring-pink-500 focus:bg-white"
                  required
                />
              </div>

              <div>
                <label className="text-xs sm:text-sm font-medium text-black">
                  Venue
                </label>
                <input
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                  className="w-full px-3 py-2 sm:py-2.5 mt-1 rounded-md bg-gray-100 text-[#4B5563]
                  focus:outline-none focus:ring-2 focus:ring-pink-500 focus:bg-white"
                />
              </div>
            </div>

            {/* Date & Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="text-xs sm:text-sm font-medium text-black">
                  Date
                </label>
                <DatePicker
                    value={date}
                    onChange={setDate}
                    format="dd/MM/yyyy"
                    sx={{ width: "100%" }}
                />

              </div>

              <div>
                <label className="text-xs sm:text-sm font-medium text-black">
                  Time
                </label>
                <TimePicker
                  ampm
                  value={time}
                  onChange={setTime}
                  format="hh:mm aa"
                  slots={{
                    openPickerIcon: () => (
                      <AccessTimeIcon sx={{ fontSize: 22, color: "#6b7280" }} />
                    ),
                  }}
                  sx={{ width: "100%" }}
                />
              </div>
            </div>

            {/* Dress Code */}
            <div>
              <label className="text-xs sm:text-sm font-medium text-black">
                Dress Code
              </label>
              <input
                value={dressCode}
                onChange={(e) => setDressCode(e.target.value)}
                className="w-full px-3 py-2 sm:py-2.5 mt-1 rounded-md bg-gray-100 text-[#4B5563]
                focus:outline-none focus:ring-2 focus:ring-pink-500 focus:bg-white"
              />
            </div>

            {/* Notes */}
            <div>
              <label className="text-xs sm:text-sm font-medium text-black">
                Notes for Event Manager
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3 py-2 sm:py-2.5 mt-1 rounded-md bg-gray-100 text-[#4B5563]
                focus:outline-none focus:ring-2 focus:ring-pink-500 focus:bg-white h-24 resize-none"
              />
            </div>

            {/* Button */}
            <button
                type="submit"
                disabled={!hasChanges || submitting}
                className={`w-full py-2.5 sm:py-3 rounded-md text-white font-medium transition-colors
                ${
                    !hasChanges || submitting
                    ? "bg-pink-300 cursor-not-allowed"
                    : "bg-pink-500 hover:bg-pink-600"
                }`}
                >
                {submitting ? "Saving..." : "Save Changes"}
            </button>

          </form>
        </div>
        <Dialog
  open={openConfirmUpdate}
  onClose={() => setOpenConfirmUpdate(false)}
>
  <DialogTitle>
    Are you sure you want to update the changes?
  </DialogTitle>
  <DialogActions>
    <Button onClick={() => setOpenConfirmUpdate(false)}>
      Cancel
    </Button>
    <Button color="primary" onClick={confirmUpdate}>
      Yes, Update
    </Button>
  </DialogActions>
</Dialog>

        <CustomSnackbar
          open={snackbar.open}
          message={snackbar.message}
          severity={snackbar.severity}
          onClose={() => setSnackbar((p) => ({ ...p, open: false }))}
        />
      </div>
    </LocalizationProvider>
  );
};

export default EditSubEvent;
