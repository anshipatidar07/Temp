// // // "use client";

// // // import React, { useState, useEffect } from "react";
// // // import { withAuth } from "../../../../../../../components/withAuth";
// // // import { useSession } from "next-auth/react";
// // // import { useRouter, useParams } from "next/navigation";
// // // import { ArrowBack as ArrowBackIcon, ZoomIn as ZoomInIcon, Close as CloseIcon, Edit as EditIcon, Hotel, People, Business, Description } from "@mui/icons-material";
// // // import { Button, CircularProgress, Typography, Box, Card, CardContent, Chip, IconButton, Modal } from "@mui/material";

// // // interface RoomData {
// // //   id: string;
// // //   resortId: string;
// // //   roomNo: string;
// // //   type: string;
// // //   capacity: number;
// // //   image?: string;
// // //   specialRequirements?: string;
// // //   floorNumber?: string | null;
// // //   buildingName?: string | null;
// // // }

// // // const ViewRoomPage: React.FC = () => {
// // //   const router = useRouter();
// // //   const params = useParams();
// // //   const { data: session } = useSession();
// // //   const resortId = params?.id as string;
// // //   const roomId = params?.roomId as string;

// // //   const [room, setRoom] = useState<RoomData | null>(null);
// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState<string | null>(null);
// // //   const [imageModalOpen, setImageModalOpen] = useState(false);

// // //   const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// // //   useEffect(() => {
// // //     const fetchRoom = async () => {
// // //       if (!roomId || !session?.accessToken) {
// // //         if (!roomId) setError("Room ID not found.");
// // //         setLoading(false);
// // //         return;
// // //       }
// // //       setLoading(true);
// // //       setError(null);
// // //       try {
// // //         const res = await fetch(`${API_URL}/api/room/${roomId}`, {
// // //           method: "GET",
// // //           headers: {
// // //             "Content-Type": "application/json",
// // //             Authorization: `Bearer ${session.accessToken}`,
// // //           },
// // //         });
// // //         if (!res.ok) {
// // //           const err = await res.json().catch(() => ({}));
// // //           throw new Error(err.error || `Failed to load room (${res.status})`);
// // //         }
// // //         const data: RoomData = await res.json();
// // //         setRoom(data);
// // //       } catch (err) {
// // //         setError(err instanceof Error ? err.message : "Failed to load room");
// // //         setRoom(null);
// // //       } finally {
// // //         setLoading(false);
// // //       }
// // //     };
// // //     fetchRoom();
// // //   }, [roomId, session?.accessToken, API_URL]);

// // //   if (loading) {
// // //     return (
// // //       <div
// // //         className="flex items-center justify-center min-h-screen bg-gray-50 p-4"
// // //         style={{ marginLeft: "var(--drawer-width, 0px)" }}
// // //       >
// // //         <CircularProgress />
// // //         <Typography variant="body1" className="ml-3 text-gray-700">
// // //           Loading room...
// // //         </Typography>
// // //       </div>
// // //     );
// // //   }

// // //   if (error || !room) {
// // //     return (
// // //       <div
// // //         className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4"
// // //         style={{ marginLeft: "var(--drawer-width, 0px)" }}
// // //       >
// // //         <Typography color="error">{error || "Room not found."}</Typography>
// // //         <Button onClick={() => router.push(`/superAdmin/resort/display/${resortId}`)} sx={{ mt: 2 }}>
// // //           Back to Resort
// // //         </Button>
// // //       </div>
// // //     );
// // //   }

// // //   return (
// // //     <Box
// // //       sx={{
// // //         minHeight: "100vh",
// // //         backgroundColor: "#f5f5f5",
// // //         padding: { xs: 1.5, sm: 2 },
// // //         marginLeft: "var(--drawer-width, 0px)",
// // //         display: "flex",
// // //         justifyContent: "center",
// // //         alignItems: "flex-start",
// // //         pt: 2
// // //       }}
// // //     >
// // //       <Box sx={{ width: "100%", maxWidth: "640px" }}>
// // //         {/* Header Card */}
// // //         <Card sx={{ mb: 2, borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', overflow: 'hidden' }}>
// // //           <Box sx={{ position: 'relative', height: '200px', backgroundColor: '#e0e0e0' }}>
// // //             {room.image && room.image.trim() ? (
// // //               <>
// // //                 <img
// // //                   src={room.image}
// // //                   alt={`Room ${room.roomNo}`}
// // //                   onClick={() => {
// // //                     setImageModalOpen(true);
// // //                   }}
// // //                   style={{
// // //                     width: "100%",
// // //                     height: "100%",
// // //                     objectFit: "cover",
// // //                     cursor: "pointer",
// // //                     transition: "opacity 0.3s ease"
// // //                   }}
// // //                   onError={(e) => { (e.target as HTMLImageElement).src = "/placeholder-image.jpg"; }}
// // //                   onMouseOver={(e) => {
// // //                     e.currentTarget.style.opacity = "0.9";
// // //                   }}
// // //                   onMouseOut={(e) => {
// // //                     e.currentTarget.style.opacity = "1";
// // //                   }}
// // //                 />
// // //                 <Box
// // //                   sx={{
// // //                     position: 'absolute',
// // //                     top: 8,
// // //                     right: 8,
// // //                     backgroundColor: 'rgba(255,255,255,0.9)',
// // //                     borderRadius: '50%',
// // //                     padding: 0.5,
// // //                     cursor: 'pointer',
// // //                     '&:hover': {
// // //                       backgroundColor: 'rgba(255,255,255,1)'
// // //                     }
// // //                   }}
// // //                   onClick={() => setImageModalOpen(true)}
// // //                 >
// // //                   <ZoomInIcon sx={{ fontSize: 20 }} color="primary" />
// // //                 </Box>
// // //               </>
// // //             ) : (
// // //               <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
// // //                 <Hotel sx={{ fontSize: 48, color: '#ccc' }} />
// // //               </Box>
// // //             )}
// // //             <IconButton
// // //               size="small"
// // //               onClick={() => router.push(`/superAdmin/resort/display/${resortId}`)}
// // //               sx={{
// // //                 position: 'absolute',
// // //                 top: 8,
// // //                 left: 8,
// // //                 backgroundColor: 'rgba(255,255,255,0.9)',
// // //                 '&:hover': {
// // //                   backgroundColor: 'rgba(255,255,255,1)'
// // //                 }
// // //               }}
// // //             >
// // //               <ArrowBackIcon fontSize="small" />
// // //             </IconButton>
// // //           </Box>
// // //           <CardContent sx={{ p: 2 }}>
// // //             <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 0 }}>
// // //               <Typography variant="h6" sx={{ fontWeight: 600, color: '#333', fontSize: '1.1rem' }}>
// // //                 Room {room.roomNo || "—"}
// // //               </Typography>
// // //               {room.type && (
// // //                 <Chip
// // //                   label={room.type}
// // //                   size="small"
// // //                   sx={{
// // //                     backgroundColor: '#e3f2fd',
// // //                     color: '#1976d2',
// // //                     fontWeight: 500,
// // //                     fontSize: '0.75rem',
// // //                     height: '24px'
// // //                   }}
// // //                 />
// // //               )}
// // //             </Box>
// // //           </CardContent>
// // //         </Card>

// // //         {/* Details Cards */}
// // //         <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2, mb: 2 }}>
// // //           {/* Capacity Card */}
// // //           <Card sx={{ borderRadius: '12px', boxShadow: '0 2px 6px rgba(0,0,0,0.08)' }}>
// // //             <CardContent sx={{ p: 2 }}>
// // //               <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
// // //                 <People sx={{ fontSize: 18 }} color="primary" />
// // //                 <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#1976d2', fontSize: '0.8rem' }}>Capacity</Typography>
// // //               </Box>
// // //               <Typography variant="h5" sx={{ color: '#e91e63', fontWeight: 700, fontSize: '1.5rem' }}>
// // //                 {room.capacity ?? "—"}
// // //               </Typography>
// // //               <Typography variant="caption" sx={{ color: '#666' }}>guests</Typography>
// // //             </CardContent>
// // //           </Card>

// // //           {/* Location Card */}
// // //           {(room.floorNumber ?? room.buildingName) && (
// // //             <Card sx={{ borderRadius: '12px', boxShadow: '0 2px 6px rgba(0,0,0,0.08)' }}>
// // //               <CardContent sx={{ p: 2 }}>
// // //                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
// // //                   <Business sx={{ fontSize: 18 }} color="primary" />
// // //                   <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#1976d2', fontSize: '0.8rem' }}>Location</Typography>
// // //                 </Box>
// // //                 {room.buildingName && (
// // //                   <Typography variant="body2" sx={{ color: '#555', mb: 0.5, fontWeight: 500, fontSize: '0.875rem' }}>
// // //                     {room.buildingName}
// // //                   </Typography>
// // //                 )}
// // //                 {room.floorNumber && (
// // //                   <Typography variant="caption" sx={{ color: '#666' }}>
// // //                     Floor: {room.floorNumber}
// // //                   </Typography>
// // //                 )}
// // //               </CardContent>
// // //             </Card>
// // //           )}
// // //         </Box>

// // //         {/* Special Requirements Card */}
// // //         {room.specialRequirements && (
// // //           <Card sx={{ mb: 2, borderRadius: '12px', boxShadow: '0 2px 6px rgba(0,0,0,0.08)' }}>
// // //             <CardContent sx={{ p: 2 }}>
// // //               <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
// // //                 <Description sx={{ fontSize: 18 }} color="primary" />
// // //                 <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#1976d2', fontSize: '0.8rem' }}>Special Requirements</Typography>
// // //               </Box>
// // //               <Typography variant="body2" sx={{ color: '#555', lineHeight: 1.6, fontSize: '0.875rem' }}>
// // //                 {room.specialRequirements}
// // //               </Typography>
// // //             </CardContent>
// // //           </Card>
// // //         )}

// // //         {/* Action Button */}
// // //         <Button
// // //           variant="contained"
// // //           fullWidth
// // //           size="small"
// // //           startIcon={<EditIcon sx={{ fontSize: 18 }} />}
// // //           onClick={() => router.push(`/superAdmin/resort/display/${resortId}/edit-room/${room.id}`)}
// // //           sx={{
// // //             textTransform: "none",
// // //             backgroundColor: '#e91e63',
// // //             '&:hover': { backgroundColor: '#c2185b' },
// // //             borderRadius: '8px',
// // //             py: 1,
// // //             fontSize: '0.875rem',
// // //             fontWeight: 600,
// // //             boxShadow: '0 2px 8px rgba(233, 30, 99, 0.25)'
// // //           }}
// // //         >
// // //           Edit Room
// // //         </Button>
// // //       </Box>

// // //       {/* Image Lightbox Modal */}
// // //       <Modal
// // //         open={imageModalOpen}
// // //         onClose={() => setImageModalOpen(false)}
// // //         sx={{
// // //           display: 'flex',
// // //           alignItems: 'center',
// // //           justifyContent: 'center',
// // //           backgroundColor: 'rgba(0,0,0,0.9)'
// // //         }}
// // //       >
// // //         <Box
// // //           sx={{
// // //             position: 'relative',
// // //             maxWidth: '90vw',
// // //             maxHeight: '90vh',
// // //             outline: 'none'
// // //           }}
// // //         >
// // //           <IconButton
// // //             onClick={() => setImageModalOpen(false)}
// // //             sx={{
// // //               position: 'absolute',
// // //               top: -50,
// // //               right: 0,
// // //               color: 'white',
// // //               backgroundColor: 'rgba(255,255,255,0.2)',
// // //               '&:hover': {
// // //                 backgroundColor: 'rgba(255,255,255,0.3)'
// // //               }
// // //             }}
// // //           >
// // //             <CloseIcon />
// // //           </IconButton>
// // //           {room.image && (
// // //             <img
// // //               src={room.image}
// // //               alt="Full size"
// // //               style={{
// // //                 maxWidth: '100%',
// // //                 maxHeight: '90vh',
// // //                 objectFit: 'contain',
// // //                 borderRadius: '8px'
// // //               }}
// // //               onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder-image.jpg'; }}
// // //             />
// // //           )}
// // //         </Box>
// // //       </Modal>
// // //     </Box>
// // //   );
// // // };

// // // export default withAuth(ViewRoomPage);

// // "use client";

// // import React, { useState, useEffect } from "react";
// // import { withAuth } from "../../../../../../../components/withAuth";
// // import { useSession } from "next-auth/react";
// // import { useRouter, useParams } from "next/navigation";
// // import { ArrowBack as ArrowBackIcon, ZoomIn as ZoomInIcon, Close as CloseIcon, Edit as EditIcon, Hotel, People, Business, Description } from "@mui/icons-material";
// // import { Button, CircularProgress, Typography, Box, Card, CardContent, Chip, IconButton, Modal } from "@mui/material";

// // interface RoomData {
// //   id: string;
// //   resortId: string;
// //   roomNo: string;
// //   type: string;
// //   capacity: number;
// //   image?: string;
// //   specialRequirements?: string;
// //   floorNumber?: string | null;
// //   buildingName?: string | null;
// // }

// // const ViewRoomPage: React.FC = () => {
// //   const router = useRouter();
// //   const params = useParams();
// //   const { data: session } = useSession();
// //   const resortId = params?.id as string;
// //   const roomId = params?.roomId as string;

// //   const [room, setRoom] = useState<RoomData | null>(null);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState<string | null>(null);
// //   const [imageModalOpen, setImageModalOpen] = useState(false);

// //   const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// //   useEffect(() => {
// //     const fetchRoom = async () => {
// //       if (!roomId || !session?.accessToken) {
// //         if (!roomId) setError("Room ID not found.");
// //         setLoading(false);
// //         return;
// //       }
// //       setLoading(true);
// //       setError(null);
// //       try {
// //         const res = await fetch(`${API_URL}/api/room/${roomId}`, {
// //           method: "GET",
// //           headers: {
// //             "Content-Type": "application/json",
// //             Authorization: `Bearer ${session.accessToken}`,
// //           },
// //         });
// //         if (!res.ok) {
// //           const err = await res.json().catch(() => ({}));
// //           throw new Error(err.error || `Failed to load room (${res.status})`);
// //         }
// //         const data: RoomData = await res.json();
// //         setRoom(data);
// //       } catch (err) {
// //         setError(err instanceof Error ? err.message : "Failed to load room");
// //         setRoom(null);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };
// //     fetchRoom();
// //   }, [roomId, session?.accessToken, API_URL]);

// //   if (loading) {
// //     return (
// //       <div
// //         className="flex items-center justify-center min-h-screen bg-gray-50 p-4"
// //         style={{ marginLeft: "var(--drawer-width, 0px)" }}
// //       >
// //         <CircularProgress />
// //         <Typography variant="body1" className="ml-3 text-gray-700">
// //           Loading room...
// //         </Typography>
// //       </div>
// //     );
// //   }

// //   if (error || !room) {
// //     return (
// //       <div
// //         className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4"
// //         style={{ marginLeft: "var(--drawer-width, 0px)" }}
// //       >
// //         <Typography color="error">{error || "Room not found."}</Typography>
// //         <Button onClick={() => router.push(`/superAdmin/resort/display/${resortId}`)} sx={{ mt: 2 }}>
// //           Back to Resort
// //         </Button>
// //       </div>
// //     );
// //   }

// //   return (
// //     <Box
// //       sx={{
// //         minHeight: "100vh",
// //         backgroundColor: "#f5f5f5",
// //         padding: { xs: 1.5, sm: 2 },
// //         marginLeft: "var(--drawer-width, 0px)",
// //         display: "flex",
// //         justifyContent: "center",
// //         alignItems: "center", // Changed from 'flex-start' to 'center'
// //       }}
// //     >
// //       <Box sx={{ width: "100%", maxWidth: "640px" }}>
// //         {/* Header Card */}
// //         <Card sx={{ mb: 2, borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', overflow: 'hidden' }}>
// //           <Box sx={{ position: 'relative', height: '200px', backgroundColor: '#e0e0e0' }}>
// //             {room.image && room.image.trim() ? (
// //               <>
// //                 <img
// //                   src={room.image}
// //                   alt={`Room ${room.roomNo}`}
// //                   onClick={() => {
// //                     setImageModalOpen(true);
// //                   }}
// //                   style={{
// //                     width: "100%",
// //                     height: "100%",
// //                     objectFit: "cover",
// //                     cursor: "pointer",
// //                     transition: "opacity 0.3s ease"
// //                   }}
// //                   onError={(e) => { (e.target as HTMLImageElement).src = "/placeholder-image.jpg"; }}
// //                   onMouseOver={(e) => {
// //                     e.currentTarget.style.opacity = "0.9";
// //                   }}
// //                   onMouseOut={(e) => {
// //                     e.currentTarget.style.opacity = "1";
// //                   }}
// //                 />
// //                 <Box
// //                   sx={{
// //                     position: 'absolute',
// //                     top: 8,
// //                     right: 8,
// //                     backgroundColor: 'rgba(255,255,255,0.9)',
// //                     borderRadius: '50%',
// //                     padding: 0.5,
// //                     cursor: 'pointer',
// //                     '&:hover': {
// //                       backgroundColor: 'rgba(255,255,255,1)'
// //                     }
// //                   }}
// //                   onClick={() => setImageModalOpen(true)}
// //                 >
// //                   <ZoomInIcon sx={{ fontSize: 20 }} color="primary" />
// //                 </Box>
// //               </>
// //             ) : (
// //               <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
// //                 <Hotel sx={{ fontSize: 48, color: '#ccc' }} />
// //               </Box>
// //             )}
// //             <IconButton
// //               size="small"
// //               onClick={() => router.push(`/superAdmin/resort/display/${resortId}`)}
// //               sx={{
// //                 position: 'absolute',
// //                 top: 8,
// //                 left: 8,
// //                 backgroundColor: 'rgba(255,255,255,0.9)',
// //                 '&:hover': {
// //                   backgroundColor: 'rgba(255,255,255,1)'
// //                 }
// //               }}
// //             >
// //               <ArrowBackIcon fontSize="small" />
// //             </IconButton>
// //           </Box>
// //           <CardContent sx={{ p: 2 }}>
// //             <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 0 }}>
// //               <Typography variant="h6" sx={{ fontWeight: 600, color: '#333', fontSize: '1.1rem' }}>
// //                 Room {room.roomNo || "—"}
// //               </Typography>
// //               {room.type && (
// //                 <Chip
// //                   label={room.type}
// //                   size="small"
// //                   sx={{
// //                     backgroundColor: '#e3f2fd',
// //                     color: '#1976d2',
// //                     fontWeight: 500,
// //                     fontSize: '0.75rem',
// //                     height: '24px'
// //                   }}
// //                 />
// //               )}
// //             </Box>
// //           </CardContent>
// //         </Card>

// //         {/* Details Cards */}
// //         <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2, mb: 2 }}>
// //           {/* Capacity Card */}
// //           <Card sx={{ borderRadius: '12px', boxShadow: '0 2px 6px rgba(0,0,0,0.08)' }}>
// //             <CardContent sx={{ p: 2 }}>
// //               <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
// //                 <People sx={{ fontSize: 18 }} color="primary" />
// //                 <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#1976d2', fontSize: '0.8rem' }}>Capacity</Typography>
// //               </Box>
// //               <Typography variant="h5" sx={{ color: '#e91e63', fontWeight: 700, fontSize: '1.5rem' }}>
// //                 {room.capacity ?? "—"}
// //               </Typography>
// //               <Typography variant="caption" sx={{ color: '#666' }}>guests</Typography>
// //             </CardContent>
// //           </Card>

// //           {/* Location Card */}
// //           {(room.floorNumber ?? room.buildingName) && (
// //             <Card sx={{ borderRadius: '12px', boxShadow: '0 2px 6px rgba(0,0,0,0.08)' }}>
// //               <CardContent sx={{ p: 2 }}>
// //                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
// //                   <Business sx={{ fontSize: 18 }} color="primary" />
// //                   <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#1976d2', fontSize: '0.8rem' }}>Location</Typography>
// //                 </Box>
// //                 {room.buildingName && (
// //                   <Typography variant="body2" sx={{ color: '#555', mb: 0.5, fontWeight: 500, fontSize: '0.875rem' }}>
// //                     {room.buildingName}
// //                   </Typography>
// //                 )}
// //                 {room.floorNumber && (
// //                   <Typography variant="caption" sx={{ color: '#666' }}>
// //                     Floor: {room.floorNumber}
// //                   </Typography>
// //                 )}
// //               </CardContent>
// //             </Card>
// //           )}
// //         </Box>

// //         {/* Special Requirements Card */}
// //         {room.specialRequirements && (
// //           <Card sx={{ mb: 2, borderRadius: '12px', boxShadow: '0 2px 6px rgba(0,0,0,0.08)' }}>
// //             <CardContent sx={{ p: 2 }}>
// //               <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
// //                 <Description sx={{ fontSize: 18 }} color="primary" />
// //                 <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#1976d2', fontSize: '0.8rem' }}>Special Requirements</Typography>
// //               </Box>
// //               <Typography variant="body2" sx={{ color: '#555', lineHeight: 1.6, fontSize: '0.875rem' }}>
// //                 {room.specialRequirements}
// //               </Typography>
// //             </CardContent>
// //           </Card>
// //         )}

// //         {/* Action Button */}
// //         <Button
// //           variant="contained"
// //           fullWidth
// //           size="small"
// //           startIcon={<EditIcon sx={{ fontSize: 18 }} />}
// //           onClick={() => router.push(`/superAdmin/resort/display/${resortId}/edit-room/${room.id}`)}
// //           sx={{
// //             textTransform: "none",
// //             backgroundColor: '#e91e63',
// //             '&:hover': { backgroundColor: '#c2185b' },
// //             borderRadius: '8px',
// //             py: 1,
// //             fontSize: '0.875rem',
// //             fontWeight: 600,
// //             boxShadow: '0 2px 8px rgba(233, 30, 99, 0.25)'
// //           }}
// //         >
// //           Edit Room
// //         </Button>
// //       </Box>

// //       {/* Image Lightbox Modal */}
// //       <Modal
// //         open={imageModalOpen}
// //         onClose={() => setImageModalOpen(false)}
// //         sx={{
// //           display: 'flex',
// //           alignItems: 'center',
// //           justifyContent: 'center',
// //           backgroundColor: 'rgba(0,0,0,0.9)'
// //         }}
// //       >
// //         <Box
// //           sx={{
// //             position: 'relative',
// //             maxWidth: '90vw',
// //             maxHeight: '90vh',
// //             outline: 'none'
// //           }}
// //         >
// //           <IconButton
// //             onClick={() => setImageModalOpen(false)}
// //             sx={{
// //               position: 'absolute',
// //               top: -50,
// //               right: 0,
// //               color: 'white',
// //               backgroundColor: 'rgba(255,255,255,0.2)',
// //               '&:hover': {
// //                 backgroundColor: 'rgba(255,255,255,0.3)'
// //               }
// //             }}
// //           >
// //             <CloseIcon />
// //           </IconButton>
// //           {room.image && (
// //             <img
// //               src={room.image}
// //               alt="Full size"
// //               style={{
// //                 maxWidth: '100%',
// //                 maxHeight: '90vh',
// //                 objectFit: 'contain',
// //                 borderRadius: '8px'
// //               }}
// //               onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder-image.jpg'; }}
// //             />
// //           )}
// //         </Box>
// //       </Modal>
// //     </Box>
// //   );
// // };

// // export default withAuth(ViewRoomPage);
// "use client";

// import React, { useState, useEffect } from "react";
// import { withAuth } from "../../../../../../../components/withAuth";
// import { useSession } from "next-auth/react";
// import { useRouter, useParams } from "next/navigation";
// import { ArrowBack as ArrowBackIcon, ZoomIn as ZoomInIcon, Close as CloseIcon, Edit as EditIcon, Hotel, People, Business, Description } from "@mui/icons-material";
// import { Button, CircularProgress, Typography, Box, Card, CardContent, Chip, IconButton, Modal } from "@mui/material";

// interface RoomData {
//   id: string;
//   resortId: string;
//   roomNo: string;
//   type: string;
//   capacity: number;
//   image?: string;
//   specialRequirements?: string;
//   floorNumber?: string | null;
//   buildingName?: string | null;
// }

// const ViewRoomPage: React.FC = () => {
//   const router = useRouter();
//   const params = useParams();
//   const { data: session } = useSession();
//   const resortId = params?.id as string;
//   const roomId = params?.roomId as string;

//   const [room, setRoom] = useState<RoomData | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [imageModalOpen, setImageModalOpen] = useState(false);

//   const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

//   useEffect(() => {
//     const fetchRoom = async () => {
//       if (!roomId || !session?.accessToken) {
//         if (!roomId) setError("Room ID not found.");
//         setLoading(false);
//         return;
//       }
//       setLoading(true);
//       setError(null);
//       try {
//         const res = await fetch(`${API_URL}/api/room/${roomId}`, {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${session.accessToken}`,
//           },
//         });
//         if (!res.ok) {
//           const err = await res.json().catch(() => ({}));
//           throw new Error(err.error || `Failed to load room (${res.status})`);
//         }
//         const data: RoomData = await res.json();
//         setRoom(data);
//       } catch (err) {
//         setError(err instanceof Error ? err.message : "Failed to load room");
//         setRoom(null);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchRoom();
//   }, [roomId, session?.accessToken, API_URL]);

//   // Loading State - Centered Fix
//   if (loading) {
//     return (
//       <div
//         className="flex items-center justify-center min-h-screen bg-gray-50 p-4"
//         style={{ 
//           marginLeft: "var(--drawer-width, 0px)",
//           width: "calc(100% - var(--drawer-width, 0px))" // Fix: prevent overflow/offset
//         }}
//       >
//         <CircularProgress />
//         <Typography variant="body1" className="ml-3 text-gray-700">
//           Loading room...
//         </Typography>
//       </div>
//     );
//   }

//   // Error State - Centered Fix
//   if (error || !room) {
//     return (
//       <div
//         className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4"
//         style={{ 
//           marginLeft: "var(--drawer-width, 0px)",
//           width: "calc(100% - var(--drawer-width, 0px))" // Fix: prevent overflow/offset
//         }}
//       >
//         <Typography color="error">{error || "Room not found."}</Typography>
//         <Button onClick={() => router.push(`/superAdmin/resort/display/${resortId}`)} sx={{ mt: 2 }}>
//           Back to Resort
//         </Button>
//       </div>
//     );
//   }

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         backgroundColor: "#f5f5f5",
//         padding: { xs: 1.5, sm: 2 },
//         // Fix: Use correct width calculation so center point is accurate
//         marginLeft: "var(--drawer-width, 0px)",
//         width: "calc(100% - var(--drawer-width, 0px))", 
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center", 
//       }}
//     >
//       <Box sx={{ width: "100%", maxWidth: "640px" }}>
//         {/* Header Card */}
//         <Card sx={{ mb: 2, borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', overflow: 'hidden' }}>
//           <Box sx={{ position: 'relative', height: '200px', backgroundColor: '#e0e0e0' }}>
//             {room.image && room.image.trim() ? (
//               <>
//                 <img
//                   src={room.image}
//                   alt={`Room ${room.roomNo}`}
//                   onClick={() => {
//                     setImageModalOpen(true);
//                   }}
//                   style={{
//                     width: "100%",
//                     height: "100%",
//                     objectFit: "cover",
//                     cursor: "pointer",
//                     transition: "opacity 0.3s ease"
//                   }}
//                   onError={(e) => { (e.target as HTMLImageElement).src = "/placeholder-image.jpg"; }}
//                   onMouseOver={(e) => {
//                     e.currentTarget.style.opacity = "0.9";
//                   }}
//                   onMouseOut={(e) => {
//                     e.currentTarget.style.opacity = "1";
//                   }}
//                 />
//                 <Box
//                   sx={{
//                     position: 'absolute',
//                     top: 8,
//                     right: 8,
//                     backgroundColor: 'rgba(255,255,255,0.9)',
//                     borderRadius: '50%',
//                     padding: 0.5,
//                     cursor: 'pointer',
//                     '&:hover': {
//                       backgroundColor: 'rgba(255,255,255,1)'
//                     }
//                   }}
//                   onClick={() => setImageModalOpen(true)}
//                 >
//                   <ZoomInIcon sx={{ fontSize: 20 }} color="primary" />
//                 </Box>
//               </>
//             ) : (
//               <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
//                 <Hotel sx={{ fontSize: 48, color: '#ccc' }} />
//               </Box>
//             )}
//             <IconButton
//               size="small"
//               onClick={() => router.push(`/superAdmin/resort/display/${resortId}`)}
//               sx={{
//                 position: 'absolute',
//                 top: 8,
//                 left: 8,
//                 backgroundColor: 'rgba(255,255,255,0.9)',
//                 '&:hover': {
//                   backgroundColor: 'rgba(255,255,255,1)'
//                 }
//               }}
//             >
//               <ArrowBackIcon fontSize="small" />
//             </IconButton>
//           </Box>
//           <CardContent sx={{ p: 2 }}>
//             <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 0 }}>
//               <Typography variant="h6" sx={{ fontWeight: 600, color: '#333', fontSize: '1.1rem' }}>
//                 Room {room.roomNo || "—"}
//               </Typography>
//               {room.type && (
//                 <Chip
//                   label={room.type}
//                   size="small"
//                   sx={{
//                     backgroundColor: '#e3f2fd',
//                     color: '#1976d2',
//                     fontWeight: 500,
//                     fontSize: '0.75rem',
//                     height: '24px'
//                   }}
//                 />
//               )}
//             </Box>
//           </CardContent>
//         </Card>

//         {/* Details Cards */}
//         <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2, mb: 2 }}>
//           {/* Capacity Card */}
//           <Card sx={{ borderRadius: '12px', boxShadow: '0 2px 6px rgba(0,0,0,0.08)' }}>
//             <CardContent sx={{ p: 2 }}>
//               <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
//                 <People sx={{ fontSize: 18 }} color="primary" />
//                 <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#1976d2', fontSize: '0.8rem' }}>Capacity</Typography>
//               </Box>
//               <Typography variant="h5" sx={{ color: '#e91e63', fontWeight: 700, fontSize: '1.5rem' }}>
//                 {room.capacity ?? "—"}
//               </Typography>
//               <Typography variant="caption" sx={{ color: '#666' }}>guests</Typography>
//             </CardContent>
//           </Card>

//           {/* Location Card */}
//           {(room.floorNumber ?? room.buildingName) && (
//             <Card sx={{ borderRadius: '12px', boxShadow: '0 2px 6px rgba(0,0,0,0.08)' }}>
//               <CardContent sx={{ p: 2 }}>
//                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
//                   <Business sx={{ fontSize: 18 }} color="primary" />
//                   <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#1976d2', fontSize: '0.8rem' }}>Location</Typography>
//                 </Box>
//                 {room.buildingName && (
//                   <Typography variant="body2" sx={{ color: '#555', mb: 0.5, fontWeight: 500, fontSize: '0.875rem' }}>
//                     {room.buildingName}
//                   </Typography>
//                 )}
//                 {room.floorNumber && (
//                   <Typography variant="caption" sx={{ color: '#666' }}>
//                     Floor: {room.floorNumber}
//                   </Typography>
//                 )}
//               </CardContent>
//             </Card>
//           )}
//         </Box>

//         {/* Special Requirements Card */}
//         {room.specialRequirements && (
//           <Card sx={{ mb: 2, borderRadius: '12px', boxShadow: '0 2px 6px rgba(0,0,0,0.08)' }}>
//             <CardContent sx={{ p: 2 }}>
//               <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
//                 <Description sx={{ fontSize: 18 }} color="primary" />
//                 <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#1976d2', fontSize: '0.8rem' }}>Special Requirements</Typography>
//               </Box>
//               <Typography variant="body2" sx={{ color: '#555', lineHeight: 1.6, fontSize: '0.875rem' }}>
//                 {room.specialRequirements}
//               </Typography>
//             </CardContent>
//           </Card>
//         )}

//         {/* Action Button */}
//         <Button
//           variant="contained"
//           fullWidth
//           size="small"
//           startIcon={<EditIcon sx={{ fontSize: 18 }} />}
//           onClick={() => router.push(`/superAdmin/resort/display/${resortId}/edit-room/${room.id}`)}
//           sx={{
//             textTransform: "none",
//             backgroundColor: '#e91e63',
//             '&:hover': { backgroundColor: '#c2185b' },
//             borderRadius: '8px',
//             py: 1,
//             fontSize: '0.875rem',
//             fontWeight: 600,
//             boxShadow: '0 2px 8px rgba(233, 30, 99, 0.25)'
//           }}
//         >
//           Edit Room
//         </Button>
//       </Box>

//       {/* Image Lightbox Modal */}
//       <Modal
//         open={imageModalOpen}
//         onClose={() => setImageModalOpen(false)}
//         sx={{
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           backgroundColor: 'rgba(0,0,0,0.9)'
//         }}
//       >
//         <Box
//           sx={{
//             position: 'relative',
//             maxWidth: '90vw',
//             maxHeight: '90vh',
//             outline: 'none'
//           }}
//         >
//           <IconButton
//             onClick={() => setImageModalOpen(false)}
//             sx={{
//               position: 'absolute',
//               top: -50,
//               right: 0,
//               color: 'white',
//               backgroundColor: 'rgba(255,255,255,0.2)',
//               '&:hover': {
//                 backgroundColor: 'rgba(255,255,255,0.3)'
//               }
//             }}
//           >
//             <CloseIcon />
//           </IconButton>
//           {room.image && (
//             <img
//               src={room.image}
//               alt="Full size"
//               style={{
//                 maxWidth: '100%',
//                 maxHeight: '90vh',
//                 objectFit: 'contain',
//                 borderRadius: '8px'
//               }}
//               onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder-image.jpg'; }}
//             />
//           )}
//         </Box>
//       </Modal>
//     </Box>
//   );
// };

// export default withAuth(ViewRoomPage);
"use client";

import React, { useState, useEffect } from "react";
import { withAuth } from "../../../../../../../components/withAuth";
import { useSession } from "next-auth/react";
import { useRouter, useParams } from "next/navigation";
import { ArrowBack as ArrowBackIcon, ZoomIn as ZoomInIcon, Close as CloseIcon, Edit as EditIcon, Hotel, People, Business, Description } from "@mui/icons-material";
import { Button, CircularProgress, Typography, Box, Card, CardContent, Chip, IconButton, Modal } from "@mui/material";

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

const ViewRoomPage: React.FC = () => {
  const router = useRouter();
  const params = useParams();
  const { data: session } = useSession();
  const resortId = params?.id as string;
  const roomId = params?.roomId as string;

  const [room, setRoom] = useState<RoomData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [imageModalOpen, setImageModalOpen] = useState(false);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  useEffect(() => {
    const fetchRoom = async () => {
      if (!roomId || !session?.accessToken) {
        if (!roomId) setError("Room ID not found.");
        setLoading(false);
        return;
      }
      setLoading(true);
      setError(null);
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
        setRoom(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load room");
        setRoom(null);
      } finally {
        setLoading(false);
      }
    };
    fetchRoom();
  }, [roomId, session?.accessToken, API_URL]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
        <CircularProgress />
        <Typography variant="body1" className="ml-3 text-gray-700">
          Loading room...
        </Typography>
      </div>
    );
  }

  if (error || !room) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
        <Typography color="error">{error || "Room not found."}</Typography>
        <Button onClick={() => router.push(`/superAdmin/resort/display/${resortId}`)} sx={{ mt: 2 }}>
          Back to Resort
        </Button>
      </div>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
        padding: { xs: 1.5, sm: 2 },
        // Removed marginLeft and calculation. 
        // This will now center purely based on the viewport.
        width: "100%", 
        display: "flex",
        justifyContent: "center",
        alignItems: "center", 
      }}
    >
      <Box sx={{ width: "100%", maxWidth: "640px" }}>
        {/* Header Card */}
        <Card sx={{ mb: 2, borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', overflow: 'hidden' }}>
          <Box sx={{ position: 'relative', height: '200px', backgroundColor: '#e0e0e0' }}>
            {room.image && room.image.trim() ? (
              <>
                <img
                  src={room.image}
                  alt={`Room ${room.roomNo}`}
                  onClick={() => {
                    setImageModalOpen(true);
                  }}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    cursor: "pointer",
                    transition: "opacity 0.3s ease"
                  }}
                  onError={(e) => { (e.target as HTMLImageElement).src = "/placeholder-image.jpg"; }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.opacity = "0.9";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.opacity = "1";
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    top: 8,
                    right: 8,
                    backgroundColor: 'rgba(255,255,255,0.9)',
                    borderRadius: '50%',
                    padding: 0.5,
                    cursor: 'pointer',
                    '&:hover': {
                      backgroundColor: 'rgba(255,255,255,1)'
                    }
                  }}
                  onClick={() => setImageModalOpen(true)}
                >
                  <ZoomInIcon sx={{ fontSize: 20 }} color="primary" />
                </Box>
              </>
            ) : (
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <Hotel sx={{ fontSize: 48, color: '#ccc' }} />
              </Box>
            )}
            <IconButton
              size="small"
              onClick={() => router.push(`/superAdmin/resort/display/${resortId}`)}
              sx={{
                position: 'absolute',
                top: 8,
                left: 8,
                backgroundColor: 'rgba(255,255,255,0.9)',
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,1)'
                }
              }}
            >
              <ArrowBackIcon fontSize="small" />
            </IconButton>
          </Box>
          <CardContent sx={{ p: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 0 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#333', fontSize: '1.1rem' }}>
                Room {room.roomNo || "—"}
              </Typography>
              {room.type && (
                <Chip
                  label={room.type}
                  size="small"
                  sx={{
                    backgroundColor: '#e3f2fd',
                    color: '#1976d2',
                    fontWeight: 500,
                    fontSize: '0.75rem',
                    height: '24px'
                  }}
                />
              )}
            </Box>
          </CardContent>
        </Card>

        {/* Details Cards */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2, mb: 2 }}>
          {/* Capacity Card */}
          <Card sx={{ borderRadius: '12px', boxShadow: '0 2px 6px rgba(0,0,0,0.08)' }}>
            <CardContent sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
                <People sx={{ fontSize: 18 }} color="primary" />
                <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#1976d2', fontSize: '0.8rem' }}>Capacity</Typography>
              </Box>
              <Typography variant="h5" sx={{ color: '#e91e63', fontWeight: 700, fontSize: '1.5rem' }}>
                {room.capacity ?? "—"}
              </Typography>
              <Typography variant="caption" sx={{ color: '#666' }}>guests</Typography>
            </CardContent>
          </Card>

          {/* Location Card */}
          {(room.floorNumber ?? room.buildingName) && (
            <Card sx={{ borderRadius: '12px', boxShadow: '0 2px 6px rgba(0,0,0,0.08)' }}>
              <CardContent sx={{ p: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
                  <Business sx={{ fontSize: 18 }} color="primary" />
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#1976d2', fontSize: '0.8rem' }}>Location</Typography>
                </Box>
                {room.buildingName && (
                  <Typography variant="body2" sx={{ color: '#555', mb: 0.5, fontWeight: 500, fontSize: '0.875rem' }}>
                    {room.buildingName}
                  </Typography>
                )}
                {room.floorNumber && (
                  <Typography variant="caption" sx={{ color: '#666' }}>
                    Floor: {room.floorNumber}
                  </Typography>
                )}
              </CardContent>
            </Card>
          )}
        </Box>

        {/* Special Requirements Card */}
        {room.specialRequirements && (
          <Card sx={{ mb: 2, borderRadius: '12px', boxShadow: '0 2px 6px rgba(0,0,0,0.08)' }}>
            <CardContent sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
                <Description sx={{ fontSize: 18 }} color="primary" />
                <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#1976d2', fontSize: '0.8rem' }}>Special Requirements</Typography>
              </Box>
              <Typography variant="body2" sx={{ color: '#555', lineHeight: 1.6, fontSize: '0.875rem' }}>
                {room.specialRequirements}
              </Typography>
            </CardContent>
          </Card>
        )}

        {/* Action Button */}
        <Button
          variant="contained"
          fullWidth
          size="small"
          startIcon={<EditIcon sx={{ fontSize: 18 }} />}
          onClick={() => router.push(`/superAdmin/resort/display/${resortId}/edit-room/${room.id}`)}
          sx={{
            textTransform: "none",
            backgroundColor: '#e91e63',
            '&:hover': { backgroundColor: '#c2185b' },
            borderRadius: '8px',
            py: 1,
            fontSize: '0.875rem',
            fontWeight: 600,
            boxShadow: '0 2px 8px rgba(233, 30, 99, 0.25)'
          }}
        >
          Edit Room
        </Button>
      </Box>

      {/* Image Lightbox Modal */}
      <Modal
        open={imageModalOpen}
        onClose={() => setImageModalOpen(false)}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'rgba(0,0,0,0.9)'
        }}
      >
        <Box
          sx={{
            position: 'relative',
            maxWidth: '90vw',
            maxHeight: '90vh',
            outline: 'none'
          }}
        >
          <IconButton
            onClick={() => setImageModalOpen(false)}
            sx={{
              position: 'absolute',
              top: -50,
              right: 0,
              color: 'white',
              backgroundColor: 'rgba(255,255,255,0.2)',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.3)'
              }
            }}
          >
            <CloseIcon />
          </IconButton>
          {room.image && (
            <img
              src={room.image}
              alt="Full size"
              style={{
                maxWidth: '100%',
                maxHeight: '90vh',
                objectFit: 'contain',
                borderRadius: '8px'
              }}
              onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder-image.jpg'; }}
            />
          )}
        </Box>
      </Modal>
    </Box>
  );
};

export default withAuth(ViewRoomPage);