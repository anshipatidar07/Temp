"use client";
import React, { useState, useEffect, ChangeEvent } from "react";
import { withAuth } from '../../../../../../components/withAuth'; // Adjust path
import { useSession } from 'next-auth/react';
import { useRouter } from "next/navigation";
import { uploadToS3 } from "@/utils/upload";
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
  const [roomType, setRoomType] = useState<string>("");
  const [capacity, setCapacity] = useState<string>("");
  const [floorNumber, setFloorNumber] = useState<string>("");
  const [buildingName, setBuildingName] = useState<string>("");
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
    return await uploadToS3(roomImageFile, "rooms");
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
      if (!session?.accessToken) {
        console.warn("No access token available yet.");
        return;
      }
      // --- Step 2: Create rooms ---
      if (roomNumbers.length === 1) {
        setSubmitStatus("Saving room data...");
        const response = await fetch(`${API_URL}/api/room/create`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.accessToken}`,
          },
          body: JSON.stringify({
            resortId,
            roomNo: roomNumbers[0],
            type: roomType || null,
            capacity: capacity || null,
            image: uploadedImageUrl,
            floorNumber: floorNumber.trim() || null,
            buildingName: buildingName.trim() || null,
          }),
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || result.details || "Failed to create room");
        setSnackbar({ open: true, message: "Room added successfully!", severity: "success" });
        setTimeout(() => router.back(), 1200);
      } else { // Handle bulk room creation
        setSubmitStatus("Saving multiple room data...");

        // Construct an array of room objects for bulk upload
        const bulkRoomData = roomNumbers.map(rn => ({
          resortId,
          roomNo: rn,
          type: roomType || null,
          capacity: capacity || null,
          image: uploadedImageUrl,
          floorNumber: floorNumber.trim() || null,
          buildingName: buildingName.trim() || null,
        }));
        if (!session?.accessToken) {
          console.warn("No access token available yet.");
          return;
        }
        
        const response = await fetch(`${API_URL}/api/room/bulk-create`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.accessToken}`,
          },
          body: JSON.stringify(bulkRoomData),
        });

        const result = await response.json();

        if (response.status === 207) {
          const { createdRooms = [], failedRooms = [] } = result;
        
          const createdNos = createdRooms.map((r: any) => r.roomNo);
          const existsNos = failedRooms
            .filter((f: any) => f.error?.toLowerCase().includes("already"))
            .map((f: any) => f.roomNo);
        
          let snackbarMessage = "";
        
          if (createdNos.length > 0) {
            snackbarMessage += `Created: ${createdNos.join(", ")}`;
          }
        
          if (existsNos.length > 0) {
            if (snackbarMessage) snackbarMessage += " | ";
            snackbarMessage += `Already Exists: ${existsNos.join(", ")}`;
          }
        
          setSnackbar({
            open: true,
            message: snackbarMessage || "Some rooms failed.",
            severity: existsNos.length > 0 ? "error" : "success",
          });
        
          if (existsNos.length === 0) {
            setTimeout(() => router.back(), 1200);
          }
        }
        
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

  if (!resortId) {
    return (
        <div 
          className="flex items-center justify-center min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8"
          style={{
            marginLeft: "var(--drawer-width, 0px)",
            justifyContent: "flex-start",       // Shift left
            paddingLeft: "10vw"                 // Still visually centered relative to screen
          }}
        >        
        <CircularProgress />
        <Typography variant="body1" className="ml-3 text-gray-700">Loading...</Typography>
      </div>
    );
  }

  return (
        <div 
          className="flex items-center justify-center min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8"
          style={{
            marginLeft: "var(--drawer-width, 0px)",
            justifyContent: "flex-start",       // Shift left
            paddingLeft: "10vw"                 // Still visually centered relative to screen
          }}
        >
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
            <div>
              <label className="text-sm font-medium text-black">Floor Number (optional)</label>
              <input type="text" placeholder="e.g., 1, G, B1" value={floorNumber} onChange={(e) => setFloorNumber(e.target.value)} className={inputClass}/>
            </div>
            <div>
              <label className="text-sm font-medium text-black">Building Name (optional)</label>
              <input type="text" placeholder="e.g., North Wing, Tower A" value={buildingName} onChange={(e) => setBuildingName(e.target.value)} className={inputClass}/>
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