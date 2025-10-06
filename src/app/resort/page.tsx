// "use client";
// import React, { useEffect, useState } from "react";
// import { withAuth } from '../../components/withAuth';
// import { useSession } from 'next-auth/react'; // Import useSession
// import { useSelector } from 'react-redux'; // Import useSelector
// import { RootState } from '../../lib/store'; // Import RootState

// // The interface now uses 'id' to match your backend model from Prisma.
// interface Resort {
//   id: string; 
//   resort_id: string;
//   resort_name: string;
//   resort_description: string;
//   location: {
//     address_line_1: string;
//     city: string;
//     state: string;
//     country: string;
//   };
//   contact_details: {
//     primary_phone: string;
//     email: string;
//   };
//   amenities: string[];
//   images: {
//     main_image: string;
//     gallery_images: string[];
//   };
//   capacity_info: {
//     total_occupancy: number;
//   };
//   policies: {
//     check_in_time: string;
//     check_out_time: string;
//     cancellation_policy: string;
//     pet_policy: string;
//     smoking_policy: string;
//     guest_policy: string;
//   };
//   facilities: {
//     event_spaces: {
//       space_name: string;
//       capacity: number;
//       indoor_outdoor: string;
//     }[];
//   };
// }

// const ResortSelector: React.FC = () => {
//   const [resorts, setResorts] = useState<Resort[]>([]);
//   const [selectedResorts, setSelectedResorts] = useState<Resort[]>([]);
//   const [modalResort, setModalResort] = useState<Resort | null>(null);
//   const [currentImageIndex, setCurrentImageIndex] = useState(0);
//   const [isLoading, setIsLoading] = useState(true);

//   // Replace this with the actual event ID from your app's state or props.
//   const EVENT_ID = "439b828d-cf3d-4b13-a19f-015fe3fbbb68"; 
//   const API_URL = process.env.NEXT_PUBLIC_API_URL || "";

//   // This useEffect fetches all resorts AND the event's currently selected resorts.
//   useEffect(() => {
//     const fetchData = async () => {
//       setIsLoading(true);
//       try {
//         // Fetch both endpoints in parallel for efficiency
//         const [allResortsRes, eventResortsRes] = await Promise.all([
//           fetch(`${API_URL}/api/resort`),
//           fetch(`${API_URL}/api/resort/by-event/${EVENT_ID}`)
//         ]);

//         if (!allResortsRes.ok || !eventResortsRes.ok) {
//             throw new Error("Failed to fetch resort data");
//         }

//         const allResorts = await allResortsRes.json();
//         const eventResorts = await eventResortsRes.json();

//         // Set the list of all available resorts
//         setResorts(Array.isArray(allResorts) ? allResorts : []);
        
//         // Pre-populate the selected list with resorts already linked to the event
//         setSelectedResorts(Array.isArray(eventResorts) ? eventResorts : []);

//       } catch (error) {
//         console.error("Error fetching data:", error);
//         setResorts([]);
//         setSelectedResorts([]);
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchData();
//   }, [EVENT_ID, API_URL]);


//   // Handler to add or remove a resort from the selection array in the UI.
//   const handleToggleSelectResort = (resort: Resort) => {
//     setSelectedResorts((prev) => {
//       const isSelected = prev.some((r) => r.id === resort.id);
//       if (isSelected) {
//         return prev.filter((r) => r.id !== resort.id);
//       } else {
//         return [...prev, resort];
//       }
//     });
//   };

//   // This function sends the selected resort IDs to your existing backend endpoint.
//   const handleAddResortsToEvent = async () => {
//     try {
//       const resortIds = selectedResorts.map((r) => r.id);
      
//       const response = await fetch(`${API_URL}/api/resort/${EVENT_ID}/add-resorts`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ resortIds }),
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.error || 'Failed to add resorts to the event.');
//       }

//       const result = await response.json();
//       console.log(result);
//       alert('Successfully added resorts to the event!');
//     } catch (error) {
//       console.error("Error adding resorts to event:", error);
//       alert(`An error occurred: ${error}`);
//     }
//   };

//   // Safely get gallery images for the modal
//   const galleryImages = modalResort?.images?.gallery_images?.length
//     ? modalResort.images.gallery_images
//     : [modalResort?.images?.main_image || ""];

//   if (isLoading) {
//     return (
//         <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', marginLeft: "var(--drawer-width, 240px)" }}>
//             <p style={{ fontSize: '18px', color: '#555' }}>Loading Resorts...</p>
//         </div>
//     );
//   }

//   return (
//     <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#f5f5f5", marginLeft: "var(--drawer-width, 240px)", transition: "margin-left 0.3s ease-in-out" }}>
//       {/* Left Panel */}
//       <div style={{ flex: 1, padding: "24px", backgroundColor: "white" }}>
//         <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "24px" }}>
//           Select Resorts for Your Event
//         </h2>
//         <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "16px" }}>
//           {resorts.map((resort) => {
//             const isSelected = selectedResorts.some(r => r.id === resort.id);
//             return (
//               <div key={resort.id} style={{ border: isSelected ? "2px solid #1976d2" : "1px solid #ddd", borderRadius: "8px", overflow: "hidden", backgroundColor: "white", transition: 'border 0.2s' }}>
//                 <img src={resort.images?.main_image} alt={resort.resort_name} style={{ width: "100%", height: "150px", objectFit: "cover", background: '#eee' }} />
//                 <div style={{ padding: "12px" }}>
//                   <h3 style={{ fontSize: "16px", fontWeight: "bold" }}>{resort.resort_name}</h3>
//                   <p style={{ fontSize: "14px", color: "#666" }}>
//                     Capacity: {resort.capacity_info?.total_occupancy || 'N/A'} <br />
//                     Amenities: {resort.amenities?.slice(0, 3).join(", ") || 'N/A'}...
//                   </p>
//                   <div style={{ display: "flex", gap: "8px", marginTop: '12px' }}>
//                     <button
//                       style={{
//                         flex: 1,
//                         padding: "8px",
//                         backgroundColor: isSelected ? "#1976d2" : "#e91e63",
//                         color: "white",
//                         border: "none",
//                         borderRadius: "4px",
//                         cursor: "pointer",
//                       }}
//                       onClick={() => handleToggleSelectResort(resort)}
//                     >
//                       {isSelected ? "Selected ✓" : "Select"}
//                     </button>
//                     <button
//                       style={{
//                         flex: 1,
//                         padding: "8px",
//                         border: "1px solid #ddd",
//                         borderRadius: "4px",
//                         backgroundColor: "transparent",
//                         cursor: "pointer",
//                       }}
//                       onClick={() => {
//                         setModalResort(resort);
//                         setCurrentImageIndex(0);
//                       }}
//                     >
//                       View Details
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       {/* Right Panel */}
//       <div style={{ width: "350px", padding: "24px", backgroundColor: "#fafafa", borderLeft: "1px solid #e0e0e0", display: 'flex', flexDirection: 'column' }}>
//         <h3 style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "16px" }}>
//           Selected Resorts ({selectedResorts.length})
//         </h3>
//         <div style={{ flex: 1, overflowY: 'auto', paddingRight: '8px' }}>
//           {selectedResorts.length > 0 ? (
//             selectedResorts.map(resort => (
//               <div key={resort.id} style={{ display: 'flex', alignItems: 'center', background: 'white', padding: '8px', borderRadius: '6px', border: '1px solid #eee', marginBottom: '8px' }}>
//                 <img src={resort.images?.main_image} alt={resort.resort_name} style={{ width: '40px', height: '40px', borderRadius: '4px', objectFit: 'cover', marginRight: '10px' }} />
//                 <p style={{ flex: 1, fontSize: '14px', fontWeight: 500 }}>{resort.resort_name}</p>
//                 <button onClick={() => handleToggleSelectResort(resort)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#f44336' }}>✖</button>
//               </div>
//             ))
//           ) : (
//             <p style={{ color: '#777' }}>No resorts selected</p>
//           )}
//         </div>
//         <button
//           onClick={handleAddResortsToEvent}
//           style={{
//             marginTop: '16px',
//             width: '100%',
//             padding: '12px',
//             backgroundColor: '#4caf50',
//             color: 'white',
//             border: 'none',
//             borderRadius: '6px',
//             fontSize: '16px',
//             fontWeight: 'bold',
//             cursor: 'pointer'
//           }}
//         >
//           Add/Update Resorts
//         </button>
//       </div>

//       {/* Modal is unchanged... */}
//       {modalResort && (
//         <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.6)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000, padding: "20px" }}>
//           <div style={{ background: "#fff", borderRadius: "16px", padding: "24px", width: "100%", maxWidth: "950px", maxHeight: "90%", overflowY: "auto", boxShadow: "0 10px 30px rgba(0,0,0,0.2)", position: "relative" }}>
//             <button onClick={() => setModalResort(null)} style={{ position: "absolute", top: "16px", right: "16px", border: "none", background: "#f5f5f5", borderRadius: "50%", width: "32px", height: "32px", cursor: "pointer", fontSize: "18px", fontWeight: "bold", lineHeight: "32px", textAlign: "center" }}>
//               ✖
//             </button>
//             <h2 style={{ fontSize: "26px", fontWeight: "bold", marginBottom: "8px" }}>{modalResort.resort_name}</h2>
//             <p style={{ fontSize: "15px", color: "#555", marginBottom: "20px" }}>{modalResort.resort_description}</p>

//             <div style={{ position: "relative", marginBottom: "28px" }}>
//               <img src={galleryImages[currentImageIndex]} alt="Gallery" style={{ width: "100%", borderRadius: "12px", height: "380px", objectFit: "cover" }} />
//               {galleryImages.length > 1 && (
//                 <>
//                   <button onClick={() => setCurrentImageIndex((prev) => prev === 0 ? galleryImages.length - 1 : prev - 1)} style={{ position: "absolute", top: "50%", left: "15px", transform: "translateY(-50%)", background: "rgba(0,0,0,0.6)", color: "white", border: "none", borderRadius: "50%", width: "40px", height: "40px", cursor: "pointer", fontSize: "20px" }}>
//                     ‹
//                   </button>
//                   <button onClick={() => setCurrentImageIndex((prev) => prev === galleryImages.length - 1 ? 0 : prev + 1)} style={{ position: "absolute", top: "50%", right: "15px", transform: "translateY(-50%)", background: "rgba(0,0,0,0.6)", color: "white", border: "none", borderRadius: "50%", width: "40px", height: "40px", cursor: "pointer", fontSize: "20px" }}>
//                     ›
//                   </button>
//                 </>
//               )}
//             </div>

//             <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
//               <div style={{ background: "#fafafa", borderRadius: "12px", padding: "16px", boxShadow: "0 2px 6px rgba(0,0,0,0.05)" }}>
//                 <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px" }}>📍 Location</h3>
//                 <p style={{ fontSize: "14px", color: "#444", lineHeight: "1.6" }}>
//                   {modalResort.location?.address_line_1}, {modalResort.location?.city}, {modalResort.location?.state}, {modalResort.location?.country}
//                 </p>
//                 <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px", marginTop: "10px" }}>📍 Amenities</h3>
//                 <p style={{ fontSize: "14px", color: "#444", lineHeight: "1.6" }}>
//                   {modalResort.amenities?.join(", ")}
//                 </p>
//               </div>

//               <div style={{ background: "#fafafa", borderRadius: "12px", padding: "16px", boxShadow: "0 2px 6px rgba(0,0,0,0.05)" }}>
//                 <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px" }}>📝 Policies</h3>
//                 <ul style={{ fontSize: "14px", color: "#444", paddingLeft: "20px", lineHeight: "1.6" }}>
//                   <li>Check-in: {modalResort.policies?.check_in_time}</li>
//                   <li>Check-out: {modalResort.policies?.check_out_time}</li>
//                   <li>Cancellation: {modalResort.policies?.cancellation_policy}</li>
//                   <li>Pets: {modalResort.policies?.pet_policy}</li>
//                   <li>Smoking: {modalResort.policies?.smoking_policy}</li>
//                   <li>Guest Policy: {modalResort.policies?.guest_policy}</li>
//                 </ul>
//               </div>
//             </div>

//             {/* ✅ FIX: Added optional chaining and a fallback for event_spaces */}
//             <div style={{ marginTop: "24px", background: "#fafafa", borderRadius: "12px", padding: "16px", boxShadow: "0 2px 6px rgba(0,0,0,0.05)" }}>
//               <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px" }}>🏢 Facilities</h3>
//               {modalResort?.facilities?.event_spaces?.length > 0 ? (
//                 <ul style={{ fontSize: "14px", color: "#444", paddingLeft: "20px", lineHeight: "1.6" }}>
//                   {modalResort.facilities.event_spaces.map((space, idx) => (
//                     <li key={idx}>
//                       <strong>{space.space_name}</strong> - {space.capacity} people ({space.indoor_outdoor})
//                     </li>
//                   ))}
//                 </ul>
//               ) : (
//                 <p style={{ fontSize: "14px", color: "#666" }}>No facility information available.</p>
//               )}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default withAuth(ResortSelector);

"use client";
import React, { useEffect, useState } from "react";
import { withAuth } from '../../components/withAuth';
import { useSession } from 'next-auth/react';
import { useSelector } from 'react-redux';
import { RootState } from '../../lib/store';

// The interface remains the same
interface Resort {
  id: string; 
  resort_id: string;
  resort_name: string;
  resort_description: string;
  location: {
    address_line_1: string;
    city: string;
    state: string;
    country: string;
  };
  contact_details: {
    primary_phone: string;
    email: string;
  };
  amenities: string[];
  images: {
    main_image: string;
    gallery_images: string[];
  };
  capacity_info: {
    total_occupancy: number;
  };
  policies: {
    check_in_time: string;
    check_out_time: string;
    cancellation_policy: string;
    pet_policy: string;
    smoking_policy: string;
    guest_policy: string;
  };
  facilities: {
    event_spaces: {
      space_name: string;
      capacity: number;
      indoor_outdoor: string;
    }[];
  };
}

const ResortSelector: React.FC = () => {
  const [resorts, setResorts] = useState<Resort[]>([]);
  const [selectedResorts, setSelectedResorts] = useState<Resort[]>([]);
  const [modalResort, setModalResort] = useState<Resort | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // 1. Get session and event state from hooks
  const { data: session } = useSession();
  const { selectedEvent } = useSelector((state: RootState) => state.event);
  
  const API_URL = process.env.NEXT_PUBLIC_API_URL || "";

  useEffect(() => {
    const fetchData = async () => {
      // 2. Guard clause: Don't fetch if event or session is not ready
      if (!selectedEvent?.id || !session?.accessToken) {
        setIsLoading(false);
        return;
      }
      
      const eventId = selectedEvent.id;
      setIsLoading(true);

      try {
        // 3. Add Authorization header to all fetch requests
        const authHeaders = {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.accessToken}`,
        };

        const [allResortsRes, eventResortsRes] = await Promise.all([
          fetch(`${API_URL}/api/resort`, { headers: authHeaders }),
          fetch(`${API_URL}/api/resort/by-event/${eventId}`, { headers: authHeaders })
        ]);

        if (!allResortsRes.ok || !eventResortsRes.ok) {
            throw new Error("Failed to fetch resort data");
        }

        const allResorts = await allResortsRes.json();
        const eventResorts = await eventResortsRes.json();

        setResorts(Array.isArray(allResorts) ? allResorts : []);
        setSelectedResorts(Array.isArray(eventResorts) ? eventResorts : []);

      } catch (error) {
        console.error("Error fetching data:", error);
        setResorts([]);
        setSelectedResorts([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  // 4. Add selectedEvent and session to the dependency array
  }, [selectedEvent, session, API_URL]);


  const handleToggleSelectResort = (resort: Resort) => {
    setSelectedResorts((prev) => {
      const isSelected = prev.some((r) => r.id === resort.id);
      return isSelected ? prev.filter((r) => r.id !== resort.id) : [...prev, resort];
    });
  };

  const handleAddResortsToEvent = async () => {
    // 5. Guard clause for the update function as well
    if (!selectedEvent?.id || !session?.accessToken) {
        alert("Cannot update resorts. Event or user session is missing.");
        return;
    }

    try {
      const resortIds = selectedResorts.map((r) => r.id);
      
      const response = await fetch(`${API_URL}/api/resort/${selectedEvent.id}/add-resorts`, {
        method: 'POST',
        // 6. Add Authorization header to the POST request
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.accessToken}`,
        },
        body: JSON.stringify({ resortIds }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to add resorts to the event.');
      }

      const result = await response.json();
      console.log(result);
      alert('Successfully updated resorts for the event!');
    } catch (error) {
      console.error("Error adding resorts to event:", error);
      alert(`An error occurred: ${error}`);
    }
  };

  const galleryImages = modalResort?.images?.gallery_images?.length
    ? modalResort.images.gallery_images
    : [modalResort?.images?.main_image || ""];

  if (isLoading) {
    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', marginLeft: "var(--drawer-width, 240px)" }}>
            <p style={{ fontSize: '18px', color: '#555' }}>Loading Resorts...</p>
        </div>
    );
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#f5f5f5", marginLeft: "var(--drawer-width, 240px)", transition: "margin-left 0.3s ease-in-out" }}>
      {/* Left Panel */}
      <div style={{ flex: 1, padding: "24px", backgroundColor: "white" }}>
        <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "24px" }}>
          Select Resorts for Your Event
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "16px" }}>
          {resorts.map((resort) => {
            const isSelected = selectedResorts.some(r => r.id === resort.id);
            return (
              <div key={resort.id} style={{ border: isSelected ? "2px solid #1976d2" : "1px solid #ddd", borderRadius: "8px", overflow: "hidden", backgroundColor: "white", transition: 'border 0.2s' }}>
                <img src={resort.images?.main_image} alt={resort.resort_name} style={{ width: "100%", height: "150px", objectFit: "cover", background: '#eee' }} />
                <div style={{ padding: "12px" }}>
                  <h3 style={{ fontSize: "16px", fontWeight: "bold" }}>{resort.resort_name}</h3>
                  <p style={{ fontSize: "14px", color: "#666" }}>
                    Capacity: {resort.capacity_info?.total_occupancy || 'N/A'} <br />
                    Amenities: {resort.amenities?.slice(0, 3).join(", ") || 'N/A'}...
                  </p>
                  <div style={{ display: "flex", gap: "8px", marginTop: '12px' }}>
                    <button
                      style={{
                        flex: 1,
                        padding: "8px",
                        backgroundColor: isSelected ? "#1976d2" : "#e91e63",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                      }}
                      onClick={() => handleToggleSelectResort(resort)}
                    >
                      {isSelected ? "Selected ✓" : "Select"}
                    </button>
                    <button
                      style={{
                        flex: 1,
                        padding: "8px",
                        border: "1px solid #ddd",
                        borderRadius: "4px",
                        backgroundColor: "transparent",
                        cursor: "pointer",
                      }}
                      onClick={() => {
                        setModalResort(resort);
                        setCurrentImageIndex(0);
                      }}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Panel */}
      <div style={{ width: "350px", padding: "24px", backgroundColor: "#fafafa", borderLeft: "1px solid #e0e0e0", display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "16px" }}>
          Selected Resorts ({selectedResorts.length})
        </h3>
        <div style={{ flex: 1, overflowY: 'auto', paddingRight: '8px' }}>
          {selectedResorts.length > 0 ? (
            selectedResorts.map(resort => (
              <div key={resort.id} style={{ display: 'flex', alignItems: 'center', background: 'white', padding: '8px', borderRadius: '6px', border: '1px solid #eee', marginBottom: '8px' }}>
                <img src={resort.images?.main_image} alt={resort.resort_name} style={{ width: '40px', height: '40px', borderRadius: '4px', objectFit: 'cover', marginRight: '10px' }} />
                <p style={{ flex: 1, fontSize: '14px', fontWeight: 500 }}>{resort.resort_name}</p>
                <button onClick={() => handleToggleSelectResort(resort)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#f44336' }}>✖</button>
              </div>
            ))
          ) : (
            <p style={{ color: '#777' }}>No resorts selected</p>
          )}
        </div>
        <button
          onClick={handleAddResortsToEvent}
          style={{
            marginTop: '16px',
            width: '100%',
            padding: '12px',
            backgroundColor: '#4caf50',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          Add/Update Resorts
        </button>
      </div>

      {/* Modal is unchanged... */}
      {modalResort && (
        <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.6)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000, padding: "20px" }}>
          <div style={{ background: "#fff", borderRadius: "16px", padding: "24px", width: "100%", maxWidth: "950px", maxHeight: "90%", overflowY: "auto", boxShadow: "0 10px 30px rgba(0,0,0,0.2)", position: "relative" }}>
            <button onClick={() => setModalResort(null)} style={{ position: "absolute", top: "16px", right: "16px", border: "none", background: "#f5f5f5", borderRadius: "50%", width: "32px", height: "32px", cursor: "pointer", fontSize: "18px", fontWeight: "bold", lineHeight: "32px", textAlign: "center" }}>
              ✖
            </button>
            <h2 style={{ fontSize: "26px", fontWeight: "bold", marginBottom: "8px" }}>{modalResort.resort_name}</h2>
            <p style={{ fontSize: "15px", color: "#555", marginBottom: "20px" }}>{modalResort.resort_description}</p>

            <div style={{ position: "relative", marginBottom: "28px" }}>
              <img src={galleryImages[currentImageIndex]} alt="Gallery" style={{ width: "100%", borderRadius: "12px", height: "380px", objectFit: "cover" }} />
              {galleryImages.length > 1 && (
                <>
                  <button onClick={() => setCurrentImageIndex((prev) => prev === 0 ? galleryImages.length - 1 : prev - 1)} style={{ position: "absolute", top: "50%", left: "15px", transform: "translateY(-50%)", background: "rgba(0,0,0,0.6)", color: "white", border: "none", borderRadius: "50%", width: "40px", height: "40px", cursor: "pointer", fontSize: "20px" }}>
                    ‹
                  </button>
                  <button onClick={() => setCurrentImageIndex((prev) => prev === galleryImages.length - 1 ? 0 : prev + 1)} style={{ position: "absolute", top: "50%", right: "15px", transform: "translateY(-50%)", background: "rgba(0,0,0,0.6)", color: "white", border: "none", borderRadius: "50%", width: "40px", height: "40px", cursor: "pointer", fontSize: "20px" }}>
                    ›
                  </button>
                </>
              )}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
              <div style={{ background: "#fafafa", borderRadius: "12px", padding: "16px", boxShadow: "0 2px 6px rgba(0,0,0,0.05)" }}>
                <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px" }}>📍 Location</h3>
                <p style={{ fontSize: "14px", color: "#444", lineHeight: "1.6" }}>
                  {modalResort.location?.address_line_1}, {modalResort.location?.city}, {modalResort.location?.state}, {modalResort.location?.country}
                </p>
                <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px", marginTop: "10px" }}>📍 Amenities</h3>
                <p style={{ fontSize: "14px", color: "#444", lineHeight: "1.6" }}>
                  {modalResort.amenities?.join(", ")}
                </p>
              </div>

              <div style={{ background: "#fafafa", borderRadius: "12px", padding: "16px", boxShadow: "0 2px 6px rgba(0,0,0,0.05)" }}>
                <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px" }}>📝 Policies</h3>
                <ul style={{ fontSize: "14px", color: "#444", paddingLeft: "20px", lineHeight: "1.6" }}>
                  <li>Check-in: {modalResort.policies?.check_in_time}</li>
                  <li>Check-out: {modalResort.policies?.check_out_time}</li>
                  <li>Cancellation: {modalResort.policies?.cancellation_policy}</li>
                  <li>Pets: {modalResort.policies?.pet_policy}</li>
                  <li>Smoking: {modalResort.policies?.smoking_policy}</li>
                  <li>Guest Policy: {modalResort.policies?.guest_policy}</li>
                </ul>
              </div>
            </div>

            <div style={{ marginTop: "24px", background: "#fafafa", borderRadius: "12px", padding: "16px", boxShadow: "0 2px 6px rgba(0,0,0,0.05)" }}>
              <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px" }}>🏢 Facilities</h3>
              {modalResort?.facilities?.event_spaces?.length > 0 ? (
                <ul style={{ fontSize: "14px", color: "#444", paddingLeft: "20px", lineHeight: "1.6" }}>
                  {modalResort.facilities.event_spaces.map((space, idx) => (
                    <li key={idx}>
                      <strong>{space.space_name}</strong> - {space.capacity} people ({space.indoor_outdoor})
                    </li>
                  ))}
                </ul>
              ) : (
                <p style={{ fontSize: "14px", color: "#666" }}>No facility information available.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// 7. Finally, wrap the export in the withAuth HOC
export default withAuth(ResortSelector);