 

// // "use client"
// // import React, { useState, useEffect } from 'react';
// // import {
// //   Table,
// //   TableBody,
// //   TableCell,
// //   TableContainer,
// //   TableHead,
// //   TableRow,
// //   Paper,
// //   TextField,
// //   Button,
// //   Chip,
// //   MenuItem,
// //   Select,
// //   FormControl,
// //   InputLabel,
// //   Typography,
// //   InputAdornment,
// //   Card,
// //   CardContent,
// //   useMediaQuery,
// //   useTheme,
// // } from '@mui/material';
// // import {
// //   Search as SearchIcon,
// //   CalendarToday,
// //   LocationOn,
// //   Person
// // } from '@mui/icons-material';
// // import EventlyNavbar from '../navbar/page';
// // import { useRouter } from 'next/navigation';
// // import { useSession } from "next-auth/react";

// // interface BasicEntity {
// //   [key: string]: unknown;
// // }

// // interface Resort {
// //   resort_name: string;
// //   [key: string]: unknown;
// // }

// // interface AdminData {
// //   fullName: string;
// // }

// // interface AdminResponseWrapper {
// //   admin: AdminData;
// // }

// // interface Event {
// //   id: string;
// //   adminId: string;
// //   name: string;
// //   description: string;
// //   startDate: string;
// //   endDate: string;
// //   totalGuests: number | null;
// //   totalRooms: number | null;
// //   totalTransports: number | null;
// //   contactPerson: string | null;
// //   contactNo: string | null;
// //   checkinTime: string | null;
// //   checkoutTime: string | null;
// //   draft: boolean;
// //   guests: BasicEntity[]; 
// //   subevents: BasicEntity[]; 
// //   transports: BasicEntity[]; 
// //   resorts: Resort[]; 
// //   clientName?: string;
// //   venue?: string;
// //   status: 'Ongoing' | 'Pending' | 'Completed';
// // }

// // const EventsPage = () => {
// //   const theme = useTheme();
// //   const isMobile = useMediaQuery(theme.breakpoints.down('md'));
// //   const router = useRouter();

// //   const handleViewClick = (eventId: string) => {
// //     router.push(`/superAdmin/eventlist/${eventId}`);
// //   };

// //   // State for filters
// //   const [searchTerm, setSearchTerm] = useState('');
// //   const [statusFilter, setStatusFilter] = useState(''); // This is for Ongoing/Pending/Completed
// //   const [dateFilter, setDateFilter] = useState('');
// //   const [venueFilter, setVenueFilter] = useState('');
  
// //   // NEW: State for switching between Active and Deleted events
// //   const [lifecycleFilter, setLifecycleFilter] = useState('active'); 

// //   const [events, setEvents] = useState<Event[]>([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState<string | null>(null);
  
// //   const getErrorMessage = (err: unknown): string => {
// //     return err instanceof Error ? err.message : 'An unknown error occurred.';
// //   };

// //   const { data: session } = useSession();

// //   if (!session || !session.user || !session.accessToken) return;

// //   useEffect(() => {
// //     const fetchEvents = async () => {
// //       try {
// //         setLoading(true);
        
// //         // Determine endpoint based on lifecycleFilter state
// //         const endpoint = lifecycleFilter === 'deleted' 
// //           ? `${process.env.NEXT_PUBLIC_API_URL}/api/events/deleted`
// //           : `${process.env.NEXT_PUBLIC_API_URL}/api/events/all`;

// //         const eventsResponse = await fetch(endpoint,
// //           {
// //             method: "GET",
// //             headers: {
// //               "Content-Type": "application/json",
// //               Authorization: `Bearer ${session.accessToken}`,
// //             },   
// //           }
// //         );

// //         if (!eventsResponse.ok) {
// //           throw new Error(`HTTP error! status: ${eventsResponse.status}`);
// //         }
        
// //         const data: { events: Event[] } = await eventsResponse.json(); 
// //         const fetchedEvents: Event[] = data.events || []; // fallback to empty array if undefined

// //         // Fetch client names for each event
// //         const eventsWithClientNames: Event[] = await Promise.all(
// //           fetchedEvents.map(async (event) => {
// //             try {
// //               const adminResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/single/${event.adminId}`);
// //               if (!adminResponse.ok) {
// //                 throw new Error(`HTTP error! status: ${adminResponse.status}`);
// //               }
// //               const adminDataWrapper: AdminResponseWrapper = await adminResponse.json(); 
// //               const clientName = adminDataWrapper.admin?.fullName || 'N/A';

// //               // Determine Venue
// //               const venue = event.resorts && event.resorts.length > 0
// //                 ? event.resorts.map(resort => resort.resort_name).join(', ')
// //                 : 'N/A';

// //               // Determine Status
// //               let eventStatus: 'Ongoing' | 'Pending' | 'Completed' = 'Pending';
// //               const currentDate = new Date();
// //               const startDate = new Date(event.startDate);
// //               const endDate = new Date(event.endDate);

// //               if (currentDate > endDate) {
// //                 eventStatus = 'Completed';
// //               } else if (currentDate >= startDate && currentDate <= endDate) {
// //                 eventStatus = 'Ongoing';
// //               }

// //               return { ...event, clientName, venue, status: eventStatus };

// //             } catch (adminError) {
// //               const errorMessage = getErrorMessage(adminError); 
// //               console.error(`Error fetching admin for event ${event.id}:`, errorMessage);

// //               return {
// //                 ...event,
// //                 clientName: 'Error',
// //                 venue: 'N/A',
// //                 status: 'Pending'
// //               };
// //             }
// //           })
// //         );

// //         setEvents(eventsWithClientNames);
// //       } catch (err) {
// //         const errorMessage = getErrorMessage(err); 
// //         setError(`Failed to fetch events: ${errorMessage}`);
// //         console.error('Error fetching events:', err);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchEvents();
// //     // Add lifecycleFilter to dependency array so it refetches when changed
// //   }, [lifecycleFilter, session.accessToken]);

// //   const getStatusColor = (status: string) => {
// //     switch (status) {
// //       case 'Ongoing':
// //         return { backgroundColor: '#e8f5e8', color: '#2e7d32' };
// //       case 'Pending':
// //         return { backgroundColor: '#fff3e0', color: '#f57c00' };
// //       case 'Completed':
// //         return { backgroundColor: '#e3f2fd', color: '#1976d2' };
// //       default:
// //         return { backgroundColor: '#f5f5f5', color: '#666' };
// //     }
// //   };

// //   const filteredEvents = events.filter(event => {
// //     const matchesSearch = event.clientName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
// //       event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
// //       event.venue?.toLowerCase().includes(searchTerm.toLowerCase());
// //     const matchesStatus = !statusFilter || event.status === statusFilter;
// //     const matchesDate = !dateFilter || event.startDate.includes(dateFilter);
// //     const matchesVenue = !venueFilter || event.venue?.toLowerCase().includes(venueFilter.toLowerCase());

// //     return matchesSearch && matchesStatus && matchesDate && matchesVenue;
// //   });

// //   // Mobile Card Component
// //   const EventCard = ({ event }: { event: Event }) => (
// //     <Card className="mb-4 shadow-sm">
// //       <CardContent className="p-4">
// //         <div className="flex justify-between items-start mb-3">
// //           <div>
// //             <Typography variant="h6" className="font-semibold text-gray-900 mb-1">
// //               {event.name}
// //             </Typography>
// //             <div className="flex items-center text-gray-600 mb-2">
// //               <Person className="w-4 h-4 mr-1" />
// //               <Typography variant="body2">{event.clientName}</Typography>
// //             </div>
// //             <div className="flex items-center text-gray-600 mb-2">
// //               <CalendarToday className="w-4 h-4 mr-1" />
// //               <Typography variant="body2">{event.startDate.split('T')[0]}</Typography>
// //             </div>
// //             <div className="flex items-center text-gray-600 mb-2">
// //               <LocationOn className="w-4 h-4 mr-1" />
// //               <Typography variant="body2">{event.venue}</Typography>
// //             </div>
// //           </div>
// //           <Chip
// //             label={event.status}
// //             size="small"
// //             style={getStatusColor(event.status)}
// //             className="font-medium"
// //           />
// //         </div>
// //         <div className="flex justify-end">
// //           <Button
// //             variant="outlined"
// //             size="small"
// //             className="text-blue-600 border-blue-600 hover:bg-blue-50"
// //             onClick={() => handleViewClick(event.id)}
// //           >
// //             View
// //           </Button>
// //         </div>
// //       </CardContent>
// //     </Card>
// //   );

// //   return (
// //     <div>
// //       <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
// //         <div className="max-w-7xl mx-auto">
// //           {/* Header */}
// //           <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
// //             <Typography variant="h4" component="h1" className="font-bold text-gray-900">
// //               Events
// //             </Typography>
// //           </div>

// //           {/* Search Bar */}
// //           <div className="mb-6">
// //             <TextField
// //               fullWidth
// //               variant="outlined"
// //               placeholder="Search events"
// //               value={searchTerm}
// //               onChange={(e) => setSearchTerm(e.target.value)}
// //               InputProps={{
// //                 startAdornment: (
// //                   <InputAdornment position="start">
// //                     <SearchIcon className="text-gray-400" />
// //                   </InputAdornment>
// //                 ),
// //               }}
// //               className="bg-white rounded-lg"
// //               sx={{
// //                 '& .MuiOutlinedInput-root': {
// //                   '& fieldset': {
// //                     borderColor: '#e5e7eb',
// //                   },
// //                   '&:hover fieldset': {
// //                     borderColor: '#d1d5db',
// //                   },
// //                 },
// //               }}
// //             />
// //           </div>

// //           {/* Filters */}
// //           <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
// //             {/* NEW: Event Lifecycle Filter */}
// //             <FormControl fullWidth>
// //               <InputLabel>Event State</InputLabel>
// //               <Select
// //                 value={lifecycleFilter}
// //                 label="Event State"
// //                 onChange={(e) => setLifecycleFilter(e.target.value)}
// //                 className="bg-white"
// //               >
// //                 <MenuItem value="active">Active Events</MenuItem>
// //                 <MenuItem value="deleted">Deleted Events</MenuItem>
// //               </Select>
// //             </FormControl>

// //             <FormControl fullWidth>
// //               <InputLabel>Status</InputLabel>
// //               <Select
// //                 value={statusFilter}
// //                 label="Status"
// //                 onChange={(e) => setStatusFilter(e.target.value)}
// //                 className="bg-white"
// //               >
// //                 <MenuItem value="">All</MenuItem>
// //                 <MenuItem value="Ongoing">Ongoing</MenuItem>
// //                 <MenuItem value="Pending">Pending</MenuItem>
// //                 <MenuItem value="Completed">Completed</MenuItem>
// //               </Select>
// //             </FormControl>

// //             <FormControl fullWidth>
// //               <InputLabel>Date</InputLabel>
// //               <Select
// //                 value={dateFilter}
// //                 label="Date"
// //                 onChange={(e) => setDateFilter(e.target.value)}
// //                 className="bg-white"
// //               >
// //                 <MenuItem value="">All</MenuItem>
// //                 {Array.from(new Set(events.map(event => event.startDate.substring(0, 7))))
// //                   .sort()
// //                   .map(monthYear => (
// //                     <MenuItem key={monthYear} value={monthYear}>{new Date(monthYear).toLocaleString('default', { month: 'long', year: 'numeric' })}</MenuItem>
// //                   ))}
// //               </Select>
// //             </FormControl>

// //             <FormControl fullWidth>
// //               <InputLabel>Venue</InputLabel>
// //               <Select
// //                 value={venueFilter}
// //                 label="Venue"
// //                 onChange={(e) => setVenueFilter(e.target.value)}
// //                 className="bg-white"
// //               >
// //                 <MenuItem value="">All</MenuItem>
// //                 {Array.from(new Set(events.map(event => event.venue).filter(Boolean) as string[]))
// //                   .sort()
// //                   .map(venue => (
// //                     <MenuItem key={venue} value={venue.toLowerCase()}>{venue}</MenuItem>
// //                   ))}
// //               </Select>
// //             </FormControl>
// //           </div>

// //           {loading ? (
// //             <Typography variant="body1" className="text-gray-700 text-center py-8">
// //               Loading events...
// //             </Typography>
// //           ) : error ? (
// //             <Typography variant="body1" color="error" className="text-center py-8">
// //               {error}
// //             </Typography>
// //           ) : (
// //             <>
// //               {/* Mobile View - Cards */}
// //               {isMobile && (
// //                 <div>
// //                   {filteredEvents.map((event) => (
// //                     <EventCard key={event.id} event={event} />
// //                   ))}
// //                 </div>
// //               )}

// //               {/* Desktop/Tablet View - Table */}
// //               {!isMobile && (
// //                 <Paper className="shadow-sm rounded-lg overflow-hidden">
// //                   <TableContainer>
// //                     <Table>
// //                       <TableHead>
// //                         <TableRow className="bg-gray-50">
// //                           <TableCell className="font-semibold text-gray-700 py-4">
// //                             Event Name
// //                           </TableCell>
// //                           <TableCell className="font-semibold text-gray-700 py-4">
// //                             Client
// //                           </TableCell>
// //                           <TableCell className="font-semibold text-gray-700 py-4">
// //                             Date
// //                           </TableCell>
// //                           <TableCell className="font-semibold text-gray-700 py-4">
// //                             Venue
// //                           </TableCell>
// //                           <TableCell className="font-semibold text-gray-700 py-4">
// //                             Status
// //                           </TableCell>
// //                           <TableCell className="font-semibold text-gray-700 py-4">
// //                             Actions
// //                           </TableCell>
// //                         </TableRow>
// //                       </TableHead>
// //                       <TableBody>
// //                         {filteredEvents.map((event) => (
// //                           <TableRow
// //                             key={event.id}
// //                             className="hover:bg-gray-50 transition-colors"
// //                             sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
// //                           >
// //                             <TableCell className="py-4">
// //                               <Typography variant="body2" className="font-medium text-gray-900">
// //                                 {event.name}
// //                               </Typography>
// //                             </TableCell>
// //                             <TableCell className="py-4">
// //                               <div className="flex items-center">
// //                                 <Person className="w-5 h-5 text-gray-400 mr-2" />
// //                                 <Typography variant="body2" className="font-medium text-gray-900">
// //                                   {event.clientName}
// //                                 </Typography>
// //                               </div>
// //                             </TableCell>
// //                             <TableCell className="py-4">
// //                               <div className="flex items-center">
// //                                 <CalendarToday className="w-4 h-4 text-gray-400 mr-2" />
// //                                 <Typography variant="body2" className="text-gray-600">
// //                                   {event.startDate.split('T')[0]}
// //                                 </Typography>
// //                               </div>
// //                             </TableCell>
// //                             <TableCell className="py-4">
// //                               <div className="flex items-center">
// //                                 <LocationOn className="w-4 h-4 text-gray-400 mr-2" />
// //                                 <Typography variant="body2" className="text-gray-600">
// //                                   {event.venue}
// //                                 </Typography>
// //                               </div>
// //                             </TableCell>
// //                             <TableCell className="py-4">
// //                               <Chip
// //                                 label={event.status}
// //                                 size="small"
// //                                 style={getStatusColor(event.status)}
// //                                 className="font-medium"
// //                               />
// //                             </TableCell>
// //                             <TableCell className="py-4">
// //                               <Button
// //                                 variant="outlined"
// //                                 size="small"
// //                                 className="text-blue-600 border-blue-600 hover:bg-blue-50"
// //                                 onClick={() => handleViewClick(event.id)}
// //                               >
// //                                 View
// //                               </Button>
// //                             </TableCell>
// //                           </TableRow>
// //                         ))}
// //                       </TableBody>
// //                     </Table>
// //                   </TableContainer>

// //                   {filteredEvents.length === 0 && (
// //                     <div className="p-8 text-center">
// //                       <Typography variant="body1" className="text-gray-500">
// //                         No events found matching your criteria.
// //                       </Typography>
// //                     </div>
// //                   )}
// //                 </Paper>
// //               )}

// //               {/* Mobile - No results */}
// //               {isMobile && filteredEvents.length === 0 && (
// //                 <div className="text-center py-8">
// //                   <Typography variant="body1" className="text-gray-500">
// //                     No events found matching your criteria.
// //                   </Typography>
// //                 </div>
// //               )}
// //             </>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default EventsPage;





// "use client"
// import React, { useState, useEffect } from 'react';
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   TextField,
//   Button,
//   Chip,
//   MenuItem,
//   Select,
//   FormControl,
//   InputLabel,
//   Typography,
//   InputAdornment,
//   Card,
//   CardContent,
//   useMediaQuery,
//   useTheme,
//   IconButton,
//   Tooltip
// } from '@mui/material';
// import {
//   Search as SearchIcon,
//   CalendarToday,
//   LocationOn,
//   Person,
//   RestoreFromTrash,
//   DeleteForever
// } from '@mui/icons-material';
// import EventlyNavbar from '../navbar/page';
// import { useRouter } from 'next/navigation';
// import { useSession } from "next-auth/react";

// interface BasicEntity {
//   [key: string]: unknown;
// }

// interface Resort {
//   resort_name: string;
//   [key: string]: unknown;
// }

// interface AdminData {
//   fullName: string;
// }

// interface AdminResponseWrapper {
//   admin: AdminData;
// }

// interface Event {
//   id: string;
//   adminId: string;
//   name: string;
//   description: string;
//   startDate: string;
//   endDate: string;
//   totalGuests: number | null;
//   totalRooms: number | null;
//   totalTransports: number | null;
//   contactPerson: string | null;
//   contactNo: string | null;
//   checkinTime: string | null;
//   checkoutTime: string | null;
//   draft: boolean;
//   guests: BasicEntity[]; 
//   subevents: BasicEntity[]; 
//   transports: BasicEntity[]; 
//   resorts: Resort[]; 
//   clientName?: string;
//   venue?: string;
//   status: 'Ongoing' | 'Pending' | 'Completed';
// }

// const EventsPage = () => {
//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down('md'));
//   const router = useRouter();
//   const { data: session } = useSession();

//   const handleViewClick = (eventId: string) => {
//     router.push(`/superAdmin/eventlist/${eventId}`);
//   };

//   // State for filters
//   const [searchTerm, setSearchTerm] = useState('');
//   const [statusFilter, setStatusFilter] = useState('');
//   const [dateFilter, setDateFilter] = useState('');
//   const [venueFilter, setVenueFilter] = useState('');
  
//   // State for switching between Active and Deleted events
//   const [lifecycleFilter, setLifecycleFilter] = useState('active'); 

//   const [events, setEvents] = useState<Event[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
  
//   const getErrorMessage = (err: unknown): string => {
//     return err instanceof Error ? err.message : 'An unknown error occurred.';
//   };

//   // --- Handlers for Restore and Permanent Delete ---

//   const handleRestoreEvent = async (eventId: string) => {
//     if (!session?.accessToken) return;
//     try {
//       // Adjust this endpoint to match your actual backend route for restoring
//       const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/events/changestatus/${eventId}`, {
//        method: "PATCH",
//        headers: { 
//          Authorization: `Bearer ${session.accessToken}` ,
//         "Content-Type": "application/json" 
//       },
//        body: JSON.stringify({ action: "restore" })
//       });

//       if (!response.ok) throw new Error('Failed to restore event');

//       // Remove the restored event from the "Deleted" list view immediately
//       setEvents((prev) => prev.filter((e) => e.id !== eventId));
//       alert('Event restored successfully');
//     } catch (err) {
//       alert(getErrorMessage(err));
//     }
//   };

//   const handlePermanentDelete = async (eventId: string) => {
//     if (!session?.accessToken) return;
    
//     if (!window.confirm("Are you sure you want to permanently delete this event? This action cannot be undone.")) {
//       return;
//     }

//     try {
//       // Adjust this endpoint to match your actual backend route for permanent deletion
//       const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/events/delete/${eventId}`, {
//         method: 'DELETE',
//         headers: {
//           Authorization: `Bearer ${session.accessToken}`,
//         },
//       });

//       if (!response.ok) throw new Error('Failed to delete event permanently');

//       // Remove the deleted event from the list view immediately
//       setEvents((prev) => prev.filter((e) => e.id !== eventId));
//     } catch (err) {
//       alert(getErrorMessage(err));
//     }
//   };

//   // ------------------------------------------------

//   useEffect(() => {
//     if (!session || !session.user || !session.accessToken) return;

//     const fetchEvents = async () => {
//       try {
//         setLoading(true);
        
//         // Determine endpoint based on lifecycleFilter state
//         const endpoint = lifecycleFilter === 'deleted' 
//           ? `${process.env.NEXT_PUBLIC_API_URL}/api/events/deleted`
//           : `${process.env.NEXT_PUBLIC_API_URL}/api/events/all`;

//         const eventsResponse = await fetch(endpoint,
//           {
//             method: "GET",
//             headers: {
//               "Content-Type": "application/json",
//               Authorization: `Bearer ${session.accessToken}`,
//             },   
//           }
//         );

//         if (!eventsResponse.ok) {
//           throw new Error(`HTTP error! status: ${eventsResponse.status}`);
//         }
        
//         const data: { events: Event[] } = await eventsResponse.json(); 
//         const fetchedEvents: Event[] = data.events || []; 

//         // Fetch client names for each event
//         const eventsWithClientNames: Event[] = await Promise.all(
//           fetchedEvents.map(async (event) => {
//             try {
//               const adminResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/single/${event.adminId}`);
//               if (!adminResponse.ok) {
//                 throw new Error(`HTTP error! status: ${adminResponse.status}`);
//               }
//               const adminDataWrapper: AdminResponseWrapper = await adminResponse.json(); 
//               const clientName = adminDataWrapper.admin?.fullName || 'N/A';

//               // Determine Venue
//               const venue = event.resorts && event.resorts.length > 0
//                 ? event.resorts.map(resort => resort.resort_name).join(', ')
//                 : 'N/A';

//               // Determine Status
//               let eventStatus: 'Ongoing' | 'Pending' | 'Completed' = 'Pending';
//               const currentDate = new Date();
//               const startDate = new Date(event.startDate);
//               const endDate = new Date(event.endDate);

//               if (currentDate > endDate) {
//                 eventStatus = 'Completed';
//               } else if (currentDate >= startDate && currentDate <= endDate) {
//                 eventStatus = 'Ongoing';
//               }

//               return { ...event, clientName, venue, status: eventStatus };

//             } catch (adminError) {
//               const errorMessage = getErrorMessage(adminError); 
//               console.error(`Error fetching admin for event ${event.id}:`, errorMessage);

//               return {
//                 ...event,
//                 clientName: 'Error',
//                 venue: 'N/A',
//                 status: 'Pending'
//               };
//             }
//           })
//         );

//         setEvents(eventsWithClientNames);
//       } catch (err) {
//         const errorMessage = getErrorMessage(err); 
//         setError(`Failed to fetch events: ${errorMessage}`);
//         console.error('Error fetching events:', err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchEvents();
//   }, [lifecycleFilter, session]); // Dependency on session and lifecycleFilter

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case 'Ongoing':
//         return { backgroundColor: '#e8f5e8', color: '#2e7d32' };
//       case 'Pending':
//         return { backgroundColor: '#fff3e0', color: '#f57c00' };
//       case 'Completed':
//         return { backgroundColor: '#e3f2fd', color: '#1976d2' };
//       default:
//         return { backgroundColor: '#f5f5f5', color: '#666' };
//     }
//   };

//   const filteredEvents = events.filter(event => {
//     const matchesSearch = event.clientName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       event.venue?.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesStatus = !statusFilter || event.status === statusFilter;
//     const matchesDate = !dateFilter || event.startDate.includes(dateFilter);
//     const matchesVenue = !venueFilter || event.venue?.toLowerCase().includes(venueFilter.toLowerCase());

//     return matchesSearch && matchesStatus && matchesDate && matchesVenue;
//   });

//   if (!session || !session.user || !session.accessToken) return null;

//   // Mobile Card Component
//   const EventCard = ({ event }: { event: Event }) => (
//     <Card className="mb-4 shadow-sm">
//       <CardContent className="p-4">
//         <div className="flex justify-between items-start mb-3">
//           <div>
//             <Typography variant="h6" className="font-semibold text-gray-900 mb-1">
//               {event.name}
//             </Typography>
//             <div className="flex items-center text-gray-600 mb-2">
//               <Person className="w-4 h-4 mr-1" />
//               <Typography variant="body2">{event.clientName}</Typography>
//             </div>
//             <div className="flex items-center text-gray-600 mb-2">
//               <CalendarToday className="w-4 h-4 mr-1" />
//               <Typography variant="body2">{event.startDate.split('T')[0]}</Typography>
//             </div>
//             <div className="flex items-center text-gray-600 mb-2">
//               <LocationOn className="w-4 h-4 mr-1" />
//               <Typography variant="body2">{event.venue}</Typography>
//             </div>
//           </div>
//           <Chip
//             label={event.status}
//             size="small"
//             style={getStatusColor(event.status)}
//             className="font-medium"
//           />
//         </div>
//         <div className="flex justify-end gap-2">
//           {lifecycleFilter === 'active' ? (
//             <Button
//               variant="outlined"
//               size="small"
//               className="text-blue-600 border-blue-600 hover:bg-blue-50"
//               onClick={() => handleViewClick(event.id)}
//             >
//               View
//             </Button>
//           ) : (
//             <>
//               <Tooltip title="Restore Event">
//                 <IconButton 
//                   onClick={() => handleRestoreEvent(event.id)} 
//                   color="primary"
//                   size="small"
//                   className="bg-blue-50 hover:bg-blue-100"
//                 >
//                   <RestoreFromTrash />
//                 </IconButton>
//               </Tooltip>
//               <Tooltip title="Permanently Delete">
//                 <IconButton 
//                   onClick={() => handlePermanentDelete(event.id)} 
//                   color="error"
//                   size="small"
//                   className="bg-red-50 hover:bg-red-100"
//                 >
//                   <DeleteForever />
//                 </IconButton>
//               </Tooltip>
//             </>
//           )}
//         </div>
//       </CardContent>
//     </Card>
//   );

//   return (
//     <div>
//       <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
//         <div className="max-w-7xl mx-auto">
//           {/* Header */}
//           <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
//             <Typography variant="h4" component="h1" className="font-bold text-gray-900">
//               Events
//             </Typography>
//           </div>

//           {/* Search Bar */}
//           <div className="mb-6">
//             <TextField
//               fullWidth
//               variant="outlined"
//               placeholder="Search events"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <SearchIcon className="text-gray-400" />
//                   </InputAdornment>
//                 ),
//               }}
//               className="bg-white rounded-lg"
//               sx={{
//                 '& .MuiOutlinedInput-root': {
//                   '& fieldset': {
//                     borderColor: '#e5e7eb',
//                   },
//                   '&:hover fieldset': {
//                     borderColor: '#d1d5db',
//                   },
//                 },
//               }}
//             />
//           </div>

//           {/* Filters */}
//           <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
//             {/* Event Lifecycle Filter */}
//             <FormControl fullWidth>
//               <InputLabel>Event State</InputLabel>
//               <Select
//                 value={lifecycleFilter}
//                 label="Event State"
//                 onChange={(e) => setLifecycleFilter(e.target.value)}
//                 className="bg-white"
//               >
//                 <MenuItem value="active">Active Events</MenuItem>
//                 <MenuItem value="deleted">Deleted Events</MenuItem>
//               </Select>
//             </FormControl>

//             <FormControl fullWidth>
//               <InputLabel>Status</InputLabel>
//               <Select
//                 value={statusFilter}
//                 label="Status"
//                 onChange={(e) => setStatusFilter(e.target.value)}
//                 className="bg-white"
//               >
//                 <MenuItem value="">All</MenuItem>
//                 <MenuItem value="Ongoing">Ongoing</MenuItem>
//                 <MenuItem value="Pending">Pending</MenuItem>
//                 <MenuItem value="Completed">Completed</MenuItem>
//               </Select>
//             </FormControl>

//             <FormControl fullWidth>
//               <InputLabel>Date</InputLabel>
//               <Select
//                 value={dateFilter}
//                 label="Date"
//                 onChange={(e) => setDateFilter(e.target.value)}
//                 className="bg-white"
//               >
//                 <MenuItem value="">All</MenuItem>
//                 {Array.from(new Set(events.map(event => event.startDate.substring(0, 7))))
//                   .sort()
//                   .map(monthYear => (
//                     <MenuItem key={monthYear} value={monthYear}>{new Date(monthYear).toLocaleString('default', { month: 'long', year: 'numeric' })}</MenuItem>
//                   ))}
//               </Select>
//             </FormControl>

//             <FormControl fullWidth>
//               <InputLabel>Venue</InputLabel>
//               <Select
//                 value={venueFilter}
//                 label="Venue"
//                 onChange={(e) => setVenueFilter(e.target.value)}
//                 className="bg-white"
//               >
//                 <MenuItem value="">All</MenuItem>
//                 {Array.from(new Set(events.map(event => event.venue).filter(Boolean) as string[]))
//                   .sort()
//                   .map(venue => (
//                     <MenuItem key={venue} value={venue.toLowerCase()}>{venue}</MenuItem>
//                   ))}
//               </Select>
//             </FormControl>
//           </div>

//           {loading ? (
//             <Typography variant="body1" className="text-gray-700 text-center py-8">
//               Loading events...
//             </Typography>
//           ) : error ? (
//             <Typography variant="body1" color="error" className="text-center py-8">
//               {error}
//             </Typography>
//           ) : (
//             <>
//               {/* Mobile View - Cards */}
//               {isMobile && (
//                 <div>
//                   {filteredEvents.map((event) => (
//                     <EventCard key={event.id} event={event} />
//                   ))}
//                 </div>
//               )}

//               {/* Desktop/Tablet View - Table */}
//               {!isMobile && (
//                 <Paper className="shadow-sm rounded-lg overflow-hidden">
//                   <TableContainer>
//                     <Table>
//                       <TableHead>
//                         <TableRow className="bg-gray-50">
//                           <TableCell className="font-semibold text-gray-700 py-4">
//                             Event Name
//                           </TableCell>
//                           <TableCell className="font-semibold text-gray-700 py-4">
//                             Client
//                           </TableCell>
//                           <TableCell className="font-semibold text-gray-700 py-4">
//                             Date
//                           </TableCell>
//                           <TableCell className="font-semibold text-gray-700 py-4">
//                             Venue
//                           </TableCell>
//                           <TableCell className="font-semibold text-gray-700 py-4">
//                             Status
//                           </TableCell>
//                           <TableCell className="font-semibold text-gray-700 py-4">
//                             Actions
//                           </TableCell>
//                         </TableRow>
//                       </TableHead>
//                       <TableBody>
//                         {filteredEvents.map((event) => (
//                           <TableRow
//                             key={event.id}
//                             className="hover:bg-gray-50 transition-colors"
//                             sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
//                           >
//                             <TableCell className="py-4">
//                               <Typography variant="body2" className="font-medium text-gray-900">
//                                 {event.name}
//                               </Typography>
//                             </TableCell>
//                             <TableCell className="py-4">
//                               <div className="flex items-center">
//                                 <Person className="w-5 h-5 text-gray-400 mr-2" />
//                                 <Typography variant="body2" className="font-medium text-gray-900">
//                                   {event.clientName}
//                                 </Typography>
//                               </div>
//                             </TableCell>
//                             <TableCell className="py-4">
//                               <div className="flex items-center">
//                                 <CalendarToday className="w-4 h-4 text-gray-400 mr-2" />
//                                 <Typography variant="body2" className="text-gray-600">
//                                   {event.startDate.split('T')[0]}
//                                 </Typography>
//                               </div>
//                             </TableCell>
//                             <TableCell className="py-4">
//                               <div className="flex items-center">
//                                 <LocationOn className="w-4 h-4 text-gray-400 mr-2" />
//                                 <Typography variant="body2" className="text-gray-600">
//                                   {event.venue}
//                                 </Typography>
//                               </div>
//                             </TableCell>
//                             <TableCell className="py-4">
//                               <Chip
//                                 label={event.status}
//                                 size="small"
//                                 style={getStatusColor(event.status)}
//                                 className="font-medium"
//                               />
//                             </TableCell>
//                             <TableCell className="py-4">
//                               {lifecycleFilter === 'active' ? (
//                                 <Button
//                                   variant="outlined"
//                                   size="small"
//                                   className="text-blue-600 border-blue-600 hover:bg-blue-50"
//                                   onClick={() => handleViewClick(event.id)}
//                                 >
//                                   View
//                                 </Button>
//                               ) : (
//                                 <div className="flex gap-1">
//                                   <Tooltip title="Restore Event">
//                                     <IconButton 
//                                       onClick={() => handleRestoreEvent(event.id)}
//                                       color="primary"
//                                     >
//                                       <RestoreFromTrash />
//                                     </IconButton>
//                                   </Tooltip>
//                                   <Tooltip title="Permanently Delete">
//                                     <IconButton 
//                                       onClick={() => handlePermanentDelete(event.id)}
//                                       color="error"
//                                     >
//                                       <DeleteForever />
//                                     </IconButton>
//                                   </Tooltip>
//                                 </div>
//                               )}
//                             </TableCell>
//                           </TableRow>
//                         ))}
//                       </TableBody>
//                     </Table>
//                   </TableContainer>

//                   {filteredEvents.length === 0 && (
//                     <div className="p-8 text-center">
//                       <Typography variant="body1" className="text-gray-500">
//                         No events found matching your criteria.
//                       </Typography>
//                     </div>
//                   )}
//                 </Paper>
//               )}

//               {/* Mobile - No results */}
//               {isMobile && filteredEvents.length === 0 && (
//                 <div className="text-center py-8">
//                   <Typography variant="body1" className="text-gray-500">
//                     No events found matching your criteria.
//                   </Typography>
//                 </div>
//               )}
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EventsPage;

"use client";
import React, { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Button,
  Chip,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Typography,
  InputAdornment,
  Card,
  CardContent,
  useMediaQuery,
  useTheme,
  IconButton,
  Tooltip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
import {
  Search as SearchIcon,
  CalendarToday,
  LocationOn,
  Person,
  RestoreFromTrash,
  DeleteForever,
} from "@mui/icons-material";
import EventlyNavbar from "../navbar/page";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

// ✅ Import CustomSnackbar
import CustomSnackbar from "../../../components/CustomSnackbar"; 

interface BasicEntity {
  [key: string]: unknown;
}

interface Resort {
  resort_name: string;
  [key: string]: unknown;
}

interface AdminData {
  fullName: string;
}

interface AdminResponseWrapper {
  admin: AdminData;
}

interface Event {
  id: string;
  adminId: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  totalGuests: number | null;
  totalRooms: number | null;
  totalTransports: number | null;
  contactPerson: string | null;
  contactNo: string | null;
  checkinTime: string | null;
  checkoutTime: string | null;
  draft: boolean;
  guests: BasicEntity[];
  subevents: BasicEntity[];
  transports: BasicEntity[];
  resorts: Resort[];
  clientName?: string;
  venue?: string;
  status: "Ongoing" | "Pending" | "Completed";
}

const EventsPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const router = useRouter();
  const { data: session } = useSession();

  const handleViewClick = (eventId: string) => {
    router.push(`/superAdmin/eventlist/${eventId}`);
  };

  // State for filters
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [venueFilter, setVenueFilter] = useState("");

  // State for switching between Active and Deleted events
  const [lifecycleFilter, setLifecycleFilter] = useState("active");

  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ✅ SNACKBAR STATE
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error" | "warning" | "info";
  }>({
    open: false,
    message: "",
    severity: "info",
  });

  // ✅ DELETE CONFIRMATION DIALOG STATE
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [eventToDelete, setEventToDelete] = useState<string | null>(null);

  // ✅ Helper to show snackbar
  const showSnackbar = (message: string, severity: "success" | "error" | "warning" | "info") => {
    setSnackbar({ open: true, message, severity });
  };

  const handleSnackbarClose = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  const getErrorMessage = (err: unknown): string => {
    return err instanceof Error ? err.message : "An unknown error occurred.";
  };

  // --- Handlers ---

  const handleRestoreEvent = async (eventId: string) => {
    if (!session?.accessToken) return;
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/events/changestatus/${eventId}`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${session.accessToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ action: "restore" }),
        }
      );

      if (!response.ok) throw new Error("Failed to restore event");

      setEvents((prev) => prev.filter((e) => e.id !== eventId));
      showSnackbar("Event restored successfully!", "success");
    } catch (err) {
      showSnackbar(getErrorMessage(err), "error");
    }
  };

  // ✅ 1. Trigger the Dialog instead of window.confirm
  const handlePermanentDeleteClick = (eventId: string) => {
    setEventToDelete(eventId);
    setDeleteDialogOpen(true);
  };

  // ✅ 2. Execute Delete (Called when user clicks "Delete" in Dialog)
  const executePermanentDelete = async () => {
    if (!session?.accessToken || !eventToDelete) return;

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/events/delete/${eventToDelete}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${session.accessToken}`,
          },
        }
      );

      if (!response.ok) throw new Error("Failed to delete event permanently");

      setEvents((prev) => prev.filter((e) => e.id !== eventToDelete));
      showSnackbar("Event permanently deleted.", "success");
    } catch (err) {
      showSnackbar(getErrorMessage(err), "error");
    } finally {
      // Close dialog and reset state
      setDeleteDialogOpen(false);
      setEventToDelete(null);
    }
  };

  // ------------------------------------------------

  useEffect(() => {
    if (!session || !session.user || !session.accessToken) return;

    const fetchEvents = async () => {
      try {
        setLoading(true);

        const endpoint =
          lifecycleFilter === "deleted"
            ? `${process.env.NEXT_PUBLIC_API_URL}/api/events/deleted`
            : `${process.env.NEXT_PUBLIC_API_URL}/api/events/all`;

        const eventsResponse = await fetch(endpoint, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.accessToken}`,
          },
        });

        if (!eventsResponse.ok) {
          throw new Error(`HTTP error! status: ${eventsResponse.status}`);
        }

        const data: { events: Event[] } = await eventsResponse.json();
        const fetchedEvents: Event[] = data.events || [];

        const eventsWithClientNames: Event[] = await Promise.all(
          fetchedEvents.map(async (event) => {
            try {
              const adminResponse = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/admin/single/${event.adminId}`
              );
              if (!adminResponse.ok) {
                throw new Error(`HTTP error! status: ${adminResponse.status}`);
              }
              const adminDataWrapper: AdminResponseWrapper =
                await adminResponse.json();
              const clientName = adminDataWrapper.admin?.fullName || "N/A";

              const venue =
                event.resorts && event.resorts.length > 0
                  ? event.resorts.map((resort) => resort.resort_name).join(", ")
                  : "N/A";

              let eventStatus: "Ongoing" | "Pending" | "Completed" = "Pending";
              const currentDate = new Date();
              const startDate = new Date(event.startDate);
              const endDate = new Date(event.endDate);

              if (currentDate > endDate) {
                eventStatus = "Completed";
              } else if (currentDate >= startDate && currentDate <= endDate) {
                eventStatus = "Ongoing";
              }

              return { ...event, clientName, venue, status: eventStatus };
            } catch (adminError) {
              const errorMessage = getErrorMessage(adminError);
              console.error(
                `Error fetching admin for event ${event.id}:`,
                errorMessage
              );

              return {
                ...event,
                clientName: "Error",
                venue: "N/A",
                status: "Pending",
              };
            }
          })
        );

        setEvents(eventsWithClientNames);
      } catch (err) {
        const errorMessage = getErrorMessage(err);
        setError(`Failed to fetch events: ${errorMessage}`);
        showSnackbar(`Error loading events: ${errorMessage}`, "error");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [lifecycleFilter, session]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Ongoing":
        return { backgroundColor: "#e8f5e8", color: "#2e7d32" };
      case "Pending":
        return { backgroundColor: "#fff3e0", color: "#f57c00" };
      case "Completed":
        return { backgroundColor: "#e3f2fd", color: "#1976d2" };
      default:
        return { backgroundColor: "#f5f5f5", color: "#666" };
    }
  };

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.clientName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.venue?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !statusFilter || event.status === statusFilter;
    const matchesDate = !dateFilter || event.startDate.includes(dateFilter);
    const matchesVenue =
      !venueFilter || event.venue?.toLowerCase().includes(venueFilter.toLowerCase());

    return matchesSearch && matchesStatus && matchesDate && matchesVenue;
  });

  if (!session || !session.user || !session.accessToken) return null;

  // Mobile Card Component
  const EventCard = ({ event }: { event: Event }) => (
    <Card className="mb-4 shadow-sm">
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div>
            <Typography variant="h6" className="font-semibold text-gray-900 mb-1">
              {event.name}
            </Typography>
            <div className="flex items-center text-gray-600 mb-2">
              <Person className="w-4 h-4 mr-1" />
              <Typography variant="body2">{event.clientName}</Typography>
            </div>
            <div className="flex items-center text-gray-600 mb-2">
              <CalendarToday className="w-4 h-4 mr-1" />
              <Typography variant="body2">
                {event.startDate.split("T")[0]}
              </Typography>
            </div>
            <div className="flex items-center text-gray-600 mb-2">
              <LocationOn className="w-4 h-4 mr-1" />
              <Typography variant="body2">{event.venue}</Typography>
            </div>
          </div>
          <Chip
            label={event.status}
            size="small"
            style={getStatusColor(event.status)}
            className="font-medium"
          />
        </div>
        <div className="flex justify-end gap-2">
          {lifecycleFilter === "active" ? (
            <Button
              variant="outlined"
              size="small"
              className="text-blue-600 border-blue-600 hover:bg-blue-50"
              onClick={() => handleViewClick(event.id)}
            >
              View
            </Button>
          ) : (
            <>
              <Tooltip title="Restore Event">
                <IconButton
                  onClick={() => handleRestoreEvent(event.id)}
                  color="primary"
                  size="small"
                  className="bg-blue-50 hover:bg-blue-100"
                >
                  <RestoreFromTrash />
                </IconButton>
              </Tooltip>
              <Tooltip title="Permanently Delete">
                <IconButton
                  onClick={() => handlePermanentDeleteClick(event.id)} // ✅ Updated Handler
                  color="error"
                  size="small"
                  className="bg-red-50 hover:bg-red-100"
                >
                  <DeleteForever />
                </IconButton>
              </Tooltip>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div>
      <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <Typography variant="h4" component="h1" className="font-bold text-gray-900">
              Events
            </Typography>
          </div>

          {/* Search Bar */}
          <div className="mb-6">
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Search events"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon className="text-gray-400" />
                  </InputAdornment>
                ),
              }}
              className="bg-white rounded-lg"
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "#e5e7eb" },
                  "&:hover fieldset": { borderColor: "#d1d5db" },
                },
              }}
            />
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
            <FormControl fullWidth>
              <InputLabel>Event State</InputLabel>
              <Select
                value={lifecycleFilter}
                label="Event State"
                onChange={(e) => setLifecycleFilter(e.target.value)}
                className="bg-white"
              >
                <MenuItem value="active">Active Events</MenuItem>
                <MenuItem value="deleted">Deleted Events</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Select
                value={statusFilter}
                label="Status"
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-white"
              >
                <MenuItem value="">All</MenuItem>
                <MenuItem value="Ongoing">Ongoing</MenuItem>
                <MenuItem value="Pending">Pending</MenuItem>
                <MenuItem value="Completed">Completed</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel>Date</InputLabel>
              <Select
                value={dateFilter}
                label="Date"
                onChange={(e) => setDateFilter(e.target.value)}
                className="bg-white"
              >
                <MenuItem value="">All</MenuItem>
                {Array.from(new Set(events.map((event) => event.startDate.substring(0, 7))))
                  .sort()
                  .map((monthYear) => (
                    <MenuItem key={monthYear} value={monthYear}>
                      {new Date(monthYear).toLocaleString("default", { month: "long", year: "numeric" })}
                    </MenuItem>
                  ))}
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel>Venue</InputLabel>
              <Select
                value={venueFilter}
                label="Venue"
                onChange={(e) => setVenueFilter(e.target.value)}
                className="bg-white"
              >
                <MenuItem value="">All</MenuItem>
                {Array.from(new Set(events.map((event) => event.venue).filter(Boolean) as string[]))
                  .sort()
                  .map((venue) => (
                    <MenuItem key={venue} value={venue.toLowerCase()}>
                      {venue}
                    </MenuItem>
                  ))}
              </Select>
            </FormControl>
          </div>

          {loading ? (
            <Typography variant="body1" className="text-gray-700 text-center py-8">
              Loading events...
            </Typography>
          ) : error ? (
            <Typography variant="body1" color="error" className="text-center py-8">
              {error}
            </Typography>
          ) : (
            <>
              {/* Mobile View - Cards */}
              {isMobile && (
                <div>
                  {filteredEvents.map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              )}

              {/* Desktop/Tablet View - Table */}
              {!isMobile && (
                <Paper className="shadow-sm rounded-lg overflow-hidden">
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow className="bg-gray-50">
                          <TableCell className="font-semibold text-gray-700 py-4">Event Name</TableCell>
                          <TableCell className="font-semibold text-gray-700 py-4">Client</TableCell>
                          <TableCell className="font-semibold text-gray-700 py-4">Date</TableCell>
                          <TableCell className="font-semibold text-gray-700 py-4">Venue</TableCell>
                          <TableCell className="font-semibold text-gray-700 py-4">Status</TableCell>
                          <TableCell className="font-semibold text-gray-700 py-4">Actions</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {filteredEvents.map((event) => (
                          <TableRow
                            key={event.id}
                            className="hover:bg-gray-50 transition-colors"
                            sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                          >
                            <TableCell className="py-4">
                              <Typography variant="body2" className="font-medium text-gray-900">
                                {event.name}
                              </Typography>
                            </TableCell>
                            <TableCell className="py-4">
                              <div className="flex items-center">
                                <Person className="w-5 h-5 text-gray-400 mr-2" />
                                <Typography variant="body2" className="font-medium text-gray-900">
                                  {event.clientName}
                                </Typography>
                              </div>
                            </TableCell>
                            <TableCell className="py-4">
                              <div className="flex items-center">
                                <CalendarToday className="w-4 h-4 text-gray-400 mr-2" />
                                <Typography variant="body2" className="text-gray-600">
                                  {event.startDate.split("T")[0]}
                                </Typography>
                              </div>
                            </TableCell>
                            <TableCell className="py-4">
                              <div className="flex items-center">
                                <LocationOn className="w-4 h-4 text-gray-400 mr-2" />
                                <Typography variant="body2" className="text-gray-600">
                                  {event.venue}
                                </Typography>
                              </div>
                            </TableCell>
                            <TableCell className="py-4">
                              <Chip
                                label={event.status}
                                size="small"
                                style={getStatusColor(event.status)}
                                className="font-medium"
                              />
                            </TableCell>
                            <TableCell className="py-4">
                              {lifecycleFilter === "active" ? (
                                <Button
                                  variant="outlined"
                                  size="small"
                                  className="text-blue-600 border-blue-600 hover:bg-blue-50"
                                  onClick={() => handleViewClick(event.id)}
                                >
                                  View
                                </Button>
                              ) : (
                                <div className="flex gap-1">
                                  <Tooltip title="Restore Event">
                                    <IconButton
                                      onClick={() => handleRestoreEvent(event.id)}
                                      color="primary"
                                    >
                                      <RestoreFromTrash />
                                    </IconButton>
                                  </Tooltip>
                                  <Tooltip title="Permanently Delete">
                                    <IconButton
                                      onClick={() => handlePermanentDeleteClick(event.id)} // ✅ Updated Handler
                                      color="error"
                                    >
                                      <DeleteForever />
                                    </IconButton>
                                  </Tooltip>
                                </div>
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>

                  {filteredEvents.length === 0 && (
                    <div className="p-8 text-center">
                      <Typography variant="body1" className="text-gray-500">
                        No events found matching your criteria.
                      </Typography>
                    </div>
                  )}
                </Paper>
              )}

              {/* Mobile - No results */}
              {isMobile && filteredEvents.length === 0 && (
                <div className="text-center py-8">
                  <Typography variant="body1" className="text-gray-500">
                    No events found matching your criteria.
                  </Typography>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* ✅ CONFIRM DELETE DIALOG */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          {"Permanently delete this event?"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Are you sure you want to permanently delete this event? This action cannot be undone and all associated data will be lost.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)} color="inherit">
            Cancel
          </Button>
          <Button onClick={executePermanentDelete} color="error" autoFocus>
            Delete Permanently
          </Button>
        </DialogActions>
      </Dialog>

      {/* ✅ SNACKBAR COMPONENT */}
      <CustomSnackbar
        open={snackbar.open}
        message={snackbar.message}
        severity={snackbar.severity}
        onClose={handleSnackbarClose}
      />
    </div>
  );
};

export default EventsPage;