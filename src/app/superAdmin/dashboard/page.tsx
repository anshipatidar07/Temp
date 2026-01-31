"use client"
import React, { useEffect, useState } from 'react';
import {
  Typography,
  Button,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
   CircularProgress // Add CircularProgress here
} from '@mui/material';
import { useSession } from "next-auth/react";
import { People, Business, AttachMoney } from '@mui/icons-material';
import Navbar from "../navbar/page"
import { useRouter } from 'next/navigation'; // Import useRouter

interface Event {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  venue: string;
}

const WeddingDashboard = () => {
  const { data: session } = useSession();
   const router = useRouter(); // Initialize useRouter
  const [upcomingEvents, setUpcomingEvents] = useState<Event[]>([]); // State for upcoming events
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAllEvents = async () => {
      if (!session?.accessToken) {
        console.warn("No access token available yet.");
        return;
      }
      try {
        setLoading(true);
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/events/all`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${session.accessToken}`,
            }, 
          }
        ); // Assuming this endpoint exists for all events
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        const fetchedEvents: Event[] = data.events;

        const currentDate = new Date();
        const filteredEvents = fetchedEvents.filter(event => {
          const eventEndDate = new Date(event.endDate);
          return eventEndDate > currentDate;
        });

        // Sort events by start date, earliest first
        filteredEvents.sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());

        setUpcomingEvents(filteredEvents);
      }  catch (err: unknown) {
  if (err instanceof Error) {
    setError(`Failed to fetch events: ${err.message}`);
    console.error('Error fetching all events:', err);
  } else {
    setError('An unknown error occurred while fetching events.');
  }
}finally {
        setLoading(false);
      }
    };

    fetchAllEvents();
  }, []); // Empty dependency array means this runs once on mount

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex justify-center items-center">
        <CircularProgress />
        <Typography variant="h6" className="ml-4">Loading events...</Typography>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex justify-center items-center">
        <Typography variant="h6" color="error">{error}</Typography>
      </div>
    );
  }
 

  return (
    <div className="min-h-screen bg-gray-50">

      
      <div className="p-4 md:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Typography variant="h4" className="font-bold text-gray-800 mb-2">
            Dashboard
          </Typography>
          {/* <Typography variant="body1" className="text-gray-600">
            Welcome back, Sarah!
          </Typography> */}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8">
          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <Typography variant="h6" className="text-gray-600 mb-1">
                    Guests
                  </Typography>
                  <Typography variant="h3" className="font-bold text-gray-800">
                    150
                  </Typography>
                </div>
                <People className="text-blue-500 w-8 h-8" />
              </div>
              <span className="text-green-500 text-sm font-medium">+30%</span>
            </CardContent>
          </Card>

          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <Typography variant="h6" className="text-gray-600 mb-1">
                    Vendors
                  </Typography>
                  <Typography variant="h3" className="font-bold text-gray-800">
                    20
                  </Typography>
                </div>
                <Business className="text-purple-500 w-8 h-8" />
              </div>
              <span className="text-green-500 text-sm font-medium">+5%</span>
            </CardContent>
          </Card>

          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <Typography variant="h6" className="text-gray-600 mb-1">
                    Budget
                  </Typography>
                  <Typography variant="h3" className="font-bold text-gray-800">
                    $50,000
                  </Typography>
                </div>
                <AttachMoney className="text-green-500 w-8 h-8" />
              </div>
              <span className="text-red-500 text-sm font-medium">-2%</span>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <Typography variant="h5" className="font-bold text-gray-800 mb-4">
            Quick Actions
          </Typography>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="contained"
              className="bg-blue-600 hover:bg-blue-700 normal-case px-6 py-3 rounded-lg shadow-sm"
            >
              Add Guest
            </Button>
            <Button
              variant="outlined"
              className="border-gray-300 text-gray-700 hover:bg-gray-50 normal-case px-6 py-3 rounded-lg"
            >
              Add Vendor
            </Button>
          </div>
        </div>

        {/* Upcoming Events Table */}
         <div>
          <Typography variant="h5" className="font-bold text-gray-800 mb-4">
            Upcoming Events
          </Typography>
          <Card className="shadow-sm">
            <TableContainer component={Paper} className="overflow-x-auto">
              <Table>
                <TableHead>
                  <TableRow className="bg-gray-50">
                    <TableCell className="font-semibold text-gray-700">Event Name</TableCell>
                    <TableCell className="font-semibold text-gray-700">Start Date</TableCell>
                    <TableCell className="font-semibold text-gray-700">End Date</TableCell>
                    <TableCell className="font-semibold text-gray-700">Venue</TableCell>
                    <TableCell className="font-semibold text-gray-700">Actions</TableCell> {/* New column for actions */}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {upcomingEvents.length > 0 ? (
                    upcomingEvents.map((event) => (
                      <TableRow key={event.id} className="hover:bg-gray-50">
                        <TableCell className="font-medium text-gray-800">
                          {event.name}
                        </TableCell>
                        <TableCell className="text-gray-600">{formatDate(event.startDate)}</TableCell>
                        <TableCell className="text-gray-600">{formatDate(event.endDate)}</TableCell>
                        <TableCell className="text-gray-600">{event.venue || 'N/A'}</TableCell>
                        <TableCell>
                          <Button
                            variant="outlined"
                            size="small"
                            onClick={() => router.push(`/superAdmin/eventlist/${event.id}`)}
                          >
                            View Details
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center text-gray-500 py-4">
                        No upcoming events found.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default WeddingDashboard;
