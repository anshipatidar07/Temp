// // "use client"

// // import React, { useEffect, useState } from 'react';
// // import { useParams } from 'next/navigation';
// // import {
// //   Typography,
// //   CircularProgress,
// //   Box,
// //   Paper,
// //   Grid,
// //   Chip,
// //   List,
// //   ListItem,
// //   ListItemText,
// //   Divider,
// //    Table,
// //   TableBody,
// //   TableCell,
// //   TableContainer,
// //   TableHead,
// //   TableRow,
// // } from '@mui/material';
 
// // import {
// //   Calendar,
// //   MapPin,
// //   Users,
// //   DollarSign,
// //   Mail,
// //   Phone,
// //   CheckCircle,
// //   XCircle,
// //   Eye,
// //   ArrowLeft
// // } from 'lucide-react';
// // import EventlyNavbar from '../../navbar/page';

// // interface Guest {
// //   id: string;
// //   family_head_name: string;
// //   first_name: string;
// //   last_name: string;
// //   gender: string;
// //   side: string;
// //   phoneNo: string;
// //   whatsappNo: string;
// //   isVerified: boolean;
// //   idDocumentUrl: string | null;
// //   is_family_head: boolean;
// //   number_of_kids: number;
// //   rsvpStatus: 'Confirmed' | 'Pending' | 'Declined';
// //   guest_category: string;
// //   accomodation_status: 'Required' | 'NotRequired' | 'Pending';
// //   transport_status: 'Arranged' | 'NotRequired' | 'Pending';
// // }

// // interface SubEvent {
// //   id: string;
// //   eventId: string;
// //   name: string;
// //   date: string;
// //   time: string;
// //   dressCode: string | null;
// //   notes: string | null;
// //   venue: string | null;
// // }

// // interface Transport {
// //   id: string;
// //   eventId: string;
// //   pickupAt: string;
// //   transportId: string;
// //   transportMode: string;
// //   title: string;
// //   pickupPoint: string;
// //   dropPoint: string;
// //   serviceType: string;
// //   notes: string | null;
// // }

// // interface Resort {
// //   resort_name: string;
// //   // Add other resort properties if available in your API response
// // }

// // interface EventDetails {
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
// //   guests: Guest[];
// //   subevents: SubEvent[];
// //   transports: Transport[];
// //   resorts: Resort[];
// //   clientName?: string;
// //   venue?: string;
// //   status: 'Confirmed' | 'Pending' | 'Completed';
// // }

// // interface TabProps {
// //   label: string;
// //   active: boolean;
// //   onClick: () => void;
// // }

// // const Tab: React.FC<TabProps> = ({ label, active, onClick }) => (
// //   <button
// //     onClick={onClick}
// //     className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
// //       active
// //         ? 'text-blue-600 border-blue-600'
// //         : 'text-gray-500 border-transparent hover:text-gray-700 hover:border-gray-300'
// //     }`}
// //   >
// //     {label}
// //   </button>
// // );

// // const InfoRow = ({ label, value, icon: Icon }: { label: string; value: string; icon?: React.ElementType }) => (
// //   <div className="flex flex-col sm:flex-row sm:items-center py-3 border-b border-gray-200 last:border-b-0">
// //     <div className="flex items-center mb-2 sm:mb-0 sm:w-1/3">
// //       {Icon && <Icon className="w-4 h-4 mr-2 text-gray-500" />}
// //       <span className="text-sm font-medium text-gray-600">{label}</span>
// //     </div>
// //     <div className="sm:w-2/3">
// //       <span className="text-sm text-gray-900">{value}</span>
// //     </div>
// //   </div>
// // );

// // const StatCard = ({ title, value, icon: Icon, color }: { title: string; value: number | string; icon: React.ElementType; color: string }) => (
// //   <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
// //     <div className="flex items-center justify-between">
// //       <div>
// //         <p className="text-sm text-gray-600 mb-1">{title}</p>
// //         <p className="text-2xl font-bold text-gray-900">{value}</p>
// //       </div>
// //       <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${color}`}>
// //         <Icon className="w-6 h-6 text-white" />
// //       </div>
// //     </div>
// //   </div>
// // );


// // const EventDetailsPage = () => {
// //   const params = useParams();
// //   const eventId = params.id as string;
// //   const [event, setEvent] = useState<EventDetails | null>(null);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState<string | null>(null);
// //   const [activeTab, setActiveTab] = useState('overview'); // Added for tabs

// //   useEffect(() => {
// //     if (!eventId) {
// //       setError("No event ID provided.");
// //       setLoading(false);
// //       return;
// //     }

// //     const fetchEventDetails = async () => {
// //       try {
// //         setLoading(true);
// //         const response = await fetch(`http://localhost:5000/api/events/single/${eventId}`);
// //         if (!response.ok) {
// //           throw new Error(`HTTP error! status: ${response.status}`);
// //         }
// //         const data = await response.json();
// //         const fetchedEvent: EventDetails = data;

// //         // Fetch admin details
// //         const adminResponse = await fetch(`http://localhost:5000/api/admin/single/${fetchedEvent.adminId}`);
// //         if (!adminResponse.ok) {
// //           throw new Error(`HTTP error! status: ${adminResponse.status}`);
// //         }
// //         const adminData = await adminResponse.json();
// //         fetchedEvent.clientName = adminData.admin?.fullName || 'N/A';

// //         // Determine venue from the first resort, if any
// //         fetchedEvent.venue = fetchedEvent.resorts && fetchedEvent.resorts.length > 0
// //           ? fetchedEvent.resorts.map(resort => resort.resort_name).join(', ')
// //           : 'N/A';

// //         // Determine status
// //         let eventStatus: 'Confirmed' | 'Pending' | 'Completed' = 'Pending';
// //         const currentDate = new Date();
// //         const startDate = new Date(fetchedEvent.startDate);
// //         const endDate = new Date(fetchedEvent.endDate);

// //         if (currentDate > endDate) {
// //           eventStatus = 'Completed';
// //         } else if (currentDate >= startDate && currentDate <= endDate) {
// //           eventStatus = 'Confirmed';
// //         }
// //         fetchedEvent.status = eventStatus;

// //         setEvent(fetchedEvent);
// //       } catch (err: any) {
// //         setError(`Failed to fetch event details: ${err.message}`);
// //         console.error('Error fetching event details:', err);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchEventDetails();
// //   }, [eventId]);

// //   // Helper function to format date
// //   const formatDate = (dateString: string) => {
// //     return new Date(dateString).toLocaleDateString('en-US', {
// //       year: 'numeric',
// //       month: 'long',
// //       day: 'numeric',
// //     });
// //   };

// //   if (loading) {
// //     return (
// //       <Box className="flex justify-center items-center min-h-screen bg-gray-50">
// //         <CircularProgress />
// //         <Typography variant="h6" className="ml-4">Loading event details...</Typography>
// //       </Box>
// //     );
// //   }

// //   if (error) {
// //     return (
// //       <Box className="flex justify-center items-center min-h-screen bg-gray-50">
// //         <Typography variant="h6" color="error">{error}</Typography>
// //       </Box>
// //     );
// //   }

// //   if (!event) {
// //     return (
// //       <Box className="flex justify-center items-center min-h-screen bg-gray-50">
// //         <Typography variant="h6">Event not found.</Typography>
// //       </Box>
// //     );
// //   }

// //   // Calculate guest stats
// //   const rsvpYes = event.guests?.filter(guest => guest.rsvpStatus === 'Confirmed').length || 0;
// //   const rsvpNo = event.guests?.filter(guest => guest.rsvpStatus === 'Declined').length || 0;
// //   const pendingRsvp = event.guests?.filter(guest => guest.rsvpStatus === 'Pending').length || 0;


// //   return (
// //     <div>
// //       <EventlyNavbar />
// //       <div className="min-h-screen bg-gray-50">
// //         {/* Header */}
// //         <div className="bg-white shadow-sm border-b border-gray-200">
// //           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //             <div className="flex items-center justify-between py-4">
// //               <div className="flex items-center space-x-4">
// //                 <button
// //                   className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
// //                   onClick={() => window.history.back()} // Go back to the previous page
// //                 >
// //                   <ArrowLeft className="w-5 h-5" />
// //                 </button>
// //                 <div>
// //                   <h1 className="text-2xl font-bold text-gray-900">{event.name}</h1>
                 
// //                 </div>
// //               </div>
// //             </div>

// //             {/* Tabs */}
// //             <div className="flex space-x-6 overflow-x-auto">
// //               <Tab
// //                 label="Overview"
// //                 active={activeTab === 'overview'}
// //                 onClick={() => setActiveTab('overview')}
// //               />
// //               <Tab
// //                 label="Guest List"
// //                 active={activeTab === 'guestlist'}
// //                 onClick={() => setActiveTab('guestlist')}
// //               />
// //               <Tab
// //                 label="Sub-Events"
// //                 active={activeTab === 'subevents'}
// //                 onClick={() => setActiveTab('subevents')}
// //               />
// //               <Tab
// //                 label="Transports"
// //                 active={activeTab === 'transports'}
// //                 onClick={() => setActiveTab('transports')}
// //               />
// //             </div>
// //           </div>
// //         </div>

// //         {/* Content */}
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
// //           {activeTab === 'overview' && (
// //             <div className="space-y-6">
// //               {/* Client Information */}
// //               <div className="bg-white rounded-lg shadow-sm border border-gray-200">
// //                 <div className="px-6 py-4 border-b border-gray-200">
// //                   <h2 className="text-lg font-semibold text-gray-900">Client Information</h2>
// //                 </div>
// //                 <div className="px-6 py-4">
// //                   <div className="space-y-1">
// //                     <InfoRow
// //                       label="Client Name"
// //                       value={event.clientName || 'N/A'}
// //                       icon={Users}
// //                     />
// //                     <InfoRow
// //                       label="Contact Person"
// //                       value={event.contactPerson || 'N/A'}
// //                     //   icon={Person}
// //                     />
// //                     <InfoRow
// //                       label="Contact Number"
// //                       value={event.contactNo || 'N/A'}
// //                       icon={Phone}
// //                     />
// //                     <InfoRow
// //                       label="Event Dates"
// //                       value={`${formatDate(event.startDate)} - ${formatDate(event.endDate)}`}
// //                       icon={Calendar}
// //                     />
// //                      <InfoRow
// //                       label="Check-in Time"
// //                       value={event.checkinTime || 'N/A'}
// //                     //   icon={AccessTime}
// //                     />
// //                      <InfoRow
// //                       label="Check-out Time"
// //                       value={event.checkoutTime || 'N/A'}
// //                     //   icon={AccessTime}
// //                     />
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* Event Details */}
// //               <div className="bg-white rounded-lg shadow-sm border border-gray-200">
// //                 <div className="px-6 py-4 border-b border-gray-200">
// //                   <h2 className="text-lg font-semibold text-gray-900">Event Details</h2>
// //                 </div>
// //                 <div className="px-6 py-4">
// //                   <div className="space-y-1">
// //                     <InfoRow
// //                       label="Venue"
// //                       value={event.venue || 'N/A'}
// //                       icon={MapPin}
// //                     />
// //                     <InfoRow
// //                       label="Description"
// //                       value={event.description || 'N/A'}
// //                     //   icon={Description}
// //                     />
// //                     <InfoRow
// //                       label="Total Guests"
// //                       value={event.totalGuests?.toString() || 'N/A'}
// //                       icon={Users}
// //                     />
// //                     <InfoRow
// //                       label="Total Rooms"
// //                       value={event.totalRooms?.toString() || 'N/A'}
// //                     //   icon={Hotel}
// //                     />
// //                     <InfoRow
// //                       label="Total Transports"
// //                       value={event.totalTransports?.toString() || 'N/A'}
// //                     //   icon={Commute}
// //                     />
// //                     <InfoRow
// //                       label="Budget"
// //                       value={"$50,000"} // Static budget as requested
// //                       icon={DollarSign}
// //                     />
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* Guest List Summary */}
// //               <div className="bg-white rounded-lg shadow-sm border border-gray-200">
// //                 <div className="px-6 py-4 border-b border-gray-200">
// //                   <h2 className="text-lg font-semibold text-gray-900">Guest List Summary</h2>
// //                 </div>
// //                 <div className="px-6 py-4">
// //                   {/* Stats Grid */}
// //                   <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
// //                     <StatCard
// //                       title="Total Guests"
// //                       value={event.guests?.length || 0}
// //                       icon={Users}
// //                       color="bg-blue-500"
// //                     />
// //                     <StatCard
// //                       title="RSVP Confirmed"
// //                       value={rsvpYes}
// //                       icon={CheckCircle}
// //                       color="bg-green-500"
// //                     />
// //                     <StatCard
// //                       title="RSVP Declined"
// //                       value={rsvpNo}
// //                       icon={XCircle}
// //                       color="bg-red-500"
// //                     />
// //                      <StatCard
// //                       title="RSVP Pending"
// //                       value={pendingRsvp}
// //                       icon={Eye} // Using Eye icon for pending as an example
// //                       color="bg-orange-500"
// //                     />
// //                   </div>
// //                 </div>
// //               </div>
// //             </div>
// //           )}

// //           {/* Guest List Tab Content */}
// //           {activeTab === 'guestlist' && (
// //             <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
// //               <h2 className="text-lg font-semibold text-gray-900 mb-4">Guest List</h2>
// //               {event.guests && event.guests.length > 0 ? (
// //                 <TableContainer component={Paper} className="shadow-sm rounded-lg">
// //                   <Table sx={{ minWidth: 650 }} aria-label="guest list table">
// //                     <TableHead>
// //                       <TableRow className="bg-gray-50">
// //                         <TableCell className="font-semibold text-gray-700 py-3">Name</TableCell>
// //                         <TableCell className="font-semibold text-gray-700 py-3">Family</TableCell>
// //                         <TableCell className="font-semibold text-gray-700 py-3">RSVP Status</TableCell>
// //                         <TableCell className="font-semibold text-gray-700 py-3">Side</TableCell>
// //                         <TableCell className="font-semibold text-gray-700 py-3">Phone No.</TableCell>
// //                       </TableRow>
// //                     </TableHead>
// //                     <TableBody>
// //                       {event.guests.map((guest) => (
// //                         <TableRow
// //                           key={guest.id}
// //                           sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
// //                         >
// //                           <TableCell component="th" scope="row">
// //                             {`${guest.first_name} ${guest.last_name}`}
// //                           </TableCell>
// //                           <TableCell>{guest.family_head_name}</TableCell>
// //                           <TableCell>
// //                             <Chip
// //                               label={guest.rsvpStatus}
// //                               size="small"
// //                               style={{
// //                                 backgroundColor: guest.rsvpStatus === 'Confirmed' ? '#e8f5e8' : guest.rsvpStatus === 'Pending' ? '#fff3e0' : '#ffebee',
// //                                 color: guest.rsvpStatus === 'Confirmed' ? '#2e7d32' : guest.rsvpStatus === 'Pending' ? '#f57c00' : '#c62828',
// //                                 fontWeight: 500
// //                               }}
// //                             />
// //                           </TableCell>
// //                           <TableCell>{guest.side}</TableCell>
// //                           <TableCell>{guest.phoneNo}</TableCell>
// //                         </TableRow>
// //                       ))}
// //                     </TableBody>
// //                   </Table>
// //                 </TableContainer>
// //               ) : (
// //                 <Typography className="text-gray-500">No guests found for this event.</Typography>
// //               )}
// //             </div>
// //           )}

// //           {/* Sub-Events Tab Content */}
// //           {activeTab === 'subevents' && (
// //             <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
// //               <Typography variant="h6" className="font-semibold text-gray-800 mb-3">
// //                 Sub-Events
// //               </Typography>
// //               {event.subevents && event.subevents.length > 0 ? (
// //                 <List>
// //                   {event.subevents.map((subevent) => (
// //                     <React.Fragment key={subevent.id}>
// //                       <ListItem>
// //                         <ListItemText
// //                           primary={subevent.name}
// //                           secondary={
// //                             <Typography component="span" variant="body2" color="text.secondary">
// //                               Date: {subevent.date.split('T')[0]} | Time: {subevent.time} | Venue: {subevent.venue || 'N/A'}
// //                               {subevent.dressCode && ` | Dress Code: ${subevent.dressCode}`}
// //                               {subevent.notes && ` | Notes: ${subevent.notes}`}
// //                             </Typography>
// //                           }
// //                         />
// //                       </ListItem>
// //                       <Divider component="li" />
// //                     </React.Fragment>
// //                   ))}
// //                 </List>
// //               ) : (
// //                 <Typography className="text-gray-500">No sub-events found for this event.</Typography>
// //               )}
// //             </div>
// //           )}

// //           {/* Transports Tab Content */}
// //           {activeTab === 'transports' && (
// //             <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
// //               <Typography variant="h6" className="font-semibold text-gray-800 mb-3">
// //                 Transports
// //               </Typography>
// //               {event.transports && event.transports.length > 0 ? (
// //                 <List>
// //                   {event.transports.map((transport) => (
// //                     <React.Fragment key={transport.id}>
// //                       <ListItem>
// //                         <ListItemText
// //                           primary={transport.title}
// //                           secondary={
// //                             <Typography component="span" variant="body2" color="text.secondary">
// //                               Pickup: {new Date(transport.pickupAt).toLocaleString()} | Mode: {transport.transportMode} ({transport.transportId}) | From: {transport.pickupPoint} to {transport.dropPoint}
// //                               {transport.notes && ` | Notes: ${transport.notes}`}
// //                             </Typography>
// //                           }
// //                         />
// //                       </ListItem>
// //                       <Divider component="li" />
// //                     </React.Fragment>
// //                   ))}
// //                 </List>
// //               ) : (
// //                 <Typography className="text-gray-500">No transports found for this event.</Typography>
// //               )}
// //             </div>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default EventDetailsPage;

// "use client"

// import React, { useEffect, useState } from 'react';
// import { useParams } from 'next/navigation';
// import {
//   Typography,
//   CircularProgress,
//   Box,
//   Paper,
//   // Grid, // Removed: Warning: 'Grid' is defined but never used.
//   Chip,
//   List,
//   ListItem,
//   ListItemText,
//   Divider,
//    Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
// } from '@mui/material';
//  
// import {
//   Calendar,
//   MapPin,
//   Users,
//   DollarSign,
//   // Mail, // Removed: Warning: 'Mail' is defined but never used.
//   Phone,
//   CheckCircle,
//   XCircle,
//   Eye,
//   ArrowLeft
// } from 'lucide-react';
// import EventlyNavbar from '../../navbar/page';

// interface Guest {
//   id: string;
//   family_head_name: string;
//   first_name: string;
//   last_name: string;
//   gender: string;
//   side: string;
//   phoneNo: string;
//   whatsappNo: string;
//   isVerified: boolean;
//   idDocumentUrl: string | null;
//   is_family_head: boolean;
//   number_of_kids: number;
//   rsvpStatus: 'Confirmed' | 'Pending' | 'Declined';
//   guest_category: string;
//   accomodation_status: 'Required' | 'NotRequired' | 'Pending';
//   transport_status: 'Arranged' | 'NotRequired' | 'Pending';
// }

// interface SubEvent {
//   id: string;
//   eventId: string;
//   name: string;
//   date: string;
//   time: string;
//   dressCode: string | null;
//   notes: string | null;
//   venue: string | null;
// }

// interface Transport {
//   id: string;
//   eventId: string;
//   pickupAt: string;
//   transportId: string;
//   transportMode: string;
//   title: string;
//   pickupPoint: string;
//   dropPoint: string;
//   serviceType: string;
//   notes: string | null;
// }

// interface Resort {
//   resort_name: string;
//   // Add other resort properties if available in your API response
// }

// interface EventDetails {
//   id: string;
//   adminId: string;
//   name: string;
//   description: string;
//   startDate: string;
//   endDate: string;
//   totalGuests: number | null;
//   totalRooms: number | null;
//   totalTransports: number | null;
//   contactPerson: string | null;
//   contactNo: string | null;
//   checkinTime: string | null;
//   checkoutTime: string | null;
//   draft: boolean;
//   guests: Guest[];
//   subevents: SubEvent[];
//   transports: Transport[];
//   resorts: Resort[];
//   clientName?: string;
//   venue?: string;
//   status: 'Confirmed' | 'Pending' | 'Completed';
// }

// // Define the expected structure for the Admin API response
// interface AdminDataResponse {
//   admin?: {
//     fullName: string;
//     // Add other admin properties if needed
//   };
// }

// interface TabProps {
//   label: string;
//   active: boolean;
//   onClick: () => void;
// }

// const Tab: React.FC<TabProps> = ({ label, active, onClick }) => (
//   <button
//     onClick={onClick}
//     className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
//       active
//         ? 'text-blue-600 border-blue-600'
//         : 'text-gray-500 border-transparent hover:text-gray-700 hover:border-gray-300'
//     }`}
//   >
//     {label}
//   </button>
// );

// const InfoRow = ({ label, value, icon: Icon }: { label: string; value: string; icon?: React.ElementType }) => (
//   <div className="flex flex-col sm:flex-row sm:items-center py-3 border-b border-gray-200 last:border-b-0">
//     <div className="flex items-center mb-2 sm:mb-0 sm:w-1/3">
//       {Icon && <Icon className="w-4 h-4 mr-2 text-gray-500" />}
//       <span className="text-sm font-medium text-gray-600">{label}</span>
//       </div>
//     <div className="sm:w-2/3">
//       <span className="text-sm text-gray-900">{value}</span>
//     </div>
//   </div>
// );

// const StatCard = ({ title, value, icon: Icon, color }: { title: string; value: number | string; icon: React.ElementType; color: string }) => (
//   <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
//     <div className="flex items-center justify-between">
//       <div>
//         <p className="text-sm text-gray-600 mb-1">{title}</p>
//         <p className="text-2xl font-bold text-gray-900">{value}</p>
//       </div>
//       <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${color}`}>
//         <Icon className="w-6 h-6 text-white" />
//       </div>
//     </div>
//   </div>
// );


// const EventDetailsPage = () => {
//   const params = useParams();
//   const eventId = params.id as string;
//   const [event, setEvent] = useState<EventDetails | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [activeTab, setActiveTab] = useState('overview'); // Added for tabs

//   useEffect(() => {
//     if (!eventId) {
//       setError("No event ID provided.");
//       setLoading(false);
//       return;
//     }

//     const fetchEventDetails = async () => {
//       try {
//         setLoading(true);
//         const response = await fetch(`http://localhost:5000/api/events/single/${eventId}`);
//         if (!response.ok) {
//           throw new Error(`HTTP error! status: ${response.status}`);
//         }
//         const data: EventDetails = await response.json(); // Explicitly type response data
//         const fetchedEvent = data; // Rename for clarity

//         // Fetch admin details
//         const adminResponse = await fetch(`http://localhost:5000/api/admin/single/${fetchedEvent.adminId}`);
//         if (!adminResponse.ok) {
//           throw new Error(`HTTP error! status: ${adminResponse.status}`);
//         }
//         // Explicitly type admin data to remove the 'any' error
//         const adminData: AdminDataResponse = await adminResponse.json();
//         fetchedEvent.clientName = adminData.admin?.fullName || 'N/A';

//         // Determine venue from the first resort, if any
//         fetchedEvent.venue = fetchedEvent.resorts && fetchedEvent.resorts.length > 0
//           ? fetchedEvent.resorts.map(resort => resort.resort_name).join(', ')
//           : 'N/A';

//         // Determine status
//         let eventStatus: 'Confirmed' | 'Pending' | 'Completed' = 'Pending';
//         const currentDate = new Date();
//         const startDate = new Date(fetchedEvent.startDate);
//         const endDate = new Date(fetchedEvent.endDate);

//         if (currentDate > endDate) {
//           eventStatus = 'Completed';
//         } else if (currentDate >= startDate && currentDate <= endDate) {
//           eventStatus = 'Confirmed';
//         }
//         fetchedEvent.status = eventStatus;

//         setEvent(fetchedEvent);
//       } catch (err: unknown) { // Use 'unknown' instead of 'any' for better type safety
//         // Type check the error before accessing properties
//         const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
//         setError(`Failed to fetch event details: ${errorMessage}`);
//         console.error('Error fetching event details:', err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchEventDetails();
//   }, [eventId]);

//   // Helper function to format date
//   const formatDate = (dateString: string) => {
//     return new Date(dateString).toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'long',
//       day: 'numeric',
//     });
//   };

//   if (loading) {
//     return (
//       <Box className="flex justify-center items-center min-h-screen bg-gray-50">
//         <CircularProgress />
//         <Typography variant="h6" className="ml-4">Loading event details...</Typography>
//       </Box>
//     );
//   }

//   if (error) {
//     return (
//       <Box className="flex justify-center items-center min-h-screen bg-gray-50">
//         <Typography variant="h6" color="error">{error}</Typography>
//       </Box>
//     );
//   }

//   if (!event) {
//     return (
//       <Box className="flex justify-center items-center min-h-screen bg-gray-50">
//         <Typography variant="h6">Event not found.</Typography>
//       </Box>
//     );
//   }

//   // Calculate guest stats
//   const rsvpYes = event.guests?.filter(guest => guest.rsvpStatus === 'Confirmed').length || 0;
//   const rsvpNo = event.guests?.filter(guest => guest.rsvpStatus === 'Declined').length || 0;
//   const pendingRsvp = event.guests?.filter(guest => guest.rsvpStatus === 'Pending').length || 0;


//   return (
//     <div>
//       <EventlyNavbar />
//       <div className="min-h-screen bg-gray-50">
//         {/* Header */}
//         <div className="bg-white shadow-sm border-b border-gray-200">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="flex items-center justify-between py-4">
//               <div className="flex items-center space-x-4">
//                 <button
//                   className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
//                   onClick={() => window.history.back()} // Go back to the previous page
//                 >
//                   <ArrowLeft className="w-5 h-5" />
//                 </button>
//                 <div>
//                   <h1 className="text-2xl font-bold text-gray-900">{event.name}</h1>
//                  
//                 </div>
//               </div>
//             </div>

//             {/* Tabs */}
//             <div className="flex space-x-6 overflow-x-auto">
//               <Tab
//                 label="Overview"
//                 active={activeTab === 'overview'}
//                 onClick={() => setActiveTab('overview')}
//               />
//               <Tab
//                 label="Guest List"
//                 active={activeTab === 'guestlist'}
//                 onClick={() => setActiveTab('guestlist')}
//               />
//               <Tab
//                 label="Sub-Events"
//                 active={activeTab === 'subevents'}
//                 onClick={() => setActiveTab('subevents')}
//               />
//               <Tab
//                 label="Transports"
//                 active={activeTab === 'transports'}
//                 onClick={() => setActiveTab('transports')}
//               />
//             </div>
//           </div>
//         </div>

//         {/* Content */}
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
//           {activeTab === 'overview' && (
//             <div className="space-y-6">
//               {/* Client Information */}
//               <div className="bg-white rounded-lg shadow-sm border border-gray-200">
//                 <div className="px-6 py-4 border-b border-gray-200">
//                   <h2 className="text-lg font-semibold text-gray-900">Client Information</h2>
//                 </div>
//                 <div className="px-6 py-4">
//                   <div className="space-y-1">
//                     <InfoRow
//                       label="Client Name"
//                       value={event.clientName || 'N/A'}
//                       icon={Users}
//                     />
//                     <InfoRow
//                       label="Contact Person"
//                       value={event.contactPerson || 'N/A'}
//                     //   icon={Person}
//                     />
//                     <InfoRow
//                       label="Contact Number"
//                       value={event.contactNo || 'N/A'}
//                       icon={Phone}
//                     />
//                     <InfoRow
//                       label="Event Dates"
//                       value={`${formatDate(event.startDate)} - ${formatDate(event.endDate)}`}
//                       icon={Calendar}
//                     />
//                      <InfoRow
//                       label="Check-in Time"
//                       value={event.checkinTime || 'N/A'}
//                     //   icon={AccessTime}
//                     />
//                      <InfoRow
//                       label="Check-out Time"
//                       value={event.checkoutTime || 'N/A'}
//                     //   icon={AccessTime}
//                     />
//                   </div>
//                 </div>
//               </div>

//    {/* Event Details */}
//               <div className="bg-white rounded-lg shadow-sm border border-gray-200">
//                 <div className="px-6 py-4 border-b border-gray-200">
//                   <h2 className="text-lg font-semibold text-gray-900">Event Details</h2>
//                 </div>
//                 <div className="px-6 py-4">
//                   <div className="space-y-1">
//                     <InfoRow
//                       label="Venue"
//                       value={event.venue || 'N/A'}
//                       icon={MapPin}
//                     />
//                     <InfoRow
//                       label="Description"
//                       value={event.description || 'N/A'}
//                     //   icon={Description}
//                     />
//                     <InfoRow
//                       label="Total Guests"
//                       value={event.totalGuests?.toString() || 'N/A'}
//                       icon={Users}
//                     />
//                     <InfoRow
//                       label="Total Rooms"
//                       value={event.totalRooms?.toString() || 'N/A'}
//                     //   icon={Hotel}
//                     />
//                     <InfoRow
//                       label="Total Transports"
//                       value={event.totalTransports?.toString() || 'N/A'}
//                     //   icon={Commute}
//                     />
//                     <InfoRow
//                       label="Budget"
//                       value={"$50,000"} // Static budget as requested
//                       icon={DollarSign}
//                     />
//                   </div>
//                 </div>
//               </div>

//               {/* Guest List Summary */}
//               <div className="bg-white rounded-lg shadow-sm border border-gray-200">
//                 <div className="px-6 py-4 border-b border-gray-200">
//                   <h2 className="text-lg font-semibold text-gray-900">Guest List Summary</h2>
//                 </div>
//                 <div className="px-6 py-4">
//                   {/* Stats Grid */}
//                   <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
//                     <StatCard
//                       title="Total Guests"
//                       value={event.guests?.length || 0}
//                       icon={Users}
//                       color="bg-blue-500"
//                     />
//                     <StatCard
//                       title="RSVP Confirmed"
//                       value={rsvpYes}
//                       icon={CheckCircle}
//                       color="bg-green-500"
//                     />
//                     <StatCard
//                       title="RSVP Declined"
//                       value={rsvpNo}
//                       icon={XCircle}
//                       color="bg-red-500"
//                     />
//                      <StatCard
//                       title="RSVP Pending"
//                       value={pendingRsvp}
//                       icon={Eye} // Using Eye icon for pending as an example
//                       color="bg-orange-500"
//                     />
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Guest List Tab Content */}
//           {activeTab === 'guestlist' && (
//             <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
//               <h2 className="text-lg font-semibold text-gray-900 mb-4">Guest List</h2>
//               {event.guests && event.guests.length > 0 ? (
//                 <TableContainer component={Paper} className="shadow-sm rounded-lg">
//                   <Table sx={{ minWidth: 650 }} aria-label="guest list table">
//                     <TableHead>
//                       <TableRow className="bg-gray-50">
//                         <TableCell className="font-semibold text-gray-700 py-3">Name</TableCell>
//                         <TableCell className="font-semibold text-gray-700 py-3">Family</TableCell>
//                         <TableCell className="font-semibold text-gray-700 py-3">RSVP Status</TableCell>
//                         <TableCell className="font-semibold text-gray-700 py-3">Side</TableCell>
//                         <TableCell className="font-semibold text-gray-700 py-3">Phone No.</TableCell>
//                       </TableRow>
//                     </TableHead>
//                     <TableBody>
//                       {event.guests.map((guest) => (
//                         <TableRow
//                           key={guest.id}
//                           sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
//                         >
//                           <TableCell component="th" scope="row">
//                             {`${guest.first_name} ${guest.last_name}`}
//                           </TableCell>
//                           <TableCell>{guest.family_head_name}</TableCell>
//                           <TableCell>
//                             <Chip
//                               label={guest.rsvpStatus}
//                               size="small"
//                               style={{
//                                 backgroundColor: guest.rsvpStatus === 'Confirmed' ? '#e8f5e8' : guest.rsvpStatus === 'Pending' ? '#fff3e0' : '#ffebee',
//                                 color: guest.rsvpStatus === 'Confirmed' ? '#2e7d32' : guest.rsvpStatus === 'Pending' ? '#f57c00' : '#c62828',
//                                 fontWeight: 500
//                               }}
//                             />
//                           </TableCell>
//                           <TableCell>{guest.side}</TableCell>
//                           <TableCell>{guest.phoneNo}</TableCell>
//                         </TableRow>
//                       ))}
//                     </TableBody>
//                   </Table>
//                 </TableContainer>
//               ) : (
//                 <Typography className="text-gray-500">No guests found for this event.</Typography>
//               )}
//             </div>
//           )}

//           {/* Sub-Events Tab Content */}
//           {activeTab === 'subevents' && (
//             <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
//               <Typography variant="h6" className="font-semibold text-gray-800 mb-3">
//                 Sub-Events
//               </Typography>
//               {event.subevents && event.subevents.length > 0 ? (
//                 <List>
//                   {event.subevents.map((subevent) => (
//                     <React.Fragment key={subevent.id}>
//                       <ListItem>
//                         <ListItemText
//                           primary={subevent.name}
//                           secondary={
//                             <Typography component="span" variant="body2" color="text.secondary">
//                               Date: {subevent.date.split('T')[0]} | Time: {subevent.time} | Venue: {subevent.venue || 'N/A'}
//                               {subevent.dressCode && ` | Dress Code: ${subevent.dressCode}`}
//                               {subevent.notes && ` | Notes: ${subevent.notes}`}
//                             </Typography>
//                           }
//                         />
//                       </ListItem>
//                       <Divider component="li" />
//                     </React.Fragment>
//                   ))}
//                 </List>
//               ) : (
//                 <Typography className="text-gray-500">No sub-events found for this event.</Typography>
//               )}
//             </div>
//           )}

//           {/* Transports Tab Content */}
//           {activeTab === 'transports' && (
//             <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
//               <Typography variant="h6" className="font-semibold text-gray-800 mb-3">
//                 Transports
//               </Typography>
//               {event.transports && event.transports.length > 0 ? (
//                 <List>
//                   {event.transports.map((transport) => (
//                     <React.Fragment key={transport.id}>
//                       <ListItem>
//                         <ListItemText
//                           primary={transport.title}
//                           secondary={
//                             <Typography component="span" variant="body2" color="text.secondary">
//                               Pickup: {new Date(transport.pickupAt).toLocaleString()} | Mode: {transport.transportMode} ({transport.transportId}) | From: {transport.pickupPoint} to {transport.dropPoint}
//                               {transport.notes && ` | Notes: ${transport.notes}`}
//                             </Typography>
//                           }
//                         />
//                       </ListItem>
//                       <Divider component="li" />
//                     </React.Fragment>
//                   ))}
//                 </List>
//               ) : (
//                 <Typography className="text-gray-500">No transports found for this event.</Typography>
//               )}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EventDetailsPage;

"use client"

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import {
  Typography,
  CircularProgress,
  Box,
  Chip,
  List,
  ListItem,
  ListItemText,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  // Paper is often used with TableContainer, but we'll remove it for a minimalist look
} from '@mui/material';

import {
  Calendar,
  MapPin,
  Users,
  DollarSign,
  Phone,
  CheckCircle,
  XCircle,
  Eye,
  ArrowLeft
} from 'lucide-react';
import EventlyNavbar from '../../navbar/page';

// --- Interface Definitions (Unchanged) ---
interface Guest {
  id: string;
  family_head_name: string;
  first_name: string;
  last_name: string;
  gender: string;
  side: string;
  phoneNo: string;
  whatsappNo: string;
  isVerified: boolean;
  idDocumentUrl: string | null;
  is_family_head: boolean;
  number_of_kids: number;
  rsvpStatus: 'Confirmed' | 'Pending' | 'Declined';
  guest_category: string;
  accomodation_status: 'Required' | 'NotRequired' | 'Pending';
  transport_status: 'Arranged' | 'NotRequired' | 'Pending';
}

interface SubEvent {
  id: string;
  eventId: string;
  name: string;
  date: string;
  time: string;
  dressCode: string | null;
  notes: string | null;
  venue: string | null;
}

interface Transport {
  id: string;
  eventId: string;
  pickupAt: string;
  transportId: string;
  transportMode: string;
  title: string;
  pickupPoint: string;
  dropPoint: string;
  serviceType: string;
  notes: string | null;
}

interface Resort {
  resort_name: string;
}

interface EventDetails {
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
  guests: Guest[];
  subevents: SubEvent[];
  transports: Transport[];
  resorts: Resort[];
  clientName?: string;
  venue?: string;
  status: 'Confirmed' | 'Pending' | 'Completed';
}

interface AdminDataResponse {
  admin?: {
    fullName: string;
  };
}

interface TabProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

// --- Minimalist Tab Component (Slightly adjusted styles) ---
const Tab: React.FC<TabProps> = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`px-4 py-3 text-sm font-medium transition-colors border-b-2
      ${active
        ? 'text-blue-600 border-blue-600' // Active: Blue text, blue underline
        : 'text-gray-500 border-transparent hover:text-gray-700 hover:border-gray-300' // Inactive: Subtle hover
      }
    `}
  >
    {label}
  </button>
);

// --- Minimalist InfoRow Component (Slightly adjusted spacing and color) ---
const InfoRow = ({ label, value, icon: Icon }: { label: string; value: string; icon?: React.ElementType }) => (
  <div className="flex flex-col sm:flex-row sm:items-start py-2 border-b border-gray-100 last:border-b-0">
    <div className="flex items-center mb-1 sm:mb-0 sm:w-1/3">
      {Icon && <Icon className="w-4 h-4 mr-2 text-gray-400" />}
      <span className="text-sm font-medium text-gray-500">{label}</span>
    </div>
    <div className="sm:w-2/3 ml-0 sm:ml-4">
      <span className="text-sm text-gray-800">{value}</span>
    </div>
  </div>
);

// --- Minimalist StatCard Component (Removed borders/shadows, simpler background) ---
const StatCard = ({ title, value, icon: Icon, color }: { title: string; value: number | string; icon: React.ElementType; color: string }) => (
  <div className="bg-white p-4 rounded-lg border border-gray-100"> {/* Lighter border and no shadow by default */}
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500 mb-1">{title}</p>
        <p className="text-xl font-semibold text-gray-900">{value}</p> {/* Slightly smaller font */}
      </div>
      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${color}`}> {/* Circular icon background */}
        <Icon className="w-5 h-5 text-white" />
      </div>
    </div>
  </div>
);


const EventDetailsPage = () => {
  const params = useParams<{ id: string }>();
const eventId = params?.id ?? null;
  const [event, setEvent] = useState<EventDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (!eventId) {
      setError("No event ID provided.");
      setLoading(false);
      return;
    }

    const fetchEventDetails = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/events/single/${eventId}`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data: EventDetails = await response.json();
        const fetchedEvent = data;

        // Fetch admin details
        const adminResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/single/${fetchedEvent.adminId}`);
        if (!adminResponse.ok) {
          throw new Error(`HTTP error! status: ${adminResponse.status}`);
        }
        const adminData: AdminDataResponse = await adminResponse.json();
        fetchedEvent.clientName = adminData.admin?.fullName || 'N/A';

        // Determine venue from the resorts
        fetchedEvent.venue = fetchedEvent.resorts && fetchedEvent.resorts.length > 0
          ? fetchedEvent.resorts.map(resort => resort.resort_name).join(', ')
          : 'N/A';

        // Determine status
        let eventStatus: 'Confirmed' | 'Pending' | 'Completed' = 'Pending';
        const currentDate = new Date();
        const startDate = new Date(fetchedEvent.startDate);
        const endDate = new Date(fetchedEvent.endDate);

        if (currentDate > endDate) {
          eventStatus = 'Completed';
        } else if (currentDate >= startDate && currentDate <= endDate) {
          eventStatus = 'Confirmed';
        }
        fetchedEvent.status = eventStatus;

        setEvent(fetchedEvent);
      } catch (err: unknown) {
        const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
        setError(`Failed to fetch event details: ${errorMessage}`);
        console.error('Error fetching event details:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchEventDetails();
  }, [eventId]);

  // Helper function to format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <Box className="flex justify-center items-center min-h-screen bg-gray-50">
        <CircularProgress size={30} thickness={5} />
        <Typography variant="h6" className="ml-4 text-gray-700">Loading event details...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box className="flex justify-center items-center min-h-screen bg-gray-50 p-4">
        <Typography variant="h6" color="error" className="text-red-600">{error}</Typography>
      </Box>
    );
  }

  if (!event) {
    return (
      <Box className="flex justify-center items-center min-h-screen bg-gray-50 p-4">
        <Typography variant="h6" className="text-gray-700">Event not found.</Typography>
      </Box>
    );
  }

  // Calculate guest stats
  const rsvpYes = event.guests?.filter(guest => guest.rsvpStatus === 'Confirmed').length || 0;
  const rsvpNo = event.guests?.filter(guest => guest.rsvpStatus === 'Declined').length || 0;
  const pendingRsvp = event.guests?.filter(guest => guest.rsvpStatus === 'Pending').length || 0;


  return (
    <div className="min-h-screen bg-gray-50">
      <EventlyNavbar />
      
      {/* Header */}
      <header className="bg-white border-b border-gray-200"> {/* Minimal shadow removed */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-4">
              <button
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors" // Rounded for minimal look
                onClick={() => window.history.back()}
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-xl font-bold text-gray-900">{event.name}</h1> {/* Slightly smaller heading */}
              </div>
            </div>
            {/* Displaying event status next to the title */}
            <Chip
                label={event.status}
                size="small"
                className="font-semibold"
                style={{
                    backgroundColor: event.status === 'Confirmed' ? '#e8f5e8' : event.status === 'Completed' ? '#f5f5f5' : '#fff3e0',
                    color: event.status === 'Confirmed' ? '#2e7d32' : event.status === 'Completed' ? '#616161' : '#f57c00',
                }}
            />
          </div>

          {/* Tabs */}
          <div className="flex space-x-2 border-b border-gray-100"> {/* Cleaner border */}
            <Tab
              label="Overview"
              active={activeTab === 'overview'}
              onClick={() => setActiveTab('overview')}
            />
            <Tab
              label="Guest List"
              active={activeTab === 'guestlist'}
              onClick={() => setActiveTab('guestlist')}
            />
            <Tab
              label="Sub-Events"
              active={activeTab === 'subevents'}
              onClick={() => setActiveTab('subevents')}
            />
           
          </div>
        </div>
      </header>
      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"> {/* Increased vertical padding for more space */}
        {activeTab === 'overview' && (
          <div className="space-y-8"> {/* Increased space between sections */}
            
            {/* Client Information */}
            <section className="bg-white rounded-lg border border-gray-100 p-6"> {/* Minimalist container */}
              <h2 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-100">Client Information</h2>
              <div className="space-y-1">
                <InfoRow
                  label="Client Name"
                  value={event.clientName || 'N/A'}
                  icon={Users}
                />
                <InfoRow
                  label="Contact Person"
                  value={event.contactPerson || 'N/A'}
                />
                <InfoRow
                  label="Contact Number"
                  value={event.contactNo || 'N/A'}
                  icon={Phone}
                />
                <InfoRow
                  label="Event Dates"
                  value={`${formatDate(event.startDate)} - ${formatDate(event.endDate)}`}
                  icon={Calendar}
                />
                 <InfoRow
                  label="Check-in Time"
                  value={event.checkinTime || 'N/A'}
                />
                 <InfoRow
                  label="Check-out Time"
                  value={event.checkoutTime || 'N/A'}
                />
              </div>
            </section>
            
            {/* Event Details */}
            <section className="bg-white rounded-lg border border-gray-100 p-6"> {/* Minimalist container */}
              <h2 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-100">Event Details</h2>
              <div className="space-y-1">
                <InfoRow
                  label="Venue"
                  value={event.venue || 'N/A'}
                  icon={MapPin}
                />
                <InfoRow
                  label="Description"
                  value={event.description || 'N/A'}
                />
                <InfoRow
                  label="Total Guests"
                  value={event.totalGuests?.toString() || 'N/A'}
                  icon={Users}
                />
                <InfoRow
                  label="Total Rooms"
                  value={event.totalRooms?.toString() || 'N/A'}
                />
                <InfoRow
                  label="Budget"
                  value={"$50,000"} // Static budget
                  icon={DollarSign}
                />
              </div>
            </section>

            {/* Guest List Summary */}
            <section className="bg-white rounded-lg border border-gray-100 p-6"> {/* Minimalist container */}
              <h2 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-100">Guest List Summary</h2>
              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4"> {/* Responsive grid, closer together */}
                <StatCard
                  title="Total Guests"
                  value={event.guests?.length || 0}
                  icon={Users}
                  color="bg-blue-600" // Deeper, professional blue
                />
                <StatCard
                  title="RSVP Confirmed"
                  value={rsvpYes}
                  icon={CheckCircle}
                  color="bg-green-600" // Deeper green
                />
                <StatCard
                  title="RSVP Declined"
                  value={rsvpNo}
                  icon={XCircle}
                  color="bg-red-600" // Deeper red
                />
                <StatCard
                  title="RSVP Pending"
                  value={pendingRsvp}
                  icon={Eye}
                  color="bg-amber-600" // Deeper orange/amber
                />
              </div>
            </section>
          </div>
        )}

        {/* Guest List Tab Content */}
        {activeTab === 'guestlist' && (
          <div className="bg-white rounded-lg border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Guest List</h2>
            {event.guests && event.guests.length > 0 ? (
              <TableContainer className="border border-gray-100 rounded-lg overflow-hidden"> {/* Use border on container, remove Paper */}
                <Table sx={{ minWidth: 650 }} aria-label="guest list table">
                  <TableHead>
                    <TableRow className="bg-gray-50 border-b border-gray-100">
                      <TableCell className="font-semibold text-gray-700 py-3">Name</TableCell>
                      <TableCell className="font-semibold text-gray-700 py-3">Family</TableCell>
                      <TableCell className="font-semibold text-gray-700 py-3">RSVP Status</TableCell>
                      <TableCell className="font-semibold text-gray-700 py-3">Side</TableCell>
                      <TableCell className="font-semibold text-gray-700 py-3">Phone No.</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {event.guests.map((guest) => (
                      <TableRow
                        key={guest.id}
                        className="hover:bg-gray-50 transition-colors" // subtle hover effect
                        sx={{ '&:last-child td, &:last-child th': { borderBottom: 0 } }}
                      >
                        <TableCell component="th" scope="row" className="border-b border-gray-100">
                          {`${guest.first_name} ${guest.last_name}`}
                        </TableCell>
                        <TableCell className="border-b border-gray-100">{guest.family_head_name}</TableCell>
                        <TableCell className="border-b border-gray-100">
                          <Chip
                            label={guest.rsvpStatus}
                            size="small"
                            className="font-medium"
                            style={{
                              backgroundColor: guest.rsvpStatus === 'Confirmed' ? '#e8f5e8' : guest.rsvpStatus === 'Pending' ? '#fff3e0' : '#ffebee',
                              color: guest.rsvpStatus === 'Confirmed' ? '#2e7d32' : guest.rsvpStatus === 'Pending' ? '#f57c00' : '#c62828',
                            }}
                          />
                        </TableCell>
                        <TableCell className="border-b border-gray-100">{guest.side}</TableCell>
                        <TableCell className="border-b border-gray-100">{guest.phoneNo}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            ) : (
              <Typography className="text-gray-500">No guests found for this event.</Typography>
            )}
          </div>
        )}

        {/* Sub-Events Tab Content */}
        {activeTab === 'subevents' && (
          <div className="bg-white rounded-lg border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Sub-Events</h2>
            {event.subevents && event.subevents.length > 0 ? (
              <List className="divide-y divide-gray-100"> {/* Minimalist divider */}
                {event.subevents.map((subevent) => (
                  <ListItem key={subevent.id} className="py-3 px-0"> {/* Adjusted padding */}
                    <ListItemText
                      primary={<span className="font-medium text-gray-900">{subevent.name}</span>}
                      secondary={
                        <Typography component="span" variant="body2" color="text.secondary" className="text-gray-600 mt-1 block">
                          **Date:** {subevent.date.split('T')[0]} | **Time:** {subevent.time} | **Venue:** {subevent.venue || 'N/A'}
                          {subevent.dressCode && ` | **Dress Code:** ${subevent.dressCode}`}
                          {subevent.notes && ` | **Notes:** ${subevent.notes}`}
                        </Typography>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            ) : (
              <Typography className="text-gray-500">No sub-events found for this event.</Typography>
            )}
          </div>
        )}

        {/* Transports Tab Content */}
        
        
      </main>
    </div>
  );
};

export default EventDetailsPage;