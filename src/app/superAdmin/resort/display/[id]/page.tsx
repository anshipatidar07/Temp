"use client";
import React, { useEffect, useState } from "react";
import { withAuth } from '../../../../../components/withAuth'; // Adjust path if needed
import { useSession } from 'next-auth/react';
import { useRouter } from "next/navigation";
import { useSelector } from 'react-redux';
import { RootState } from '../../../../../lib/store'; // Adjust path if needed
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { CircularProgress } from '@mui/material'; // Import CircularProgress
import { Add as AddIcon } from '@mui/icons-material'; // Import AddIcon
import { Button } from '@mui/material'; // Import Button

// --- INTERFACES ---
interface Resort {
  id: string;
  resort_id: string;
  resort_name: string;
  resort_description: string;
  images: {
    main_image: string;
  };
  location?: { // Added optional chaining for safety
    city?: string;
    country?: string;
  };
  // ... other fields you might need
}

// Update this interface to match your actual Prisma Room model
interface Room {
  id: string;
  roomNo?: string; // Example field
  room_name?: string; // Example field
  room_type?: string; // Example field
  capacity?: number; // Example field
  currentOccupants?: { name: string }[]; // Example based on your controller
  // ... other room fields
}

const ResortDetailsPage: React.FC = () => {
  const [resort, setResort] = useState<Resort | null>(null);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null); // State for error messages

  const { data: session } = useSession();
  const router = useRouter();

  // Get selectedEvent from Redux store
  const { selectedEvent } = useSelector((state: RootState) => state.event);

  // State to hold the resort ID from the URL
  const [resortId, setResortId] = useState<string | null>(null);

  // Extract resort ID from URL path on component mount
  useEffect(() => {
    // Ensure this runs only on the client side
    if (typeof window !== 'undefined') {
      const pathSegments = window.location.pathname.split('/');
      // Get the last segment, which should be the ID
      const id = pathSegments[pathSegments.length - 1];
      if (id) {
        setResortId(id);
      } else {
        setError("Resort ID not found in URL.");
        setIsLoading(false);
      }
    }
  }, []); // Empty dependency array ensures this runs once on mount


  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  // Fetch data when resortId, session, or selectedEvent changes
  useEffect(() => {
    const fetchData = async () => {
      // Guard clause: Ensure all necessary data is available
      if (!resortId || !session?.accessToken || !selectedEvent?.id) {
        // Don't set loading to false here if resortId is still null, wait for it
        if (resortId && (!session?.accessToken || !selectedEvent?.id)) {
            setError("Session or selected event is missing.");
            setIsLoading(false);
        }
        return;
      }

      setIsLoading(true);
      setError(null); // Clear previous errors
      try {
        const authHeaders = {
            'Content-Type': 'application/json',
            // Add Authorization header if your backend requires it
            // 'Authorization': `Bearer ${session.accessToken}`,
        };

        const eventId = selectedEvent.id;

        // Fetch both resort details and rooms concurrently
        const [resortRes, roomsRes] = await Promise.all([
          fetch(`${API_URL}/api/resort/${resortId}`, { headers: authHeaders }),
          // Append eventId as a query parameter
          fetch(`${API_URL}/api/room/by-resort/${resortId}?eventId=${eventId}`, { headers: authHeaders })
        ]);

        // Check responses
        if (!resortRes.ok) {
           const errorData = await resortRes.json();
           throw new Error(`Failed to fetch resort details: ${errorData.error || resortRes.statusText}`);
        }
        if (!roomsRes.ok) {
           const errorData = await roomsRes.json();
           throw new Error(`Failed to fetch rooms: ${errorData.error || roomsRes.statusText}`);
        }

        const resortData = await resortRes.json();
        const roomsData = await roomsRes.json();

        setResort(resortData);
        setRooms(Array.isArray(roomsData) ? roomsData : []);

      } catch (err: unknown) {
        console.error("Error fetching data:", err);
        if (err instanceof Error) {
            setError(err.message);
        } else {
            setError("An unknown error occurred while fetching data.");
        }
        setResort(null);
        setRooms([]);
      } finally {
        setIsLoading(false);
      }
    };

    // Only run fetchData if resortId is available
    if(resortId) {
        fetchData();
    }
  // Add selectedEvent to the dependency array
  }, [resortId, session, selectedEvent, API_URL]);


  // --- Render Loading State ---
  if (isLoading) {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100vh', marginLeft: "var(--drawer-width, 240px)" }}>
            <CircularProgress />
            <p style={{ marginTop: '16px', fontSize: '18px', color: '#555' }}>Loading Resort Details...</p>
        </div>
    );
  }

  // --- Render Error State ---
  if (error) {
     return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', marginLeft: "var(--drawer-width, 240px)", padding: '20px' }}>
            <p style={{ fontSize: '18px', color: '#f44336', textAlign: 'center' }}>Error: {error}</p>
        </div>
    );
  }

  // --- Render Not Found State ---
  if (!resort) {
    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', marginLeft: "var(--drawer-width, 240px)" }}>
            <p style={{ fontSize: '18px', color: '#777' }}>Resort not found.</p>
        </div>
    );
  }

  // --- Render Resort Details ---
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f5f5f5", marginLeft: "var(--drawer-width, 240px)" }}>
      {/* Header Section */}
      <div style={{ position: 'relative', width: '100%', height: '350px' }}>
        <img
          src={resort.images?.main_image || '/placeholder-image.jpg'} // Provide a fallback image
          alt={resort.resort_name}
          style={{ width: "100%", height: "100%", objectFit: "cover", background: '#eee' }}
          onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder-image.jpg'; }} // Handle broken image links
        />
        {/* Gradient Overlay */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 60%)' // Adjusted gradient
        }} />
        {/* Back Button */}
        <button
          onClick={() => router.back()} // Go back instead of fixed path
          title="Go Back"
          style={{
            position: 'absolute',
            top: '24px',
            left: '24px',
            background: 'rgba(255,255,255,0.8)',
            border: 'none',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
            transition: 'background-color 0.2s ease',
          }}
          onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,1)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.8)'}
        >
          <ArrowBackIcon style={{ color: '#333' }} />
        </button>
        {/* Resort Name */}
        <h2 style={{
          fontSize: "32px",
          fontWeight: "bold",
          color: 'white',
          position: 'absolute',
          bottom: '24px',
          left: '24px',
          textShadow: '0 1px 3px rgba(0,0,0,0.5)' // Add text shadow for better readability
        }}>
          {resort.resort_name}
        </h2>
      </div>

      {/* Resort Description (Optional) */}
      {resort.resort_description && (
        <div style={{ padding: "24px", backgroundColor: 'white', borderBottom: '1px solid #eee' }}>
            <p style={{ color: '#555', lineHeight: 1.6 }}>{resort.resort_description}</p>
        </div>
      )}


      {/* Rooms Section */}
      <div style={{ padding: "24px" }}>
        <h3 style={{ fontSize: "22px", fontWeight: "bold", marginBottom: "20px", color: '#333', borderBottom: '2px solid #e0e0e0', paddingBottom: '8px' }}>
          Rooms
        </h3>
        <Button
            variant="contained"
            color="primary" // Or your preferred color
            startIcon={<AddIcon />}
            onClick={() => router.push(`/superAdmin/resort/display/${resort.id}/add-room`)} // Navigate to the new page
            sx={{ textTransform: 'none', backgroundColor: '#e91e63', '&:hover': { backgroundColor: '#c2185b' } }} // Example pink color
          >
            Add New Room
        </Button>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
          {rooms.length > 0 ? (
            rooms.map((room) => (
              <div
                key={room.id}
                style={{
                  border: "1px solid #e0e0e0",
                  borderRadius: "10px",
                  backgroundColor: "white",
                  boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                  padding: '16px',
                  transition: 'box-shadow 0.2s ease',
                }}
                 onMouseOver={(e) => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)'}
                 onMouseOut={(e) => e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)'}
              >
                <h4 style={{ fontSize: "18px", fontWeight: "bold", color: '#111', marginBottom: '8px' }}>
                  {room.room_name || `Room ${room.roomNo || room.id.substring(0, 6)}`}
                </h4>
                {room.room_type && (
                  <p style={{ fontSize: "14px", color: "#666", textTransform: 'capitalize' }}>
                    Type: <span style={{ fontWeight: 500 }}>{room.room_type}</span>
                  </p>
                )}
                {room.capacity !== undefined && room.capacity !== null && (
                  <p style={{ fontSize: "14px", color: "#666", marginTop: '4px' }}>
                    Capacity: <span style={{ fontWeight: 500 }}>{room.capacity}</span>
                  </p>
                )}
                {/* Display Occupants for the selected event */}
                 {room.currentOccupants && room.currentOccupants.length > 0 ? (
                    <p style={{ fontSize: "14px", color: "#388e3c", marginTop: '8px', fontWeight: 500 }}>
                      Occupied by: {room.currentOccupants.map(o => o.name).join(', ')}
                    </p>
                  ) : (
                     <p style={{ fontSize: "14px", color: "#777", marginTop: '8px' }}>
                        Unoccupied for this event
                     </p>
                  )}
                {/* Add more room details or buttons here if needed */}
              </div>
            ))
          ) : (
            <div style={{
                padding: '20px',
                border: '1px dashed #ccc',
                borderRadius: '8px',
                textAlign: 'center',
                color: '#777',
                gridColumn: '1 / -1' // Span across all columns
            }}>
                No rooms have been added for this resort yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default withAuth(ResortDetailsPage); // Ensure HOC is correctly applied