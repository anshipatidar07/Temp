"use client"
import React, { useState, useEffect } from 'react';
import { Settings, Plus, Users, Hotel, Car, Eye, Bell } from 'lucide-react';
import { withAuth } from '../../components/withAuth';
import { useSession } from 'next-auth/react'; // Import useSession
import { useSelector } from 'react-redux'; // Import useSelector
import { RootState } from '../../lib/store'; // Import RootState


interface DashboardData {
  totalGuests: number;
  roomsAllocated: number;
  transportArranged: number;
  pendingRSVPs: number;
  unconfirmedGuests: number;
}

const Dashboard: React.FC = () => {
  const [data, setData] = useState<DashboardData>({
    totalGuests: 0,
    roomsAllocated: 0,
    transportArranged: 0,
    pendingRSVPs: 0,
    unconfirmedGuests: 0
  });
  const [loading, setLoading] = useState(true);
 const { data: session } = useSession(); // Get session data
  const { selectedEvent } = useSelector((state: RootState) => state.event); // Get selectedEvent from Redux

  useEffect(() => {
  const fetchDashboardData = async () => {
    try {
      const EventID = selectedEvent?.id;
     
       // Check if session or accessToken is missing
      if (!session?.accessToken) {
        console.warn('No access token found in session, cannot fetch dashboard data.');
        setLoading(false);
        // Optionally, you might want to redirect to login here or show a specific error
        return;
      }

      const response = await fetch(
        `http://localhost:5000/api/eventguest/event/${EventID}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
             'Authorization': `Bearer ${session.accessToken}`, 
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Failed to fetch: ${response.statusText}`);
      }

      const data = await response.json();


      // Replace dummy data with real API data
      const realData: DashboardData = {
        totalGuests: data.totalGuests || 0,
        roomsAllocated: data.roomsAllocated || 0, // Placeholder until you have API for this
        transportArranged: data.transportArranged, // Placeholder
        pendingRSVPs: 15, // Placeholder
        unconfirmedGuests: 10 // Placeholder
      };

      setData(data);
      setLoading(false);

    } catch (error) {
      console.error('Error fetching dashboard data:', error);

      // Fallback to dummy data if API fails
      const dummyData: DashboardData = {
        totalGuests: 250,
        roomsAllocated: 50,
        transportArranged: 10,
        pendingRSVPs: 15,
        unconfirmedGuests: 10
      };
      setData(dummyData);
      setLoading(false);
    }
  };

  fetchDashboardData();
}, []);

  const quickActionButtons = [
    { icon: Users, label: 'Manage Guests', sublabel: 'Guests' },
    { icon: Hotel, label: 'Allocate Rooms', sublabel: 'Rooms' },
    { icon: Car, label: 'Arrange Transport', sublabel: 'Transport' },
    { icon: Eye, label: 'View Itinerary', sublabel: 'Itinerary' }
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-svh" style={{ marginLeft: 'var(--drawer-width, 240px)' }}>
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Dashboard</h1>
          <p className="text-gray-500 text-sm">August 12, 2024 • 120 days until wedding</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-full flex items-center gap-2 transition-colors">
            <Plus size={16} />
            Add Guest
          </button>
          <button className="border border-gray-300 text-gray-600 px-6 py-2 rounded-full hover:bg-gray-50 transition-colors">
            Allocate Room
          </button>
          <button className="p-2 text-gray-500 hover:text-gray-700 transition-colors">
            <Settings size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Column - Key Metrics & Quick Actions (3/4 width) */}
        <div className="lg:col-span-3">
          {/* Key Metrics */}
          <h2 className="text-xl font-bold text-gray-800 mb-4">Key Metrics</h2>
          
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <p className="text-gray-500 text-sm mb-2">Total Guests</p>
              <p className="text-4xl font-bold text-gray-800">
                {loading ? '...' : data.totalGuests}
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <p className="text-gray-500 text-sm mb-2">Rooms Allocated</p>
              <p className="text-4xl font-bold text-gray-800">
                {loading ? '...' : data.roomsAllocated}
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <p className="text-gray-500 text-sm mb-2">Transport</p>
              <p className="text-gray-500 text-xs mb-1">Arranged</p>
              <p className="text-4xl font-bold text-gray-800">
                {loading ? '...' : data.transportArranged}
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
          
          <div className="grid grid-cols-4 gap-4">
            {quickActionButtons.map((action, index) => (
              <div 
                key={index}
                className="bg-white rounded-lg shadow-sm p-6 text-center cursor-pointer hover:shadow-md hover:-translate-y-1 transition-all duration-200"
              >
                <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <action.icon className="text-white" size={24} />
                </div>
                <p className="text-gray-800 font-medium text-sm">{action.label.split(' ')[0]}</p>
                <p className="text-gray-800 font-medium text-sm">{action.sublabel}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column - Pending Tasks (1/4 width) */}
        <div className="lg:col-span-1">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Pending Tasks</h2>
          
          <div className="bg-white rounded-lg shadow-sm p-4">
            {/* Send RSVP Reminders */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center mr-3">
                  <Bell className="text-pink-500" size={16} />
                </div>
                <div>
                  <p className="font-semibold text-gray-800 text-sm">Send RSVP</p>
                  <p className="font-semibold text-gray-800 text-sm">Reminders</p>
                  <p className="text-gray-500 text-xs">RSVP</p>
                  <p className="text-gray-500 text-xs">deadline</p>
                  <p className="text-gray-500 text-xs">approaching</p>
                </div>
              </div>
              <button className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-1 rounded-full text-sm transition-colors">
                Send
              </button>
            </div>

            {/* Follow Up on RSVPs */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center mr-3">
                  <Bell className="text-pink-500" size={16} />
                </div>
                <div>
                  <p className="font-semibold text-gray-800 text-sm">Follow Up</p>
                  <p className="font-semibold text-gray-800 text-sm">on RSVPs</p>
                  <p className="text-gray-500 text-xs">{loading ? '...' : data.unconfirmedGuests} guests</p>
                  <p className="text-gray-500 text-xs">have not</p>
                  <p className="text-gray-500 text-xs">confirmed</p>
                </div>
              </div>
              <button className="border border-gray-300 text-gray-600 px-4 py-1 rounded-full text-sm hover:bg-gray-50 transition-colors">
                View
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default withAuth(Dashboard);
