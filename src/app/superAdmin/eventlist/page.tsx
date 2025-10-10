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
  Box,
  InputAdornment,
  Card,
  CardContent,
  useMediaQuery,
  useTheme,
  IconButton,
  Collapse
} from '@mui/material';
import {
  Search as SearchIcon,
  Add as AddIcon,
  KeyboardArrowDown,
  KeyboardArrowUp,
  CalendarToday,
  LocationOn,
  Person
} from '@mui/icons-material';
import EventlyNavbar from '../navbar/page';
import { useRouter } from 'next/navigation'; 
 

interface Event {
  id: string; // Changed to string to match API response
  adminId: string; // Added adminId from API
  name: string; // Event name from API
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
  guests: any[];
  subevents: any[];
  transports: any[];
  resorts: any[];
  clientName?: string; // To store the fetched client's full name
  venue?: string; // To store the venue information if available from resorts
  status: 'Ongoing' | 'Pending' | 'Completed'; // Still use this for display logic
}

const EventsPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isSmall = useMediaQuery(theme.breakpoints.down('sm'));
    const router = useRouter();

    
  const handleViewClick = (eventId: string) => {
    router.push(`/superAdmin/eventList/${eventId}`);
  };
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [venueFilter, setVenueFilter] = useState('');
  const [events, setEvents] = useState<Event[]>([]); // Initialize events as an empty array
  const [loading, setLoading] = useState(true); // Add loading state
  const [error, setError] = useState<string | null>(null); // Add error state
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set()); // Changed to string for event.id


  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const eventsResponse = await fetch('http://localhost:5000/api/events/all');
        if (!eventsResponse.ok) {
          throw new Error(`HTTP error! status: ${eventsResponse.status}`);
        }
        const data = await eventsResponse.json();
const fetchedEvents: Event[] = data.events; 

        // Fetch client names for each event
         const eventsWithClientNames = await Promise.all(
          fetchedEvents.map(async (event) => {
            try {
              // Changed from axios.get to fetch API
              const adminResponse = await fetch(`http://localhost:5000/api/admin/single/${event.adminId}`);
              if (!adminResponse.ok) {
                throw new Error(`HTTP error! status: ${adminResponse.status}`);
              }
              const Data = await adminResponse.json();
              const adminData = Data.admin;
              const clientName = adminData?.fullName || 'N/A';
              
              // Determine venue from the first resort, if any
              const venue = event.resorts && event.resorts.length > 0 
      ? event.resorts.map(resort => resort.resort_name).join(', ') 
      : 'N/A';
              
              // Assign a default status for now, as it's not in the current API response
              // You might want to implement a logic to determine the status based on dates or other factors.
              let eventStatus: 'Ongoing' | 'Pending' | 'Completed' = 'Pending'; // Default status
              const currentDate = new Date();
              const startDate = new Date(event.startDate);
              const endDate = new Date(event.endDate);

              if (currentDate > endDate) {
                eventStatus = 'Completed';
              } else if (currentDate >= startDate && currentDate <= endDate) {
                eventStatus = 'Ongoing';
              }
              // If currentDate < startDate, it remains 'Pending' or whatever initial state you set

              return { ...event, clientName, venue, status: eventStatus };
            } catch (adminError) {
              console.error(`Error fetching admin for event ${event.id}:`, adminError);
              return { ...event, clientName: 'Error', venue: 'N/A', status: 'Pending' }; // Handle error for admin fetch
            }
          })
        );
        setEvents(eventsWithClientNames);
      } catch (err: any) { // Type assertion for err
        setError(`Failed to fetch events: ${err.message}`);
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
                         event.name.toLowerCase().includes(searchTerm.toLowerCase()) || // Search by event name
                         event.venue?.toLowerCase().includes(searchTerm.toLowerCase()); // Search by venue
    const matchesStatus = !statusFilter || event.status === statusFilter;
    const matchesDate = !dateFilter || event.startDate.includes(dateFilter); // Filter by start date
    const matchesVenue = !venueFilter || event.venue?.toLowerCase().includes(venueFilter.toLowerCase());
    
    return matchesSearch && matchesStatus && matchesDate && matchesVenue;
  });

  const toggleRowExpansion = (eventId: string) => { // Changed to string for event.id
    const newExpandedRows = new Set(expandedRows);
    if (expandedRows.has(eventId)) {
      newExpandedRows.delete(eventId);
    } else {
      newExpandedRows.add(eventId);
    }
    setExpandedRows(newExpandedRows);
  };

  // Mobile Card Component
  const EventCard = ({ event }: { event: Event }) => (
    <Card className="mb-4 shadow-sm">
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div>
            <Typography variant="h6" className="font-semibold text-gray-900 mb-1">
              {event.name} {/* Display event name */}
            </Typography>
            <div className="flex items-center text-gray-600 mb-2">
              <Person className="w-4 h-4 mr-1" /> {/* Client icon */}
              <Typography variant="body2">{event.clientName}</Typography> {/* Display client name */}
            </div>
            <div className="flex items-center text-gray-600 mb-2">
              <CalendarToday className="w-4 h-4 mr-1" />
              <Typography variant="body2">{event.startDate.split('T')[0]}</Typography> {/* Display start date */}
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
        <EventlyNavbar />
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
                              {event.name} {/* Display event name */}
                            </Typography>
                          </TableCell>
                          <TableCell className="py-4">
                            <div className="flex items-center">
                              <Person className="w-5 h-5 text-gray-400 mr-2" />
                              <Typography variant="body2" className="font-medium text-gray-900">
                                {event.clientName} {/* Display fetched client name */}
                              </Typography>
                            </div>
                          </TableCell>
                          <TableCell className="py-4">
                            <div className="flex items-center">
                              <CalendarToday className="w-4 h-4 text-gray-400 mr-2" />
                              <Typography variant="body2" className="text-gray-600">
                                {event.startDate.split('T')[0]} {/* Display only date part */}
                              </Typography>
                            </div>
                          </TableCell>
                          <TableCell className="py-4">
                            <div className="flex items-center">
                              <LocationOn className="w-4 h-4 text-gray-400 mr-2" />
                              <Typography variant="body2" className="text-gray-600">
                                {event.venue} {/* Display venue */}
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