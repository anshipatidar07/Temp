// "use client";

// import React, { useRef, useState, useEffect, useCallback } from 'react';
// import { useRouter } from 'next/navigation';
// import SearchIcon from '@mui/icons-material/Search';
// import AddIcon from '@mui/icons-material/Add';
// import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
// import { withAuth } from '../../components/withAuth';
// import { useSession } from 'next-auth/react';
// import VisibilityIcon from '@mui/icons-material/Visibility';
// import EditIcon from '@mui/icons-material/Edit'
// import { CircularProgress, Snackbar, Alert, Dialog, DialogTitle, DialogActions, Button, IconButton, Tooltip, useTheme, useMediaQuery, Card, CardContent, Typography, Divider } from "@mui/material";
// import DeleteIcon from '@mui/icons-material/Delete';
// import { useSelector } from 'react-redux';
// import { RootState } from '../../lib/store';
// import { GuestListSkeleton } from '@/components/ui/skeletons/guest-list';

// // ... (Interfaces remain the same)
// interface BackendGuest {
//   id: string;
//   family_head_name: string;
//   first_name: string;
//   last_name: string;
//   gender: string;
//   side: string;
//   phoneNo: string;
//   whatsappNo: string;
//   is_family_head: boolean;
//   number_of_kids: number;
//   rsvpStatus: "Confirmed" | "Declined" | "Pending";
//   guest_category: string;
//   accomodation_status: "Required" | "Pending" | "Not Required";
//   transport_status: "Arranged" | "Pending" | "Not Required";
//   events: string[];
// }

// interface GuestResponse {
//   eventId: string;
//   totalGuests: number;
//   roomsAllocated: number;
//   transportArranged: number;
//   guests: BackendGuest[];
// }

// interface Guest {
//   id: string;
//   name: string;
//   side: string;
//   attending: boolean;
//   rsvpStatus: "Confirmed" | "Declined" | "Pending";
// }

// const GuestPage = () => {
//   const router = useRouter();
//   const [guests, setGuests] = useState<Guest[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);
//   const [searchQuery, setSearchQuery] = useState<string>('');
//   const [filterAttending, setFilterAttending] = useState<"Confirmed" | "Declined" | "Pending" | null>(null);
//   const [filterAll, setFilterAll] = useState<"Bride" | "Groom" | null>(null);
//   const { data: session } = useSession();
//   const { selectedEvent } = useSelector((state: RootState) => state.event);

//   const [isAttendingOpen, setIsAttendingOpen] = useState(false);
//   const [isAllOpen, setIsAllOpen] = useState(false);
//   const [totalGuests, setTotalGuests] = useState(0);

//   const [currentPage, setCurrentPage] = useState(1);
//   const guestsPerPage = 10;

//   const [openConfirmDelete, setOpenConfirmDelete] = useState(false);
//   const [guestToDeleteId, setGuestToDeleteId] = useState<string | null>(null);

//   const [snackbar, setSnackbar] = useState<{
//     open: boolean;
//     message: string;
//     severity: 'success' | 'error' | 'warning' | 'info'
//   }>({
//     open: false,
//     message: '',
//     severity: 'success'
//   });

//   // --- RESPONSIVE BREAKPOINTS ---
//   const theme = useTheme();
//   // Mobile: < 768px
//   const isMobileView = useMediaQuery(theme.breakpoints.down('md'));
//   // Tablet: >= 768px and < 1024px
//   const isTabletView = useMediaQuery(theme.breakpoints.between('md', 'lg'));
//   // Desktop: >= 1024px 

//   const handleCloseSnackbar = (event?: React.SyntheticEvent | Event, reason?: string) => {
//     if (reason === 'clickaway') return;
//     setSnackbar({ ...snackbar, open: false });
//   };

//   const fetchGuests = useCallback(async () => {
//     if (!selectedEvent?.id || !session?.accessToken) {
//       setLoading(false);
//       if (!selectedEvent?.id) setError("Please select an event to see the guest list.");
//       return;
//     }

//     try {
//       setLoading(true);
//       setError(null);
//       const response = await fetch(
//         `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/event/${selectedEvent.id}`,
//         {
//           method: 'GET',
//           headers: {
//             'Content-Type': 'application/json',
//             'Authorization': `Bearer ${session.accessToken}`,
//           },
//         }
//       );
//       if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

//       const data: GuestResponse = await response.json();
//       const transformedGuests: Guest[] = data.guests.map(guest => ({
//         id: guest.id,
//         name: `${guest.first_name} ${guest.last_name}`,
//         side: guest.side,
//         attending: guest.rsvpStatus === "Confirmed",
//         rsvpStatus: guest.rsvpStatus
//       }));
//       setGuests(transformedGuests);
//       setCurrentPage(1);
//     } catch (err) {
//       setError(err instanceof Error ? err.message : 'Failed to fetch guests');
//     } finally { setLoading(false); }
//   }, [selectedEvent?.id, session?.accessToken]);

//   useEffect(() => { fetchGuests(); }, [fetchGuests]);

//   const updateGuestStatus = async (guestId: string, newStatus: "Confirmed" | "Declined" | "Pending") => {
//     const previousGuests = [...guests];
//     setGuests(prev =>
//       prev.map(g =>
//         g.id === guestId ? { ...g, rsvpStatus: newStatus, attending: newStatus === "Confirmed" } : g
//       )
//     );

//     try {
//       const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/update/${guestId}`, {
//         method: 'PUT',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${session?.accessToken}`,
//         },
//         body: JSON.stringify({ rsvpStatus: newStatus }),
//       });

//       if (!response.ok) throw new Error("Failed to update");
//     } catch (error: any) {
//       console.error(error);
//       setGuests(previousGuests);
//       setSnackbar({ open: true, message: error.message || "Failed to update status", severity: "error" });
//     }
//   };

//   const deleteGuest = async () => {
//     setOpenConfirmDelete(false);
//     if (!guestToDeleteId) return;

//     const previousGuests = [...guests];
//     setGuests(prev => prev.filter(g => g.id !== guestToDeleteId));

//     try {
//       const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/delete/${guestToDeleteId}`, {
//         method: "DELETE",
//         headers: { "Authorization": `Bearer ${session?.accessToken}` },
//       });

//       if (!response.ok) throw new Error("Failed to delete");
//       setSnackbar({ open: true, message: "Guest deleted successfully", severity: "success" });
//     } catch (error: any) {
//       console.error(error);
//       setGuests(previousGuests);
//       setSnackbar({ open: true, message: error.message || "Failed to delete guest. Try again.", severity: "error" });
//     } finally {
//       setGuestToDeleteId(null);
//     }
//   };

//   const confirmDeleteGuest = (guestId: string) => {
//     setGuestToDeleteId(guestId);
//     setOpenConfirmDelete(true);
//   };

//   // const filteredGuests = guests.filter(guest =>
//   //   guest.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
//   //   (filterAttending === null || guest.rsvpStatus === filterAttending) &&
//   //   (filterAll === null || guest.side === filterAll)
//   // );

//   const indexOfLastGuest = currentPage * guestsPerPage;
//   const indexOfFirstGuest = indexOfLastGuest - guestsPerPage;
//   // const currentGuests = filteredGuests.slice(indexOfFirstGuest, indexOfLastGuest);
//   // const totalPages = Math.ceil(filteredGuests.length / guestsPerPage);
  
//   const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

//   // Common UI Components
//   const renderPagination = () => (
//      filteredGuests.length > guestsPerPage && (
//       <div className="flex justify-center items-center py-4 border-t mt-4 gap-1">
//         <button onClick={() => paginate(currentPage - 1)} disabled={currentPage === 1} className="px-3 py-1 border rounded-md disabled:opacity-50">Prev</button>
//         <span className="text-sm text-gray-600">Page {currentPage} of {totalPages}</span>
//         <button onClick={() => paginate(currentPage + 1)} disabled={currentPage === totalPages} className="px-3 py-1 border rounded-md disabled:opacity-50">Next</button>
//       </div>
//     )
//   );

//   const renderDialogs = () => (
//     <>
//       <Dialog open={openConfirmDelete} onClose={() => setOpenConfirmDelete(false)}>
//         <DialogTitle>Are you sure you want to delete this guest?</DialogTitle>
//         <DialogActions>
//           <Button onClick={() => setOpenConfirmDelete(false)}>Cancel</Button>
//           <Button color="error" onClick={deleteGuest}>Delete</Button>
//         </DialogActions>
//       </Dialog>
//       <Snackbar open={snackbar.open} autoHideDuration={6000} onClose={handleCloseSnackbar} anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}>
//         <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} variant="filled" sx={{ width: '100%' }}>{snackbar.message}</Alert>
//       </Snackbar>
//     </>
//   );

//   if (loading) return <GuestListSkeleton />;

//   // ==================================================================================
//   // RETURN 1: MOBILE VIEW (< 900px) - Card Based Layout
//   // ==================================================================================
//   if (isMobileView) {
//     return (
//       <div className="pb-20">
//         <div className="p-4 bg-[#F4F6F8] min-h-screen">
//             {/* Header Stacked */}
//             <div className="flex flex-col gap-4 mb-6">
//                 <h1 className="text-3xl font-bold text-gray-800">Guests</h1>
//                 <div className="flex gap-2 w-full">
//                     <button className="flex-1 items-center justify-center gap-2 bg-[#2D3748] text-white px-3 py-3 rounded-md text-sm font-medium" onClick={() => router.push('/guest/single')}>
//                         <AddIcon sx={{ fontSize: 16 }} /> Add
//                     </button>
//                     <button className="flex-1 items-center justify-center gap-2 bg-[#2D3748] text-white px-3 py-3 rounded-md text-sm font-medium" onClick={() => router.push('/guest/bulk-upload')}>
//                          Bulk Upload
//                     </button>
//                 </div>
//             </div>

//             {/* Stacked Filters */}
//             <div className="bg-white p-4 rounded-lg shadow mb-6 flex flex-col gap-3">
//                  <div className="flex items-center gap-2 bg-[#F4F6F8] rounded-md px-3 py-2">
//                     <SearchIcon sx={{ fontSize: 18 }} />
//                     <input className="w-full bg-transparent outline-none text-sm" placeholder="Search guests..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
//                 </div>
//                 <div className="flex gap-2">
//                     <select className="w-1/2 p-2 border rounded text-sm" onChange={(e) => setFilterAttending(e.target.value as any || null)}>
//                         <option value="">All RSVP</option>
//                         <option value="Confirmed">Confirmed</option>
//                         <option value="Pending">Pending</option>
//                         <option value="Declined">Declined</option>
//                     </select>
//                     <select className="w-1/2 p-2 border rounded text-sm" onChange={(e) => setFilterAll(e.target.value as any || null)}>
//                         <option value="">All Sides</option>
//                         <option value="Bride">Bride</option>
//                         <option value="Groom">Groom</option>
//                     </select>
//                 </div>
//             </div>

//             {/* Card List for Mobile */}
//             <div className="space-y-4">
//                 {currentGuests.length === 0 ? <p className="text-center text-gray-500">No guests found.</p> :
//                 currentGuests.map(guest => (
//                     <Card key={guest.id} className="shadow-sm">
//                         <CardContent className="p-4 relative">
//                             <div className="flex justify-between items-start mb-2">
//                                 <div>
//                                     <h3 className="font-bold text-lg">{guest.name}</h3>
//                                     <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 bg-gray-100 px-2 py-0.5 rounded">{guest.side}</span>
//                                 </div>
//                                 <div className="flex gap-1">
//                                     <IconButton size="small" onClick={() => router.push(`/guest/single?id=${guest.id}&view=true`)}><VisibilityIcon fontSize="small"/></IconButton>
//                                     <IconButton size="small" onClick={() => router.push(`/guest/single?id=${guest.id}`)}><EditIcon fontSize="small"/></IconButton>
//                                     <IconButton size="small" onClick={() => confirmDeleteGuest(guest.id)}><DeleteIcon fontSize="small"/></IconButton>
//                                 </div>
//                             </div>
                            
//                             <Divider className="my-2"/>
                            
//                             <div className="flex justify-between items-center mt-3">
//                                 <span className="text-sm text-gray-600">RSVP:</span>
//                                 <select 
//                                     value={guest.rsvpStatus} 
//                                     onChange={(e) => updateGuestStatus(guest.id, e.target.value as any)}
//                                     className={`text-sm rounded px-2 py-1 font-medium border ${
//                                       guest.rsvpStatus === 'Confirmed' ? 'bg-green-50 text-green-700 border-green-200' : 
//                                       guest.rsvpStatus === 'Declined' ? 'bg-red-50 text-red-700 border-red-200' : 
//                                       'bg-yellow-50 text-yellow-700 border-yellow-200'
//                                     }`}
//                                 >
//                                     <option value="Confirmed">Confirmed</option>
//                                     <option value="Pending">Pending</option>
//                                     <option value="Declined">Declined</option>
//                                 </select>
//                             </div>
//                         </CardContent>
//                     </Card>
//                 ))}
//             </div>
//             {renderPagination()}
//         </div>
//         {renderDialogs()}
//       </div>
//     );
//   }

//   // ==================================================================================
//   // RETURN 2: TABLET/IPAD VIEW (900px - 1200px) - Compact Table
//   // ==================================================================================
//   if (isTabletView) {
//     return (
//       <div style={{ marginLeft: 'var(--drawer-width, 240px)' }}> 
//          <div className="p-6 bg-[#F4F6F8] min-h-screen relative">
            
//             {/* Tablet Header */}
//             <div className="flex justify-between items-center mb-6">
//                 <h1 className="text-2xl font-bold">Guests</h1>
//                 <div className='flex gap-2'>
//                      <button className="flex items-center gap-1 bg-[#2D3748] text-white px-3 py-2 rounded-md text-sm" onClick={() => router.push('/guest/single')}>
//                         <AddIcon fontSize="small" /> Add
//                     </button>
//                     <button className="flex items-center gap-1 bg-[#2D3748] text-white px-3 py-2 rounded-md text-sm" onClick={() => router.push('/guest/bulk-upload')}>
//                         <AddIcon fontSize="small" /> Bulk
//                     </button>
//                 </div>
//             </div>

//             {/* Tablet Filters */}
//             <div className="bg-white p-4 rounded-lg shadow mb-6">
//                 <div className="flex flex-col gap-4">
//                      <div className="flex items-center gap-2 bg-[#F4F6F8] rounded-md px-3 py-2 w-full">
//                         <SearchIcon fontSize="small" />
//                         <input className="w-full bg-transparent outline-none" placeholder="Search guests..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
//                     </div>
//                     <div className="flex gap-4">
//                         <select className="border rounded px-3 py-2 flex-1" value={filterAttending || ''} onChange={e => setFilterAttending(e.target.value as any || null)}>
//                             <option value="">Filter RSVP</option>
//                             <option value="Confirmed">Confirmed</option>
//                             <option value="Pending">Pending</option>
//                             <option value="Declined">Declined</option>
//                         </select>
//                          <select className="border rounded px-3 py-2 flex-1" value={filterAll || ''} onChange={e => setFilterAll(e.target.value as any || null)}>
//                             <option value="">Filter Side</option>
//                             <option value="Bride">Bride</option>
//                             <option value="Groom">Groom</option>
//                         </select>
//                     </div>
//                 </div>
//             </div>

//             {/* Tablet List - Compact Table */}
//             <div className="bg-white rounded-lg shadow overflow-hidden">
//                 <div className="flex bg-gray-100 py-3 px-4 font-semibold text-sm text-gray-600">
//                     <div className="flex-1">Name / Side</div>
//                     <div className="w-32 text-center">RSVP</div>
//                     <div className="w-24 text-right">Actions</div>
//                 </div>
                
//                 {currentGuests.map(guest => (
//                      <div key={guest.id} className="flex items-center border-b p-4 hover:bg-gray-50 transition">
//                          <div className="flex-1 flex flex-col">
//                              <span className="font-medium">{guest.name}</span>
//                              <span className="text-xs text-gray-500">{guest.side}</span>
//                          </div>
//                          <div className="w-32 flex justify-center">
//                              <select 
//                                 value={guest.rsvpStatus} 
//                                 onChange={(e) => updateGuestStatus(guest.id, e.target.value as any)}
//                                 className={`text-xs rounded px-2 py-1 border cursor-pointer ${
//                                   guest.rsvpStatus === 'Confirmed' ? 'bg-green-50 text-green-700 border-green-200' : 
//                                   guest.rsvpStatus === 'Declined' ? 'bg-red-50 text-red-700 border-red-200' : 
//                                   'bg-yellow-50 text-yellow-700 border-yellow-200'
//                                 }`}
//                              >
//                                 <option value="Confirmed">Confirmed</option>
//                                 <option value="Pending">Pending</option>
//                                 <option value="Declined">Declined</option>
//                             </select>
//                          </div>
//                          <div className="w-24 flex justify-end gap-1">
//                              <IconButton size="small" onClick={() => router.push(`/guest/single?id=${guest.id}&view=true`)}><VisibilityIcon fontSize="small"/></IconButton>
//                              <IconButton size="small" onClick={() => router.push(`/guest/single?id=${guest.id}`)}><EditIcon fontSize="small"/></IconButton>
//                              <IconButton size="small" onClick={() => confirmDeleteGuest(guest.id)}><DeleteIcon fontSize="small"/></IconButton>
//                          </div>
//                      </div>
//                 ))}
//                 {renderPagination()}
//             </div>
//          </div>
//          {renderDialogs()}
//       </div>
//     );
//   }

//   // ==================================================================================
//   // RETURN 3: DESKTOP VIEW (> 1200px) - Full Spacious Table
//   // ==================================================================================
//   return (
//     <div style={{ marginLeft: 'var(--drawer-width, 240px)' }}>
//       <div className="p-6 bg-[#F4F6F8] min-h-screen relative">
//         <div className="flex justify-between items-center mb-8">
//           <h1 className="text-4xl font-bold">Guests</h1>
//           <div className='flex flex-col space-y-2'>
//             <button className="inline-flex items-center gap-2 bg-[#2D3748] hover:bg-[#1A202C] text-white px-4 py-2 rounded-md" onClick={() => router.push('/guest/single')}>
//               <AddIcon sx={{ fontSize: 18 }} /> Add Guest
//             </button>
//             <button className="inline-flex items-center gap-2 bg-[#2D3748] hover:bg-[#1A202C] text-white px-4 py-2 rounded-md" onClick={() => router.push('/guest/bulk-upload')}>
//               <AddIcon sx={{ fontSize: 18 }} /> Bulk Upload Guest
//             </button>
//           </div>
//         </div>

//         {/* Desktop Search + Filters */}
//         <div className="p-4 bg-white rounded-lg flex items-center gap-4 mb-8 shadow">
//           <div className="flex items-center gap-2 flex-1 bg-[#F4F6F8] rounded-md px-3 py-2">
//             <SearchIcon sx={{ fontSize: 18 }} />
//             <input className="w-full bg-transparent outline-none" placeholder="Search guests" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
//           </div>

//           <div className="relative">
//             <button className="inline-flex items-center gap-2 border rounded-md px-4 py-2" onClick={() => setIsAttendingOpen(v => !v)}>
//               {filterAttending || "RSVP"} <ExpandMoreIcon sx={{ fontSize: 16 }} />
//             </button>
//             {isAttendingOpen && (
//               <div className="absolute right-0 mt-2 bg-white border rounded-md shadow-md w-32 z-10">
//                 {["Confirmed", "Pending", "Declined"].map(status => (
//                   <button key={status} className="block w-full text-left px-4 py-2 hover:bg-gray-50" onClick={() => { setFilterAttending(status as any); setIsAttendingOpen(false); }}>{status}</button>
//                 ))}
//                 <button className="block w-full px-4 py-2 hover:bg-gray-50" onClick={() => { setFilterAttending(null); setIsAttendingOpen(false); }}>All</button>
//               </div>
//             )}
//           </div>

//           <div className="relative">
//             <button className="inline-flex items-center gap-2 border rounded-md px-4 py-2" onClick={() => setIsAllOpen(v => !v)}>
//               {filterAll || "Side"} <ExpandMoreIcon sx={{ fontSize: 16 }} />
//             </button>
//             {isAllOpen && (
//               <div className="absolute right-0 mt-2 bg-white border rounded-md shadow-md w-32 z-10">
//                 {["Bride", "Groom"].map(side => (
//                   <button key={side} className="block w-full text-left px-4 py-2 hover:bg-gray-50" onClick={() => { setFilterAll(side as any); setIsAllOpen(false); }}>{side}</button>
//                 ))}
//                 <button className="block w-full px-4 py-2 hover:bg-gray-50" onClick={() => { setFilterAll(null); setIsAllOpen(false); }}>All</button>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Desktop Guest List Table */}
//         <div className="bg-white rounded-lg shadow min-h-[400px]">
//           <div className="flex justify-between items-center bg-gray-50 py-4 px-6 border-b">
//             <span className="font-bold" style={{ flex: 1.5 }}>Name</span>
//             <span className="font-bold" style={{ flex: 1 }}>Side</span>
//             <span className="font-bold" style={{ flex: 0.7 }}>RSVP</span>
//             <span className="font-bold" style={{ flex: 0.6, textAlign: 'right' }}>Actions</span>
//           </div>

//           <div className="flex-1 overflow-y-auto">
//             {currentGuests.length === 0 ? (
//                 <div className="text-center py-12 text-gray-500">No guests found.</div>
//             ) : (
//               <ul className="m-0 p-0 list-none">
//                 {currentGuests.map((guest) => (
//                   <li key={guest.id} className="flex justify-between items-center p-4 border-b border-[#E2E8F0] last:border-b-0">
//                     <span style={{ flex: 1.5 }} className="text-[16px]">{guest.name}</span>
//                     <span style={{ flex: 1 }} className="text-gray-500">{guest.side}</span>
//                     <div style={{ flex: 0.7 }}>
//                       <select value={guest.rsvpStatus} onChange={(e) => updateGuestStatus(guest.id, e.target.value as any)}
//                         className={`text-sm rounded-md px-3 py-1.5 border outline-none cursor-pointer font-medium transition-colors ${
//                           guest.rsvpStatus === 'Confirmed' ? 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100' :
//                           guest.rsvpStatus === 'Declined' ? 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100' :
//                           'bg-yellow-50 text-yellow-700 border-yellow-200 hover:bg-yellow-100'
//                         }`}
//                       >
//                         <option value="Confirmed">Confirmed</option>
//                         <option value="Pending">Pending</option>
//                         <option value="Declined">Declined</option>
//                       </select>
//                     </div>
//                     <div style={{ flex: 0.6 }} className="flex justify-end gap-4 text-lg">
//                       <button className="text-gray-600 hover:text-gray-800" onClick={() => router.push(`/guest/single?id=${guest.id}&view=true`)}><VisibilityIcon /></button>
//                       <button className="text-gray-600 hover:text-gray-800" onClick={() => router.push(`/guest/single?id=${guest.id}`)}><EditIcon /></button>
//                       <Tooltip title="Delete Guest">
//                         <IconButton onClick={() => confirmDeleteGuest(guest.id)}><DeleteIcon /></IconButton>
//                       </Tooltip>
//                     </div>
//                   </li>
//                 ))}
//               </ul>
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

// "use client";

// import React, { useState, useEffect, useCallback } from "react";
// import { useRouter } from "next/navigation";
// import { withAuth } from "../../components/withAuth";
// import { useSession } from "next-auth/react";
// import { useSelector } from "react-redux";
// import { RootState } from "../../lib/store";

// import SearchIcon from "@mui/icons-material/Search";
// import AddIcon from "@mui/icons-material/Add";
// import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import EditIcon from "@mui/icons-material/Edit";
// import DeleteIcon from "@mui/icons-material/Delete";

// import {
//   Dialog,
//   DialogTitle,
//   DialogActions,
//   Button,
//   Snackbar,
//   Alert,
//   IconButton,
//   Tooltip,
//   useTheme,
//   useMediaQuery,
//   Card,
//   CardContent,
//   Divider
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

// /* ================= COMPONENT ================= */

// const GuestPage = () => {
//   const router = useRouter();
//   const { data: session } = useSession();
//   const { selectedEvent } = useSelector((state: RootState) => state.event);

//   const theme = useTheme();
//   const isMobileView = useMediaQuery(theme.breakpoints.down("md"));
//   const isTabletView = useMediaQuery(theme.breakpoints.between("md", "lg"));

//   /* ===== SSRM STATES ===== */

//   const [guests, setGuests] = useState<Guest[]>([]);
//   const [totalGuests, setTotalGuests] = useState(0);
//   const [currentPage, setCurrentPage] = useState(1);
//   const guestsPerPage = 10;

//   const [searchQuery, setSearchQuery] = useState("");
//   const [filterAttending, setFilterAttending] =
//     useState<"Confirmed" | "Declined" | "Pending" | null>(null);
//   const [filterSide, setFilterSide] =
//     useState<"Bride" | "Groom" | null>(null);

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   const [openConfirmDelete, setOpenConfirmDelete] = useState(false);
//   const [guestToDeleteId, setGuestToDeleteId] = useState<string | null>(null);

//   const [snackbar, setSnackbar] = useState({
//     open: false,
//     message: "",
//     severity: "success" as "success" | "error"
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
//         search: searchQuery
//       });

//       if (filterAttending) params.append("rsvpStatus", filterAttending);
//       if (filterSide) params.append("side", filterSide);

//       const res = await fetch(
//         `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/event/ssrm?${params}`,
//         {
//           headers: {
//             Authorization: `Bearer ${session.accessToken}`,
//             "Cache-Control": "no-cache"
//           },
//           cache: "no-store"

//         }
//       );
//       console.log("Response from SSRM:", res.status);
//       if (!res.ok) throw new Error("Failed to fetch guests");

//       const data = await res.json();
//       console.log("Data from SSRM:", data);
//       setGuests(
//         data.rows.map((g: BackendGuest) => ({
//           id: g.id,
//           name: `${g.first_name} ${g.last_name}`,
//           side: g.side,
//           rsvpStatus: g.rsvpStatus,
//           attending: g.rsvpStatus === "Confirmed"
//         }))
//       );

//       setTotalGuests(data.totalCount);
//       setError(null);
//     } catch (err: any) {
//       setError(err.message || "Error fetching guests");
//     } finally {
//       setLoading(false);
//     }
//   }, [
//     selectedEvent?.id,
//     session?.accessToken,
//     currentPage,
//     searchQuery,
//     filterAttending,
//     filterSide
//   ]);

//   /* ================= EFFECTS ================= */

//   useEffect(() => {
//     fetchGuests();
//   }, [fetchGuests]);

//   // debounce search + filters
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setCurrentPage(1);
//       fetchGuests();
//     }, 400);

//     return () => clearTimeout(timer);
//   }, [searchQuery, filterAttending, filterSide]);

//   /* ================= ACTIONS ================= */

//   const updateGuestStatus = async (
//     guestId: string,
//     newStatus: "Confirmed" | "Declined" | "Pending"
//   ) => {
//     const prev = [...guests];
//     setGuests(g =>
//       g.map(x =>
//         x.id === guestId
//           ? { ...x, rsvpStatus: newStatus, attending: newStatus === "Confirmed" }
//           : x
//       )
//     );

//     try {
//       const res = await fetch(
//         `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/update/${guestId}`,
//         {
//           method: "PUT",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${session?.accessToken}`
//           },
//           body: JSON.stringify({ rsvpStatus: newStatus })
//         }
//       );

//       if (!res.ok) throw new Error();
//     } catch {
//       setGuests(prev);
//       setSnackbar({
//         open: true,
//         message: "Failed to update RSVP",
//         severity: "error"
//       });
//     }
//   };

//   const deleteGuest = async () => {
//     if (!guestToDeleteId) return;
//     setOpenConfirmDelete(false);

//     try {
//       await fetch(
//         `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/delete/${guestToDeleteId}`,
//         {
//           method: "DELETE",
//           headers: {
//             Authorization: `Bearer ${session?.accessToken}`
//           }
//         }
//       );
//       fetchGuests();
//       setSnackbar({
//         open: true,
//         message: "Guest deleted",
//         severity: "success"
//       });
//     } catch {
//       setSnackbar({
//         open: true,
//         message: "Delete failed",
//         severity: "error"
//       });
//     }
//   };

//   /* ================= PAGINATION ================= */

//   const totalPages = Math.ceil(totalGuests / guestsPerPage);

//   /* ================= UI ================= */

//   if (loading) return <GuestListSkeleton />;

//   /* ============ DESKTOP / TABLET (shared) ============ */

//   return (
//     <div style={{ marginLeft: isMobileView ? 0 : "240px" }}>
//       <div className="p-6 bg-[#F4F6F8] min-h-screen">
//         <div className="flex justify-between mb-6">
//           <h1 className="text-3xl font-bold">Guests</h1>
//           <div className="flex gap-2">
//             <button
//               className="bg-[#2D3748] text-white px-4 py-2 rounded"
//               onClick={() => router.push("/guest/single")}
//             >
//               <AddIcon /> Add
//             </button>
//             <button
//               className="bg-[#2D3748] text-white px-4 py-2 rounded"
//               onClick={() => router.push("/guest/bulk-upload")}
//             >
//               Bulk Upload
//             </button>
//           </div>
//         </div>

//         {/* Search + Filters */}
//         <div className="bg-white p-4 rounded shadow flex gap-4 mb-6">
//           <div className="flex items-center gap-2 flex-1 bg-gray-100 px-3 py-2 rounded">
//             <SearchIcon />
//             <input
//               className="bg-transparent outline-none w-full"
//               placeholder="Search guests"
//               value={searchQuery}
//               onChange={e => setSearchQuery(e.target.value)}
//             />
//           </div>

//           <select
//             className="border px-3 py-2 rounded"
//             value={filterAttending || ""}
//             onChange={e =>
//               setFilterAttending((e.target.value as any) || null)
//             }
//           >
//             <option value="">All RSVP</option>
//             <option value="Confirmed">Confirmed</option>
//             <option value="Pending">Pending</option>
//             <option value="Declined">Declined</option>
//           </select>

//           <select
//             className="border px-3 py-2 rounded"
//             value={filterSide || ""}
//             onChange={e => setFilterSide((e.target.value as any) || null)}
//           >
//             <option value="">All Sides</option>
//             <option value="Bride">Bride</option>
//             <option value="Groom">Groom</option>
//           </select>
//         </div>

//         {/* LIST */}
//         <div className="bg-white rounded shadow">
//           {guests.length === 0 ? (
//             <div className="p-8 text-center text-gray-500">
//               No guests found
//             </div>
//           ) : (
//             guests.map(g => (
//               <div
//                 key={g.id}
//                 className="flex justify-between items-center p-4 border-b"
//               >
//                 <div>
//                   <div className="font-medium">{g.name}</div>
//                   <div className="text-xs text-gray-500">{g.side}</div>
//                 </div>

//                 <select
//                   value={g.rsvpStatus}
//                   onChange={e =>
//                     updateGuestStatus(g.id, e.target.value as any)
//                   }
//                   className="border px-2 py-1 rounded"
//                 >
//                   <option value="Confirmed">Confirmed</option>
//                   <option value="Pending">Pending</option>
//                   <option value="Declined">Declined</option>
//                 </select>

//                 <div className="flex gap-2">
//                   <IconButton
//                     onClick={() =>
//                       router.push(`/guest/single?id=${g.id}&view=true`)
//                     }
//                   >
//                     <VisibilityIcon />
//                   </IconButton>
//                   <IconButton
//                     onClick={() =>
//                       router.push(`/guest/single?id=${g.id}`)
//                     }
//                   >
//                     <EditIcon />
//                   </IconButton>
//                   <IconButton
//                     onClick={() => {
//                       setGuestToDeleteId(g.id);
//                       setOpenConfirmDelete(true);
//                     }}
//                   >
//                     <DeleteIcon />
//                   </IconButton>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>

//         {/* Pagination */}
//         {totalPages > 1 && (
//           <div className="flex justify-center gap-4 mt-6">
//             <button
//               disabled={currentPage === 1}
//               onClick={() => setCurrentPage(p => p - 1)}
//             >
//               Prev
//             </button>
//             <span>
//               Page {currentPage} of {totalPages}
//             </span>
//             <button
//               disabled={currentPage === totalPages}
//               onClick={() => setCurrentPage(p => p + 1)}
//             >
//               Next
//             </button>
//           </div>
//         )}
//       </div>

//       {/* Dialogs */}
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

// MUI Icons
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

// MUI Components
import {
  Dialog,
  DialogTitle,
  DialogActions,
  Button,
  Snackbar,
  Alert,
  IconButton,
  Tooltip,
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

  // Debounce Search
  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentPage(1);
      fetchGuests();
    }, 400);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  /* ================= ACTIONS ================= */

  const updateGuestStatus = async (guestId: string, newStatus: "Confirmed" | "Declined" | "Pending") => {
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

  /* ================= RENDER LOGIC (RESPONSIVE) ================= */

  // --- MOBILE VIEW ---
  if (isMobileView) {
    return (
      <div className="pb-20 p-4 bg-[#F4F6F8] min-h-screen">
        <div className="flex flex-col gap-4 mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Guests</h1>
          <div className="flex gap-2 w-full">
            <button className="flex-1 flex items-center justify-center gap-2 bg-pink-500 hover:bg-pink-600 text-white px-3 py-3 rounded-md text-sm" onClick={() => router.push("/guest/single")}>
              <AddIcon sx={{ fontSize: 16 }} /> Add
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 bg-pink-500 hover:bg-pink-600 text-white px-3 py-3 rounded-md text-sm" onClick={() => router.push("/guest/bulk-upload")}>
              Bulk Upload
            </button>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow mb-6 flex flex-col gap-3">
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
                    <IconButton size="small" onClick={() => router.push(`/guest/single?id=${guest.id}`)}><EditIcon fontSize="small" /></IconButton>
                    <IconButton size="small" onClick={() => { setGuestToDeleteId(guest.id); setOpenConfirmDelete(true); }}><DeleteIcon fontSize="small" /></IconButton>
                  </div>
                </div>
                <Divider className="my-2" />
                <div className="flex justify-between items-center mt-3">
                  <span className="text-sm text-gray-600">RSVP:</span>
                  <select value={guest.rsvpStatus} onChange={(e) => updateGuestStatus(guest.id, e.target.value as any)} className={`text-sm rounded px-2 py-1 font-medium border ${getRSVPClass(guest.rsvpStatus)}`}>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Pending">Pending</option>
                    <option value="Declined">Declined</option>
                  </select>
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
      // 1. Adjusts the content to start after the sidebar on desktop
      marginLeft: isMobileView ? 0 : "var(--drawer-width, 240px)",
      // 2. Adds padding so content doesn't touch the top/edges of the navbar
      padding: isMobileView ? "16px" : "32px",
    }}
  >

      <div className="max-w-7xl mx-auto flex flex-col h-full">
        <div className="flex justify-between items-center mb-8">
          <h1 className={`${isTabletView ? "text-2xl" : "text-4xl"} font-bold`}>Guests</h1>
          <div className="flex flex-col gap-2">
            <button className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-md flex items-center gap-2 text-sm" onClick={() => router.push("/guest/single")}>
              <AddIcon sx={{ fontSize: 18 }} /> Add Guest
            </button>
            <button className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-md flex items-center gap-2 text-sm" onClick={() => router.push("/guest/bulk-upload")}>
              <AddIcon sx={{ fontSize: 18 }} /> Bulk Upload
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="p-4 bg-white rounded-lg flex items-center gap-4 mb-8 shadow">
          <div className="flex items-center gap-2 flex-1 bg-[#F4F6F8] rounded-md px-3 py-2">
            <SearchIcon sx={{ fontSize: 18 }} />
            <input className="w-full bg-transparent outline-none" placeholder="Search guests" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          </div>

          {/* RSVP Filter Dropdown */}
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

          {/* Side Filter Dropdown */}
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
                    <select value={guest.rsvpStatus} onChange={(e) => updateGuestStatus(guest.id, e.target.value as any)} className={`text-sm rounded-md px-3 py-1.5 border font-medium ${getRSVPClass(guest.rsvpStatus)}`}>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Pending">Pending</option>
                      <option value="Declined">Declined</option>
                    </select>
                  </div>
                  <div style={{ flex: 0.6 }} className="flex justify-end gap-2">
                    <IconButton size="small" onClick={() => router.push(`/guest/single?id=${guest.id}&view=true`)}><VisibilityIcon /></IconButton>
                    <IconButton size="small" onClick={() => router.push(`/guest/single?id=${guest.id}`)}><EditIcon /></IconButton>
                    <IconButton size="small" onClick={() => { setGuestToDeleteId(guest.id); setOpenConfirmDelete(true); }}><DeleteIcon /></IconButton>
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