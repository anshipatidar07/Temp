// // "use client";

// // import React, { useState, useEffect, useCallback } from "react";
// // import { useRouter } from "next/navigation";
// // import { useSession } from "next-auth/react";
// // import { useSelector } from "react-redux";
// // import { RootState } from "../../lib/store";
// // import { withAuth } from "../../components/withAuth";

// // // MUI Icons
// // import SearchIcon from "@mui/icons-material/Search";
// // import AddIcon from "@mui/icons-material/Add";
// // import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
// // import VisibilityIcon from "@mui/icons-material/Visibility";
// // import EditIcon from "@mui/icons-material/Edit";
// // import DeleteIcon from "@mui/icons-material/Delete";

// // // MUI Components
// // import {
// //   Dialog,
// //   DialogTitle,
// //   DialogActions,
// //   Button,
// //   Snackbar,
// //   Alert,
// //   IconButton,
// //   Tooltip,
// //   useTheme,
// //   useMediaQuery,
// //   Card,
// //   CardContent,
// //   Divider,
// // } from "@mui/material";

// // import { GuestListSkeleton } from "@/components/ui/skeletons/guest-list";

// // /* ================= TYPES ================= */

// // interface BackendGuest {
// //   id: string;
// //   first_name: string;
// //   last_name: string;
// //   side: string;
// //   rsvpStatus: "Confirmed" | "Declined" | "Pending";
// // }

// // interface Guest {
// //   id: string;
// //   name: string;
// //   side: string;
// //   rsvpStatus: "Confirmed" | "Declined" | "Pending";
// //   attending: boolean;
// // }

// // const GuestPage = () => {
// //   const router = useRouter();
// //   const { data: session } = useSession();
// //   const { selectedEvent } = useSelector((state: RootState) => state.event);

// //   const theme = useTheme();
// //   const isMobileView = useMediaQuery(theme.breakpoints.down("md"));
// //   const isTabletView = useMediaQuery(theme.breakpoints.between("md", "lg"));

// //   /* ===== SSRM STATES ===== */
// //   const [guests, setGuests] = useState<Guest[]>([]);
// //   const [totalGuests, setTotalGuests] = useState(0);
// //   const [currentPage, setCurrentPage] = useState(1);
// //   const guestsPerPage = 10;

// //   const [searchQuery, setSearchQuery] = useState("");
// //   const [filterAttending, setFilterAttending] = useState<"Confirmed" | "Declined" | "Pending" | null>(null);
// //   const [filterSide, setFilterSide] = useState<"Bride" | "Groom" | null>(null);

// //   const [loading, setLoading] = useState(true);
// //   const [isAttendingOpen, setIsAttendingOpen] = useState(false);
// //   const [isSideOpen, setIsSideOpen] = useState(false);

// //   const [openConfirmDelete, setOpenConfirmDelete] = useState(false);
// //   const [guestToDeleteId, setGuestToDeleteId] = useState<string | null>(null);

// //   const [snackbar, setSnackbar] = useState({
// //     open: false,
// //     message: "",
// //     severity: "success" as "success" | "error",
// //   });

// //   /* ================= FETCH (SSRM) ================= */

// //   const fetchGuests = useCallback(async () => {
// //     if (!selectedEvent?.id || !session?.accessToken) return;

// //     try {
// //       setLoading(true);
// //       const params = new URLSearchParams({
// //         eventId: selectedEvent.id,
// //         page: currentPage.toString(),
// //         limit: guestsPerPage.toString(),
// //         search: searchQuery,
// //       });

// //       if (filterAttending) params.append("rsvpStatus", filterAttending);
// //       if (filterSide) params.append("side", filterSide);

// //       const res = await fetch(
// //         `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/event/ssrm?${params}`,
// //         {
// //           headers: {
// //             Authorization: `Bearer ${session.accessToken}`,
// //             "Cache-Control": "no-cache",
// //           },
// //         }
// //       );

// //       if (!res.ok) throw new Error("Failed to fetch guests");

// //       const data = await res.json();
// //       setGuests(
// //         data.rows.map((g: BackendGuest) => ({
// //           id: g.id,
// //           name: `${g.first_name} ${g.last_name}`,
// //           side: g.side,
// //           rsvpStatus: g.rsvpStatus,
// //           attending: g.rsvpStatus === "Confirmed",
// //         }))
// //       );
// //       setTotalGuests(data.totalCount);
// //     } catch (err: any) {
// //       console.error(err);
// //     } finally {
// //       setLoading(false);
// //     }
// //   }, [selectedEvent?.id, session?.accessToken, currentPage, searchQuery, filterAttending, filterSide]);

// //   useEffect(() => {
// //     fetchGuests();
// //   }, [fetchGuests]);

// //   // Debounce Search
// //   useEffect(() => {
// //     const timer = setTimeout(() => {
// //       setCurrentPage(1);
// //       fetchGuests();
// //     }, 400);
// //     return () => clearTimeout(timer);
// //   }, [searchQuery]);

// //   /* ================= ACTIONS ================= */

// //   const updateGuestStatus = async (guestId: string, newStatus: "Confirmed" | "Declined" | "Pending") => {
// //     const prev = [...guests];
// //     setGuests((g) =>
// //       g.map((x) =>
// //         x.id === guestId ? { ...x, rsvpStatus: newStatus, attending: newStatus === "Confirmed" } : x
// //       )
// //     );

// //     try {
// //       const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/update/${guestId}`, {
// //         method: "PUT",
// //         headers: {
// //           "Content-Type": "application/json",
// //           Authorization: `Bearer ${session?.accessToken}`,
// //         },
// //         body: JSON.stringify({ rsvpStatus: newStatus }),
// //       });
// //       if (!res.ok) throw new Error();
// //     } catch {
// //       setGuests(prev);
// //       setSnackbar({ open: true, message: "Failed to update RSVP", severity: "error" });
// //     }
// //   };

// //   const deleteGuest = async () => {
// //     if (!guestToDeleteId) return;
// //     setOpenConfirmDelete(false);
// //     try {
// //       await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/delete/${guestToDeleteId}`, {
// //         method: "DELETE",
// //         headers: { Authorization: `Bearer ${session?.accessToken}` },
// //       });
// //       fetchGuests();
// //       setSnackbar({ open: true, message: "Guest deleted", severity: "success" });
// //     } catch {
// //       setSnackbar({ open: true, message: "Delete failed", severity: "error" });
// //     }
// //   };

// //   /* ================= UI HELPERS ================= */

// //   const totalPages = Math.ceil(totalGuests / guestsPerPage);

// //   const renderPagination = () =>
// //     totalPages > 1 && (
// //       <div className="flex justify-center items-center py-4 border-t mt-4 gap-4">
// //         <button
// //           disabled={currentPage === 1}
// //           onClick={() => setCurrentPage((p) => p - 1)}
// //           className="px-3 py-1 border rounded-md disabled:opacity-50"
// //         >
// //           Prev
// //         </button>
// //         <span className="text-sm text-gray-600">
// //           Page {currentPage} of {totalPages}
// //         </span>
// //         <button
// //           disabled={currentPage === totalPages}
// //           onClick={() => setCurrentPage((p) => p + 1)}
// //           className="px-3 py-1 border rounded-md disabled:opacity-50"
// //         >
// //           Next
// //         </button>
// //       </div>
// //     );

// //   const renderDialogs = () => (
// //     <>
// //       <Dialog open={openConfirmDelete} onClose={() => setOpenConfirmDelete(false)}>
// //         <DialogTitle>Delete this guest?</DialogTitle>
// //         <DialogActions>
// //           <Button onClick={() => setOpenConfirmDelete(false)}>Cancel</Button>
// //           <Button color="error" onClick={deleteGuest}>
// //             Delete
// //           </Button>
// //         </DialogActions>
// //       </Dialog>
// //       <Snackbar
// //         open={snackbar.open}
// //         autoHideDuration={4000}
// //         onClose={() => setSnackbar({ ...snackbar, open: false })}
// //       >
// //         <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
// //       </Snackbar>
// //     </>
// //   );

// //   const getRSVPClass = (status: string) => {
// //     switch (status) {
// //       case "Confirmed": return "bg-green-50 text-green-700 border-green-200";
// //       case "Declined": return "bg-red-50 text-red-700 border-red-200";
// //       default: return "bg-yellow-50 text-yellow-700 border-yellow-200";
// //     }
// //   };

// //   if (loading && guests.length === 0) return <GuestListSkeleton />;

// //   /* ================= RENDER LOGIC (RESPONSIVE) ================= */

// //   // --- MOBILE VIEW ---
// //   if (isMobileView) {
// //     return (
// //       <div className="pb-20 p-4 bg-[#F4F6F8] min-h-screen">
// //         <div className="flex flex-col gap-4 mb-6">
// //           <h1 className="text-3xl font-bold text-gray-800">Guests</h1>
// //           <div className="flex gap-2 w-full">
// //             <button className="flex-1 flex items-center justify-center gap-2 bg-pink-500 hover:bg-pink-600 text-white px-3 py-3 rounded-md text-sm" onClick={() => router.push("/guest/single")}>
// //               <AddIcon sx={{ fontSize: 16 }} /> Add
// //             </button>
// //             <button className="flex-1 flex items-center justify-center gap-2 bg-pink-500 hover:bg-pink-600 text-white px-3 py-3 rounded-md text-sm" onClick={() => router.push("/guest/bulk-upload")}>
// //               Bulk Upload
// //             </button>
// //           </div>
// //         </div>

// //         <div className="bg-white p-4 rounded-lg shadow mb-6 flex flex-col gap-3">
// //           <div className="flex items-center gap-2 bg-[#F4F6F8] rounded-md px-3 py-2">
// //             <SearchIcon sx={{ fontSize: 18 }} />
// //             <input className="w-full bg-transparent outline-none text-sm" placeholder="Search guests..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
// //           </div>
// //           <div className="flex gap-2">
// //             <select className="w-1/2 p-2 border rounded text-sm" value={filterAttending || ""} onChange={(e) => setFilterAttending(e.target.value as any || null)}>
// //               <option value="">All RSVP</option>
// //               <option value="Confirmed">Confirmed</option>
// //               <option value="Pending">Pending</option>
// //               <option value="Declined">Declined</option>
// //             </select>
// //             <select className="w-1/2 p-2 border rounded text-sm" value={filterSide || ""} onChange={(e) => setFilterSide(e.target.value as any || null)}>
// //               <option value="">All Sides</option>
// //               <option value="Bride">Bride</option>
// //               <option value="Groom">Groom</option>
// //             </select>
// //           </div>
// //         </div>

// //         <div className="space-y-4">
// //           {guests.map((guest) => (
// //             <Card key={guest.id} className="shadow-sm">
// //               <CardContent className="p-4">
// //                 <div className="flex justify-between items-start mb-2">
// //                   <div>
// //                     <h3 className="font-bold text-lg">{guest.name}</h3>
// //                     <span className="text-xs font-semibold uppercase text-gray-500 bg-gray-100 px-2 py-0.5 rounded">{guest.side}</span>
// //                   </div>
// //                   <div className="flex gap-1">
// //                     <IconButton size="small" onClick={() => router.push(`/guest/single?id=${guest.id}&view=true`)}><VisibilityIcon fontSize="small" /></IconButton>
// //                     <IconButton size="small" onClick={() => router.push(`/guest/single?id=${guest.id}`)}><EditIcon fontSize="small" /></IconButton>
// //                     <IconButton size="small" onClick={() => { setGuestToDeleteId(guest.id); setOpenConfirmDelete(true); }}><DeleteIcon fontSize="small" /></IconButton>
// //                   </div>
// //                 </div>
// //                 <Divider className="my-2" />
// //                 <div className="flex justify-between items-center mt-3">
// //                   <span className="text-sm text-gray-600">RSVP:</span>
// //                   <select value={guest.rsvpStatus} onChange={(e) => updateGuestStatus(guest.id, e.target.value as any)} className={`text-sm rounded px-2 py-1 font-medium border ${getRSVPClass(guest.rsvpStatus)}`}>
// //                     <option value="Confirmed">Confirmed</option>
// //                     <option value="Pending">Pending</option>
// //                     <option value="Declined">Declined</option>
// //                   </select>
// //                 </div>
// //               </CardContent>
// //             </Card>
// //           ))}
// //         </div>
// //         {renderPagination()}
// //         {renderDialogs()}
// //       </div>
// //     );
// //   }

// //   // --- TABLET & DESKTOP VIEW ---
// //   return (
// //     <div 
// //     className="min-h-screen bg-[#F4F6F8] transition-all duration-300"
// //     style={{ 
// //       // 1. Adjusts the content to start after the sidebar on desktop
// //       marginLeft: isMobileView ? 0 : "var(--drawer-width, 240px)",
// //       // 2. Adds padding so content doesn't touch the top/edges of the navbar
// //       padding: isMobileView ? "16px" : "32px",
// //     }}
// //   >

// //       <div className="max-w-7xl mx-auto flex flex-col h-full">
// //         <div className="flex justify-between items-center mb-8">
// //           <h1 className={`${isTabletView ? "text-2xl" : "text-4xl"} font-bold`}>Guests</h1>
// //           <div className="flex flex-col gap-2">
// //             <button className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-md flex items-center gap-2 text-sm" onClick={() => router.push("/guest/single")}>
// //               <AddIcon sx={{ fontSize: 18 }} /> Add Guest
// //             </button>
// //             <button className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-md flex items-center gap-2 text-sm" onClick={() => router.push("/guest/bulk-upload")}>
// //               <AddIcon sx={{ fontSize: 18 }} /> Bulk Upload
// //             </button>
// //           </div>
// //         </div>

// //         {/* Filters */}
// //         <div className="p-4 bg-white rounded-lg flex items-center gap-4 mb-8 shadow">
// //           <div className="flex items-center gap-2 flex-1 bg-[#F4F6F8] rounded-md px-3 py-2">
// //             <SearchIcon sx={{ fontSize: 18 }} />
// //             <input className="w-full bg-transparent outline-none" placeholder="Search guests" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
// //           </div>

// //           {/* RSVP Filter Dropdown */}
// //           <div className="relative">
// //             <button className="inline-flex items-center gap-2 border rounded-md px-4 py-2 bg-white" onClick={() => setIsAttendingOpen(!isAttendingOpen)}>
// //               {filterAttending || "RSVP"} <ExpandMoreIcon sx={{ fontSize: 16 }} />
// //             </button>
// //             {isAttendingOpen && (
// //               <div className="absolute right-0 mt-2 bg-white border rounded-md shadow-md w-32 z-10">
// //                 {["Confirmed", "Pending", "Declined"].map((status) => (
// //                   <button key={status} className="block w-full text-left px-4 py-2 hover:bg-gray-50" onClick={() => { setFilterAttending(status as any); setIsAttendingOpen(false); }}>{status}</button>
// //                 ))}
// //                 <button className="block w-full px-4 py-2 hover:bg-gray-50 text-left border-t" onClick={() => { setFilterAttending(null); setIsAttendingOpen(false); }}>All</button>
// //               </div>
// //             )}
// //           </div>

// //           {/* Side Filter Dropdown */}
// //           <div className="relative">
// //             <button className="inline-flex items-center gap-2 border rounded-md px-4 py-2 bg-white" onClick={() => setIsSideOpen(!isSideOpen)}>
// //               {filterSide || "Side"} <ExpandMoreIcon sx={{ fontSize: 16 }} />
// //             </button>
// //             {isSideOpen && (
// //               <div className="absolute right-0 mt-2 bg-white border rounded-md shadow-md w-32 z-10">
// //                 {["Bride", "Groom"].map((side) => (
// //                   <button key={side} className="block w-full text-left px-4 py-2 hover:bg-gray-50" onClick={() => { setFilterSide(side as any); setIsSideOpen(false); }}>{side}</button>
// //                 ))}
// //                 <button className="block w-full px-4 py-2 hover:bg-gray-50 text-left border-t" onClick={() => { setFilterSide(null); setIsSideOpen(false); }}>All</button>
// //               </div>
// //             )}
// //           </div>
// //         </div>

// //         {/* Guest Table */}
// //         <div className="bg-white rounded-lg shadow overflow-hidden">
// //           <div className="flex bg-gray-50 py-4 px-6 border-b font-bold text-gray-700">
// //             <span style={{ flex: 1.5 }}>Name</span>
// //             <span style={{ flex: 1 }}>Side</span>
// //             <span style={{ flex: 0.7 }}>RSVP</span>
// //             <span style={{ flex: 0.6, textAlign: "right" }}>Actions</span>
// //           </div>
// //           <div className="divide-y">
// //             {guests.length === 0 ? (
// //               <div className="p-12 text-center text-gray-500">No guests found.</div>
// //             ) : (
// //               guests.map((guest) => (
// //                 <div key={guest.id} className="flex items-center py-4 px-6 hover:bg-gray-50 transition">
// //                   <span style={{ flex: 1.5 }} className="font-medium">{guest.name}</span>
// //                   <span style={{ flex: 1 }} className="text-gray-500">{guest.side}</span>
// //                   <div style={{ flex: 0.7 }}>
// //                     <select value={guest.rsvpStatus} onChange={(e) => updateGuestStatus(guest.id, e.target.value as any)} className={`text-sm rounded-md px-3 py-1.5 border font-medium ${getRSVPClass(guest.rsvpStatus)}`}>
// //                       <option value="Confirmed">Confirmed</option>
// //                       <option value="Pending">Pending</option>
// //                       <option value="Declined">Declined</option>
// //                     </select>
// //                   </div>
// //                   <div style={{ flex: 0.6 }} className="flex justify-end gap-2">
// //                     <IconButton size="small" onClick={() => router.push(`/guest/single?id=${guest.id}&view=true`)}><VisibilityIcon /></IconButton>
// //                     <IconButton size="small" onClick={() => router.push(`/guest/single?id=${guest.id}`)}><EditIcon /></IconButton>
// //                     <IconButton size="small" onClick={() => { setGuestToDeleteId(guest.id); setOpenConfirmDelete(true); }}><DeleteIcon /></IconButton>
// //                   </div>
// //                 </div>
// //               ))
// //             )}
// //           </div>
// //           {renderPagination()}
// //         </div>
// //       </div>
// //       {renderDialogs()}
// //     </div>
// //   );
// // };

// // export default withAuth(GuestPage); 

// "use client";

// import React, { useState, useEffect, useCallback } from "react";
// import { useRouter } from "next/navigation";
// import { useSession } from "next-auth/react";
// import { useSelector } from "react-redux";
// import { RootState } from "../../lib/store";
// import { withAuth } from "../../components/withAuth";

// // ✅ 1. NEW IMPORTS FOR SECURITY
// import { Guard } from "../../components/auth/Guard";
// import { useAccess } from "../../hooks/useAccess";

// // MUI Icons
// import SearchIcon from "@mui/icons-material/Search";
// import AddIcon from "@mui/icons-material/Add";
// import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import EditIcon from "@mui/icons-material/Edit";
// import DeleteIcon from "@mui/icons-material/Delete";

// // MUI Components
// import {
//   Dialog,
//   DialogTitle,
//   DialogActions,
//   Button,
//   Snackbar,
//   Alert,
//   IconButton,
//   useTheme,
//   useMediaQuery,
//   Card,
//   CardContent,
//   Divider,
// } from "@mui/material";

// import { GuestListSkeleton } from "@/components/ui/skeletons/guest-list";

// /* ================= TYPES ================= */

// interface BackendGuest {
//   id: string;
//   first_name: string;
//   last_name: string;
//   side: string;
//   rsvpStatus: "Confirmed" | "Declined" | "Pending";
// }

// interface Guest {
//   id: string;
//   name: string;
//   side: string;
//   rsvpStatus: "Confirmed" | "Declined" | "Pending";
//   attending: boolean;
// }

// const GuestPage = () => {
//   const router = useRouter();
//   const { data: session } = useSession();
//   const { selectedEvent } = useSelector((state: RootState) => state.event);
  
//   // ✅ 2. GET PERMISSION STATUS
//   const { canWrite } = useAccess();

//   const theme = useTheme();
//   const isMobileView = useMediaQuery(theme.breakpoints.down("md"));
//   const isTabletView = useMediaQuery(theme.breakpoints.between("md", "lg"));

//   /* ===== SSRM STATES ===== */
//   const [guests, setGuests] = useState<Guest[]>([]);
//   const [totalGuests, setTotalGuests] = useState(0);
//   const [currentPage, setCurrentPage] = useState(1);
//   const guestsPerPage = 10;

//   const [searchQuery, setSearchQuery] = useState("");
//   const [filterAttending, setFilterAttending] = useState<"Confirmed" | "Declined" | "Pending" | null>(null);
//   const [filterSide, setFilterSide] = useState<"Bride" | "Groom" | null>(null);

//   const [loading, setLoading] = useState(true);
//   const [isAttendingOpen, setIsAttendingOpen] = useState(false);
//   const [isSideOpen, setIsSideOpen] = useState(false);

//   const [openConfirmDelete, setOpenConfirmDelete] = useState(false);
//   const [guestToDeleteId, setGuestToDeleteId] = useState<string | null>(null);

//   const [snackbar, setSnackbar] = useState({
//     open: false,
//     message: "",
//     severity: "success" as "success" | "error",
//   });

//   /* ================= FETCH (SSRM) ================= */

//   const fetchGuests = useCallback(async () => {
//     if (!selectedEvent?.id || !session?.accessToken) return;

//     try {
//       setLoading(true);
//       const params = new URLSearchParams({
//         eventId: selectedEvent.id,
//         page: currentPage.toString(),
//         limit: guestsPerPage.toString(),
//         search: searchQuery,
//       });

//       if (filterAttending) params.append("rsvpStatus", filterAttending);
//       if (filterSide) params.append("side", filterSide);

//       const res = await fetch(
//         `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/event/ssrm?${params}`,
//         {
//           headers: {
//             Authorization: `Bearer ${session.accessToken}`,
//             "Cache-Control": "no-cache",
//           },
//         }
//       );

//       if (!res.ok) throw new Error("Failed to fetch guests");

//       const data = await res.json();
//       setGuests(
//         data.rows.map((g: BackendGuest) => ({
//           id: g.id,
//           name: `${g.first_name} ${g.last_name}`,
//           side: g.side,
//           rsvpStatus: g.rsvpStatus,
//           attending: g.rsvpStatus === "Confirmed",
//         }))
//       );
//       setTotalGuests(data.totalCount);
//     } catch (err: any) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   }, [selectedEvent?.id, session?.accessToken, currentPage, searchQuery, filterAttending, filterSide]);

//   useEffect(() => {
//     fetchGuests();
//   }, [fetchGuests]);

//   // Debounce Search
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setCurrentPage(1);
//       fetchGuests();
//     }, 400);
//     return () => clearTimeout(timer);
//   }, [searchQuery]);

//   /* ================= ACTIONS ================= */

//   const updateGuestStatus = async (guestId: string, newStatus: "Confirmed" | "Declined" | "Pending") => {
//     // 🔒 EXTRA SAFETY: Prevent function execution if Read Only
//     if (!canWrite) return;

//     const prev = [...guests];
//     setGuests((g) =>
//       g.map((x) =>
//         x.id === guestId ? { ...x, rsvpStatus: newStatus, attending: newStatus === "Confirmed" } : x
//       )
//     );

//     try {
//       const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/update/${guestId}`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${session?.accessToken}`,
//         },
//         body: JSON.stringify({ rsvpStatus: newStatus }),
//       });
//       if (!res.ok) throw new Error();
//     } catch {
//       setGuests(prev);
//       setSnackbar({ open: true, message: "Failed to update RSVP", severity: "error" });
//     }
//   };

//   const deleteGuest = async () => {
//     if (!guestToDeleteId) return;
//     setOpenConfirmDelete(false);
//     try {
//       await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/delete/${guestToDeleteId}`, {
//         method: "DELETE",
//         headers: { Authorization: `Bearer ${session?.accessToken}` },
//       });
//       fetchGuests();
//       setSnackbar({ open: true, message: "Guest deleted", severity: "success" });
//     } catch {
//       setSnackbar({ open: true, message: "Delete failed", severity: "error" });
//     }
//   };

//   /* ================= UI HELPERS ================= */

//   const totalPages = Math.ceil(totalGuests / guestsPerPage);

//   const renderPagination = () =>
//     totalPages > 1 && (
//       <div className="flex justify-center items-center py-4 border-t mt-4 gap-4">
//         <button
//           disabled={currentPage === 1}
//           onClick={() => setCurrentPage((p) => p - 1)}
//           className="px-3 py-1 border rounded-md disabled:opacity-50"
//         >
//           Prev
//         </button>
//         <span className="text-sm text-gray-600">
//           Page {currentPage} of {totalPages}
//         </span>
//         <button
//           disabled={currentPage === totalPages}
//           onClick={() => setCurrentPage((p) => p + 1)}
//           className="px-3 py-1 border rounded-md disabled:opacity-50"
//         >
//           Next
//         </button>
//       </div>
//     );

//   const renderDialogs = () => (
//     <>
//       <Dialog open={openConfirmDelete} onClose={() => setOpenConfirmDelete(false)}>
//         <DialogTitle>Delete this guest?</DialogTitle>
//         <DialogActions>
//           <Button onClick={() => setOpenConfirmDelete(false)}>Cancel</Button>
//           <Button color="error" onClick={deleteGuest}>
//             Delete
//           </Button>
//         </DialogActions>
//       </Dialog>
//       <Snackbar
//         open={snackbar.open}
//         autoHideDuration={4000}
//         onClose={() => setSnackbar({ ...snackbar, open: false })}
//       >
//         <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
//       </Snackbar>
//     </>
//   );

//   const getRSVPClass = (status: string) => {
//     switch (status) {
//       case "Confirmed": return "bg-green-50 text-green-700 border-green-200";
//       case "Declined": return "bg-red-50 text-red-700 border-red-200";
//       default: return "bg-yellow-50 text-yellow-700 border-yellow-200";
//     }
//   };

//   if (loading && guests.length === 0) return <GuestListSkeleton />;

//   /* ================= RENDER LOGIC (RESPONSIVE) ================= */

//   // --- MOBILE VIEW ---
//   if (isMobileView) {
//     return (
//       <div className="pb-20 p-4 bg-[#F4F6F8] min-h-screen">
//         <div className="flex flex-col gap-4 mb-6">
//           <h1 className="text-3xl font-bold text-gray-800">Guests</h1>
          
//           {/* ✅ 3. GUARD WRAPPER FOR MOBILE BUTTONS */}
//           <Guard require="WRITE">
//             <div className="flex gap-2 w-full">
//               <button className="flex-1 flex items-center justify-center gap-2 bg-pink-500 hover:bg-pink-600 text-white px-3 py-3 rounded-md text-sm" onClick={() => router.push("/guest/single")}>
//                 <AddIcon sx={{ fontSize: 16 }} /> Add
//               </button>
//               <button className="flex-1 flex items-center justify-center gap-2 bg-pink-500 hover:bg-pink-600 text-white px-3 py-3 rounded-md text-sm" onClick={() => router.push("/guest/bulk-upload")}>
//                 Bulk Upload
//               </button>
//             </div>
//           </Guard>
//         </div>

//         <div className="bg-white p-4 rounded-lg shadow mb-6 flex flex-col gap-3">
//           {/* ... Search and Filter (Keep as is) ... */}
//           <div className="flex items-center gap-2 bg-[#F4F6F8] rounded-md px-3 py-2">
//             <SearchIcon sx={{ fontSize: 18 }} />
//             <input className="w-full bg-transparent outline-none text-sm" placeholder="Search guests..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
//           </div>
//           <div className="flex gap-2">
//             <select className="w-1/2 p-2 border rounded text-sm" value={filterAttending || ""} onChange={(e) => setFilterAttending(e.target.value as any || null)}>
//               <option value="">All RSVP</option>
//               <option value="Confirmed">Confirmed</option>
//               <option value="Pending">Pending</option>
//               <option value="Declined">Declined</option>
//             </select>
//             <select className="w-1/2 p-2 border rounded text-sm" value={filterSide || ""} onChange={(e) => setFilterSide(e.target.value as any || null)}>
//               <option value="">All Sides</option>
//               <option value="Bride">Bride</option>
//               <option value="Groom">Groom</option>
//             </select>
//           </div>
//         </div>

//         <div className="space-y-4">
//           {guests.map((guest) => (
//             <Card key={guest.id} className="shadow-sm">
//               <CardContent className="p-4">
//                 <div className="flex justify-between items-start mb-2">
//                   <div>
//                     <h3 className="font-bold text-lg">{guest.name}</h3>
//                     <span className="text-xs font-semibold uppercase text-gray-500 bg-gray-100 px-2 py-0.5 rounded">{guest.side}</span>
//                   </div>
//                   <div className="flex gap-1">
//                     {/* Always visible */}
//                     <IconButton size="small" onClick={() => router.push(`/guest/single?id=${guest.id}&view=true`)}><VisibilityIcon fontSize="small" /></IconButton>
                    
//                     {/* ✅ 4. CONDITIONAL RENDER ICONS (MOBILE) */}
//                     {canWrite && (
//                       <>
//                         <IconButton size="small" onClick={() => router.push(`/guest/single?id=${guest.id}`)}><EditIcon fontSize="small" /></IconButton>
//                         <IconButton size="small" onClick={() => { setGuestToDeleteId(guest.id); setOpenConfirmDelete(true); }}><DeleteIcon fontSize="small" /></IconButton>
//                       </>
//                     )}
//                   </div>
//                 </div>
//                 <Divider className="my-2" />
//                 <div className="flex justify-between items-center mt-3">
//                   <span className="text-sm text-gray-600">RSVP:</span>
//                   {/* ✅ 5. DISABLE SELECT IF READ-ONLY */}
//                   <select 
//                     disabled={!canWrite}
//                     value={guest.rsvpStatus} 
//                     onChange={(e) => updateGuestStatus(guest.id, e.target.value as any)} 
//                     className={`text-sm rounded px-2 py-1 font-medium border ${getRSVPClass(guest.rsvpStatus)} ${!canWrite ? 'opacity-70 cursor-not-allowed' : ''}`}
//                   >
//                     <option value="Confirmed">Confirmed</option>
//                     <option value="Pending">Pending</option>
//                     <option value="Declined">Declined</option>
//                   </select>
//                 </div>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//         {renderPagination()}
//         {renderDialogs()}
//       </div>
//     );
//   }

//   // --- TABLET & DESKTOP VIEW ---
//   return (
//     <div 
//     className="min-h-screen bg-[#F4F6F8] transition-all duration-300"
//     style={{ 
//       marginLeft: isMobileView ? 0 : "var(--drawer-width, 240px)",
//       padding: isMobileView ? "16px" : "32px",
//     }}
//   >

//       <div className="max-w-7xl mx-auto flex flex-col h-full">
//         <div className="flex justify-between items-center mb-8">
//           <h1 className={`${isTabletView ? "text-2xl" : "text-4xl"} font-bold`}>Guests</h1>
          
//           {/* ✅ 6. GUARD WRAPPER FOR DESKTOP BUTTONS */}
//           <Guard require="WRITE">
//             <div className="flex flex-col gap-2">
//               <button className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-md flex items-center gap-2 text-sm" onClick={() => router.push("/guest/single")}>
//                 <AddIcon sx={{ fontSize: 18 }} /> Add Guest
//               </button>
//               <button className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-md flex items-center gap-2 text-sm" onClick={() => router.push("/guest/bulk-upload")}>
//                 <AddIcon sx={{ fontSize: 18 }} /> Bulk Upload
//               </button>
//             </div>
//           </Guard>
//         </div>

//         {/* Filters */}
//         <div className="p-4 bg-white rounded-lg flex items-center gap-4 mb-8 shadow">
//           {/* ... Search Input (Keep as is) ... */}
//           <div className="flex items-center gap-2 flex-1 bg-[#F4F6F8] rounded-md px-3 py-2">
//             <SearchIcon sx={{ fontSize: 18 }} />
//             <input className="w-full bg-transparent outline-none" placeholder="Search guests" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
//           </div>

//           {/* ... Dropdowns (Keep as is) ... */}
//           <div className="relative">
//             <button className="inline-flex items-center gap-2 border rounded-md px-4 py-2 bg-white" onClick={() => setIsAttendingOpen(!isAttendingOpen)}>
//               {filterAttending || "RSVP"} <ExpandMoreIcon sx={{ fontSize: 16 }} />
//             </button>
//             {isAttendingOpen && (
//               <div className="absolute right-0 mt-2 bg-white border rounded-md shadow-md w-32 z-10">
//                 {["Confirmed", "Pending", "Declined"].map((status) => (
//                   <button key={status} className="block w-full text-left px-4 py-2 hover:bg-gray-50" onClick={() => { setFilterAttending(status as any); setIsAttendingOpen(false); }}>{status}</button>
//                 ))}
//                 <button className="block w-full px-4 py-2 hover:bg-gray-50 text-left border-t" onClick={() => { setFilterAttending(null); setIsAttendingOpen(false); }}>All</button>
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <button className="inline-flex items-center gap-2 border rounded-md px-4 py-2 bg-white" onClick={() => setIsSideOpen(!isSideOpen)}>
//               {filterSide || "Side"} <ExpandMoreIcon sx={{ fontSize: 16 }} />
//             </button>
//             {isSideOpen && (
//               <div className="absolute right-0 mt-2 bg-white border rounded-md shadow-md w-32 z-10">
//                 {["Bride", "Groom"].map((side) => (
//                   <button key={side} className="block w-full text-left px-4 py-2 hover:bg-gray-50" onClick={() => { setFilterSide(side as any); setIsSideOpen(false); }}>{side}</button>
//                 ))}
//                 <button className="block w-full px-4 py-2 hover:bg-gray-50 text-left border-t" onClick={() => { setFilterSide(null); setIsSideOpen(false); }}>All</button>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Guest Table */}
//         <div className="bg-white rounded-lg shadow overflow-hidden">
//           <div className="flex bg-gray-50 py-4 px-6 border-b font-bold text-gray-700">
//             <span style={{ flex: 1.5 }}>Name</span>
//             <span style={{ flex: 1 }}>Side</span>
//             <span style={{ flex: 0.7 }}>RSVP</span>
//             <span style={{ flex: 0.6, textAlign: "right" }}>Actions</span>
//           </div>
//           <div className="divide-y">
//             {guests.length === 0 ? (
//               <div className="p-12 text-center text-gray-500">No guests found.</div>
//             ) : (
//               guests.map((guest) => (
//                 <div key={guest.id} className="flex items-center py-4 px-6 hover:bg-gray-50 transition">
//                   <span style={{ flex: 1.5 }} className="font-medium">{guest.name}</span>
//                   <span style={{ flex: 1 }} className="text-gray-500">{guest.side}</span>
//                   <div style={{ flex: 0.7 }}>
//                     {/* ✅ 7. DISABLE SELECT IN TABLE IF READ-ONLY */}
//                     <select 
//                       disabled={!canWrite}
//                       value={guest.rsvpStatus} 
//                       onChange={(e) => updateGuestStatus(guest.id, e.target.value as any)} 
//                       className={`text-sm rounded-md px-3 py-1.5 border font-medium ${getRSVPClass(guest.rsvpStatus)} ${!canWrite ? 'opacity-70 cursor-not-allowed' : ''}`}
//                     >
//                       <option value="Confirmed">Confirmed</option>
//                       <option value="Pending">Pending</option>
//                       <option value="Declined">Declined</option>
//                     </select>
//                   </div>
//                   <div style={{ flex: 0.6 }} className="flex justify-end gap-2">
//                     {/* View Icon is always safe */}
//                     <IconButton size="small" onClick={() => router.push(`/guest/single?id=${guest.id}&view=true`)}><VisibilityIcon /></IconButton>
                    
//                     {/* ✅ 8. CONDITIONAL RENDER ICONS (DESKTOP) */}
//                     {canWrite && (
//                       <>
//                         <IconButton size="small" onClick={() => router.push(`/guest/single?id=${guest.id}`)}><EditIcon /></IconButton>
//                         <IconButton size="small" onClick={() => { setGuestToDeleteId(guest.id); setOpenConfirmDelete(true); }}><DeleteIcon /></IconButton>
//                       </>
//                     )}
//                   </div>
//                 </div>
//               ))
//             )}
//           </div>
//           {renderPagination()}
//         </div>
//       </div>
//       {renderDialogs()}
//     </div>
//   );
// };

// export default withAuth(GuestPage);

"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useSelector } from "react-redux";
import { RootState } from "../../lib/store";
import { withAuth } from "../../components/withAuth";

// Security Hooks
import { useAccess } from "../../hooks/useAccess";

// MUI Icons
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import LockIcon from "@mui/icons-material/Lock"; // Added Lock Icon for visual cue

// MUI Components
import {
  Dialog,
  DialogTitle,
  DialogActions,
  Button,
  Snackbar,
  Alert,
  IconButton,
  Tooltip, // Ensure Tooltip is imported
  useTheme,
  useMediaQuery,
  Card,
  CardContent,
  Divider,
} from "@mui/material";

import { GuestListSkeleton } from "@/components/ui/skeletons/guest-list";

/* ================= TYPES ================= */

interface BackendGuest {
  id: string;
  first_name: string;
  last_name: string;
  side: string;
  rsvpStatus: "Confirmed" | "Declined" | "Pending";
}

interface Guest {
  id: string;
  name: string;
  side: string;
  rsvpStatus: "Confirmed" | "Declined" | "Pending";
  attending: boolean;
}

const GuestPage = () => {
  const router = useRouter();
  const { data: session } = useSession();
  const { selectedEvent } = useSelector((state: RootState) => state.event);
  
  // PERMISSION CHECK
  const { canWrite } = useAccess();
  const disabledTooltip = "You need 'Write' access to perform this action.";

  const theme = useTheme();
  const isMobileView = useMediaQuery(theme.breakpoints.down("md"));
  const isTabletView = useMediaQuery(theme.breakpoints.between("md", "lg"));

  /* ===== SSRM STATES ===== */
  const [guests, setGuests] = useState<Guest[]>([]);
  const [totalGuests, setTotalGuests] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const guestsPerPage = 10;

  const [searchQuery, setSearchQuery] = useState("");
  const [filterAttending, setFilterAttending] = useState<"Confirmed" | "Declined" | "Pending" | null>(null);
  const [filterSide, setFilterSide] = useState<"Bride" | "Groom" | null>(null);

  const [loading, setLoading] = useState(true);
  const [isAttendingOpen, setIsAttendingOpen] = useState(false);
  const [isSideOpen, setIsSideOpen] = useState(false);

  const [openConfirmDelete, setOpenConfirmDelete] = useState(false);
  const [guestToDeleteId, setGuestToDeleteId] = useState<string | null>(null);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error",
  });

  /* ================= FETCH (SSRM) ================= */

  const fetchGuests = useCallback(async () => {
    if (!selectedEvent?.id || !session?.accessToken) return;

    try {
      setLoading(true);
      const params = new URLSearchParams({
        eventId: selectedEvent.id,
        page: currentPage.toString(),
        limit: guestsPerPage.toString(),
        search: searchQuery,
      });

      if (filterAttending) params.append("rsvpStatus", filterAttending);
      if (filterSide) params.append("side", filterSide);

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/event/ssrm?${params}`,
        {
          headers: {
            Authorization: `Bearer ${session.accessToken}`,
            "Cache-Control": "no-cache",
          },
        }
      );

      if (!res.ok) throw new Error("Failed to fetch guests");

      const data = await res.json();
      setGuests(
        data.rows.map((g: BackendGuest) => ({
          id: g.id,
          name: `${g.first_name} ${g.last_name}`,
          side: g.side,
          rsvpStatus: g.rsvpStatus,
          attending: g.rsvpStatus === "Confirmed",
        }))
      );
      setTotalGuests(data.totalCount);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [selectedEvent?.id, session?.accessToken, currentPage, searchQuery, filterAttending, filterSide]);

  useEffect(() => {
    fetchGuests();
  }, [fetchGuests]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentPage(1);
      fetchGuests();
    }, 400);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  /* ================= ACTIONS ================= */

  const updateGuestStatus = async (guestId: string, newStatus: "Confirmed" | "Declined" | "Pending") => {
    if (!canWrite) return; // Logic Guard

    const prev = [...guests];
    setGuests((g) =>
      g.map((x) =>
        x.id === guestId ? { ...x, rsvpStatus: newStatus, attending: newStatus === "Confirmed" } : x
      )
    );

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/update/${guestId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session?.accessToken}`,
        },
        body: JSON.stringify({ rsvpStatus: newStatus }),
      });
      if (!res.ok) throw new Error();
    } catch {
      setGuests(prev);
      setSnackbar({ open: true, message: "Failed to update RSVP", severity: "error" });
    }
  };

  const deleteGuest = async () => {
    if (!guestToDeleteId) return;
    setOpenConfirmDelete(false);
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/delete/${guestToDeleteId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${session?.accessToken}` },
      });
      fetchGuests();
      setSnackbar({ open: true, message: "Guest deleted", severity: "success" });
    } catch {
      setSnackbar({ open: true, message: "Delete failed", severity: "error" });
    }
  };

  /* ================= UI HELPERS ================= */

  const totalPages = Math.ceil(totalGuests / guestsPerPage);

  const renderPagination = () =>
    totalPages > 1 && (
      <div className="flex justify-center items-center py-4 border-t mt-4 gap-4">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
          className="px-3 py-1 border rounded-md disabled:opacity-50"
        >
          Prev
        </button>
        <span className="text-sm text-gray-600">
          Page {currentPage} of {totalPages}
        </span>
        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((p) => p + 1)}
          className="px-3 py-1 border rounded-md disabled:opacity-50"
        >
          Next
        </button>
      </div>
    );

  const renderDialogs = () => (
    <>
      <Dialog open={openConfirmDelete} onClose={() => setOpenConfirmDelete(false)}>
        <DialogTitle>Delete this guest?</DialogTitle>
        <DialogActions>
          <Button onClick={() => setOpenConfirmDelete(false)}>Cancel</Button>
          <Button color="error" onClick={deleteGuest}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
      </Snackbar>
    </>
  );

  const getRSVPClass = (status: string) => {
    switch (status) {
      case "Confirmed": return "bg-green-50 text-green-700 border-green-200";
      case "Declined": return "bg-red-50 text-red-700 border-red-200";
      default: return "bg-yellow-50 text-yellow-700 border-yellow-200";
    }
  };

  if (loading && guests.length === 0) return <GuestListSkeleton />;

  /* ================= RENDER LOGIC ================= */

  // Helper to render the Action Buttons (Add/Bulk)
  const renderHeaderButtons = () => (
    <div className={`flex gap-2 ${isMobileView ? "w-full" : "flex-col"}`}>
      {/* ADD GUEST BUTTON */}
      <Tooltip title={!canWrite ? disabledTooltip : "Add a new guest"}>
        <span className={isMobileView ? "flex-1" : ""}> {/* Span wrapper needed for disabled tooltip */}
          <button 
            disabled={!canWrite}
            className={`w-full flex items-center justify-center gap-2 px-4 py-2 rounded-md text-sm transition-colors
              ${!canWrite 
                ? "bg-gray-300 text-gray-500 cursor-not-allowed" // Disabled Style
                : "bg-pink-500 hover:bg-pink-600 text-white"     // Active Style
              }`} 
            onClick={() => router.push("/guest/single")}
          >
            {/* Show Lock icon if disabled, else Add icon */}
            {!canWrite ? <LockIcon sx={{ fontSize: 16 }} /> : <AddIcon sx={{ fontSize: 18 }} />} 
            Add Guest
          </button>
        </span>
      </Tooltip>

      {/* BULK UPLOAD BUTTON */}
      <Tooltip title={!canWrite ? disabledTooltip : "Upload multiple guests"}>
        <span className={isMobileView ? "flex-1" : ""}>
          <button 
            disabled={!canWrite}
            className={`w-full flex items-center justify-center gap-2 px-4 py-2 rounded-md text-sm transition-colors
              ${!canWrite 
                ? "bg-gray-300 text-gray-500 cursor-not-allowed" 
                : "bg-pink-500 hover:bg-pink-600 text-white"
              }`} 
            onClick={() => router.push("/guest/bulk-upload")}
          >
            {!canWrite ? <LockIcon sx={{ fontSize: 16 }} /> : <AddIcon sx={{ fontSize: 18 }} />}
            Bulk Upload
          </button>
        </span>
      </Tooltip>
    </div>
  );

  // --- MOBILE VIEW ---
  if (isMobileView) {
    return (
      <div className="pb-20 p-4 bg-[#F4F6F8] min-h-screen">
        <div className="flex flex-col gap-4 mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Guests</h1>
          {renderHeaderButtons()}
        </div>

        <div className="bg-white p-4 rounded-lg shadow mb-6 flex flex-col gap-3">
          {/* Search & Filters */}
          <div className="flex items-center gap-2 bg-[#F4F6F8] rounded-md px-3 py-2">
            <SearchIcon sx={{ fontSize: 18 }} />
            <input className="w-full bg-transparent outline-none text-sm" placeholder="Search guests..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          </div>
          <div className="flex gap-2">
            <select className="w-1/2 p-2 border rounded text-sm" value={filterAttending || ""} onChange={(e) => setFilterAttending(e.target.value as any || null)}>
              <option value="">All RSVP</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Pending">Pending</option>
              <option value="Declined">Declined</option>
            </select>
            <select className="w-1/2 p-2 border rounded text-sm" value={filterSide || ""} onChange={(e) => setFilterSide(e.target.value as any || null)}>
              <option value="">All Sides</option>
              <option value="Bride">Bride</option>
              <option value="Groom">Groom</option>
            </select>
          </div>
        </div>

        <div className="space-y-4">
          {guests.map((guest) => (
            <Card key={guest.id} className="shadow-sm">
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-bold text-lg">{guest.name}</h3>
                    <span className="text-xs font-semibold uppercase text-gray-500 bg-gray-100 px-2 py-0.5 rounded">{guest.side}</span>
                  </div>
                  <div className="flex gap-1">
                    <IconButton size="small" onClick={() => router.push(`/guest/single?id=${guest.id}&view=true`)}><VisibilityIcon fontSize="small" /></IconButton>
                    
                    {/* EDIT BUTTON (Disabled View) */}
                    <Tooltip title={!canWrite ? disabledTooltip : "Edit"}>
                      <span>
                        <IconButton 
                          size="small" 
                          disabled={!canWrite}
                          onClick={() => router.push(`/guest/single?id=${guest.id}`)}
                        >
                          <EditIcon fontSize="small" />
                        </IconButton>
                      </span>
                    </Tooltip>

                    {/* DELETE BUTTON (Disabled View) */}
                    <Tooltip title={!canWrite ? disabledTooltip : "Delete"}>
                      <span>
                        <IconButton 
                          size="small" 
                          disabled={!canWrite} 
                          color={canWrite ? "default" : "default"} // Don't show red if disabled
                          onClick={() => { setGuestToDeleteId(guest.id); setOpenConfirmDelete(true); }}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </span>
                    </Tooltip>

                  </div>
                </div>
                <Divider className="my-2" />
                <div className="flex justify-between items-center mt-3">
                  <span className="text-sm text-gray-600">RSVP:</span>
                  <Tooltip title={!canWrite ? disabledTooltip : ""}>
                    <span>
                      <select 
                        disabled={!canWrite}
                        value={guest.rsvpStatus} 
                        onChange={(e) => updateGuestStatus(guest.id, e.target.value as any)} 
                        className={`text-sm rounded px-2 py-1 font-medium border ${getRSVPClass(guest.rsvpStatus)} ${!canWrite ? 'opacity-60 cursor-not-allowed' : ''}`}
                      >
                        <option value="Confirmed">Confirmed</option>
                        <option value="Pending">Pending</option>
                        <option value="Declined">Declined</option>
                      </select>
                    </span>
                  </Tooltip>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        {renderPagination()}
        {renderDialogs()}
      </div>
    );
  }

  // --- TABLET & DESKTOP VIEW ---
  return (
    <div 
      className="min-h-screen bg-[#F4F6F8] transition-all duration-300"
      style={{ 
        marginLeft: isMobileView ? 0 : "var(--drawer-width, 240px)",
        padding: isMobileView ? "16px" : "32px",
      }}
    >
      <div className="max-w-7xl mx-auto flex flex-col h-full">
        <div className="flex justify-between items-center mb-8">
          <h1 className={`${isTabletView ? "text-2xl" : "text-4xl"} font-bold`}>Guests</h1>
          {renderHeaderButtons()}
        </div>

        {/* Filters */}
        <div className="p-4 bg-white rounded-lg flex items-center gap-4 mb-8 shadow">
           {/* ... Search ... */}
          <div className="flex items-center gap-2 flex-1 bg-[#F4F6F8] rounded-md px-3 py-2">
            <SearchIcon sx={{ fontSize: 18 }} />
            <input className="w-full bg-transparent outline-none" placeholder="Search guests" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          </div>
           {/* ... Dropdowns ... */}
          <div className="relative">
            <button className="inline-flex items-center gap-2 border rounded-md px-4 py-2 bg-white" onClick={() => setIsAttendingOpen(!isAttendingOpen)}>
              {filterAttending || "RSVP"} <ExpandMoreIcon sx={{ fontSize: 16 }} />
            </button>
            {isAttendingOpen && (
              <div className="absolute right-0 mt-2 bg-white border rounded-md shadow-md w-32 z-10">
                {["Confirmed", "Pending", "Declined"].map((status) => (
                  <button key={status} className="block w-full text-left px-4 py-2 hover:bg-gray-50" onClick={() => { setFilterAttending(status as any); setIsAttendingOpen(false); }}>{status}</button>
                ))}
                <button className="block w-full px-4 py-2 hover:bg-gray-50 text-left border-t" onClick={() => { setFilterAttending(null); setIsAttendingOpen(false); }}>All</button>
              </div>
            )}
          </div>
          <div className="relative">
            <button className="inline-flex items-center gap-2 border rounded-md px-4 py-2 bg-white" onClick={() => setIsSideOpen(!isSideOpen)}>
              {filterSide || "Side"} <ExpandMoreIcon sx={{ fontSize: 16 }} />
            </button>
            {isSideOpen && (
              <div className="absolute right-0 mt-2 bg-white border rounded-md shadow-md w-32 z-10">
                {["Bride", "Groom"].map((side) => (
                  <button key={side} className="block w-full text-left px-4 py-2 hover:bg-gray-50" onClick={() => { setFilterSide(side as any); setIsSideOpen(false); }}>{side}</button>
                ))}
                <button className="block w-full px-4 py-2 hover:bg-gray-50 text-left border-t" onClick={() => { setFilterSide(null); setIsSideOpen(false); }}>All</button>
              </div>
            )}
          </div>
        </div>

        {/* Guest Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="flex bg-gray-50 py-4 px-6 border-b font-bold text-gray-700">
            <span style={{ flex: 1.5 }}>Name</span>
            <span style={{ flex: 1 }}>Side</span>
            <span style={{ flex: 0.7 }}>RSVP</span>
            <span style={{ flex: 0.6, textAlign: "right" }}>Actions</span>
          </div>
          <div className="divide-y">
            {guests.length === 0 ? (
              <div className="p-12 text-center text-gray-500">No guests found.</div>
            ) : (
              guests.map((guest) => (
                <div key={guest.id} className="flex items-center py-4 px-6 hover:bg-gray-50 transition">
                  <span style={{ flex: 1.5 }} className="font-medium">{guest.name}</span>
                  <span style={{ flex: 1 }} className="text-gray-500">{guest.side}</span>
                  <div style={{ flex: 0.7 }}>
                     {/* DISABLED RSVP SELECT */}
                    <Tooltip title={!canWrite ? disabledTooltip : ""}>
                      <span>
                        <select 
                          disabled={!canWrite}
                          value={guest.rsvpStatus} 
                          onChange={(e) => updateGuestStatus(guest.id, e.target.value as any)} 
                          className={`text-sm rounded-md px-3 py-1.5 border font-medium ${getRSVPClass(guest.rsvpStatus)} ${!canWrite ? 'opacity-60 cursor-not-allowed' : ''}`}
                        >
                          <option value="Confirmed">Confirmed</option>
                          <option value="Pending">Pending</option>
                          <option value="Declined">Declined</option>
                        </select>
                      </span>
                    </Tooltip>
                  </div>
                  <div style={{ flex: 0.6 }} className="flex justify-end gap-2">
                    <IconButton size="small" onClick={() => router.push(`/guest/single?id=${guest.id}&view=true`)}><VisibilityIcon /></IconButton>
                    
                    {/* EDIT BUTTON (Desktop) */}
                    <Tooltip title={!canWrite ? disabledTooltip : "Edit"}>
                      <span>
                        <IconButton 
                          size="small" 
                          disabled={!canWrite}
                          onClick={() => router.push(`/guest/single?id=${guest.id}`)}
                        >
                          <EditIcon />
                        </IconButton>
                      </span>
                    </Tooltip>

                    {/* DELETE BUTTON (Desktop) */}
                    <Tooltip title={!canWrite ? disabledTooltip : "Delete"}>
                      <span>
                        <IconButton 
                          size="small" 
                          disabled={!canWrite}
                          onClick={() => { setGuestToDeleteId(guest.id); setOpenConfirmDelete(true); }}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </span>
                    </Tooltip>
                  </div>
                </div>
              ))
            )}
          </div>
          {renderPagination()}
        </div>
      </div>
      {renderDialogs()}
    </div>
  );
};

export default withAuth(GuestPage);