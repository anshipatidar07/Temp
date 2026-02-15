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
//   Box,
//   InputAdornment,
//   Card,
//   CardContent,
//   useMediaQuery,
//   useTheme,
//   IconButton,
//   Collapse
// } from '@mui/material';
// import {
//   Search as SearchIcon,
//   Add as AddIcon,
//   KeyboardArrowDown,
//   KeyboardArrowUp,
//   CalendarToday,
//   LocationOn,
//   Person
// } from '@mui/icons-material';
// import EventlyNavbar from '../navbar/page';
// import { useRouter } from 'next/navigation'; 
 

// interface Event {
//   id: string; // Changed to string to match API response
//   adminId: string; // Added adminId from API
//   name: string; // Event name from API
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
//   guests: any[];
//   subevents: any[];
//   transports: any[];
//   resorts: any[];
//   clientName?: string; // To store the fetched client's full name
//   venue?: string; // To store the venue information if available from resorts
//   status: 'Ongoing' | 'Pending' | 'Completed'; // Still use this for display logic
// }

// const EventsPage = () => {
//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down('md'));
//   const isSmall = useMediaQuery(theme.breakpoints.down('sm'));
//     const router = useRouter();

    
//   const handleViewClick = (eventId: string) => {
//     router.push(`/superAdmin/eventList/${eventId}`);
//   };
  
//   const [searchTerm, setSearchTerm] = useState('');
//   const [statusFilter, setStatusFilter] = useState('');
//   const [dateFilter, setDateFilter] = useState('');
//   const [venueFilter, setVenueFilter] = useState('');
//   const [events, setEvents] = useState<Event[]>([]); // Initialize events as an empty array
//   const [loading, setLoading] = useState(true); // Add loading state
//   const [error, setError] = useState<string | null>(null); // Add error state
//   const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set()); // Changed to string for event.id


//   useEffect(() => {
//     const fetchEvents = async () => {
//       try {
//         setLoading(true);
//         const eventsResponse = await fetch('http://localhost:5000/api/events/all');
//         if (!eventsResponse.ok) {
//           throw new Error(`HTTP error! status: ${eventsResponse.status}`);
//         }
//         const data = await eventsResponse.json();
// const fetchedEvents: Event[] = data.events; 

//         // Fetch client names for each event
//          const eventsWithClientNames: Event[] = await Promise.all(
//   fetchedEvents.map(async (event) => {
//     try {
//       // ... (existing logic to fetch admin and determine venue)
      
//       const adminResponse = await fetch(`http://:5000/api/admin/single/${event.adminId}`);
//       if (!adminResponse.ok) {
//         throw new Error(`HTTP error! status: ${adminResponse.status}`);
//       }
//       const Data = await adminResponse.json();
//       const adminData = Data.admin;
//       const clientName = adminData?.fullName || 'N/A';
      
//       const venue = event.resorts && event.resorts.length > 0 
//         ? event.resorts.map(resort => resort.resort_name).join(', ') 
//         : 'N/A';
      
//       let eventStatus: 'Ongoing' | 'Pending' | 'Completed' = 'Pending';
//       const currentDate = new Date();
//       const startDate = new Date(event.startDate);
//       const endDate = new Date(event.endDate);

//       if (currentDate > endDate) {
//         eventStatus = 'Completed';
//       } else if (currentDate >= startDate && currentDate <= endDate) {
//         eventStatus = 'Ongoing';
//       }

//       // The returned object now explicitly includes the calculated 'status'
//       // which is correctly typed as 'Ongoing' | 'Pending' | 'Completed'
//       return { ...event, clientName, venue, status: eventStatus };
      
//     } catch (adminError) {
//       console.error(`Error fetching admin for event ${event.id}:`, adminError);
//       // Ensure the error return object also adheres to the Event type
//       return { 
//         ...event, 
//         clientName: 'Error', 
//         venue: 'N/A', 
//         status: 'Pending' // Must be one of the allowed status strings
//       };
//     }
//   })
// );

// setEvents(eventsWithClientNames);
//       } catch (err: any) { // Type assertion for err
//         setError(`Failed to fetch events: ${err.message}`);
//         console.error('Error fetching events:', err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchEvents();
//   }, []); 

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
//                          event.name.toLowerCase().includes(searchTerm.toLowerCase()) || // Search by event name
//                          event.venue?.toLowerCase().includes(searchTerm.toLowerCase()); // Search by venue
//     const matchesStatus = !statusFilter || event.status === statusFilter;
//     const matchesDate = !dateFilter || event.startDate.includes(dateFilter); // Filter by start date
//     const matchesVenue = !venueFilter || event.venue?.toLowerCase().includes(venueFilter.toLowerCase());
    
//     return matchesSearch && matchesStatus && matchesDate && matchesVenue;
//   });

//   const toggleRowExpansion = (eventId: string) => { // Changed to string for event.id
//     const newExpandedRows = new Set(expandedRows);
//     if (expandedRows.has(eventId)) {
//       newExpandedRows.delete(eventId);
//     } else {
//       newExpandedRows.add(eventId);
//     }
//     setExpandedRows(newExpandedRows);
//   };

//   // Mobile Card Component
//   const EventCard = ({ event }: { event: Event }) => (
//     <Card className="mb-4 shadow-sm">
//       <CardContent className="p-4">
//         <div className="flex justify-between items-start mb-3">
//           <div>
//             <Typography variant="h6" className="font-semibold text-gray-900 mb-1">
//               {event.name} {/* Display event name */}
//             </Typography>
//             <div className="flex items-center text-gray-600 mb-2">
//               <Person className="w-4 h-4 mr-1" /> {/* Client icon */}
//               <Typography variant="body2">{event.clientName}</Typography> {/* Display client name */}
//             </div>
//             <div className="flex items-center text-gray-600 mb-2">
//               <CalendarToday className="w-4 h-4 mr-1" />
//               <Typography variant="body2">{event.startDate.split('T')[0]}</Typography> {/* Display start date */}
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
//         <div className="flex justify-end">
//           <Button
//             variant="outlined"
//             size="small"
//             className="text-blue-600 border-blue-600 hover:bg-blue-50"
//               onClick={() => handleViewClick(event.id)} 
//           >
//             View
//           </Button>
//         </div>
//       </CardContent>
//     </Card>
//   );

//   return (
//     <div> 
//         <EventlyNavbar />
//     <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
//           <Typography variant="h4" component="h1" className="font-bold text-gray-900">
//             Events
//           </Typography>
         
//         </div>

//         {/* Search Bar */}
//         <div className="mb-6">
//           <TextField
//             fullWidth
//             variant="outlined"
//             placeholder="Search events"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             InputProps={{
//               startAdornment: (
//                 <InputAdornment position="start">
//                   <SearchIcon className="text-gray-400" />
//                 </InputAdornment>
//               ),
//             }}
//             className="bg-white rounded-lg"
//             sx={{
//               '& .MuiOutlinedInput-root': {
//                 '& fieldset': {
//                   borderColor: '#e5e7eb',
//                 },
//                 '&:hover fieldset': {
//                   borderColor: '#d1d5db',
//                 },
//               },
//             }}
//           />
//         </div>

//         {/* Filters */}
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
//           <FormControl fullWidth>
//             <InputLabel>Status</InputLabel>
//             <Select
//               value={statusFilter}
//               label="Status"
//               onChange={(e) => setStatusFilter(e.target.value)}
//               className="bg-white"
//             >
//               <MenuItem value="">All</MenuItem>
//               <MenuItem value="Ongoing">Ongoing</MenuItem>
//               <MenuItem value="Pending">Pending</MenuItem>
//               <MenuItem value="Completed">Completed</MenuItem>
//             </Select>
//           </FormControl>

//           <FormControl fullWidth>
//             <InputLabel>Date</InputLabel>
//             <Select
//               value={dateFilter}
//               label="Date"
//               onChange={(e) => setDateFilter(e.target.value)}
//               className="bg-white"
//             >
//               <MenuItem value="">All</MenuItem>
//               {/* Dynamically generate date options based on your fetched events' startDates */}
//               {Array.from(new Set(events.map(event => event.startDate.substring(0, 7))))
//                 .sort()
//                 .map(monthYear => (
//                   <MenuItem key={monthYear} value={monthYear}>{new Date(monthYear).toLocaleString('default', { month: 'long', year: 'numeric' })}</MenuItem>
//                 ))}
//             </Select>
//           </FormControl>

//           <FormControl fullWidth>
//             <InputLabel>Venue</InputLabel>
//             <Select
//               value={venueFilter}
//               label="Venue"
//               onChange={(e) => setVenueFilter(e.target.value)}
//               className="bg-white"
//             >
//               <MenuItem value="">All</MenuItem>
//               {/* Dynamically generate venue options */}
//               {Array.from(new Set(events.map(event => event.venue).filter(Boolean) as string[]))
//                 .sort()
//                 .map(venue => (
//                   <MenuItem key={venue} value={venue.toLowerCase()}>{venue}</MenuItem>
//                 ))}
//             </Select>
//           </FormControl>
//         </div>

//         {loading ? (
//           <Typography variant="body1" className="text-gray-700 text-center py-8">
//             Loading events...
//           </Typography>
//         ) : error ? (
//           <Typography variant="body1" color="error" className="text-center py-8">
//             {error}
//           </Typography>
//         ) : (
//           <>
//             {/* Mobile View - Cards */}
//             {isMobile && (
//               <div>
//                 {filteredEvents.map((event) => (
//                   <EventCard key={event.id} event={event} />
//                 ))}
//               </div>
//             )}

//             {/* Desktop/Tablet View - Table */}
//             {!isMobile && (
//               <Paper className="shadow-sm rounded-lg overflow-hidden">
//                 <TableContainer>
//                   <Table>
//                     <TableHead>
//                       <TableRow className="bg-gray-50">
//                         <TableCell className="font-semibold text-gray-700 py-4">
//                           Event Name
//                         </TableCell>
//                         <TableCell className="font-semibold text-gray-700 py-4">
//                           Client
//                         </TableCell>
//                         <TableCell className="font-semibold text-gray-700 py-4">
//                           Date
//                         </TableCell>
//                         <TableCell className="font-semibold text-gray-700 py-4">
//                           Venue
//                         </TableCell>
//                         <TableCell className="font-semibold text-gray-700 py-4">
//                           Status
//                         </TableCell>
//                         <TableCell className="font-semibold text-gray-700 py-4">
//                           Actions
//                         </TableCell>
//                       </TableRow>
//                     </TableHead>
//                     <TableBody>
//                       {filteredEvents.map((event) => (
//                         <TableRow 
//                           key={event.id} 
//                           className="hover:bg-gray-50 transition-colors"
//                           sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
//                         >
//                           <TableCell className="py-4">
//                             <Typography variant="body2" className="font-medium text-gray-900">
//                               {event.name} {/* Display event name */}
//                             </Typography>
//                           </TableCell>
//                           <TableCell className="py-4">
//                             <div className="flex items-center">
//                               <Person className="w-5 h-5 text-gray-400 mr-2" />
//                               <Typography variant="body2" className="font-medium text-gray-900">
//                                 {event.clientName} {/* Display fetched client name */}
//                               </Typography>
//                             </div>
//                           </TableCell>
//                           <TableCell className="py-4">
//                             <div className="flex items-center">
//                               <CalendarToday className="w-4 h-4 text-gray-400 mr-2" />
//                               <Typography variant="body2" className="text-gray-600">
//                                 {event.startDate.split('T')[0]} {/* Display only date part */}
//                               </Typography>
//                             </div>
//                           </TableCell>
//                           <TableCell className="py-4">
//                             <div className="flex items-center">
//                               <LocationOn className="w-4 h-4 text-gray-400 mr-2" />
//                               <Typography variant="body2" className="text-gray-600">
//                                 {event.venue} {/* Display venue */}
//                               </Typography>
//                             </div>
//                           </TableCell>
//                           <TableCell className="py-4">
//                             <Chip
//                               label={event.status}
//                               size="small"
//                               style={getStatusColor(event.status)}
//                               className="font-medium"
//                             />
//                           </TableCell>
//                           <TableCell className="py-4">
//                             <Button
//                               variant="outlined"
//                               size="small"
//                               className="text-blue-600 border-blue-600 hover:bg-blue-50"
//                                onClick={() => handleViewClick(event.id)} 
//                             >
//                               View
//                             </Button>
//                           </TableCell>
//                         </TableRow>
//                       ))}
//                     </TableBody>
//                   </Table>
//                 </TableContainer>
                
//                 {filteredEvents.length === 0 && (
//                   <div className="p-8 text-center">
//                     <Typography variant="body1" className="text-gray-500">
//                       No events found matching your criteria.
//                     </Typography>
//                   </div>
//                 )}
//               </Paper>
//             )}

//             {/* Mobile - No results */}
//             {isMobile && filteredEvents.length === 0 && (
//               <div className="text-center py-8">
//                 <Typography variant="body1" className="text-gray-500">
//                   No events found matching your criteria.
//                 </Typography>
//               </div>
//             )}
//           </>
//         )}
//       </div>
//     </div>
//     </div>
//   );
// };

// export default EventsPage;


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
//   // Removed unused imports: Box, IconButton, Collapse
// } from '@mui/material';
// import {
//   Search as SearchIcon,
//   // Removed unused imports: AddIcon, KeyboardArrowDown, KeyboardArrowUp
//   CalendarToday,
//   LocationOn,
//   Person
// } from '@mui/icons-material';
// import EventlyNavbar from '../navbar/page';
// import { useRouter } from 'next/navigation';


// // Define more specific types for complex array properties
// interface Guest {
//   // Define structure of Guest here if known, e.g., id: string, name: string
//   [key: string]: any; // Placeholder if structure is unknown, but better to be specific
// }

// interface SubEvent {
//   // Define structure of SubEvent here if known
//   [key: string]: any;
// }

// interface Transport {
//   // Define structure of Transport here if known
//   [key: string]: any;
// }

// interface Resort {
//   resort_name: string; // Assuming the resort object has this property
//   [key: string]: any;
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
//   guests: Guest[]; // Changed from any[]
//   subevents: SubEvent[]; // Changed from any[]
//   transports: Transport[]; // Changed from any[]
//   resorts: Resort[]; // Changed from any[]
//   clientName?: string;
//   venue?: string;
//   status: 'Ongoing' | 'Pending' | 'Completed';
// }

// const EventsPage = () => {
//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down('md'));
//   // Removed unused variable: isSmall
//   const router = useRouter();


//   const handleViewClick = (eventId: string) => {
//     router.push(`/superAdmin/eventList/${eventId}`);
//   };

//   const [searchTerm, setSearchTerm] = useState('');
//   const [statusFilter, setStatusFilter] = useState('');
//   const [dateFilter, setDateFilter] = useState('');
//   const [venueFilter, setVenueFilter] = useState('');
//   const [events, setEvents] = useState<Event[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());


//   useEffect(() => {
//     const fetchEvents = async () => {
//       try {
//         setLoading(true);
//         // Using a more specific type for the fetch response data to fix 'any' errors
//         const eventsResponse = await fetch('http://localhost:5000/api/events/all');
//         if (!eventsResponse.ok) {
//           throw new Error(`HTTP error! status: ${eventsResponse.status}`);
//         }
//         const data: { events: Event[] } = await eventsResponse.json(); // Explicitly type the structure
//         const fetchedEvents: Event[] = data.events;

//         // Fetch client names for each event
//         const eventsWithClientNames: Event[] = await Promise.all(
//           fetchedEvents.map(async (event) => {
//             try {

//               const adminResponse = await fetch(`http://localhost:5000/api/admin/single/${event.adminId}`);
//               if (!adminResponse.ok) {
//                 throw new Error(`HTTP error! status: ${adminResponse.status}`);
//               }
//               const adminDataWrapper: { admin: { fullName: string } } = await adminResponse.json(); // Explicitly type the structure
//               const adminData = adminDataWrapper.admin; // Destructure the actual admin object
//               const clientName = adminData?.fullName || 'N/A';

//               const venue = event.resorts && event.resorts.length > 0
//                 ? event.resorts.map(resort => resort.resort_name).join(', ')
//                 : 'N/A';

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

//             } catch (adminError: any) { // Type assertion for adminError
//               console.error(`Error fetching admin for event ${event.id}:`, adminError);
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
//       } catch (err: any) {
//         setError(`Failed to fetch events: ${err.message}`);
//         console.error('Error fetching events:', err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchEvents();
//   }, []);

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

//   const toggleRowExpansion = (eventId: string) => {
//     const newExpandedRows = new Set(expandedRows);
//     if (expandedRows.has(eventId)) {
//       newExpandedRows.delete(eventId);
//     } else {
//       newExpandedRows.add(eventId);
//     }
//     setExpandedRows(newExpandedRows);
//   };
  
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
//         <div className="flex justify-end">
//           <Button
//             variant="outlined"
//             size="small"
//             className="text-blue-600 border-blue-600 hover:bg-blue-50"
//             onClick={() => handleViewClick(event.id)}
//           >
//             View
//           </Button>
//         </div>
//       </CardContent>
//     </Card>
//   );

//   return (
//     <div>
//       <EventlyNavbar />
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
//           <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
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
//                 {/* Dynamically generate date options based on your fetched events' startDates */}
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
//                 {/* Dynamically generate venue options */}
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
//                               <Button
//                                 variant="outlined"
//                                 size="small"
//                                 className="text-blue-600 border-blue-600 hover:bg-blue-50"
//                                 onClick={() => handleViewClick(event.id)}
//                               >
//                                 View
//                               </Button>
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


"use client"
import React, { useState, useEffect } from 'react';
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
} from '@mui/material';
import {
  Search as SearchIcon,
  CalendarToday,
  LocationOn,
  Person
} from '@mui/icons-material';
import EventlyNavbar from '../navbar/page';
import { useRouter } from 'next/navigation';
import { useSession } from "next-auth/react";


// Define more specific types for complex array properties
// These placeholder interfaces are now using a safer unknown[] or a minimal object structure
// instead of directly using 'any' in the Event interface's array type definitions.
// However, the cleanest fix is to ensure the Event interface itself uses proper types.
// Since the structure is unknown, we will use a minimal object type for safety.
interface BasicEntity {
  [key: string]: unknown; // Represents an object with unknown properties
}

interface Resort {
  resort_name: string; // Assuming the resort object has this property
  [key: string]: unknown;
}

// Interface for the Admin data needed to get the clientName
interface AdminData {
  fullName: string;
}

// Interface for the API response wrapper for a single admin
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
  // FIX: Replaced instances of 'any' with BasicEntity[] or Resort[] in the main interface
  guests: BasicEntity[]; 
  subevents: BasicEntity[]; 
  transports: BasicEntity[]; 
  resorts: Resort[]; 
  clientName?: string;
  venue?: string;
  status: 'Ongoing' | 'Pending' | 'Completed';
}

const EventsPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const router = useRouter();


  const handleViewClick = (eventId: string) => {
    router.push(`/superAdmin/eventlist/${eventId}`);
  };

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [venueFilter, setVenueFilter] = useState('');
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // FIX: Removed expandedRows and setExpandedRows state to resolve the "never used" warnings.
  // const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());


  // Helper function to safely extract error message
  const getErrorMessage = (err: unknown): string => {
    return err instanceof Error ? err.message : 'An unknown error occurred.';
  };
  const { data: session } = useSession();
  if (!session || !session.user || !session.accessToken) return;
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        
        const eventsResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/events/all`,
          {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.accessToken}`,
          },   
        }
        );
        if (!eventsResponse.ok) {
          throw new Error(`HTTP error! status: ${eventsResponse.status}`);
        }
        const data: { events: Event[] } = await eventsResponse.json(); 
        const fetchedEvents: Event[] = data.events;

        // Fetch client names for each event
        const eventsWithClientNames: Event[] = await Promise.all(
          fetchedEvents.map(async (event) => {
            try {
              // Fetch Admin (Client) Data
              const adminResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/single/${event.adminId}`);
              if (!adminResponse.ok) {
                throw new Error(`HTTP error! status: ${adminResponse.status}`);
              }
              // Explicitly type the response for admin data
              const adminDataWrapper: AdminResponseWrapper = await adminResponse.json(); 
              const clientName = adminDataWrapper.admin?.fullName || 'N/A';

              // Determine Venue
              const venue = event.resorts && event.resorts.length > 0
                ? event.resorts.map(resort => resort.resort_name).join(', ')
                : 'N/A';

              // Determine Status
              let eventStatus: 'Ongoing' | 'Pending' | 'Completed' = 'Pending';
              const currentDate = new Date();
              const startDate = new Date(event.startDate);
              const endDate = new Date(event.endDate);

              if (currentDate > endDate) {
                eventStatus = 'Completed';
              } else if (currentDate >= startDate && currentDate <= endDate) {
                eventStatus = 'Ongoing';
              }

              return { ...event, clientName, venue, status: eventStatus };

            } catch (adminError) {
              // FIX: Changed adminError type from 'any' to use the safer getErrorMessage helper
              const errorMessage = getErrorMessage(adminError); 
              console.error(`Error fetching admin for event ${event.id}:`, errorMessage);

              return {
                ...event,
                clientName: 'Error',
                venue: 'N/A',
                status: 'Pending'
              };
            }
          })
        );

        setEvents(eventsWithClientNames);
      } catch (err) {
        // FIX: Changed err type from 'any' to use the safer getErrorMessage helper
        const errorMessage = getErrorMessage(err); 
        setError(`Failed to fetch events: ${errorMessage}`);
        console.error('Error fetching events:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Ongoing':
        return { backgroundColor: '#e8f5e8', color: '#2e7d32' };
      case 'Pending':
        return { backgroundColor: '#fff3e0', color: '#f57c00' };
      case 'Completed':
        return { backgroundColor: '#e3f2fd', color: '#1976d2' };
      default:
        return { backgroundColor: '#f5f5f5', color: '#666' };
    }
  };

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.clientName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.venue?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !statusFilter || event.status === statusFilter;
    const matchesDate = !dateFilter || event.startDate.includes(dateFilter);
    const matchesVenue = !venueFilter || event.venue?.toLowerCase().includes(venueFilter.toLowerCase());

    return matchesSearch && matchesStatus && matchesDate && matchesVenue;
  });

  // FIX: Removed the toggleRowExpansion function to clear the final unused warning.
  // const toggleRowExpansion = (eventId: string) => {
  //   const newExpandedRows = new Set(expandedRows);
  //   if (expandedRows.has(eventId)) {
  //     newExpandedRows.delete(eventId);
  //   } else {
  //     newExpandedRows.add(eventId);
  //   }
  //   setExpandedRows(newExpandedRows);
  // };
  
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
              <Typography variant="body2">{event.startDate.split('T')[0]}</Typography>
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
        <div className="flex justify-end">
          <Button
            variant="outlined"
            size="small"
            className="text-blue-600 border-blue-600 hover:bg-blue-50"
            onClick={() => handleViewClick(event.id)}
          >
            View
          </Button>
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
                '& .MuiOutlinedInput-root': {
                  '& fieldset': {
                    borderColor: '#e5e7eb',
                  },
                  '&:hover fieldset': {
                    borderColor: '#d1d5db',
                  },
                },
              }}
            />
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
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
                {/* Dynamically generate date options based on your fetched events' startDates */}
                {Array.from(new Set(events.map(event => event.startDate.substring(0, 7))))
                  .sort()
                  .map(monthYear => (
                    <MenuItem key={monthYear} value={monthYear}>{new Date(monthYear).toLocaleString('default', { month: 'long', year: 'numeric' })}</MenuItem>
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
                {/* Dynamically generate venue options */}
                {Array.from(new Set(events.map(event => event.venue).filter(Boolean) as string[]))
                  .sort()
                  .map(venue => (
                    <MenuItem key={venue} value={venue.toLowerCase()}>{venue}</MenuItem>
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
                          <TableCell className="font-semibold text-gray-700 py-4">
                            Event Name
                          </TableCell>
                          <TableCell className="font-semibold text-gray-700 py-4">
                            Client
                          </TableCell>
                          <TableCell className="font-semibold text-gray-700 py-4">
                            Date
                          </TableCell>
                          <TableCell className="font-semibold text-gray-700 py-4">
                            Venue
                          </TableCell>
                          <TableCell className="font-semibold text-gray-700 py-4">
                            Status
                          </TableCell>
                          <TableCell className="font-semibold text-gray-700 py-4">
                            Actions
                          </TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {filteredEvents.map((event) => (
                          <TableRow
                            key={event.id}
                            className="hover:bg-gray-50 transition-colors"
                            sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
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
                                  {event.startDate.split('T')[0]}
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
                              <Button
                                variant="outlined"
                                size="small"
                                className="text-blue-600 border-blue-600 hover:bg-blue-50"
                                onClick={() => handleViewClick(event.id)}
                              >
                                View
                              </Button>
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
    </div>
  );
};

export default EventsPage;