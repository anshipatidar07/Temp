// // "use client";
// // import React, { useState, useEffect } from "react";
// // import { withAuth } from '../../../../../../components/withAuth'; // Adjust path
// // import { useSession } from 'next-auth/react';
// // import { useRouter } from "next/navigation";
// // import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
// // import {
// //   Button,
// //   TextField,
// //   CircularProgress,
// //   Snackbar,
// //   Alert,
// //   Typography,
// //   Box
// // } from '@mui/material';

// // // Helper input class (similar to CreateResortPage)
// // const inputClass = `
// //   w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563]
// //   placeholder-gray-500 focus:outline-none focus:ring-2
// //   focus:ring-pink-500 focus:bg-white sm:text-base text-sm h-10
// // `;

// // const AddRoomPage: React.FC = () => {
// //   const router = useRouter();
// //   const { data: session } = useSession();

// //   // --- State for Form Fields ---
// //   const [roomNo, setRoomNo] = useState<string>("");
// //   const [roomName, setRoomName] = useState<string>("");
// //   const [roomType, setRoomType] = useState<string>("");
// //   const [capacity, setCapacity] = useState<string>(""); // Use string for input

// //   // --- UI States ---
// //   const [submitting, setSubmitting] = useState(false);
// //   const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: "success" | "error"; }>({ open: false, message: "", severity: "success" });

// //   // --- Get Resort ID from URL ---
// //   const [resortId, setResortId] = useState<string | null>(null);
// //   useEffect(() => {
// //     if (typeof window !== 'undefined') {
// //       const pathSegments = window.location.pathname.split('/');
// //       // The segment before 'add-room' should be the resort ID
// //       const id = pathSegments[pathSegments.length - 2];
// //       if (id) {
// //         setResortId(id);
// //       } else {
// //          setSnackbar({ open: true, message: "Could not find Resort ID in URL.", severity: "error" });
// //       }
// //     }
// //   }, []);

// //   const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// //   // --- Form Submission ---
// //   const handleSubmit = async (e: React.FormEvent) => {
// //     e.preventDefault();

// //     if (!resortId) {
// //       setSnackbar({ open: true, message: "Resort ID is missing.", severity: "error" });
// //       return;
// //     }
// //      if (!roomNo && !roomName) {
// //       setSnackbar({ open: true, message: "Please enter a Room Number or Name.", severity: "error" });
// //       return;
// //     }

// //     setSubmitting(true);

// //     const roomData = {
// //       resortId, // Include the resort ID
// //       roomNo: roomNo || null, // Send null if empty
// //       room_name: roomName || null, // Send null if empty
// //       room_type: roomType || null,
// //       capacity: capacity || null, // Backend will parse
// //       // Add other fields as needed
// //     };

// //     try {
// //       const response = await fetch(`${API_URL}/api/room/create`, {
// //         method: "POST",
// //         headers: {
// //           "Content-Type": "application/json",
// //           // Add Authorization if needed:
// //           // 'Authorization': `Bearer ${session?.accessToken}`,
// //         },
// //         body: JSON.stringify(roomData),
// //       });

// //       const result = await response.json();

// //       if (!response.ok) {
// //         throw new Error(result.error || result.details || "Failed to create room");
// //       }

// //       setSnackbar({ open: true, message: "Room added successfully!", severity: "success" });
// //       // Go back to the resort details page after a short delay
// //       setTimeout(() => {
// //         router.back();
// //       }, 1500);

// //     } catch (err: unknown) {
// //       let errorMessage = "An unexpected error occurred.";
// //       if (err instanceof Error) errorMessage = err.message;
// //       console.error("Error creating room:", err);
// //       setSnackbar({ open: true, message: errorMessage, severity: "error" });
// //     } finally {
// //       setSubmitting(false);
// //     }
// //   };

// //   const handleCloseSnackbar = () => setSnackbar({ ...snackbar, open: false });

// //   // Render loading state if resortId isn't available yet
// //   if (!resortId) {
// //      return (
// //         <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', marginLeft: "var(--drawer-width, 240px)" }}>
// //             <CircularProgress />
// //         </div>
// //     );
// //   }

// //   return (
// //     <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8" style={{ marginLeft: "var(--drawer-width, 0px)" }}>
// //         <div className="w-full max-w-lg bg-white rounded-xl shadow-md p-6 sm:p-8 relative">
// //           {/* Back Button */}
// //            <button
// //               onClick={() => router.back()}
// //               title="Go Back"
// //               style={{
// //                 position: 'absolute',
// //                 top: '20px',
// //                 left: '20px',
// //                 background: 'none',
// //                 border: 'none',
// //                 cursor: 'pointer',
// //                 color: '#555'
// //               }}
// //             >
// //               <ArrowBackIcon />
// //             </button>

// //           {/* Header */}
// //           <Typography variant="h5" component="h2" className="text-center font-semibold text-gray-800 mb-6">
// //             Add New Room
// //           </Typography>

// //           {/* Form */}
// //           <Box component="form" className="space-y-4" onSubmit={handleSubmit}>
// //             {/* Room Number */}
// //             <div>
// //               <label className="text-sm font-medium text-black">Room Number</label>
// //               <input
// //                 type="text"
// //                 placeholder="e.g., 101, G-05"
// //                 value={roomNo}
// //                 onChange={(e) => setRoomNo(e.target.value)}
// //                 className={inputClass}
// //               />
// //             </div>

// //              {/* Room Name (Optional) */}
// //             <div>
// //               <label className="text-sm font-medium text-black">Room Name (Optional)</label>
// //               <input
// //                 type="text"
// //                 placeholder="e.g., Honeymoon Suite, Pool View Deluxe"
// //                 value={roomName}
// //                 onChange={(e) => setRoomName(e.target.value)}
// //                 className={inputClass}
// //               />
// //             </div>

// //             {/* Room Type */}
// //             <div>
// //               <label className="text-sm font-medium text-black">Room Type</label>
// //               <input
// //                 type="text"
// //                 placeholder="e.g., Deluxe King, Standard Twin"
// //                 value={roomType}
// //                 onChange={(e) => setRoomType(e.target.value)}
// //                 className={inputClass}
// //               />
// //             </div>

// //             {/* Capacity */}
// //             <div>
// //               <label className="text-sm font-medium text-black">Capacity</label>
// //               <input
// //                 type="number"
// //                 placeholder="e.g., 2"
// //                 value={capacity}
// //                 onChange={(e) => setCapacity(e.target.value)}
// //                 className={inputClass}
// //                 min="0" // Prevent negative numbers
// //               />
// //             </div>

// //             {/* Add more fields here based on your Room model */}

// //             {/* Submit Button */}
// //             <Button
// //               type="submit"
// //               variant="contained"
// //               disabled={submitting}
// //               fullWidth
// //               sx={{
// //                   paddingY: '12px',
// //                   marginTop: '16px',
// //                   backgroundColor: '#e91e63',
// //                   '&:hover': { backgroundColor: '#c2185b' },
// //                   textTransform: 'none',
// //                   fontSize: '1rem'
// //                }}
// //             >
// //               {submitting ? <CircularProgress size={24} color="inherit" /> : "Add Room"}
// //             </Button>
// //           </Box>
// //         </div>

// //         {/* Snackbar */}
// //         <Snackbar open={snackbar.open} autoHideDuration={6000} onClose={handleCloseSnackbar} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
// //           <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: "100%" }}>
// //             {snackbar.message}
// //           </Alert>
// //         </Snackbar>
// //     </div>
// //   );
// // };

// // export default withAuth(AddRoomPage);
// "use client";
// import React, { useState, useEffect, ChangeEvent } from "react"; // Added ChangeEvent
// import { withAuth } from '../../../../../../components/withAuth'; // Adjust path
// import { useSession } from 'next-auth/react';
// import { useRouter } from "next/navigation";
// import { ArrowBack as ArrowBackIcon, CloudUpload as CloudUploadIcon, CheckCircle as CheckCircleIcon } from '@mui/icons-material'; // Added icons
// import {
//   Button,
//   TextField,
//   CircularProgress,
//   Snackbar,
//   Alert,
//   Typography,
//   Box
// } from '@mui/material';

// // Helper input class (no changes)
// const inputClass = `w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:bg-white sm:text-base text-sm h-10`;

// const AddRoomPage: React.FC = () => {
//   const router = useRouter();
//   const { data: session } = useSession();

//   // --- State for Form Fields ---
//   const [roomNo, setRoomNo] = useState<string>("");
//   // const [roomName, setRoomName] = useState<string>("");
//   const [roomType, setRoomType] = useState<string>("");
//   const [capacity, setCapacity] = useState<string>("");
//   const [roomImageFile, setRoomImageFile] = useState<File | null>(null); // <-- ADD state for file

//   // --- UI States ---
//   const [submitting, setSubmitting] = useState(false);
//   const [submitStatus, setSubmitStatus] = useState("Add Room"); // <-- ADD submit status
//   const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: "success" | "error"; }>({ open: false, message: "", severity: "success" });

//   // --- Get Resort ID from URL (no changes) ---
//   const [resortId, setResortId] = useState<string | null>(null);
//   useEffect(() => {
//     if (typeof window !== 'undefined') {
//       const pathSegments = window.location.pathname.split('/');
//       const id = pathSegments[pathSegments.length - 2];
//       if (id) {
//         setResortId(id);
//       } else {
//          setSnackbar({ open: true, message: "Could not find Resort ID in URL.", severity: "error" });
//       }
//     }
//   }, []);

//   const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

//   // --- Image File Handler ---
//   const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files && e.target.files.length > 0) {
//       setRoomImageFile(e.target.files[0]);
//     }
//   };

//   /**
//    * ====================================================================
//    * UPLOAD ROOM IMAGE FUNCTION
//    * ====================================================================
//    */
//   const uploadRoomImage = async (): Promise<string | null> => {
//     if (!roomImageFile) {
//       return null; // No file selected
//     }

//     const formData = new FormData();
//     formData.append("roomImage", roomImageFile); // Field name must match backend (upload.single('roomImage'))

//     const response = await fetch(`${API_URL}/api/upload/room-image`, { // Call the new upload route
//       method: "POST",
//       body: formData,
//       // No 'Content-Type' header needed for FormData
//     });

//     const data = await response.json();

//     if (!response.ok) {
//       throw new Error(data.error || "Room image upload failed");
//     }

//     return data.imageUrl; // Return the URL from the backend
//   };
//   // ====================================================================

//   // --- Form Submission ---
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!resortId) {
//       setSnackbar({ open: true, message: "Resort ID is missing.", severity: "error" });
//       return;
//     }
//      if (!roomNo) {
//       setSnackbar({ open: true, message: "Please enter a Room Number or Name.", severity: "error" });
//       return;
//     }

//     setSubmitting(true);
//     setSubmitStatus("Uploading image..."); // Update status

//     try {
//       // --- Step 1: Upload Image (if selected) ---
//       const imageUrl = await uploadRoomImage();

//       // --- Step 2: Prepare Room Data (including image URL) ---
//       setSubmitStatus("Saving room data..."); // Update status
//       const roomData = {
//         resortId,
//         roomNo: roomNo || null,
//         // room_name: roomName || null,
//         room_type: roomType || null,
//         capacity: capacity || null,
//         imageUrl: imageUrl, // Pass the uploaded image URL (will be null if no file)
//         // Add other fields
//       };

//       // --- Step 3: Send JSON data to create room ---
//       const response = await fetch(`${API_URL}/api/room/create`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           // 'Authorization': `Bearer ${session?.accessToken}`,
//         },
//         body: JSON.stringify(roomData),
//       });

//       const result = await response.json();
//       if (!response.ok) {
//         throw new Error(result.error || result.details || "Failed to create room");
//       }

//       setSnackbar({ open: true, message: "Room added successfully!", severity: "success" });
//       setTimeout(() => {
//         router.back();
//       }, 1500);

//     } catch (err: unknown) {
//       let errorMessage = "An unexpected error occurred.";
//       if (err instanceof Error) errorMessage = err.message;
//       console.error("Error creating room:", err);
//       setSnackbar({ open: true, message: errorMessage, severity: "error" });
//     } finally {
//       setSubmitting(false);
//       setSubmitStatus("Add Room"); // Reset status
//     }
//   };

//   const handleCloseSnackbar = () => setSnackbar({ ...snackbar, open: false });

//   if (!resortId) { /* ... (loading state) ... */ }

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8" style={{ marginLeft: "var(--drawer-width, 0px)" }}>
//         <div className="w-full max-w-lg bg-white rounded-xl shadow-md p-6 sm:p-8 relative">
//           <button onClick={() => router.back()} title="Go Back" style={{ /* ... (back button styles) ... */ }}>
//             <ArrowBackIcon />
//           </button>
//           <Typography variant="h5" component="h2" className="text-center font-semibold text-gray-800 mb-6"> Add New Room </Typography>

//           <Box component="form" className="space-y-4" onSubmit={handleSubmit}>
//             {/* Room Number */}
//             <div>
//               <label className="text-sm font-medium text-black">Room Number</label>
//               <input type="text" placeholder="e.g., 101, G-05" value={roomNo} onChange={(e) => setRoomNo(e.target.value)} className={inputClass}/>
//             </div>

//              {/* Room Name (Optional) */}
//             {/* <div>
//               <label className="text-sm font-medium text-black">Room Name (Optional)</label>
//               <input type="text" placeholder="e.g., Honeymoon Suite" value={roomName} onChange={(e) => setRoomName(e.target.value)} className={inputClass} />
//             </div> */}

//             {/* Room Type */}
//             <div>
//               <label className="text-sm font-medium text-black">Room Type</label>
//               <input type="text" placeholder="e.g., Deluxe King" value={roomType} onChange={(e) => setRoomType(e.target.value)} className={inputClass}/>
//             </div>

//             {/* Capacity */}
//             <div>
//               <label className="text-sm font-medium text-black">Capacity</label>
//               <input type="number" placeholder="e.g., 2" value={capacity} onChange={(e) => setCapacity(e.target.value)} className={inputClass} min="0"/>
//             </div>

//             {/* --- ADD IMAGE UPLOAD FIELD --- */}
//             <div>
//                  <label className="text-sm font-medium text-black block mb-1">Room Image (Optional)</label>
//                  <Button
//                     variant="outlined"
//                     component="label"
//                     startIcon={<CloudUploadIcon />}
//                     sx={{
//                       width: "100%",
//                       textTransform: "none",
//                       color: "#4B5563",
//                       borderColor: "#D1D5DB",
//                       marginTop: '4px' // Add some top margin
//                     }}
//                   >
//                     Upload Image
//                     <input
//                       type="file"
//                       hidden
//                       accept="image/*"
//                       onChange={handleFileChange}
//                     />
//                   </Button>
//                   {roomImageFile && (
//                     <Typography
//                       variant="body2"
//                       className="text-green-600 mt-2 flex items-center"
//                     >
//                       <CheckCircleIcon fontSize="small" className="mr-1" />
//                       {roomImageFile.name}
//                     </Typography>
//                   )}
//             </div>
//             {/* --- END IMAGE UPLOAD FIELD --- */}


//             {/* Submit Button */}
//             <Button
//               type="submit"
//               variant="contained"
//               disabled={submitting}
//               fullWidth
//               sx={{ /* ... (button styles) ... */ }}
//             >
//               {submitting ? <CircularProgress size={24} color="inherit" /> : <></> }
//               <span className="ml-2">{submitStatus}</span> {/* Display status */}
//             </Button>
//           </Box>
//         </div>

//         {/* Snackbar */}
//         <Snackbar open={snackbar.open} autoHideDuration={6000} onClose={handleCloseSnackbar} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
//           <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: "100%" }}>
//             {snackbar.message}
//           </Alert>
//         </Snackbar>
//     </div>
//   );
// };

// export default withAuth(AddRoomPage);

"use client";
import React, { useState, useEffect, ChangeEvent } from "react";
import { withAuth } from '../../../../../../components/withAuth'; // Adjust path
import { useSession } from 'next-auth/react';
import { useRouter } from "next/navigation";
import { ArrowBack as ArrowBackIcon, CloudUpload as CloudUploadIcon, CheckCircle as CheckCircleIcon } from '@mui/icons-material';
import {
  Button,
  TextField,
  CircularProgress,
  Snackbar,
  Alert,
  Typography,
  Box
} from '@mui/material';

// Helper input class (no changes)
const inputClass = `w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:bg-white sm:text-base text-sm h-10`;

const AddRoomPage: React.FC = () => {
  const router = useRouter();
  const { data: session } = useSession();

  // --- State for Form Fields (no changes) ---
  const [roomNo, setRoomNo] = useState<string>("");
  // const [roomName, setRoomName] = useState<string>("");
  const [roomType, setRoomType] = useState<string>(""); // State name is fine
  const [capacity, setCapacity] = useState<string>("");
  const [roomImageFile, setRoomImageFile] = useState<File | null>(null);
  // --- Bulk mode states ---
  const [mode, setMode] = useState<'single' | 'bulk'>("single");
  const [bulkRoomsInput, setBulkRoomsInput] = useState<string>(""); // e.g. 101,102,201-210, G1-G5

  // --- UI States (no changes) ---
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("Add Room");
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: "success" | "error"; }>({ open: false, message: "", severity: "success" });

  // --- Get Resort ID from URL (no changes) ---
  const [resortId, setResortId] = useState<string | null>(null);
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const pathSegments = window.location.pathname.split('/');
      const id = pathSegments[pathSegments.length - 2];
      if (id) {
        setResortId(id);
      } else {
         setSnackbar({ open: true, message: "Could not find Resort ID in URL.", severity: "error" });
      }
    }
  }, []);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  // --- Image File Handler (no changes) ---
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setRoomImageFile(e.target.files[0]);
    }
  };

  // --- Upload Room Image Function (no changes) ---
  const uploadRoomImage = async (): Promise<string | null> => {
    if (!roomImageFile) return null;
    const formData = new FormData();
    formData.append("roomImage", roomImageFile);
    const response = await fetch(`${API_URL}/api/upload/room-image`, {
      method: "POST",
      body: formData,
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Room image upload failed");
    return data.imageUrl;
  };

  // --- Helper: parse bulk room input supporting commas and ranges ---
  const parseBulkRooms = (input: string): string[] => {
    const parts = input
      .split(/[\n,]/)
      .map(s => s.trim())
      .filter(Boolean);

    const result: string[] = [];

    for (const part of parts) {
      // Range like 101-110 or A1-A5
      const rangeMatch = part.match(/^(.*?)(\d+)\s*-\s*(.*?)(\d+)$/);
      if (rangeMatch) {
        const [, prefixStart, startNumStr, prefixEnd, endNumStr] = rangeMatch;
        if (prefixStart !== prefixEnd) {
          // Different prefixes, treat as literal entries
          result.push(part);
          continue;
        }
        const start = parseInt(startNumStr, 10);
        const end = parseInt(endNumStr, 10);
        if (Number.isFinite(start) && Number.isFinite(end) && end >= start) {
          const padWidth = Math.max(startNumStr.length, endNumStr.length);
          for (let n = start; n <= end; n++) {
            const numStr = String(n).padStart(padWidth, '0');
            result.push(`${prefixStart}${numStr}`);
          }
          continue;
        }
      }
      // Single entry
      result.push(part);
    }
    // De-duplicate while preserving order
    const seen = new Set<string>();
    const unique: string[] = [];
    for (const r of result) {
      if (!seen.has(r)) { seen.add(r); unique.push(r); }
    }
    return unique;
  };

  // --- Form Submission ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resortId) { setSnackbar({ open: true, message: "Resort ID is missing.", severity: "error" }); return; }

    // Compute list of roomNos based on mode
    const roomNumbers: string[] = mode === 'single' ? (roomNo ? [roomNo] : []) : parseBulkRooms(bulkRoomsInput);
    if (roomNumbers.length === 0) {
      setSnackbar({ open: true, message: mode === 'single' ? "Please enter a Room Number." : "Enter room numbers (comma or ranges like 101-110).", severity: "error" });
      return;
    }

    setSubmitting(true);
    setSubmitStatus("Uploading image...");

    try {
      // --- Step 1: Upload Image ---
      const uploadedImageUrl = await uploadRoomImage();

      // --- Step 2: Create rooms ---
      if (roomNumbers.length === 1) {
        setSubmitStatus("Saving room data...");
        const response = await fetch(`${API_URL}/api/room/create`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            resortId,
            roomNo: roomNumbers[0],
            type: roomType || null,
            capacity: capacity || null,
            image: uploadedImageUrl,
          }),
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || result.details || "Failed to create room");
        setSnackbar({ open: true, message: "Room added successfully!", severity: "success" });
        setTimeout(() => router.back(), 1200);
      } else {
        let successCount = 0;
        let failCount = 0;
        for (let i = 0; i < roomNumbers.length; i++) {
          const rn = roomNumbers[i];
          setSubmitStatus(`Creating rooms ${i + 1}/${roomNumbers.length}...`);
          try {
            const response = await fetch(`${API_URL}/api/room/create`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                resortId,
                roomNo: rn,
                type: roomType || null,
                capacity: capacity || null,
                image: uploadedImageUrl,
              }),
            });
            if (!response.ok) failCount++; else successCount++;
          } catch {
            failCount++;
          }
        }
        setSnackbar({ open: true, message: `Created ${successCount} room(s). ${failCount > 0 ? failCount + ' failed.' : ''}`, severity: failCount > 0 ? "error" : "success" });
        if (failCount === 0) setTimeout(() => router.back(), 1200);
      }

    } catch (err: unknown) {
      // ... (error handling) ...
       let errorMessage = "An unexpected error occurred.";
      if (err instanceof Error) errorMessage = err.message;
      console.error("Error creating room:", err);
      setSnackbar({ open: true, message: errorMessage, severity: "error" });
    } finally {
      setSubmitting(false);
      setSubmitStatus("Add Room");
    }
  };

  const handleCloseSnackbar = () => setSnackbar({ ...snackbar, open: false });

  if (!resortId) { /* ... (loading state) ... */ }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8" style={{ marginLeft: "var(--drawer-width, 0px)" }}>
        <div className="w-full max-w-lg bg-white rounded-xl shadow-md p-6 sm:p-8 relative">
          <button onClick={() => router.back()} title="Go Back" style={{ cursor:"pointer", background:"none", border:"none", position:"absolute", top:16, left:16 }}> <ArrowBackIcon /> </button>
          <Typography variant="h5" component="h2" className="text-center font-semibold text-gray-800 mb-6"> Add Room(s) </Typography>

          <Box component="form" className="space-y-4" onSubmit={handleSubmit}>
            {/* Mode Toggle */}
            <div className="flex gap-2">
              <Button variant={mode === 'single' ? 'contained' : 'outlined'} onClick={() => setMode('single')} sx={{ textTransform:"none" }}>Single</Button>
              <Button variant={mode === 'bulk' ? 'contained' : 'outlined'} onClick={() => setMode('bulk')} sx={{ textTransform:"none" }}>Bulk</Button>
            </div>

            {mode === 'single' ? (
              <div>
                <label className="text-sm font-medium text-black">Room Number</label>
                <input type="text" placeholder="e.g., 101, G-05" value={roomNo} onChange={(e) => setRoomNo(e.target.value)} className={inputClass}/>
              </div>
            ) : (
              <div>
                <label className="text-sm font-medium text-black">Room Numbers (comma or ranges)</label>
                <textarea
                  placeholder="Examples: 101,102,103 or 201-210 or A01-A05"
                  value={bulkRoomsInput}
                  onChange={(e) => setBulkRoomsInput(e.target.value)}
                  className="w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:bg-white sm:text-base text-sm"
                  rows={3}
                />
              </div>
            )}

            {/* Shared Fields */}
            <div>
              <label className="text-sm font-medium text-black">Room Type</label>
              <input type="text" placeholder="e.g., Deluxe King" value={roomType} onChange={(e) => setRoomType(e.target.value)} className={inputClass}/>
            </div>
            <div>
              <label className="text-sm font-medium text-black">Capacity</label>
              <input type="number" placeholder="e.g., 2" value={capacity} onChange={(e) => setCapacity(e.target.value)} className={inputClass} min="0"/>
            </div>

            {/* Image Upload (applied to all, optional) */}
            <div>
                 <label className="text-sm font-medium text-black block mb-1">Room Image (Optional, reused for all)</label>
                 <Button variant="outlined" component="label" startIcon={<CloudUploadIcon />} sx={{ textTransform:"none" }}>
                    Upload Image
                    <input type="file" hidden accept="image/*" onChange={handleFileChange} />
                  </Button>
                  {roomImageFile && (
                    <Typography variant="body2" className="text-green-600 mt-2 flex items-center">
                      <CheckCircleIcon fontSize="small" className="mr-1" />
                      {roomImageFile.name}
                    </Typography>
                  )}
            </div>

            {/* Submit Button */}
            <Button type="submit" variant="contained" disabled={submitting} fullWidth sx={{backgroundColor:"#e91e63" }}>
              {submitting ? <CircularProgress size={24} color="inherit" /> : <></> }
              <span className="ml-2">{submitStatus}</span>
            </Button>
          </Box>
        </div>
        <Snackbar open={snackbar.open} autoHideDuration={6000} onClose={handleCloseSnackbar} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
          <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: "100%" }}> {snackbar.message} </Alert>
        </Snackbar>
    </div>
  );
};

export default withAuth(AddRoomPage);