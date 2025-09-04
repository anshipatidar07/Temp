"use client"
import React, { useState } from 'react';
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


interface Event {
  id: number;
  client: string;
  date: string;
  venue: string;
  status: 'Confirmed' | 'Pending' | 'Completed';
}

const EventsPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isSmall = useMediaQuery(theme.breakpoints.down('sm'));
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [venueFilter, setVenueFilter] = useState('');
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());

  const events: Event[] = [
    {
      id: 1,
      client: 'Sarah & David',
      date: '2024-08-15',
      venue: 'The Grand Ballroom',
      status: 'Confirmed'
    },
    {
      id: 2,
      client: 'Emily & Mark',
      date: '2024-09-22',
      venue: 'Ocean View Resort',
      status: 'Pending'
    },
    {
      id: 3,
      client: 'Jessica & Ryan',
      date: '2024-10-05',
      venue: 'City Center Loft',
      status: 'Completed'
    },
    {
      id: 4,
      client: 'Olivia & Ethan',
      date: '2024-11-18',
      venue: 'Country Club Estate',
      status: 'Confirmed'
    },
    {
      id: 5,
      client: 'Sophia & Liam',
      date: '2024-12-01',
      venue: 'Mountain View Lodge',
      status: 'Pending'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmed':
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
    const matchesSearch = event.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.venue.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !statusFilter || event.status === statusFilter;
    const matchesDate = !dateFilter || event.date.includes(dateFilter);
    const matchesVenue = !venueFilter || event.venue.toLowerCase().includes(venueFilter.toLowerCase());
    
    return matchesSearch && matchesStatus && matchesDate && matchesVenue;
  });

  const toggleRowExpansion = (eventId: number) => {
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
              {event.client}
            </Typography>
            <div className="flex items-center text-gray-600 mb-2">
              <CalendarToday className="w-4 h-4 mr-1" />
              <Typography variant="body2">{event.date}</Typography>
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
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg shadow-sm whitespace-nowrap"
          >
            New Event
          </Button>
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
              <MenuItem value="Confirmed">Confirmed</MenuItem>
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
              <MenuItem value="2024-08">August 2024</MenuItem>
              <MenuItem value="2024-09">September 2024</MenuItem>
              <MenuItem value="2024-10">October 2024</MenuItem>
              <MenuItem value="2024-11">November 2024</MenuItem>
              <MenuItem value="2024-12">December 2024</MenuItem>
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
              <MenuItem value="ballroom">Ballroom</MenuItem>
              <MenuItem value="resort">Resort</MenuItem>
              <MenuItem value="loft">Loft</MenuItem>
              <MenuItem value="club">Club</MenuItem>
              <MenuItem value="lodge">Lodge</MenuItem>
            </Select>
          </FormControl>
        </div>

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
                        <div className="flex items-center">
                          <Person className="w-5 h-5 text-gray-400 mr-2" />
                          <Typography variant="body2" className="font-medium text-gray-900">
                            {event.client}
                          </Typography>
                        </div>
                      </TableCell>
                      <TableCell className="py-4">
                        <div className="flex items-center">
                          <CalendarToday className="w-4 h-4 text-gray-400 mr-2" />
                          <Typography variant="body2" className="text-gray-600">
                            {event.date}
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
      </div>
    </div>
    </div>
  );
};

export default EventsPage;
