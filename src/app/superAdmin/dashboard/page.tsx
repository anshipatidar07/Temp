"use client"
import React from 'react';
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
  Paper
} from '@mui/material';
import { People, Business, AttachMoney } from '@mui/icons-material';
import Navbar from "../navbar/page"

const WeddingDashboard = () => {
  const upcomingEvents = [
    {
      event: 'Ceremony',
      date: '2024-09-14',
      time: '14:00',
      location: "St. Mary's Church"
    },
    {
      event: 'Reception',
      date: '2024-09-14',
      time: '17:00',
      location: 'Grand Ballroom'
    },
    {
      event: 'Rehearsal Dinner',
      date: '2024-09-13',
      time: '19:00',
      location: 'The Waterfront Restaurant'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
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
                    <TableCell className="font-semibold text-gray-700">Event</TableCell>
                    <TableCell className="font-semibold text-gray-700">Date</TableCell>
                    <TableCell className="font-semibold text-gray-700">Time</TableCell>
                    <TableCell className="font-semibold text-gray-700">Location</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {upcomingEvents.map((event, index) => (
                    <TableRow key={index} className="hover:bg-gray-50">
                      <TableCell className="font-medium text-gray-800">
                        {event.event}
                      </TableCell>
                      <TableCell className="text-gray-600">{event.date}</TableCell>
                      <TableCell className="text-gray-600">{event.time}</TableCell>
                      <TableCell className="text-gray-600">{event.location}</TableCell>
                    </TableRow>
                  ))}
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
