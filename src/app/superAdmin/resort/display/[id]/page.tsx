"use client";
import React, { useEffect, useState } from "react";
import { withAuth } from '../../../../../components/withAuth'; // Adjust path if needed
import { useSession } from 'next-auth/react';
import { useRouter } from "next/navigation";
import { useSelector } from 'react-redux';
import { RootState } from '../../../../../lib/store'; // Adjust path if needed
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { CircularProgress } from '@mui/material'; // Import CircularProgress
import { Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon, Visibility as ViewIcon, LocationOn, Phone, Email, Language, Hotel, People, Policy, Event, Close as CloseIcon, ZoomIn as ZoomInIcon } from "@mui/icons-material";
import { Button, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Chip, Box, Card, CardContent, Typography, IconButton, Modal } from '@mui/material';

// --- INTERFACES ---
interface Resort {
  id: string;
  resort_name: string;
  resort_description: string | null;
  images?: {
    main_image?: string;
    gallery_images?: string[];
  };
  location?: {
    address?: string;
    city?: string;
    state?: string;
    country?: string;
    zipcode?: string;
  };
  contact_details?: {
    phone?: string;
    email?: string;
    website?: string;
  };
  amenities?: string[];
  capacity_info?: {
    total_occupancy?: number | null;
  };
  policies?: {
    check_in_time?: string;
    check_out_time?: string;
    cancellation_policy?: string;
    pet_policy?: string;
    smoking_policy?: string;
    guest_policy?: string;
    additional_policies?: Record<string, string>;
  };
  facilities?: {
    event_spaces?: Array<{
      space_name?: string;
      capacity?: number | string;
      indoor_outdoor?: string;
    }>;
  };
}

interface Room {
  id: string;
  roomNo?: string;
  type?: string;
  capacity?: number;
  image?: string;
  specialRequirements?: string;
  floorNumber?: string | null;
  buildingName?: string | null;
  currentOccupants?: { name: string }[];
}

const ResortDetailsPage: React.FC = () => {
  const [resort, setResort] = useState<Resort | null>(null);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [roomToDelete, setRoomToDelete] = useState<Room | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [resortDeleteDialogOpen, setResortDeleteDialogOpen] = useState(false);
  const [deletingResort, setDeletingResort] = useState(false);
  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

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
      if (!resortId || !session?.accessToken ) {
        // Don't set loading to false here if resortId is still null, wait for it
        if (resortId && (!session?.accessToken)) {
            setError("Session");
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

        const eventId = selectedEvent?.id;

        // Fetch both resort details and rooms concurrently
        const [resortRes, roomsRes] = await Promise.all([
          fetch(`${API_URL}/api/resort/${resortId}`, 
            {
              method: "GET",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${session.accessToken}`,
              }, 
            }
          ),
          // Append eventId as a query parameter
          fetch(`${API_URL}/api/room/by-resort/${resortId}`, {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${session.accessToken}`,
            },
      })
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
  }, [resortId, session, API_URL]);

  const fetchRooms = async () => {
    if (!resortId || !session?.accessToken) return;
    try {
      const roomsRes = await fetch(`${API_URL}/api/room/by-resort/${resortId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.accessToken}`,
        },
      });
      if (roomsRes.ok) {
        const roomsData = await roomsRes.json();
        setRooms(Array.isArray(roomsData) ? roomsData : []);
      }
    } catch (err) {
      console.error("Error refetching rooms:", err);
    }
  };

  const handleDeleteClick = (room: Room) => {
    setRoomToDelete(room);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!roomToDelete || !session?.accessToken) return;
    setDeleting(true);
    try {
      const res = await fetch(`${API_URL}/api/room/delete/${roomToDelete.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${session.accessToken}` },
      });
      if (res.ok) {
        setRooms((prev) => prev.filter((r) => r.id !== roomToDelete.id));
        setDeleteDialogOpen(false);
        setRoomToDelete(null);
      } else {
        const err = await res.json();
        setError(err.error || "Failed to delete room");
      }
    } catch (err) {
      console.error("Error deleting room:", err);
      setError("Failed to delete room");
    } finally {
      setDeleting(false);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setRoomToDelete(null);
  };

  const handleResortDeleteClick = () => setResortDeleteDialogOpen(true);
  const handleResortDeleteCancel = () => setResortDeleteDialogOpen(false);
  const handleImageClick = (imageUrl: string) => {
    setSelectedImage(imageUrl);
    setImageModalOpen(true);
  };
  const handleCloseImageModal = () => {
    setImageModalOpen(false);
    setSelectedImage(null);
  };
  const handleResortDeleteConfirm = async () => {
    if (!resort || !session?.accessToken) return;
    setDeletingResort(true);
    try {
      const res = await fetch(`${API_URL}/api/resort/delete/${resort.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${session.accessToken}` },
      });
      if (res.ok) {
        setResortDeleteDialogOpen(false);
        router.push("/superAdmin/resort/display");
      } else {
        const err = await res.json();
        setError(err.error || "Failed to delete resort");
      }
    } catch (err) {
      console.error("Error deleting resort:", err);
      setError("Failed to delete resort");
    } finally {
      setDeletingResort(false);
    }
  };

  // --- Render Loading State ---
  if (isLoading) {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
            <CircularProgress />
            <p style={{ marginTop: '16px', fontSize: '18px', color: '#555' }}>Loading Resort Details...</p>
        </div>
    );
  }

  // --- Render Error State ---
  if (error) {
     return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', padding: '20px' }}>
            <p style={{ fontSize: '18px', color: '#f44336', textAlign: 'center' }}>Error: {error}</p>
        </div>
    );
  }

  // --- Render Not Found State ---
  if (!resort) {
    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
            <p style={{ fontSize: '18px', color: '#777' }}>Resort not found.</p>
        </div>
    );
  }

  // --- Render Resort Details ---
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
      {/* Header Section */}
      <div style={{ position: 'relative', width: '100%', height: '400px' }}>
        <img
          src={resort.images?.main_image || '/placeholder-image.jpg'}
          alt={resort.resort_name}
          onClick={() => resort.images?.main_image && handleImageClick(resort.images.main_image)}
          style={{ 
            width: "100%", 
            height: "100%", 
            objectFit: "cover", 
            background: '#eee',
            cursor: resort.images?.main_image ? 'pointer' : 'default',
            transition: 'opacity 0.3s ease'
          }}
          onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder-image.jpg'; }}
          onMouseOver={(e) => {
            if (resort.images?.main_image) {
              e.currentTarget.style.opacity = '0.9';
            }
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.opacity = '1';
          }}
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
          onClick={() => router.back()}
          title="Go Back"
          style={{
            position: "absolute",
            top: "24px",
            left: "24px",
            background: "rgba(255,255,255,0.8)",
            border: "none",
            borderRadius: "50%",
            width: "40px",
            height: "40px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
            transition: "background-color 0.2s ease",
          }}
          onMouseOver={(e) => (e.currentTarget.style.background = "rgba(255,255,255,1)")}
          onMouseOut={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.8)")}
        >
          <ArrowBackIcon style={{ color: "#333" }} />
        </button>
        <div style={{ position: "absolute", top: "24px", right: "24px", display: "flex", gap: "8px" }}>
          <Button
            variant="contained"
            size="small"
            startIcon={<ViewIcon />}
            onClick={() => router.push(`/superAdmin/resort/display/${resort.id}`)}
            sx={{ textTransform: "none", backgroundColor: "#2e7d32", "&:hover": { backgroundColor: "#1b5e20" } }}
          >
            View
          </Button>
          <Button
            variant="contained"
            size="small"
            startIcon={<EditIcon />}
            onClick={() => router.push(`/superAdmin/resort/display/${resort.id}/edit`)}
            sx={{ textTransform: "none", backgroundColor: "#1976d2", "&:hover": { backgroundColor: "#1565c0" } }}
          >
            Edit Resort
          </Button>
          <Button
            variant="contained"
            size="small"
            color="error"
            startIcon={<DeleteIcon />}
            onClick={handleResortDeleteClick}
            sx={{ textTransform: "none" }}
          >
            Delete Resort
          </Button>
        </div>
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
        <Box sx={{ padding: "32px", backgroundColor: 'white', maxWidth: '1200px', margin: '0 auto', borderBottom: '1px solid #eee' }}>
          <Card sx={{ backgroundColor: '#f8f9fa', borderRadius: '12px', border: 'none', boxShadow: 'none' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#333' }}>About</Typography>
              <Typography variant="body1" sx={{ color: '#555', lineHeight: 1.8, fontSize: '1rem' }}>
                {resort.resort_description}
              </Typography>
            </CardContent>
          </Card>
        </Box>
      )}

      {/* Resort Details Sections */}
      <div style={{ padding: "32px", backgroundColor: 'white', maxWidth: '1200px', margin: '0 auto' }}>
        {/* Location */}
        {resort.location && (resort.location.address || resort.location.city || resort.location.state || resort.location.country || resort.location.zipcode) && (
          <Card sx={{ mb: 3, boxShadow: '0 2px 8px rgba(0,0,0,0.1)', borderRadius: '12px' }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1, color: '#1976d2', fontWeight: 600 }}>
                <LocationOn /> Location
              </Typography>
              {resort.location.address && (
                <Typography variant="body1" sx={{ mb: 1, color: '#555', fontWeight: 500 }}>
                  {resort.location.address}
                </Typography>
              )}
              <Typography variant="body2" sx={{ color: '#666' }}>
                {[resort.location.city, resort.location.state, resort.location.country, resort.location.zipcode].filter(Boolean).join(", ")}
              </Typography>
            </CardContent>
          </Card>
        )}

        {/* Contact Details */}
        {resort.contact_details && (resort.contact_details.phone || resort.contact_details.email || resort.contact_details.website) && (
          <Card sx={{ mb: 3, boxShadow: '0 2px 8px rgba(0,0,0,0.1)', borderRadius: '12px' }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1, color: '#1976d2', fontWeight: 600 }}>
                <Phone /> Contact Details
              </Typography>
              {resort.contact_details.phone && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                  <Phone fontSize="small" color="action" />
                  <Typography variant="body1" sx={{ color: '#555' }}>{resort.contact_details.phone}</Typography>
                </Box>
              )}
              {resort.contact_details.email && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                  <Email fontSize="small" color="action" />
                  <Typography variant="body1" sx={{ color: '#555' }}>{resort.contact_details.email}</Typography>
                </Box>
              )}
              {resort.contact_details.website && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Language fontSize="small" color="action" />
                  <a href={resort.contact_details.website} target="_blank" rel="noopener noreferrer" style={{ color: '#1976d2', textDecoration: 'none', fontWeight: 500 }}>
                    {resort.contact_details.website}
                  </a>
                </Box>
              )}
            </CardContent>
          </Card>
        )}

        {/* Amenities */}
        {resort.amenities && resort.amenities.length > 0 && (
          <Card sx={{ mb: 3, boxShadow: '0 2px 8px rgba(0,0,0,0.1)', borderRadius: '12px' }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1, color: '#1976d2', fontWeight: 600 }}>
                <Hotel /> Amenities
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {resort.amenities.map((amenity, idx) => (
                  <Chip key={idx} label={amenity} size="medium" sx={{ backgroundColor: '#e3f2fd', color: '#1976d2', fontWeight: 500 }} />
                ))}
              </Box>
            </CardContent>
          </Card>
        )}

        {/* Capacity Info */}
        {resort.capacity_info?.total_occupancy && (
          <Card sx={{ mb: 3, boxShadow: '0 2px 8px rgba(0,0,0,0.1)', borderRadius: '12px' }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1, color: '#1976d2', fontWeight: 600 }}>
                <People /> Capacity
              </Typography>
              <Typography variant="h5" sx={{ color: '#e91e63', fontWeight: 600 }}>
                {resort.capacity_info.total_occupancy} <Typography component="span" variant="body2" sx={{ color: '#666', fontWeight: 400 }}>guests</Typography>
              </Typography>
            </CardContent>
          </Card>
        )}

        {/* Policies */}
        {resort.policies && (
          <Card sx={{ mb: 3, boxShadow: '0 2px 8px rgba(0,0,0,0.1)', borderRadius: '12px' }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1, color: '#1976d2', fontWeight: 600 }}>
                <Policy /> Policies
              </Typography>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
                {resort.policies.check_in_time && (
                  <Box>
                    <Typography variant="caption" sx={{ color: '#999', textTransform: 'uppercase', fontSize: '0.7rem' }}>Check-in</Typography>
                    <Typography variant="body1" sx={{ color: '#555', fontWeight: 500 }}>{resort.policies.check_in_time}</Typography>
                  </Box>
                )}
                {resort.policies.check_out_time && (
                  <Box>
                    <Typography variant="caption" sx={{ color: '#999', textTransform: 'uppercase', fontSize: '0.7rem' }}>Check-out</Typography>
                    <Typography variant="body1" sx={{ color: '#555', fontWeight: 500 }}>{resort.policies.check_out_time}</Typography>
                  </Box>
                )}
                {resort.policies.pet_policy && (
                  <Box>
                    <Typography variant="caption" sx={{ color: '#999', textTransform: 'uppercase', fontSize: '0.7rem' }}>Pet Policy</Typography>
                    <Typography variant="body1" sx={{ color: '#555', fontWeight: 500 }}>{resort.policies.pet_policy}</Typography>
                  </Box>
                )}
                {resort.policies.smoking_policy && (
                  <Box>
                    <Typography variant="caption" sx={{ color: '#999', textTransform: 'uppercase', fontSize: '0.7rem' }}>Smoking Policy</Typography>
                    <Typography variant="body1" sx={{ color: '#555', fontWeight: 500 }}>{resort.policies.smoking_policy}</Typography>
                  </Box>
                )}
              </Box>
              {resort.policies.cancellation_policy && (
                <Box sx={{ mt: 2 }}>
                  <Typography variant="caption" sx={{ color: '#999', textTransform: 'uppercase', fontSize: '0.7rem' }}>Cancellation Policy</Typography>
                  <Typography variant="body2" sx={{ color: '#666', mt: 0.5 }}>{resort.policies.cancellation_policy}</Typography>
                </Box>
              )}
              {resort.policies.guest_policy && (
                <Box sx={{ mt: 2 }}>
                  <Typography variant="caption" sx={{ color: '#999', textTransform: 'uppercase', fontSize: '0.7rem' }}>Guest Policy</Typography>
                  <Typography variant="body2" sx={{ color: '#666', mt: 0.5 }}>{resort.policies.guest_policy}</Typography>
                </Box>
              )}
              {resort.policies.additional_policies && Object.keys(resort.policies.additional_policies).length > 0 && (
                <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid #e0e0e0' }}>
                  {Object.entries(resort.policies.additional_policies).map(([key, value]) => (
                    <Box key={key} sx={{ mb: 1 }}>
                      <Typography variant="caption" sx={{ color: '#999', textTransform: 'uppercase', fontSize: '0.7rem' }}>{key}</Typography>
                      <Typography variant="body2" sx={{ color: '#666', mt: 0.5 }}>{String(value)}</Typography>
                    </Box>
                  ))}
                </Box>
              )}
            </CardContent>
          </Card>
        )}

        {/* Facilities - Event Spaces */}
        {resort.facilities?.event_spaces && resort.facilities.event_spaces.length > 0 && (
          <Card sx={{ mb: 3, boxShadow: '0 2px 8px rgba(0,0,0,0.1)', borderRadius: '12px' }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1, color: '#1976d2', fontWeight: 600 }}>
                <Event /> Event Spaces
              </Typography>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
                {resort.facilities.event_spaces.map((space, idx) => (
                  <Card key={idx} sx={{ backgroundColor: '#f8f9fa', border: '1px solid #e0e0e0' }}>
                    <CardContent sx={{ p: 2 }}>
                      <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: '#333' }}>
                        {space.space_name || `Space ${idx + 1}`}
                      </Typography>
                      {space.capacity && (
                        <Typography variant="body2" sx={{ color: '#666', mb: 0.5 }}>
                          Capacity: <strong>{space.capacity}</strong>
                        </Typography>
                      )}
                      {space.indoor_outdoor && (
                        <Chip 
                          label={space.indoor_outdoor} 
                          size="small" 
                          sx={{ mt: 1, backgroundColor: '#e3f2fd', color: '#1976d2' }}
                        />
                      )}
                    </CardContent>
                  </Card>
                ))}
              </Box>
            </CardContent>
          </Card>
        )}

        {/* Gallery Images */}
        {resort.images?.gallery_images && resort.images.gallery_images.length > 0 && (
          <Card sx={{ mb: 3, boxShadow: '0 2px 8px rgba(0,0,0,0.1)', borderRadius: '12px' }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1, color: '#1976d2', fontWeight: 600 }}>
                <ZoomInIcon /> Gallery ({resort.images.gallery_images.length})
              </Typography>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)', md: 'repeat(4, 1fr)' }, gap: 2 }}>
                {resort.images.gallery_images.map((img, idx) => (
                  <Box
                    key={idx}
                    onClick={() => handleImageClick(img)}
                    sx={{
                      position: 'relative',
                      cursor: 'pointer',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      border: '2px solid transparent',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        borderColor: '#1976d2',
                        transform: 'scale(1.05)',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                        '& .zoom-overlay': {
                          opacity: 1
                        }
                      }
                    }}
                  >
                    <img
                      src={img}
                      alt={`Gallery ${idx + 1}`}
                      style={{ width: '100%', height: '180px', objectFit: 'cover' }}
                      onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder-image.jpg'; }}
                    />
                    <Box
                      className="zoom-overlay"
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        opacity: 0,
                        transition: 'opacity 0.3s ease'
                      }}
                    >
                      <ZoomInIcon sx={{ color: 'white', fontSize: 40 }} />
                    </Box>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        )}

        {/* View Rooms Button */}
        {/* <Box sx={{ mt: 4, pt: 3, borderTop: '2px solid #e0e0e0', textAlign: 'center' }}>
          <Button
            variant="contained"
            size="large"
            startIcon={<Hotel />}
            onClick={() => {
              const roomsSection = document.getElementById('rooms-section');
              if (roomsSection) {
                roomsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
            sx={{ 
              textTransform: 'none', 
              backgroundColor: '#e91e63', 
              '&:hover': { backgroundColor: '#c2185b' },
              padding: '14px 40px',
              fontSize: '16px',
              fontWeight: 600,
              borderRadius: '30px',
              boxShadow: '0 4px 12px rgba(233, 30, 99, 0.3)'
            }}
          >
            View Rooms ({rooms.length})
          </Button>
        </Box> */}
      </div>

      {/* Rooms Section */}
      <Box id="rooms-section" sx={{ padding: "32px", backgroundColor: '#f5f5f5', maxWidth: '1200px', margin: '0 auto' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, color: '#333', borderBottom: '3px solid #e91e63', paddingBottom: 1 }}>
            Rooms
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => router.push(`/superAdmin/resort/display/${resort.id}/add-room`)}
            sx={{ 
              textTransform: 'none', 
              backgroundColor: '#e91e63', 
              '&:hover': { backgroundColor: '#c2185b' },
              borderRadius: '20px',
              px: 3,
              py: 1
            }}
          >
            Add New Room
          </Button>
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)", lg: "repeat(4, 1fr)" }, gap: 3 }}>
          {rooms.length > 0 ? (
            rooms.map((room) => (
              <Card
                key={room.id}
                sx={{
                  borderRadius: '16px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                  transition: 'all 0.3s ease',
                  overflow: 'hidden',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                  }
                }}
              >
                {room.image && (
                  <Box
                    onClick={() => handleImageClick(room.image!)}
                    sx={{
                      position: 'relative',
                      width: '100%',
                      height: '180px',
                      cursor: 'pointer',
                      overflow: 'hidden',
                      '&:hover .image-overlay': {
                        opacity: 1
                      }
                    }}
                  >
                    <img
                      src={room.image}
                      alt={`Room ${room.roomNo}`}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder-image.jpg'; }}
                    />
                    <Box
                      className="image-overlay"
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        opacity: 0,
                        transition: 'opacity 0.3s ease'
                      }}
                    >
                      <ZoomInIcon sx={{ color: 'white', fontSize: 32 }} />
                    </Box>
                  </Box>
                )}
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: '#333' }}>
                    {`Room ${room.roomNo || room.id.substring(0, 6)}`}
                  </Typography>
                  {room["type"] && (
                    <Chip 
                      label={room["type"]} 
                      size="small" 
                      sx={{ mb: 1, backgroundColor: '#e3f2fd', color: '#1976d2', fontWeight: 500 }}
                    />
                  )}
                  <Box sx={{ mt: 1.5, mb: 2 }}>
                    {room.capacity !== undefined && room.capacity !== null && (
                      <Typography variant="body2" sx={{ color: '#666', mb: 0.5 }}>
                        <strong>Capacity:</strong> {room.capacity}
                      </Typography>
                    )}
                    {(room.floorNumber ?? room.buildingName) && (
                      <Typography variant="body2" sx={{ color: '#666' }}>
                        <strong>Location:</strong> {[room.buildingName, room.floorNumber].filter(Boolean).join(" · ")}
                      </Typography>
                    )}
                  </Box>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                    <Button
                      size="small"
                      variant="outlined"
                      startIcon={<ViewIcon />}
                      onClick={() => router.push(`/superAdmin/resort/display/${resort.id}/view-room/${room.id}`)}
                      sx={{ textTransform: "none", flex: 1, minWidth: '80px' }}
                    >
                      View
                    </Button>
                    <Button
                      size="small"
                      variant="outlined"
                      startIcon={<EditIcon />}
                      onClick={() => router.push(`/superAdmin/resort/display/${resort.id}/edit-room/${room.id}`)}
                      sx={{ textTransform: "none", flex: 1, minWidth: '80px' }}
                    >
                      Edit
                    </Button>
                    <Button
                      size="small"
                      variant="outlined"
                      color="error"
                      startIcon={<DeleteIcon />}
                      onClick={() => handleDeleteClick(room)}
                      sx={{ textTransform: "none", flex: 1, minWidth: '80px' }}
                    >
                      Delete
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            ))
          ) : (
            <Box
              sx={{
                gridColumn: '1 / -1',
                padding: '40px',
                border: '2px dashed #ccc',
                borderRadius: '16px',
                textAlign: 'center',
                backgroundColor: 'white'
              }}
            >
              <Hotel sx={{ fontSize: 64, color: '#ccc', mb: 2 }} />
              <Typography variant="h6" sx={{ color: '#999', mb: 1 }}>No rooms yet</Typography>
              <Typography variant="body2" sx={{ color: '#bbb' }}>Add your first room to get started</Typography>
            </Box>
          )}
        </Box>
      </Box>

      <Dialog open={deleteDialogOpen} onClose={handleDeleteCancel}>
        <DialogTitle>Delete Room</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete {roomToDelete ? `Room ${roomToDelete.roomNo || roomToDelete.id}` : "this room"}? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteCancel} disabled={deleting}>Cancel</Button>
          <Button onClick={handleDeleteConfirm} color="error" variant="contained" disabled={deleting}>
            {deleting ? "Deleting..." : "Delete"}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={resortDeleteDialogOpen} onClose={handleResortDeleteCancel}>
        <DialogTitle>Delete Resort</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete &quot;{resort.resort_name}&quot;? This will remove the resort and all its rooms. This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleResortDeleteCancel} disabled={deletingResort}>Cancel</Button>
          <Button onClick={handleResortDeleteConfirm} color="error" variant="contained" disabled={deletingResort}>
            {deletingResort ? "Deleting..." : "Delete Resort"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Image Lightbox Modal */}
      <Modal
        open={imageModalOpen}
        onClose={handleCloseImageModal}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'rgba(0,0,0,0.9)'
        }}
      >
        <Box
          sx={{
            position: 'relative',
            maxWidth: '90vw',
            maxHeight: '90vh',
            outline: 'none'
          }}
        >
          <IconButton
            onClick={handleCloseImageModal}
            sx={{
              position: 'absolute',
              top: -50,
              right: 0,
              color: 'white',
              backgroundColor: 'rgba(255,255,255,0.2)',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.3)'
              }
            }}
          >
            <CloseIcon />
          </IconButton>
          {selectedImage && (
            <img
              src={selectedImage}
              alt="Full size"
              style={{
                maxWidth: '100%',
                maxHeight: '90vh',
                objectFit: 'contain',
                borderRadius: '8px'
              }}
              onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder-image.jpg'; }}
            />
          )}
        </Box>
      </Modal>
    </div>
  );
};

export default withAuth(ResortDetailsPage); // Ensure HOC is correctly applied