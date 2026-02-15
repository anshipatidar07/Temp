// "use client";
// import React, { useState, useEffect, ChangeEvent } from "react";
// import { withAuth } from "../../../../../../../components/withAuth";
// import { useSession } from "next-auth/react";
// import { useRouter } from "next/navigation";
// import { uploadToS3 } from "@/utils/upload";
// import {
//   ArrowBack as ArrowBackIcon,
//   CloudUpload as CloudUploadIcon,
//   CheckCircle as CheckCircleIcon,
// } from "@mui/icons-material";
// import {
//   Button,
//   CircularProgress,
//   Snackbar,
//   Alert,
//   Typography,
//   Box,
// } from "@mui/material";

// const inputClass =
//   "w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:bg-white sm:text-base text-sm h-10";

// interface RoomData {
//   id: string;
//   resortId: string;
//   roomNo: string;
//   type: string;
//   capacity: number;
//   image?: string;
//   specialRequirements?: string;
// }

// const EditRoomPage: React.FC = () => {
//   const router = useRouter();
//   const { data: session } = useSession();
//   const [resortId, setResortId] = useState<string | null>(null);
//   const [roomId, setRoomId] = useState<string | null>(null);
//   const [roomNo, setRoomNo] = useState<string>("");
//   const [roomType, setRoomType] = useState<string>("");
//   const [capacity, setCapacity] = useState<string>("");
//   const [specialRequirements, setSpecialRequirements] = useState<string>("");
//   const [roomImageFile, setRoomImageFile] = useState<File | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [snackbar, setSnackbar] = useState<{
//     open: boolean;
//     message: string;
//     severity: "success" | "error";
//   }>({ open: false, message: "", severity: "success" });

//   const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

//   useEffect(() => {
//     if (typeof window !== "undefined") {
//       const pathSegments = window.location.pathname.split("/");
//       const editRoomIndex = pathSegments.indexOf("edit-room");
//       if (editRoomIndex > 0 && pathSegments[editRoomIndex + 1]) {
//         setResortId(pathSegments[editRoomIndex - 1]);
//         setRoomId(pathSegments[editRoomIndex + 1]);
//       } else {
//         setSnackbar({
//           open: true,
//           message: "Could not find Resort or Room ID in URL.",
//           severity: "error",
//         });
//         setLoading(false);
//       }
//     }
//   }, []);

//   useEffect(() => {
//     const fetchRoom = async () => {
//       if (!roomId || !session?.accessToken) return;
//       setLoading(true);
//       try {
//         const res = await fetch(`${API_URL}/api/room/${roomId}`, {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${session.accessToken}`,
//           },
//         });
//         if (!res.ok) {
//           const err = await res.json();
//           throw new Error(err.error || "Failed to load room");
//         }
//         const data: RoomData = await res.json();
//         setRoomNo(data.roomNo || "");
//         setRoomType(data.type || "");
//         setCapacity(String(data.capacity ?? ""));
//         setSpecialRequirements(data.specialRequirements || "");
//       } catch (err) {
//         console.error("Error fetching room:", err);
//         setSnackbar({
//           open: true,
//           message: err instanceof Error ? err.message : "Failed to load room",
//           severity: "error",
//         });
//       } finally {
//         setLoading(false);
//       }
//     };
//     if (roomId && session?.accessToken) fetchRoom();
//   }, [roomId, session?.accessToken, API_URL]);

//   const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files && e.target.files.length > 0) {
//       setRoomImageFile(e.target.files[0]);
//     }
//   };

//   const uploadRoomImage = async (): Promise<string | null> => {
//     if (!roomImageFile) return null;
//     return await uploadToS3(roomImageFile, "rooms");
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!resortId || !roomId) {
//       setSnackbar({
//         open: true,
//         message: "Resort or Room ID is missing.",
//         severity: "error",
//       });
//       return;
//     }
//     if (!roomNo.trim()) {
//       setSnackbar({
//         open: true,
//         message: "Room number is required.",
//         severity: "error",
//       });
//       return;
//     }
//     if (!capacity || parseInt(capacity, 10) < 0) {
//       setSnackbar({
//         open: true,
//         message: "Please enter a valid capacity.",
//         severity: "error",
//       });
//       return;
//     }

//     setSubmitting(true);
//     try {
//       let imageUrl: string | null = null;
//       if (roomImageFile) {
//         imageUrl = await uploadRoomImage();
//       }

//       const body: Record<string, unknown> = {
//         resortId,
//         roomNo: roomNo.trim(),
//         type: roomType.trim() || undefined,
//         capacity: parseInt(capacity, 10),
//         specialRequirements: specialRequirements.trim() || undefined,
//       };
//       if (imageUrl !== null) body.image = imageUrl;

//       const response = await fetch(`${API_URL}/api/room/update/${roomId}`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${session?.accessToken}`,
//         },
//         body: JSON.stringify(body),
//       });
//       const result = await response.json();

//       if (!response.ok) {
//         throw new Error(result.error || "Failed to update room");
//       }
//       setSnackbar({
//         open: true,
//         message: "Room updated successfully!",
//         severity: "success",
//       });
//       setTimeout(() => {
//         router.push(`/superAdmin/resort/display/${resortId}`);
//       }, 800);
//     } catch (err) {
//       console.error("Error updating room:", err);
//       setSnackbar({
//         open: true,
//         message: err instanceof Error ? err.message : "Failed to update room",
//         severity: "error",
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleCloseSnackbar = () => setSnackbar((s) => ({ ...s, open: false }));

//   if (loading) {
//     return (
//       <div
//         className="flex items-center justify-center min-h-screen bg-gray-50 p-4"
//         style={{ marginLeft: "var(--drawer-width, 0px)" }}
//       >
//         <CircularProgress />
//         <Typography variant="body1" className="ml-3 text-gray-700">
//           Loading room...
//         </Typography>
//       </div>
//     );
//   }

//   return (
//     <div
//       className="flex items-center justify-center min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8"
//       style={{
//         marginLeft: "var(--drawer-width, 0px)",
//         justifyContent: "flex-start",
//         paddingLeft: "10vw",
//       }}
//     >
//       <div className="w-full max-w-lg bg-white rounded-xl shadow-md p-6 sm:p-8 relative">
//         <button
//           onClick={() => router.push(`/superAdmin/resort/display/${resortId}`)}
//           title="Go Back"
//           style={{
//             cursor: "pointer",
//             background: "none",
//             border: "none",
//             position: "absolute",
//             top: 16,
//             left: 16,
//           }}
//         >
//           <ArrowBackIcon />
//         </button>
//         <Typography
//           variant="h5"
//           component="h2"
//           className="text-center font-semibold text-gray-800 mb-6"
//         >
//           Edit Room
//         </Typography>

//         <Box component="form" className="space-y-4" onSubmit={handleSubmit}>
//           <div>
//             <label className="text-sm font-medium text-black">Room Number</label>
//             <input
//               type="text"
//               placeholder="e.g., 101, G-05"
//               value={roomNo}
//               onChange={(e) => setRoomNo(e.target.value)}
//               className={inputClass}
//             />
//           </div>
//           <div>
//             <label className="text-sm font-medium text-black">Room Type</label>
//             <input
//               type="text"
//               placeholder="e.g., Deluxe King"
//               value={roomType}
//               onChange={(e) => setRoomType(e.target.value)}
//               className={inputClass}
//             />
//           </div>
//           <div>
//             <label className="text-sm font-medium text-black">Capacity</label>
//             <input
//               type="number"
//               placeholder="e.g., 2"
//               value={capacity}
//               onChange={(e) => setCapacity(e.target.value)}
//               className={inputClass}
//               min={0}
//             />
//           </div>
//           <div>
//             <label className="text-sm font-medium text-black">
//               Special Requirements (optional)
//             </label>
//             <input
//               type="text"
//               placeholder="e.g., Ground floor, wheelchair access"
//               value={specialRequirements}
//               onChange={(e) => setSpecialRequirements(e.target.value)}
//               className={inputClass}
//             />
//           </div>
//           <div>
//             <label className="text-sm font-medium text-black block mb-1">
//               Room Image (optional)
//             </label>
//             <Button
//               variant="outlined"
//               component="label"
//               startIcon={<CloudUploadIcon />}
//               sx={{ textTransform: "none" }}
//             >
//               Upload Image
//               <input
//                 type="file"
//                 hidden
//                 accept="image/*"
//                 onChange={handleFileChange}
//               />
//             </Button>
//             {roomImageFile && (
//               <Typography
//                 variant="body2"
//                 className="text-green-600 mt-2 flex items-center"
//               >
//                 <CheckCircleIcon fontSize="small" className="mr-1" />
//                 {roomImageFile.name}
//               </Typography>
//             )}
//           </div>

//           <Button
//             type="submit"
//             variant="contained"
//             disabled={submitting}
//             fullWidth
//             sx={{ backgroundColor: "#e91e63" }}
//           >
//             {submitting ? (
//               <CircularProgress size={24} color="inherit" />
//             ) : null}
//             <span className="ml-2">{submitting ? "Saving..." : "Save Changes"}</span>
//           </Button>
//         </Box>
//       </div>
//       <Snackbar
//         open={snackbar.open}
//         autoHideDuration={6000}
//         onClose={handleCloseSnackbar}
//         anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
//       >
//         <Alert
//           onClose={handleCloseSnackbar}
//           severity={snackbar.severity}
//           sx={{ width: "100%" }}
//         >
//           {snackbar.message}
//         </Alert>
//       </Snackbar>
//     </div>
//   );
// };

// export default withAuth(EditRoomPage);
"use client";
import React, { useState, useEffect, ChangeEvent } from "react";
import { withAuth } from "../../../../../../../components/withAuth";
import { useSession } from "next-auth/react";
import { useRouter, useParams } from "next/navigation";
import { uploadToS3 } from "@/utils/upload";
import {
  ArrowBack as ArrowBackIcon,
  CloudUpload as CloudUploadIcon,
  CheckCircle as CheckCircleIcon,
  Delete as DeleteIcon,
} from "@mui/icons-material";
import {
  Button,
  CircularProgress,
  Snackbar,
  Alert,
  Typography,
  Box,
  IconButton,
} from "@mui/material";

const inputClass =
  "w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:bg-white sm:text-base text-sm h-10";

interface RoomData {
  id: string;
  resortId: string;
  roomNo: string;
  type: string;
  capacity: number;
  image?: string;
  specialRequirements?: string;
  floorNumber?: string | null;
  buildingName?: string | null;
}

const EditRoomPage: React.FC = () => {
  const router = useRouter();
  const params = useParams(); // Using Next.js hook for params
  const { data: session } = useSession();

  // Extract IDs safely from params.
  // Assumes folder structure: /display/[id]/edit-room/[roomId]
  const resortId = params?.id as string;
  const roomId = params?.roomId as string;

  const [roomNo, setRoomNo] = useState<string>("");
  const [roomType, setRoomType] = useState<string>("");
  const [capacity, setCapacity] = useState<string>("");
  const [specialRequirements, setSpecialRequirements] = useState<string>("");
  const [floorNumber, setFloorNumber] = useState<string>("");
  const [buildingName, setBuildingName] = useState<string>("");
  const [currentImageUrl, setCurrentImageUrl] = useState<string | null>(null);
  const [roomImageFile, setRoomImageFile] = useState<File | null>(null);
  const [imageRemoved, setImageRemoved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error";
  }>({ open: false, message: "", severity: "success" });

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  // Fetch Room Data
  useEffect(() => {
    const fetchRoom = async () => {
      // Ensure we have a roomId and a session before fetching
      if (!roomId || !session?.accessToken) {
        if (!roomId && !loading) {
           // Only show error if we finished initial hydration and still have no ID
             setSnackbar({
                open: true,
                message: "Could not find Room ID in URL.",
                severity: "error",
             });
             setLoading(false);
        }
        return;
      }

      setLoading(true);
      try {
        const res = await fetch(`${API_URL}/api/room/${roomId}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.accessToken}`,
          },
        });

        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          throw new Error(err.error || `Failed to load room (${res.status})`);
        }

        const data: RoomData = await res.json();
        setRoomNo(data.roomNo || "");
        setRoomType(data.type || "");
        setCapacity(String(data.capacity ?? ""));
        setSpecialRequirements(data.specialRequirements || "");
        setFloorNumber(data.floorNumber ?? "");
        setBuildingName(data.buildingName ?? "");
        setCurrentImageUrl(data.image && data.image.trim() ? data.image : null);
      } catch (err) {
        console.error("Error fetching room:", err);
        setSnackbar({
          open: true,
          message: err instanceof Error ? err.message : "Failed to load room",
          severity: "error",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchRoom();
  }, [roomId, session?.accessToken, API_URL]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setRoomImageFile(e.target.files[0]);
      setImageRemoved(false);
    }
  };

  const removeRoomImage = () => {
    setRoomImageFile(null);
    setImageRemoved(true);
  };

  const uploadRoomImage = async (): Promise<string | null> => {
    if (!roomImageFile) return null;
    return await uploadToS3(roomImageFile, "rooms");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!resortId || !roomId) {
      setSnackbar({
        open: true,
        message: "Resort or Room ID is missing.",
        severity: "error",
      });
      return;
    }
    
    if (!roomNo.trim()) {
      setSnackbar({
        open: true,
        message: "Room number is required.",
        severity: "error",
      });
      return;
    }
    
    if (!capacity || parseInt(capacity, 10) < 0) {
      setSnackbar({
        open: true,
        message: "Please enter a valid capacity.",
        severity: "error",
      });
      return;
    }

    setSubmitting(true);
    try {
      let imageUrl: string | null = null;
      if (roomImageFile) {
        imageUrl = await uploadRoomImage();
      } else if (!imageRemoved && currentImageUrl) {
        imageUrl = currentImageUrl;
      } else if (imageRemoved) {
        imageUrl = "";
      }

      const body: Record<string, unknown> = {
        resortId,
        roomNo: roomNo.trim(),
        type: roomType.trim() || undefined,
        capacity: parseInt(capacity, 10),
        specialRequirements: specialRequirements.trim() || undefined,
        floorNumber: floorNumber.trim() || undefined,
        buildingName: buildingName.trim() || undefined,
      };
      if (imageUrl !== null) body.image = imageUrl;

      const response = await fetch(`${API_URL}/api/room/update/${roomId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session?.accessToken}`,
        },
        body: JSON.stringify(body),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to update room");
      }

      setSnackbar({
        open: true,
        message: "Room updated successfully!",
        severity: "success",
      });

      setTimeout(() => {
        router.push(`/superAdmin/resort/display/${resortId}`);
      }, 800);
    } catch (err) {
      console.error("Error updating room:", err);
      setSnackbar({
        open: true,
        message: err instanceof Error ? err.message : "Failed to update room",
        severity: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCloseSnackbar = () => setSnackbar((s) => ({ ...s, open: false }));

  if (loading) {
    return (
      <div
        className="flex items-center justify-center min-h-screen bg-gray-50 p-4"
        style={{ marginLeft: "var(--drawer-width, 0px)" }}
      >
        <CircularProgress />
        <Typography variant="body1" className="ml-3 text-gray-700">
          Loading room...
        </Typography>
      </div>
    );
  }

  return (
    <div
      className="flex items-center justify-center min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8"
      style={{
        marginLeft: "var(--drawer-width, 0px)",
        justifyContent: "flex-start",
        paddingLeft: "10vw",
      }}
    >
      <div className="w-full max-w-lg bg-white rounded-xl shadow-md p-6 sm:p-8 relative">
        <button
          onClick={() => router.push(`/superAdmin/resort/display/${resortId}`)}
          title="Go Back"
          style={{
            cursor: "pointer",
            background: "none",
            border: "none",
            position: "absolute",
            top: 16,
            left: 16,
          }}
        >
          <ArrowBackIcon />
        </button>
        <Typography
          variant="h5"
          component="h2"
          className="text-center font-semibold text-gray-800 mb-6"
        >
          Edit Room
        </Typography>

        <Box component="form" className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="text-sm font-medium text-black">Room Number</label>
            <input
              type="text"
              placeholder="e.g., 101, G-05"
              value={roomNo}
              onChange={(e) => setRoomNo(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-black">Room Type</label>
            <input
              type="text"
              placeholder="e.g., Deluxe King"
              value={roomType}
              onChange={(e) => setRoomType(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-black">Capacity</label>
            <input
              type="number"
              placeholder="e.g., 2"
              value={capacity}
              onChange={(e) => setCapacity(e.target.value)}
              className={inputClass}
              min={0}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-black">Floor Number (optional)</label>
            <input
              type="text"
              placeholder="e.g., 1, G, B1"
              value={floorNumber}
              onChange={(e) => setFloorNumber(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-black">Building Name (optional)</label>
            <input
              type="text"
              placeholder="e.g., North Wing, Tower A"
              value={buildingName}
              onChange={(e) => setBuildingName(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-black">
              Special Requirements (optional)
            </label>
            <input
              type="text"
              placeholder="e.g., Ground floor, wheelchair access"
              value={specialRequirements}
              onChange={(e) => setSpecialRequirements(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-black block mb-1">
              Room Image (optional)
            </label>
            {(currentImageUrl && !imageRemoved) || roomImageFile ? (
              <div className="relative inline-block mb-2">
                <img
                  src={roomImageFile ? URL.createObjectURL(roomImageFile) : (currentImageUrl || "")}
                  alt="Room"
                  className="rounded border object-cover"
                  style={{ maxWidth: "100%", width: 200, height: 150 }}
                  onError={(e) => { (e.target as HTMLImageElement).src = "/placeholder-image.jpg"; }}
                />
                <IconButton
                  size="small"
                  onClick={removeRoomImage}
                  sx={{
                    position: "absolute",
                    top: 4,
                    right: 4,
                    bgcolor: "rgba(255,255,255,0.9)",
                  }}
                  title="Remove image"
                >
                  <DeleteIcon fontSize="small" color="error" />
                </IconButton>
              </div>
            ) : null}
            {(!currentImageUrl || imageRemoved) && !roomImageFile && (
              <Typography variant="body2" color="textSecondary" className="mb-2">
                No image. Upload one below.
              </Typography>
            )}
            <Button
              variant="outlined"
              component="label"
              startIcon={<CloudUploadIcon />}
              sx={{ textTransform: "none" }}
            >
              {(currentImageUrl && !imageRemoved) || roomImageFile ? "Replace Image" : "Upload Image"}
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={handleFileChange}
              />
            </Button>
            {roomImageFile && (
              <Typography
                variant="body2"
                className="text-green-600 mt-2 flex items-center"
              >
                <CheckCircleIcon fontSize="small" className="mr-1" />
                {roomImageFile.name}
              </Typography>
            )}
          </div>

          <Button
            type="submit"
            variant="contained"
            disabled={submitting}
            fullWidth
            sx={{ backgroundColor: "#e91e63" }}
          >
            {submitting ? (
              <CircularProgress size={24} color="inherit" />
            ) : null}
            <span className="ml-2">{submitting ? "Saving..." : "Save Changes"}</span>
          </Button>
        </Box>
      </div>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default withAuth(EditRoomPage);