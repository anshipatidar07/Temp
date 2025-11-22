"use client"
import React, { useState, useEffect } from 'react';
import { Settings, Plus, Users, Hotel, Car, Eye, Bell,Send,FileText,BedDouble ,CalendarCheck, SquareMousePointer,BadgePlus,  } from 'lucide-react';
import {
  People, 
  DirectionsCar,
  CalendarToday
} from '@mui/icons-material';
import { withAuth } from '../../components/withAuth';
import { useSession } from 'next-auth/react'; // Import useSession
import { useSelector } from 'react-redux'; // Import useSelector
import { RootState } from '../../lib/store'; // Import RootState+
import { useRouter } from 'next/navigation';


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
  const router = useRouter();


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
        `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/event/${EventID}`,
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

        setData(realData);
        setLoading(false);
      } catch (err) {
        console.error("Error:", err);
        setData({
          totalGuests: 250,
          roomsAllocated: 50,
          transportArranged: 10,
          pendingRSVPs: 15,
          unconfirmedGuests: 10
        });
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

 const quickActionButtons = [
  { icon: BadgePlus, label: 'Create new event', sublabel: 'Guests', path: '/event/create' },
  { icon: SquareMousePointer, label: 'Event Selection', sublabel: 'Rooms', path: '/event-selection' },
  { icon: CalendarCheck, label: 'Sub Events Schedule', sublabel: 'Transport', path: '/subEvent/schedule' },
  { icon: People, label: 'Manage Guests', sublabel: 'Itinerary', path: '/guest' },
  { icon: Car, label: 'Arrange Transportation', sublabel: 'Itinerary', path: '/transport/list' },
  { icon: BedDouble, label: 'Resorts', sublabel: 'Itinerary', path: '/resort' },
  { icon: FileText, label: 'Reports', sublabel: 'Itinerary', path: '/reports' },
  { icon: Send, label: 'Send Invitation', sublabel: 'Send Invitation', path: '/invitations/send' }
];

  return (
    <div>
      {/* ================== DESKTOP VIEW ================== */}
      <div className="hidden md:block p-6 bg-gray-50 min-h-svh" style={{ marginLeft: 'var(--drawer-width, 240px)' }}>
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Dashboard</h1>
            <p className="text-gray-500 text-sm">August 12, 2024 • 120 days until wedding</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-full flex items-center gap-2 transition-colors">
              <Plus size={16} /> Add Guest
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
          {/* Left Column */}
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
                <p className="text-4xl font-bold text-gray-800">
                  {loading ? '...' : data.transportArranged}
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-4 gap-4">
              {quickActionButtons.map((action, i) => (
                <div key={i}
      onClick={() => router.push(action.path)} 
     className="bg-white rounded-lg shadow-sm p-6 text-center cursor-pointer hover:shadow-md hover:-translate-y-1 active:scale-95 transition-all"
>
                  <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center mx-auto mb-3">
                    <action.icon className="text-white" size={24} />
                  </div>
                  <p className="text-gray-800 font-medium text-sm">{action.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column */}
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
                    <p className="font-semibold text-gray-800 text-sm">Send RSVP Reminders</p>
                    <p className="text-gray-500 text-xs">Deadline approaching</p>
                  </div>
                </div>
                <button className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-1 rounded-full text-sm">
                  Send
                </button>
              </div>

              {/* Follow Up */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center mr-3">
                    <Bell className="text-pink-500" size={16} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">Follow Up on RSVPs</p>
                    <p className="text-gray-500 text-xs">
                      {loading ? '...' : data.unconfirmedGuests} guests not confirmed
                    </p>
                  </div>
                </div>
                <button className="border border-gray-300 text-gray-600 px-4 py-1 rounded-full text-sm hover:bg-gray-50">
                  View
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================== MOBILE VIEW ================== */}
      <div className="block md:hidden max-w-md mx-auto bg-white min-h-screen">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <div>
            <h1 className="text-xl font-semibold text-gray-900">The Smiths</h1>
            <p className="text-sm text-gray-500">August 17, 2024 • 129 Days until wedding</p>
          </div>
          <Settings className="text-gray-400 w-6 h-6" />
        </div>

        {/* Buttons */}
        <div className="flex gap-3 p-4">
          <button className="flex-1 bg-pink-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-pink-600">
            Add Guest
          </button>
          <button className="flex-1 border border-gray-200 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-50">
            Add Room
          </button>
        </div>

        {/* Key Metrics */}
        <div className="p-4">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Key Metrics</h2>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Total Guests</p>
              <p className="text-2xl font-bold text-gray-900">{loading ? '...' : data.totalGuests}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Rooms Allocated</p>
              <p className="text-2xl font-bold text-gray-900">{loading ? '...' : data.roomsAllocated}</p>
            </div>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Transport Arranged</p>
            <p className="text-2xl font-bold text-gray-900">{loading ? '...' : data.transportArranged}</p>
          </div>
        </div>

        {/* Pending Tasks */}
        <div className="p-4">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Pending Tasks</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Send RSVP Reminders</p>
                <p className="text-sm text-gray-500">Deadline approaching</p>
              </div>
              <button className="text-blue-600 text-sm font-medium hover:text-blue-700">Send</button>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Follow Up on RSVPs</p>
                <p className="text-sm text-gray-500">{loading ? '...' : data.unconfirmedGuests} not confirmed</p>
              </div>
              <button className="text-blue-600 text-sm font-medium hover:text-blue-700">View</button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="p-4">
  <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
  <div className="grid grid-cols-2 gap-3 overflow-y-auto max-h-[400px]">
    {quickActionButtons.map((action, i) => (
      <div
        key={i}
        onClick={() => router.push(action.path)}
        className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 active:scale-95 transition-all cursor-pointer"
      >
        <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center mb-2">
          <action.icon className="text-white" size={20} />
        </div>
        <span className="text-sm font-medium text-gray-900 text-center">{action.label}</span>
      </div>
    ))}
  </div>
</div>
      </div>
    </div>
  );
};

export default withAuth(Dashboard);