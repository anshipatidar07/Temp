// // // "use client";
// // // import React, { useEffect, useState } from "react";
// // // import { withAuth } from '../../components/withAuth';
// // // import { useSession } from 'next-auth/react';
// // // import { useSelector } from 'react-redux';
// // // import { RootState } from '../../lib/store';
// // // import CustomSnackbar from '../../components/CustomSnackbar'; 
// // // import ResortSelectorSkeleton from '../../components/ui/skeletons/ResortSelectorSkeleton'; 
// // // // ✅ NEW IMPORTS
// // // import { Tooltip } from "@mui/material";
// // // import { Lock } from "lucide-react";
// // // import { useAccess } from "../../hooks/useAccess"; // Adjust path if needed

// // // interface Resort {
// // //   id: string; 
// // //   resort_name: string;
// // //   resort_description: string;
// // //   location: {
// // //     address_line_1: string;
// // //     city: string;
// // //     state: string;
// // //     country: string;
// // //     zipcode?: string;
// // //   };
// // //   contact_details: {
// // //     primary_phone: string;
// // //     email: string;
// // //   };
// // //   amenities: string[];
// // //   images: {
// // //     main_image: string;
// // //     gallery_images: string[];
// // //   };
// // //   capacity_info: {
// // //     total_occupancy: number;
// // //   };
// // //   policies: {
// // //     check_in_time?: string;
// // //     check_out_time?: string;
// // //     cancellation_policy?: string;
// // //     pet_policy?: string;
// // //     smoking_policy?: string;
// // //     guest_policy?: string;
// // //     additional_policies?: Record<string, string>;
// // //   };
// // //   facilities: {
// // //     event_spaces: {
// // //       space_name: string;
// // //       capacity: number;
// // //       indoor_outdoor: string;
// // //     }[];
// // //   };
// // // }

// // // const ResortSelector: React.FC = () => {
// // //   // ✅ GET PERMISSION STATUS
// // //   const { canWrite } = useAccess();
// // //   const disabledTooltip = "You need 'Write' access to update resorts.";

// // //   const [resorts, setResorts] = useState<Resort[]>([]);
// // //   const [selectedResorts, setSelectedResorts] = useState<Resort[]>([]);
// // //   const [initialSelectedResorts, setInitialSelectedResorts] = useState<Resort[]>([]);
// // //   const [modalResort, setModalResort] = useState<Resort | null>(null);
// // //   const [currentImageIndex, setCurrentImageIndex] = useState(0);
// // //   const [isLoading, setIsLoading] = useState(true);
// // //   const [currentPage, setCurrentPage] = useState(1);
// // //   const resortsPerPage = 4;

// // //   const [snackbar, setSnackbar] = useState<{
// // //     open: boolean;
// // //     message: string;
// // //     severity: "success" | "error" | "warning";
// // //   }>({
// // //     open: false,
// // //     message: "",
// // //     severity: "success",
// // //   });

// // //   const { data: session } = useSession();
// // //   const { selectedEvent } = useSelector((state: RootState) => state.event);

// // //   const API_URL = process.env.NEXT_PUBLIC_API_URL;

// // //   useEffect(() => {
// // //     const fetchData = async () => {
// // //       if (!selectedEvent?.id || !session?.accessToken) {
// // //         setIsLoading(false);
// // //         return;
// // //       }
      
// // //       const eventId = selectedEvent.id;
// // //       setIsLoading(true);

// // //       try {
// // //         const authHeaders = {
// // //             'Content-Type': 'application/json',
// // //             'Authorization': `Bearer ${session.accessToken}`,
// // //         };

// // //         const [allResortsRes, eventResortsRes] = await Promise.all([
// // //           fetch(`${API_URL}/api/resort`, {
// // //             method: "GET",
// // //             headers: {
// // //               "Content-Type": "application/json",
// // //               Authorization: `Bearer ${session.accessToken}`,
// // //             }
// // //           }),
// // //           fetch(`${API_URL}/api/resort/by-event/${eventId}`, {
// // //             method: "GET",
// // //             headers: {
// // //               "Content-Type": "application/json",
// // //               Authorization: `Bearer ${session.accessToken}`,
// // //             }})
// // //         ]);

// // //         // Replace lines 753-755 with this debugging code:
// // // if (!allResortsRes.ok) {
// // //   console.error(`All Resorts Fetch failed: ${allResortsRes.status}`);
// // // }
// // // if (!eventResortsRes.ok) {
// // //   console.error(`Event Resorts Fetch failed: ${eventResortsRes.status}`);
// // // }

// // // if (!allResortsRes.ok || !eventResortsRes.ok) {
// // //   throw new Error(`Failed to fetch resort data. Status: ${allResortsRes.status} / ${eventResortsRes.status}`);
// // // }

// // //         const allResorts = await allResortsRes.json();
// // //         const eventResorts = await eventResortsRes.json();

// // //         const resortsArray = Array.isArray(allResorts) ? allResorts : [];
// // //         const eventResortsArray = Array.isArray(eventResorts) ? eventResorts : [];

// // //         setResorts(resortsArray);
// // //         setSelectedResorts(eventResortsArray);
// // //         setInitialSelectedResorts(JSON.parse(JSON.stringify(eventResortsArray)));
// // //         setCurrentPage(1);

// // //       } catch (error) {
// // //         console.error("Error fetching data:", error);
// // //         setResorts([]);
// // //         setSelectedResorts([]);
// // //         setSnackbar({
// // //           open: true,
// // //           message: "Failed to load resort data. Please refresh the page.",
// // //           severity: "error"
// // //         });
// // //       } finally {
// // //         setIsLoading(false);
// // //       }
// // //     };

// // //     fetchData();
// // //   }, [selectedEvent, session, API_URL]);


// // //   const handleToggleSelectResort = (resort: Resort) => {
// // //     // Optional: Could block selection if Read-Only, but letting them select visually (without saving) is often better UX
// // //     setSelectedResorts((prev) => {
// // //       const isSelected = prev.some((r) => r.id === resort.id);
// // //       return isSelected ? prev.filter((r) => r.id !== resort.id) : [...prev, resort];
// // //     });
// // //   };

// // //   const hasChanges = () => {
// // //     if (selectedResorts.length !== initialSelectedResorts.length) {
// // //       return true;
// // //     }
    
// // //     const selectedIds = selectedResorts.map(r => r.id).sort();
// // //     const initialIds = initialSelectedResorts.map(r => r.id).sort();
    
// // //     if (selectedIds.length !== initialIds.length) {
// // //       return true;
// // //     }
    
// // //     for (let i = 0; i < selectedIds.length; i++) {
// // //       if (selectedIds[i] !== initialIds[i]) {
// // //         return true;
// // //       }
// // //     }
    
// // //     return false;
// // //   };

// // //   const handleAddResortsToEvent = async () => {
// // //     if (!canWrite) return; // Logic Guard

// // //     if (!selectedEvent?.id || !session?.accessToken) {
// // //         setSnackbar({
// // //           open: true,
// // //           message: "Cannot update resorts. Event or user session is missing.",
// // //           severity: "error"
// // //         });
// // //         return;
// // //     }

// // //     try {
// // //       const resortIds = selectedResorts.map((r) => r.id);
      
// // //       const response = await fetch(`${API_URL}/api/resort/${selectedEvent.id}/add-resorts`, {
// // //         method: 'POST',
// // //         headers: { 
// // //             'Content-Type': 'application/json',
// // //             'Authorization': `Bearer ${session.accessToken}`,
// // //         },
// // //         body: JSON.stringify({ resortIds }),
// // //       });

// // //       if (!response.ok) {
// // //         const errorData = await response.json();
// // //         throw new Error(errorData.error || 'Failed to add resorts to the event.');
// // //       }

// // //       const result = await response.json();
// // //       console.log(result);
      
// // //       setInitialSelectedResorts(JSON.parse(JSON.stringify(selectedResorts)));
      
// // //       setSnackbar({
// // //         open: true,
// // //         message: "Successfully updated resorts for the event!",
// // //         severity: "success"
// // //       });

// // //     } catch (error) {
// // //       console.error("Error adding resorts to event:", error);
      
// // //       setSnackbar({
// // //         open: true,
// // //         message: "Sorry, something went wrong while updating resorts. Please try again.",
// // //         severity: "error"
// // //       });
// // //     }
// // //   };

// // //   const galleryImages = modalResort?.images?.gallery_images?.length
// // //     ? modalResort.images.gallery_images
// // //     : [modalResort?.images?.main_image || ""];

// // //   const totalPages = Math.ceil(resorts.length / resortsPerPage);
// // //   const indexOfLastResort = currentPage * resortsPerPage;
// // //   const indexOfFirstResort = indexOfLastResort - resortsPerPage;
// // //   const currentResorts = resorts.slice(indexOfFirstResort, indexOfLastResort);

// // //   const handlePageChange = (page: number) => {
// // //     setCurrentPage(page);
// // //   };

// // //   if (isLoading) {
// // //     return <ResortSelectorSkeleton />;
// // //   }

// // //   const changesMade = hasChanges();

// // //   return (
// // //     <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#f5f5f5", marginLeft: "var(--drawer-width, 240px)", transition: "margin-left 0.3s ease-in-out" }}>
// // //       {/* Left Panel */}
// // //       <div style={{ flex: 1, padding: "24px", backgroundColor: "white" }}>
// // //         <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "24px" }}>
// // //           Select Resorts for Your Event
// // //         </h2>
// // //         <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "16px" }}>
// // //           {currentResorts.map((resort) => {
// // //             const isSelected = selectedResorts.some(r => r.id === resort.id);
// // //             return (
// // //               <div key={resort.id} style={{ border: isSelected ? "2px solid #1976d2" : "1px solid #ddd", borderRadius: "8px", overflow: "hidden", backgroundColor: "white", transition: 'border 0.2s' }}>
// // //                 <img src={resort.images?.main_image} alt={resort.resort_name} style={{ width: "100%", height: "150px", objectFit: "cover", background: '#eee' }} />
// // //                 <div style={{ padding: "12px" }}>
// // //                   <h3 style={{ fontSize: "16px", fontWeight: "bold" }}>{resort.resort_name}</h3>
// // //                   <p style={{ fontSize: "14px", color: "#666" }}>
// // //                     Capacity: {resort.capacity_info?.total_occupancy || 'N/A'} <br />
// // //                     Amenities: {resort.amenities?.slice(0, 3).join(", ") || 'N/A'}...
// // //                   </p>
// // //                   <div style={{ display: "flex", gap: "8px", marginTop: '12px' }}>
// // //                     <button
// // //                       style={{
// // //                         flex: 1,
// // //                         padding: "8px",
// // //                         backgroundColor: isSelected ? "#1976d2" : "#e91e63",
// // //                         color: "white",
// // //                         border: "none",
// // //                         borderRadius: "4px",
// // //                         cursor: "pointer",
// // //                       }}
// // //                       onClick={() => handleToggleSelectResort(resort)}
// // //                     >
// // //                       {isSelected ? "Selected ✓" : "Select"}
// // //                     </button>
// // //                     <button
// // //                       style={{
// // //                         flex: 1,
// // //                         padding: "8px",
// // //                         border: "1px solid #ddd",
// // //                         borderRadius: "4px",
// // //                         backgroundColor: "transparent",
// // //                         cursor: "pointer",
// // //                       }}
// // //                       onClick={() => {
// // //                         setModalResort(resort);
// // //                         setCurrentImageIndex(0);
// // //                       }}
// // //                     >
// // //                       View Details
// // //                     </button>
// // //                   </div>
// // //                 </div>
// // //               </div>
// // //             );
// // //           })}
// // //         </div>
        
// // //         {/* Pagination Controls */}
// // //         {resorts.length > resortsPerPage && (
// // //           <div style={{ display: "flex", justifyContent: "center", alignItems: "center", paddingTop: "16px", marginTop: "24px", borderTop: "1px solid #e0e0e0", gap: "4px" }}>
// // //             <button
// // //               onClick={() => handlePageChange(currentPage - 1)}
// // //               disabled={currentPage === 1}
// // //               style={{
// // //                 padding: "4px 12px",
// // //                 border: "1px solid #ddd",
// // //                 borderRadius: "6px",
// // //                 backgroundColor: "white",
// // //                 color: "#333",
// // //                 cursor: currentPage === 1 ? "not-allowed" : "pointer",
// // //                 fontSize: "14px",
// // //                 opacity: currentPage === 1 ? 0.5 : 1,
// // //               }}
// // //             >
// // //               Prev
// // //             </button>
// // //             <span style={{ fontSize: "14px", color: "#666", margin: "0 8px" }}>
// // //               Page {currentPage} of {totalPages}
// // //             </span>
// // //             <button
// // //               onClick={() => handlePageChange(currentPage + 1)}
// // //               disabled={currentPage === totalPages}
// // //               style={{
// // //                 padding: "4px 12px",
// // //                 border: "1px solid #ddd",
// // //                 borderRadius: "6px",
// // //                 backgroundColor: "white",
// // //                 color: "#333",
// // //                 cursor: currentPage === totalPages ? "not-allowed" : "pointer",
// // //                 fontSize: "14px",
// // //                 opacity: currentPage === totalPages ? 0.5 : 1,
// // //               }}
// // //             >
// // //               Next
// // //             </button>
// // //           </div>
// // //         )}
// // //       </div>
// // //       {/* Right Panel */}
// // //       <div
// // //   style={{
// // //     width: "360px",
// // //     padding: "24px",
// // //     position: "sticky",
// // //     top: "80px",
// // //     height: "calc(100vh - 160px)", // 80px top + 80px bottom
// // //     marginBottom: "80px",
// // //   }}
// // // >
// // //   <div
// // //     style={{
// // //       background: "#ffffff",
// // //       borderRadius: "16px",
// // //       boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
// // //       display: "flex",
// // //       flexDirection: "column",
// // //       height: "100%",
// // //       padding: "20px",
// // //     }}
// // //   >
// // //     {/* Header */}
// // //     <h3 style={{ fontSize: "18px", fontWeight: 600, marginBottom: "12px" }}>
// // //       Selected Resorts
// // //     </h3>

// // //     <p style={{ fontSize: "13px", color: "#6b7280", marginBottom: "16px" }}>
// // //       {selectedResorts.length} resort
// // //       {selectedResorts.length !== 1 ? "s" : ""} selected
// // //     </p>

// // //     {/* Selected List */}
// // //     <div
// // //       style={{
// // //         flex: 1,
// // //         overflowY: "auto",
// // //         display: "flex",
// // //         flexDirection: "column",
// // //         gap: "12px",
// // //         paddingRight: "4px",
// // //       }}
// // //     >
// // //       {selectedResorts.length > 0 ? (
// // //         selectedResorts.map((resort) => (
// // //           <div
// // //             key={resort.id}
// // //             style={{
// // //               display: "flex",
// // //               alignItems: "center",
// // //               gap: "12px",
// // //               padding: "10px",
// // //               background: "#f9fafb",
// // //               borderRadius: "12px",
// // //             }}
// // //           >
// // //             <img
// // //               src={resort.images?.main_image}
// // //               alt={resort.resort_name}
// // //               style={{
// // //                 width: "48px",
// // //                 height: "48px",
// // //                 borderRadius: "8px",
// // //                 objectFit: "cover",
// // //                 background: "#e5e7eb",
// // //               }}
// // //             />

// // //             <div style={{ flex: 1 }}>
// // //               <p
// // //                 style={{
// // //                   fontSize: "14px",
// // //                   fontWeight: 600,
// // //                   margin: 0,
// // //                 }}
// // //               >
// // //                 {resort.resort_name}
// // //               </p>
// // //               <span
// // //                 style={{
// // //                   fontSize: "12px",
// // //                   color: "#6b7280",
// // //                 }}
// // //               >
// // //                 Capacity:{" "}
// // //                 {resort.capacity_info?.total_occupancy || "N/A"}
// // //               </span>
// // //             </div>

// // //             <button
// // //               onClick={() => handleToggleSelectResort(resort)}
// // //               style={{
// // //                 border: "none",
// // //                 background: "transparent",
// // //                 color: "#ef4444",
// // //                 fontSize: "16px",
// // //                 cursor: "pointer",
// // //               }}
// // //               title="Remove resort"
// // //             >
// // //               ✕
// // //             </button>
// // //           </div>
// // //         ))
// // //       ) : (
// // //         <div
// // //           style={{
// // //             textAlign: "center",
// // //             color: "#9ca3af",
// // //             fontSize: "14px",
// // //             marginTop: "40px",
// // //           }}
// // //         >
// // //           No resorts selected yet
// // //         </div>
// // //       )}
// // //     </div>

// // //     {/* Footer */}
// // //     <div
// // //       style={{
// // //         borderTop: "1px solid #e5e7eb",
// // //         paddingTop: "16px",
// // //         marginTop: "16px",
// // //       }}
// // //     >
// // //       {/* ✅ SECURED BUTTON */}
// // //       <Tooltip title={!canWrite ? disabledTooltip : ""}>
// // //         <span>
// // //             <button
// // //                 onClick={(e) => {
// // //                 if (!changesMade || !canWrite) {
// // //                     e.preventDefault();
// // //                     return;
// // //                 }
// // //                 handleAddResortsToEvent();
// // //                 }}
// // //                 disabled={!changesMade || !canWrite}
// // //                 style={{
// // //                 width: "100%",
// // //                 padding: "14px",
// // //                 borderRadius: "12px",
// // //                 background: (!changesMade || !canWrite) ? "#e5e7eb" : "#2563eb",
// // //                 color: (!changesMade || !canWrite) ? "#9ca3af" : "#ffffff",
// // //                 border: "none",
// // //                 fontSize: "15px",
// // //                 fontWeight: 600,
// // //                 cursor: (!changesMade || !canWrite) ? "not-allowed" : "pointer",
// // //                 transition: "all 0.2s ease",
// // //                 display: "flex",
// // //                 alignItems: "center",
// // //                 justifyContent: "center",
// // //                 gap: "8px"
// // //                 }}
// // //             >
// // //                 {!canWrite && <Lock size={16} />}
// // //                 Add / Update Resorts
// // //             </button>
// // //         </span>
// // //       </Tooltip>
// // //     </div>
// // //   </div>
// // // </div>

// // //       {/* Modal */}
// // //       {modalResort && (
// // //         <div style={{ position: "fixed", top: 0, left: "var(--drawer-width, 240px)", width: "calc(100% - var(--drawer-width, 240px))", height: "100%", background: "rgba(0,0,0,0.6)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000, padding: "20px", transition: "left 0.3s ease-in-out" }}>
// // //           <div style={{ background: "#fff", borderRadius: "16px", padding: "24px", width: "100%", maxWidth: "950px", maxHeight: "90%", overflowY: "auto", boxShadow: "0 10px 30px rgba(0,0,0,0.2)", position: "relative" }}>
// // //             <button onClick={() => setModalResort(null)} style={{ position: "absolute", top: "16px", right: "16px", border: "none", background: "#f5f5f5", borderRadius: "50%", width: "32px", height: "32px", cursor: "pointer", fontSize: "18px", fontWeight: "bold", lineHeight: "32px", textAlign: "center" }}>
// // //               ✕
// // //             </button>
// // //             <h2 style={{ fontSize: "26px", fontWeight: "bold", marginBottom: "8px" }}>{modalResort.resort_name}</h2>
// // //             <p style={{ fontSize: "15px", color: "#555", marginBottom: "20px" }}>{modalResort.resort_description}</p>

// // //             <div style={{ position: "relative", marginBottom: "28px" }}>
// // //               <img src={galleryImages[currentImageIndex]} alt="Gallery" style={{ width: "100%", borderRadius: "12px", height: "380px", objectFit: "cover" }} />
// // //               {galleryImages.length > 1 && (
// // //                 <>
// // //                   <button onClick={() => setCurrentImageIndex((prev) => prev === 0 ? galleryImages.length - 1 : prev - 1)} style={{ position: "absolute", top: "50%", left: "15px", transform: "translateY(-50%)", background: "rgba(0,0,0,0.6)", color: "white", border: "none", borderRadius: "50%", width: "40px", height: "40px", cursor: "pointer", fontSize: "20px" }}>
// // //                     ‹
// // //                   </button>
// // //                   <button onClick={() => setCurrentImageIndex((prev) => prev === galleryImages.length - 1 ? 0 : prev + 1)} style={{ position: "absolute", top: "50%", right: "15px", transform: "translateY(-50%)", background: "rgba(0,0,0,0.6)", color: "white", border: "none", borderRadius: "50%", width: "40px", height: "40px", cursor: "pointer", fontSize: "20px" }}>
// // //                     ›
// // //                   </button>
// // //                 </>
// // //               )}
// // //             </div>

// // //             <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
// // //               <div style={{ background: "#fafafa", borderRadius: "12px", padding: "16px", boxShadow: "0 2px 6px rgba(0,0,0,0.05)" }}>
// // //                 <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px" }}>📍 Location</h3>
// // //                 <p style={{ fontSize: "14px", color: "#444", lineHeight: "1.6" }}>
// // //                   {(modalResort.location as any)?.address || (modalResort.location as any)?.address_line_1}, {(modalResort.location as any)?.city}, {(modalResort.location as any)?.state}, {(modalResort.location as any)?.country} {(modalResort.location as any)?.zipcode ? `- ${(modalResort.location as any)?.zipcode}` : ''}
// // //                 </p>
// // //                 <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px", marginTop: "10px" }}>📍 Amenities</h3>
// // //                 <p style={{ fontSize: "14px", color: "#444", lineHeight: "1.6" }}>
// // //                   {modalResort.amenities?.join(", ")}
// // //                 </p>
// // //               </div>

// // //               <div style={{ background: "#fafafa", borderRadius: "12px", padding: "16px", boxShadow: "0 2px 6px rgba(0,0,0,0.05)" }}>
// // //                 <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px" }}>📝 Policies</h3>
// // //                 <ul style={{ fontSize: "14px", color: "#444", paddingLeft: "20px", lineHeight: "1.6" }}>
// // //   {Object.entries(modalResort.policies || {})
// // //     .filter(([key]) => key !== "additional_policies")
// // //     .map(([key, value]) => (
// // //       <li key={key}>
// // //         <strong>{key.replaceAll("_", " ")}</strong>: {String(value)}
// // //       </li>
// // //     ))}
// // // </ul>

// // // {/* Additional Policies */}
// // // {modalResort.policies?.additional_policies && (
// // //   <>
// // //     <h4 style={{ marginTop: "12px", fontWeight: 600 }}>➕ Additional Policies</h4>
// // //     <ul style={{ fontSize: "14px", paddingLeft: "20px" }}>
// // //       {Object.entries(modalResort.policies.additional_policies).map(
// // //         ([key, value]) => (
// // //           <li key={key}>
// // //             <strong>{key}</strong>: {value}
// // //           </li>
// // //         )
// // //       )}
// // //     </ul>
// // //   </>
// // // )}

// // //               </div>
// // //             </div>

// // //             <div style={{ marginTop: "24px", background: "#fafafa", borderRadius: "12px", padding: "16px", boxShadow: "0 2px 6px rgba(0,0,0,0.05)" }}>
// // //               <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px" }}>🏢 Facilities</h3>
// // //               {modalResort?.facilities?.event_spaces?.length > 0 ? (
// // //                 <ul style={{ fontSize: "14px", color: "#444", paddingLeft: "20px", lineHeight: "1.6" }}>
// // //                   {modalResort.facilities.event_spaces.map((space, idx) => (
// // //                     <li key={idx}>
// // //                       <strong>{space.space_name}</strong> - {space.capacity} people ({space.indoor_outdoor})
// // //                     </li>
// // //                   ))}
// // //                 </ul>
// // //               ) : (
// // //                 <p style={{ fontSize: "14px", color: "#666" }}>No facility information available.</p>
// // //               )}
// // //             </div>
// // //           </div>
// // //         </div>
// // //       )}

// // //       {/* ✅ CustomSnackbar Component */}
// // //       <CustomSnackbar
// // //         open={snackbar.open}
// // //         message={snackbar.message}
// // //         severity={snackbar.severity === "warning" ? "warning" : snackbar.severity === "error" ? "error" : "success"}
// // //         onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
// // //       />
// // //     </div>
// // //   );
// // // };

// // // export default withAuth(ResortSelector);
// // "use client";
// // import React, { useEffect, useState } from "react";
// // import { withAuth } from '../../components/withAuth';
// // import { useSession } from 'next-auth/react';
// // import { useSelector } from 'react-redux';
// // import { RootState } from '../../lib/store';
// // import CustomSnackbar from '../../components/CustomSnackbar'; 
// // import ResortSelectorSkeleton from '../../components/ui/skeletons/ResortSelectorSkeleton'; 
// // import { Tooltip } from "@mui/material";
// // import { Lock } from "lucide-react";
// // import { useAccess } from "../../hooks/useAccess"; 

// // interface Resort {
// //   id: string; 
// //   resort_name: string;
// //   resort_description: string;
// //   location: {
// //     address_line_1: string;
// //     city: string;
// //     state: string;
// //     country: string;
// //     zipcode?: string;
// //   };
// //   contact_details: {
// //     primary_phone: string;
// //     email: string;
// //   };
// //   amenities: string[];
// //   images: {
// //     main_image: string;
// //     gallery_images: string[];
// //   };
// //   capacity_info: {
// //     total_occupancy: number;
// //   };
// //   policies: {
// //     check_in_time?: string;
// //     check_out_time?: string;
// //     cancellation_policy?: string;
// //     pet_policy?: string;
// //     smoking_policy?: string;
// //     guest_policy?: string;
// //     additional_policies?: Record<string, string>;
// //   };
// //   facilities: {
// //     event_spaces: {
// //       space_name: string;
// //       capacity: number;
// //       indoor_outdoor: string;
// //     }[];
// //   };
// // }

// // const ResortSelector: React.FC = () => {
// //   const { canWrite } = useAccess();
// //   const disabledTooltip = "You need 'Write' access to update resorts.";

// //   const [resorts, setResorts] = useState<Resort[]>([]);
// //   const [selectedResorts, setSelectedResorts] = useState<Resort[]>([]);
// //   const [initialSelectedResorts, setInitialSelectedResorts] = useState<Resort[]>([]);
// //   const [modalResort, setModalResort] = useState<Resort | null>(null);
// //   const [currentImageIndex, setCurrentImageIndex] = useState(0);
// //   const [isLoading, setIsLoading] = useState(true);
// //   const [currentPage, setCurrentPage] = useState(1);
// //   const resortsPerPage = 4;

// //   // ✅ NEW: Viewport State
// //   const [viewMode, setViewMode] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');

// //   const [snackbar, setSnackbar] = useState<{
// //     open: boolean;
// //     message: string;
// //     severity: "success" | "error" | "warning";
// //   }>({
// //     open: false,
// //     message: "",
// //     severity: "success",
// //   });

// //   const { data: session } = useSession();
// //   const { selectedEvent } = useSelector((state: RootState) => state.event);

// //   const API_URL = process.env.NEXT_PUBLIC_API_URL;

// //   // ✅ NEW: Handle Window Resize
// //   useEffect(() => {
// //     const handleResize = () => {
// //       const width = window.innerWidth;
// //       if (width < 768) {
// //         setViewMode('mobile');
// //       } else if (width >= 768 && width < 1100) {
// //         setViewMode('tablet'); // iPad View
// //       } else {
// //         setViewMode('desktop');
// //       }
// //     };

// //     // Set initial
// //     handleResize();

// //     window.addEventListener('resize', handleResize);
// //     return () => window.removeEventListener('resize', handleResize);
// //   }, []);

// //   useEffect(() => {
// //     const fetchData = async () => {
// //       if (!selectedEvent?.id || !session?.accessToken) {
// //         setIsLoading(false);
// //         return;
// //       }
      
// //       const eventId = selectedEvent.id;
// //       setIsLoading(true);

// //       try {
// //         const [allResortsRes, eventResortsRes] = await Promise.all([
// //           fetch(`${API_URL}/api/resort`, {
// //             method: "GET",
// //             headers: {
// //               "Content-Type": "application/json",
// //               Authorization: `Bearer ${session.accessToken}`,
// //             }
// //           }),
// //           fetch(`${API_URL}/api/resort/by-event/${eventId}`, {
// //             method: "GET",
// //             headers: {
// //               "Content-Type": "application/json",
// //               Authorization: `Bearer ${session.accessToken}`,
// //             }})
// //         ]);

// //         if (!allResortsRes.ok || !eventResortsRes.ok) {
// //             throw new Error(`Failed to fetch resort data.`);
// //         }

// //         const allResorts = await allResortsRes.json();
// //         const eventResorts = await eventResortsRes.json();

// //         const resortsArray = Array.isArray(allResorts) ? allResorts : [];
// //         const eventResortsArray = Array.isArray(eventResorts) ? eventResorts : [];

// //         setResorts(resortsArray);
// //         setSelectedResorts(eventResortsArray);
// //         setInitialSelectedResorts(JSON.parse(JSON.stringify(eventResortsArray)));
// //         setCurrentPage(1);

// //       } catch (error) {
// //         console.error("Error fetching data:", error);
// //         setResorts([]);
// //         setSelectedResorts([]);
// //         setSnackbar({
// //           open: true,
// //           message: "Failed to load resort data. Please refresh the page.",
// //           severity: "error"
// //         });
// //       } finally {
// //         setIsLoading(false);
// //       }
// //     };

// //     fetchData();
// //   }, [selectedEvent, session, API_URL]);


// //   const handleToggleSelectResort = (resort: Resort) => {
// //     setSelectedResorts((prev) => {
// //       const isSelected = prev.some((r) => r.id === resort.id);
// //       return isSelected ? prev.filter((r) => r.id !== resort.id) : [...prev, resort];
// //     });
// //   };

// //   const hasChanges = () => {
// //     if (selectedResorts.length !== initialSelectedResorts.length) return true;
    
// //     const selectedIds = selectedResorts.map(r => r.id).sort();
// //     const initialIds = initialSelectedResorts.map(r => r.id).sort();
    
// //     if (selectedIds.length !== initialIds.length) return true;
    
// //     for (let i = 0; i < selectedIds.length; i++) {
// //       if (selectedIds[i] !== initialIds[i]) return true;
// //     }
// //     return false;
// //   };

// //   const handleAddResortsToEvent = async () => {
// //     if (!canWrite) return;

// //     if (!selectedEvent?.id || !session?.accessToken) {
// //         setSnackbar({
// //           open: true,
// //           message: "Cannot update resorts. Event or user session is missing.",
// //           severity: "error"
// //         });
// //         return;
// //     }

// //     try {
// //       const resortIds = selectedResorts.map((r) => r.id);
      
// //       const response = await fetch(`${API_URL}/api/resort/${selectedEvent.id}/add-resorts`, {
// //         method: 'POST',
// //         headers: { 
// //             'Content-Type': 'application/json',
// //             'Authorization': `Bearer ${session.accessToken}`,
// //         },
// //         body: JSON.stringify({ resortIds }),
// //       });

// //       if (!response.ok) {
// //         const errorData = await response.json();
// //         throw new Error(errorData.error || 'Failed to add resorts to the event.');
// //       }

// //       setInitialSelectedResorts(JSON.parse(JSON.stringify(selectedResorts)));
      
// //       setSnackbar({
// //         open: true,
// //         message: "Successfully updated resorts for the event!",
// //         severity: "success"
// //       });

// //     } catch (error) {
// //       console.error("Error adding resorts to event:", error);
      
// //       setSnackbar({
// //         open: true,
// //         message: "Sorry, something went wrong while updating resorts. Please try again.",
// //         severity: "error"
// //       });
// //     }
// //   };

// //   const galleryImages = modalResort?.images?.gallery_images?.length
// //     ? modalResort.images.gallery_images
// //     : [modalResort?.images?.main_image || ""];

// //   const totalPages = Math.ceil(resorts.length / resortsPerPage);
// //   const indexOfLastResort = currentPage * resortsPerPage;
// //   const indexOfFirstResort = indexOfLastResort - resortsPerPage;
// //   const currentResorts = resorts.slice(indexOfFirstResort, indexOfLastResort);

// //   const handlePageChange = (page: number) => {
// //     setCurrentPage(page);
// //   };

// //   // ✅ SHARED COMPONENTS (Used in all views)
// //   const renderSharedModals = () => (
// //     <>
// //         {modalResort && (
// //             <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.6)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000, padding: "20px" }}>
// //             <div style={{ background: "#fff", borderRadius: "16px", padding: "24px", width: "100%", maxWidth: "950px", maxHeight: "90%", overflowY: "auto", boxShadow: "0 10px 30px rgba(0,0,0,0.2)", position: "relative" }}>
// //                 <button onClick={() => setModalResort(null)} style={{ position: "absolute", top: "16px", right: "16px", border: "none", background: "#f5f5f5", borderRadius: "50%", width: "32px", height: "32px", cursor: "pointer", fontSize: "18px", fontWeight: "bold", lineHeight: "32px", textAlign: "center" }}>✕</button>
// //                 <h2 style={{ fontSize: "26px", fontWeight: "bold", marginBottom: "8px" }}>{modalResort.resort_name}</h2>
// //                 <p style={{ fontSize: "15px", color: "#555", marginBottom: "20px" }}>{modalResort.resort_description}</p>
                
// //                 <div style={{ position: "relative", marginBottom: "28px" }}>
// //                     <img src={galleryImages[currentImageIndex]} alt="Gallery" style={{ width: "100%", borderRadius: "12px", height: "380px", objectFit: "cover" }} />
// //                     {galleryImages.length > 1 && (
// //                         <>
// //                         <button onClick={() => setCurrentImageIndex((prev) => prev === 0 ? galleryImages.length - 1 : prev - 1)} style={{ position: "absolute", top: "50%", left: "15px", transform: "translateY(-50%)", background: "rgba(0,0,0,0.6)", color: "white", border: "none", borderRadius: "50%", width: "40px", height: "40px", cursor: "pointer", fontSize: "20px" }}>‹</button>
// //                         <button onClick={() => setCurrentImageIndex((prev) => prev === galleryImages.length - 1 ? 0 : prev + 1)} style={{ position: "absolute", top: "50%", right: "15px", transform: "translateY(-50%)", background: "rgba(0,0,0,0.6)", color: "white", border: "none", borderRadius: "50%", width: "40px", height: "40px", cursor: "pointer", fontSize: "20px" }}>›</button>
// //                         </>
// //                     )}
// //                 </div>

// //                 <div style={{ display: "grid", gridTemplateColumns: viewMode === 'mobile' ? "1fr" : "1fr 1fr", gap: "24px" }}>
// //                     <div style={{ background: "#fafafa", borderRadius: "12px", padding: "16px" }}>
// //                         <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px" }}>📍 Location</h3>
// //                         <p style={{ fontSize: "14px", color: "#444", lineHeight: "1.6" }}>{(modalResort.location as any)?.address_line_1}, {(modalResort.location as any)?.city}</p>
// //                         <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px", marginTop: "10px" }}>📍 Amenities</h3>
// //                         <p style={{ fontSize: "14px", color: "#444", lineHeight: "1.6" }}>{modalResort.amenities?.join(", ")}</p>
// //                     </div>
// //                     <div style={{ background: "#fafafa", borderRadius: "12px", padding: "16px" }}>
// //                         <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px" }}>📝 Policies</h3>
// //                         <ul style={{ fontSize: "14px", color: "#444", paddingLeft: "20px", lineHeight: "1.6" }}>
// //                             {Object.entries(modalResort.policies || {}).filter(([key]) => key !== "additional_policies").map(([key, value]) => (
// //                                 <li key={key}><strong>{key.replaceAll("_", " ")}</strong>: {String(value)}</li>
// //                             ))}
// //                         </ul>
// //                     </div>
// //                 </div>
// //             </div>
// //             </div>
// //         )}
// //         <CustomSnackbar open={snackbar.open} message={snackbar.message} severity={snackbar.severity} onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))} />
// //     </>
// //   );

// //   const renderResortCard = (resort: Resort) => {
// //     const isSelected = selectedResorts.some(r => r.id === resort.id);
// //     return (
// //         <div key={resort.id} style={{ border: isSelected ? "2px solid #1976d2" : "1px solid #ddd", borderRadius: "8px", overflow: "hidden", backgroundColor: "white", transition: 'border 0.2s', display: 'flex', flexDirection: 'column' }}>
// //             <img src={resort.images?.main_image} alt={resort.resort_name} style={{ width: "100%", height: "150px", objectFit: "cover", background: '#eee' }} />
// //             <div style={{ padding: "12px", flex: 1, display: 'flex', flexDirection: 'column' }}>
// //                 <h3 style={{ fontSize: "16px", fontWeight: "bold" }}>{resort.resort_name}</h3>
// //                 <p style={{ fontSize: "14px", color: "#666", flex: 1 }}>Capacity: {resort.capacity_info?.total_occupancy || 'N/A'}</p>
// //                 <div style={{ display: "flex", gap: "8px", marginTop: '12px' }}>
// //                     <button style={{ flex: 1, padding: "8px", backgroundColor: isSelected ? "#1976d2" : "#e91e63", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }} onClick={() => handleToggleSelectResort(resort)}>{isSelected ? "Selected ✓" : "Select"}</button>
// //                     <button style={{ flex: 1, padding: "8px", border: "1px solid #ddd", borderRadius: "4px", backgroundColor: "transparent", cursor: "pointer" }} onClick={() => { setModalResort(resort); setCurrentImageIndex(0); }}>View Details</button>
// //                 </div>
// //             </div>
// //         </div>
// //     );
// //   };

// //   const renderSelectedPanel = (isFullWidth = false) => (
// //     <div style={{ 
// //         width: isFullWidth ? "100%" : "360px", 
// //         padding: "24px", 
// //         position: isFullWidth ? "relative" : "sticky", 
// //         top: isFullWidth ? "0" : "80px", 
// //         height: isFullWidth ? "auto" : "calc(100vh - 160px)",
// //         marginBottom: isFullWidth ? "0" : "80px"
// //     }}>
// //         <div style={{ background: "#ffffff", borderRadius: "16px", boxShadow: "0 10px 30px rgba(0,0,0,0.08)", display: "flex", flexDirection: "column", height: isFullWidth ? "auto" : "100%", padding: "20px" }}>
// //             <h3 style={{ fontSize: "18px", fontWeight: 600, marginBottom: "12px" }}>Selected Resorts</h3>
// //             <p style={{ fontSize: "13px", color: "#6b7280", marginBottom: "16px" }}>{selectedResorts.length} resort{selectedResorts.length !== 1 ? "s" : ""} selected</p>
            
// //             <div style={{ flex: 1, overflowY: isFullWidth ? "visible" : "auto", display: "flex", flexDirection: "column", gap: "12px", paddingRight: "4px", maxHeight: isFullWidth ? '300px' : 'none', overflow: isFullWidth ? 'auto' : 'hidden' }}>
// //                 {selectedResorts.length > 0 ? (
// //                     selectedResorts.map((resort) => (
// //                         <div key={resort.id} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px", background: "#f9fafb", borderRadius: "12px" }}>
// //                             <img src={resort.images?.main_image} alt={resort.resort_name} style={{ width: "48px", height: "48px", borderRadius: "8px", objectFit: "cover", background: "#e5e7eb" }} />
// //                             <div style={{ flex: 1 }}>
// //                                 <p style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}>{resort.resort_name}</p>
// //                             </div>
// //                             <button onClick={() => handleToggleSelectResort(resort)} style={{ border: "none", background: "transparent", color: "#ef4444", fontSize: "16px", cursor: "pointer" }}>✕</button>
// //                         </div>
// //                     ))
// //                 ) : ( <div style={{ textAlign: "center", color: "#9ca3af", fontSize: "14px", marginTop: "20px" }}>No resorts selected yet</div> )}
// //             </div>

// //             <div style={{ borderTop: "1px solid #e5e7eb", paddingTop: "16px", marginTop: "16px" }}>
// //                 <Tooltip title={!canWrite ? disabledTooltip : ""}>
// //                     <span>
// //                         <button onClick={(e) => { if (!hasChanges() || !canWrite) { e.preventDefault(); return; } handleAddResortsToEvent(); }} disabled={!hasChanges() || !canWrite} style={{ width: "100%", padding: "14px", borderRadius: "12px", background: (!hasChanges() || !canWrite) ? "#e5e7eb" : "#2563eb", color: (!hasChanges() || !canWrite) ? "#9ca3af" : "#ffffff", border: "none", fontSize: "15px", fontWeight: 600, cursor: (!hasChanges() || !canWrite) ? "not-allowed" : "pointer", transition: "all 0.2s ease", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
// //                             {!canWrite && <Lock size={16} />} Add / Update Resorts
// //                         </button>
// //                     </span>
// //                 </Tooltip>
// //             </div>
// //         </div>
// //     </div>
// //   );

// //   const changesMade = hasChanges();

// //   if (isLoading) return <ResortSelectorSkeleton />;

// //   // ==========================================
// //   // 📱 RETURN 1: MOBILE VIEW (< 768px)
// //   // Single column, Stacked layout, No sidebar margin
// //   // ==========================================
// //   if (viewMode === 'mobile') {
// //     return (
// //         <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", backgroundColor: "#f5f5f5", marginLeft: "0px", paddingBottom: "80px" }}>
// //           {/* List Section */}
// //           <div style={{ padding: "16px", backgroundColor: "white" }}>
// //             <h2 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "16px" }}>Select Resorts</h2>
// //             <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "16px" }}>
// //               {currentResorts.map(renderResortCard)}
// //             </div>
            
// //             {/* Pagination */}
// //             {resorts.length > resortsPerPage && (
// //               <div style={{ display: "flex", justifyContent: "center", alignItems: "center", paddingTop: "16px", marginTop: "24px", gap: "8px" }}>
// //                 <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} style={{ padding: "8px 16px", border: "1px solid #ddd", borderRadius: "6px" }}>Prev</button>
// //                 <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} style={{ padding: "8px 16px", border: "1px solid #ddd", borderRadius: "6px" }}>Next</button>
// //               </div>
// //             )}
// //           </div>
          
// //           {/* Selected Summary - Stacked at bottom for mobile */}
// //           {renderSelectedPanel(true)}
// //           {renderSharedModals()}
// //         </div>
// //       );
// //   }

// //   // ==========================================
// //   // 📟 RETURN 2: iPAD / TABLET VIEW (768px - 1100px)
// //   // Two column grid, Stacked layout (Summary at bottom), No sidebar margin
// //   // ==========================================
// //   if (viewMode === 'tablet') {
// //     return (
// //         <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", backgroundColor: "#f5f5f5", marginLeft: "0px" }}>
// //           <div style={{ padding: "24px", backgroundColor: "white", flex: 1 }}>
// //             <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "24px" }}>Select Resorts</h2>
// //             <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "16px" }}>
// //               {currentResorts.map(renderResortCard)}
// //             </div>
            
// //             {resorts.length > resortsPerPage && (
// //               <div style={{ display: "flex", justifyContent: "center", alignItems: "center", paddingTop: "16px", marginTop: "24px", gap: "8px" }}>
// //                 <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} style={{ padding: "8px 16px", border: "1px solid #ddd", borderRadius: "6px" }}>Prev</button>
// //                 <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} style={{ padding: "8px 16px", border: "1px solid #ddd", borderRadius: "6px" }}>Next</button>
// //               </div>
// //             )}
// //           </div>
          
// //           {/* Selected Summary - Stacked at bottom for Tablet as well to save horizontal space */}
// //           {renderSelectedPanel(true)}
// //           {renderSharedModals()}
// //         </div>
// //       );
// //   }

// //   // ==========================================
// //   // 💻 RETURN 3: DESKTOP VIEW (> 1100px)
// //   // Original Side-by-Side Layout with Sidebar Margin
// //   // ==========================================
// //   return (
// //     <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#f5f5f5", marginLeft: "var(--drawer-width, 240px)", transition: "margin-left 0.3s ease-in-out" }}>
// //       <div style={{ flex: 1, padding: "24px", backgroundColor: "white" }}>
// //         <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "24px" }}>Select Resorts for Your Event</h2>
// //         <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "16px" }}>
// //           {currentResorts.map(renderResortCard)}
// //         </div>
        
// //         {resorts.length > resortsPerPage && (
// //           <div style={{ display: "flex", justifyContent: "center", alignItems: "center", paddingTop: "16px", marginTop: "24px", borderTop: "1px solid #e0e0e0", gap: "4px" }}>
// //             <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} style={{ padding: "4px 12px", border: "1px solid #ddd", borderRadius: "6px", backgroundColor: "white", color: "#333", cursor: currentPage === 1 ? "not-allowed" : "pointer", opacity: currentPage === 1 ? 0.5 : 1 }}>Prev</button>
// //             <span style={{ fontSize: "14px", color: "#666", margin: "0 8px" }}>Page {currentPage} of {totalPages}</span>
// //             <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} style={{ padding: "4px 12px", border: "1px solid #ddd", borderRadius: "6px", backgroundColor: "white", color: "#333", cursor: currentPage === totalPages ? "not-allowed" : "pointer", opacity: currentPage === totalPages ? 0.5 : 1 }}>Next</button>
// //           </div>
// //         )}
// //       </div>
      
// //       {/* Sticky Right Panel */}
// //       {renderSelectedPanel(false)}
// //       {renderSharedModals()}
// //     </div>
// //   );
// // };

// // export default withAuth(ResortSelector);  
// "use client";
// import React, { useEffect, useState } from "react";
// import { withAuth } from '../../components/withAuth';
// import { useSession } from 'next-auth/react';
// import { useSelector } from 'react-redux';
// import { RootState } from '../../lib/store';
// import CustomSnackbar from '../../components/CustomSnackbar'; 
// import ResortSelectorSkeleton from '../../components/ui/skeletons/ResortSelectorSkeleton'; 
// import { Tooltip } from "@mui/material";
// import { Lock } from "lucide-react";
// import { useAccess } from "../../hooks/useAccess"; 

// interface Resort {
//   id: string; 
//   resort_name: string;
//   resort_description: string;
//   location: {
//     address_line_1: string;
//     city: string;
//     state: string;
//     country: string;
//     zipcode?: string;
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
//     check_in_time?: string;
//     check_out_time?: string;
//     cancellation_policy?: string;
//     pet_policy?: string;
//     smoking_policy?: string;
//     guest_policy?: string;
//     additional_policies?: Record<string, string>;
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
//   const { canWrite } = useAccess();
//   const disabledTooltip = "You need 'Write' access to update resorts.";

//   const [resorts, setResorts] = useState<Resort[]>([]);
//   const [selectedResorts, setSelectedResorts] = useState<Resort[]>([]);
//   const [initialSelectedResorts, setInitialSelectedResorts] = useState<Resort[]>([]);
//   const [modalResort, setModalResort] = useState<Resort | null>(null);
//   const [currentImageIndex, setCurrentImageIndex] = useState(0);
//   const [isLoading, setIsLoading] = useState(true);
//   const [currentPage, setCurrentPage] = useState(1);
//   const resortsPerPage = 4;

//   const [viewMode, setViewMode] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');

//   const [snackbar, setSnackbar] = useState<{
//     open: boolean;
//     message: string;
//     severity: "success" | "error" | "warning";
//   }>({
//     open: false,
//     message: "",
//     severity: "success",
//   });

//   const { data: session } = useSession();
//   const { selectedEvent } = useSelector((state: RootState) => state.event);

//   const API_URL = process.env.NEXT_PUBLIC_API_URL;

//   useEffect(() => {
//     const handleResize = () => {
//       const width = window.innerWidth;
//       if (width < 768) {
//         setViewMode('mobile');
//       } else if (width >= 768 && width < 1100) {
//         setViewMode('tablet'); 
//       } else {
//         setViewMode('desktop');
//       }
//     };

//     handleResize();
//     window.addEventListener('resize', handleResize);
//     return () => window.removeEventListener('resize', handleResize);
//   }, []);

//   useEffect(() => {
//     const fetchData = async () => {
//       if (!selectedEvent?.id || !session?.accessToken) {
//         setIsLoading(false);
//         return;
//       }
      
//       const eventId = selectedEvent.id;
//       setIsLoading(true);

//       try {
//         const [allResortsRes, eventResortsRes] = await Promise.all([
//           fetch(`${API_URL}/api/resort`, {
//             method: "GET",
//             headers: {
//               "Content-Type": "application/json",
//               Authorization: `Bearer ${session.accessToken}`,
//             }
//           }),
//           fetch(`${API_URL}/api/resort/by-event/${eventId}`, {
//             method: "GET",
//             headers: {
//               "Content-Type": "application/json",
//               Authorization: `Bearer ${session.accessToken}`,
//             }})
//         ]);

//         if (!allResortsRes.ok || !eventResortsRes.ok) {
//             throw new Error(`Failed to fetch resort data.`);
//         }

//         const allResorts = await allResortsRes.json();
//         const eventResorts = await eventResortsRes.json();

//         const resortsArray = Array.isArray(allResorts) ? allResorts : [];
//         const eventResortsArray = Array.isArray(eventResorts) ? eventResorts : [];

//         setResorts(resortsArray);
//         setSelectedResorts(eventResortsArray);
//         setInitialSelectedResorts(JSON.parse(JSON.stringify(eventResortsArray)));
//         setCurrentPage(1);

//       } catch (error) {
//         console.error("Error fetching data:", error);
//         setResorts([]);
//         setSelectedResorts([]);
//         setSnackbar({
//           open: true,
//           message: "Failed to load resort data. Please refresh the page.",
//           severity: "error"
//         });
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchData();
//   }, [selectedEvent, session, API_URL]);


//   const handleToggleSelectResort = (resort: Resort) => {
//     setSelectedResorts((prev) => {
//       const isSelected = prev.some((r) => r.id === resort.id);
//       return isSelected ? prev.filter((r) => r.id !== resort.id) : [...prev, resort];
//     });
//   };

//   const hasChanges = () => {
//     if (selectedResorts.length !== initialSelectedResorts.length) return true;
    
//     const selectedIds = selectedResorts.map(r => r.id).sort();
//     const initialIds = initialSelectedResorts.map(r => r.id).sort();
    
//     if (selectedIds.length !== initialIds.length) return true;
    
//     for (let i = 0; i < selectedIds.length; i++) {
//       if (selectedIds[i] !== initialIds[i]) return true;
//     }
//     return false;
//   };

//   const handleAddResortsToEvent = async () => {
//     if (!canWrite) return;

//     if (!selectedEvent?.id || !session?.accessToken) {
//         setSnackbar({
//           open: true,
//           message: "Cannot update resorts. Event or user session is missing.",
//           severity: "error"
//         });
//         return;
//     }

//     try {
//       const resortIds = selectedResorts.map((r) => r.id);
      
//       const response = await fetch(`${API_URL}/api/resort/${selectedEvent.id}/add-resorts`, {
//         method: 'POST',
//         headers: { 
//             'Content-Type': 'application/json',
//             'Authorization': `Bearer ${session.accessToken}`,
//         },
//         body: JSON.stringify({ resortIds }),
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.error || 'Failed to add resorts to the event.');
//       }

//       setInitialSelectedResorts(JSON.parse(JSON.stringify(selectedResorts)));
      
//       setSnackbar({
//         open: true,
//         message: "Successfully updated resorts for the event!",
//         severity: "success"
//       });

//     } catch (error) {
//       console.error("Error adding resorts to event:", error);
      
//       setSnackbar({
//         open: true,
//         message: "Sorry, something went wrong while updating resorts. Please try again.",
//         severity: "error"
//       });
//     }
//   };

//   const galleryImages = modalResort?.images?.gallery_images?.length
//     ? modalResort.images.gallery_images
//     : [modalResort?.images?.main_image || ""];

//   const totalPages = Math.ceil(resorts.length / resortsPerPage);
//   const indexOfLastResort = currentPage * resortsPerPage;
//   const indexOfFirstResort = indexOfLastResort - resortsPerPage;
//   const currentResorts = resorts.slice(indexOfFirstResort, indexOfLastResort);

//   const handlePageChange = (page: number) => {
//     setCurrentPage(page);
//   };

//   const renderSharedModals = () => (
//     <>
//         {modalResort && (
//             <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.6)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000, padding: "20px" }}>
//             <div style={{ background: "#fff", borderRadius: "16px", padding: "24px", width: "100%", maxWidth: "950px", maxHeight: "90%", overflowY: "auto", boxShadow: "0 10px 30px rgba(0,0,0,0.2)", position: "relative" }}>
//                 <button onClick={() => setModalResort(null)} style={{ position: "absolute", top: "16px", right: "16px", border: "none", background: "#f5f5f5", borderRadius: "50%", width: "32px", height: "32px", cursor: "pointer", fontSize: "18px", fontWeight: "bold", lineHeight: "32px", textAlign: "center" }}>✕</button>
//                 <h2 style={{ fontSize: "26px", fontWeight: "bold", marginBottom: "8px" }}>{modalResort.resort_name}</h2>
//                 <p style={{ fontSize: "15px", color: "#555", marginBottom: "20px" }}>{modalResort.resort_description}</p>
                
//                 <div style={{ position: "relative", marginBottom: "28px" }}>
//                     <img src={galleryImages[currentImageIndex]} alt="Gallery" style={{ width: "100%", borderRadius: "12px", height: "380px", objectFit: "cover" }} />
//                     {galleryImages.length > 1 && (
//                         <>
//                         <button onClick={() => setCurrentImageIndex((prev) => prev === 0 ? galleryImages.length - 1 : prev - 1)} style={{ position: "absolute", top: "50%", left: "15px", transform: "translateY(-50%)", background: "rgba(0,0,0,0.6)", color: "white", border: "none", borderRadius: "50%", width: "40px", height: "40px", cursor: "pointer", fontSize: "20px" }}>‹</button>
//                         <button onClick={() => setCurrentImageIndex((prev) => prev === galleryImages.length - 1 ? 0 : prev + 1)} style={{ position: "absolute", top: "50%", right: "15px", transform: "translateY(-50%)", background: "rgba(0,0,0,0.6)", color: "white", border: "none", borderRadius: "50%", width: "40px", height: "40px", cursor: "pointer", fontSize: "20px" }}>›</button>
//                         </>
//                     )}
//                 </div>

//                 <div style={{ display: "grid", gridTemplateColumns: viewMode === 'mobile' ? "1fr" : "1fr 1fr", gap: "24px" }}>
//                     <div style={{ background: "#fafafa", borderRadius: "12px", padding: "16px" }}>
//                         <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px" }}>📍 Location</h3>
//                         <p style={{ fontSize: "14px", color: "#444", lineHeight: "1.6" }}>{(modalResort.location as any)?.address_line_1}, {(modalResort.location as any)?.city}</p>
//                         <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px", marginTop: "10px" }}>📍 Amenities</h3>
//                         <p style={{ fontSize: "14px", color: "#444", lineHeight: "1.6" }}>{modalResort.amenities?.join(", ")}</p>
//                     </div>
//                     <div style={{ background: "#fafafa", borderRadius: "12px", padding: "16px" }}>
//                         <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px" }}>📝 Policies</h3>
//                         <ul style={{ fontSize: "14px", color: "#444", paddingLeft: "20px", lineHeight: "1.6" }}>
//                             {Object.entries(modalResort.policies || {}).filter(([key]) => key !== "additional_policies").map(([key, value]) => (
//                                 <li key={key}><strong>{key.replaceAll("_", " ")}</strong>: {String(value)}</li>
//                             ))}
//                         </ul>
//                     </div>
//                 </div>
//             </div>
//             </div>
//         )}
//         <CustomSnackbar open={snackbar.open} message={snackbar.message} severity={snackbar.severity} onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))} />
//     </>
//   );

//   const renderResortCard = (resort: Resort) => {
//     const isSelected = selectedResorts.some(r => r.id === resort.id);
//     return (
//         <div key={resort.id} style={{ border: isSelected ? "2px solid #1976d2" : "1px solid #ddd", borderRadius: "8px", overflow: "hidden", backgroundColor: "white", transition: 'border 0.2s', display: 'flex', flexDirection: 'column' }}>
//             <img src={resort.images?.main_image} alt={resort.resort_name} style={{ width: "100%", height: "150px", objectFit: "cover", background: '#eee' }} />
//             <div style={{ padding: "12px", flex: 1, display: 'flex', flexDirection: 'column' }}>
//                 <h3 style={{ fontSize: "16px", fontWeight: "bold" }}>{resort.resort_name}</h3>
//                 <p style={{ fontSize: "14px", color: "#666", flex: 1 }}>Capacity: {resort.capacity_info?.total_occupancy || 'N/A'}</p>
//                 <div style={{ display: "flex", gap: "8px", marginTop: '12px' }}>
//                     <button style={{ flex: 1, padding: "8px", backgroundColor: isSelected ? "#1976d2" : "#e91e63", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }} onClick={() => handleToggleSelectResort(resort)}>{isSelected ? "Selected ✓" : "Select"}</button>
//                     <button style={{ flex: 1, padding: "8px", border: "1px solid #ddd", borderRadius: "4px", backgroundColor: "transparent", cursor: "pointer" }} onClick={() => { setModalResort(resort); setCurrentImageIndex(0); }}>View Details</button>
//                 </div>
//             </div>
//         </div>
//     );
//   };

//   const renderSelectedPanel = (isFullWidth = false) => (
//     <div style={{ 
//         width: isFullWidth ? "100%" : "360px", 
//         padding: "24px", 
//         position: isFullWidth ? "relative" : "sticky", 
//         top: isFullWidth ? "0" : "80px", 
//         height: isFullWidth ? "auto" : "calc(100vh - 160px)",
//         marginBottom: isFullWidth ? "0" : "80px"
//     }}>
//         <div style={{ background: "#ffffff", borderRadius: "16px", boxShadow: "0 10px 30px rgba(0,0,0,0.08)", display: "flex", flexDirection: "column", height: isFullWidth ? "auto" : "100%", padding: "20px" }}>
//             <h3 style={{ fontSize: "18px", fontWeight: 600, marginBottom: "12px" }}>Selected Resorts</h3>
//             <p style={{ fontSize: "13px", color: "#6b7280", marginBottom: "16px" }}>{selectedResorts.length} resort{selectedResorts.length !== 1 ? "s" : ""} selected</p>
            
//             <div style={{ flex: 1, overflowY: isFullWidth ? "visible" : "auto", display: "flex", flexDirection: "column", gap: "12px", paddingRight: "4px", maxHeight: isFullWidth ? '300px' : 'none', overflow: isFullWidth ? 'auto' : 'hidden' }}>
//                 {selectedResorts.length > 0 ? (
//                     selectedResorts.map((resort) => (
//                         <div key={resort.id} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px", background: "#f9fafb", borderRadius: "12px" }}>
//                             <img src={resort.images?.main_image} alt={resort.resort_name} style={{ width: "48px", height: "48px", borderRadius: "8px", objectFit: "cover", background: "#e5e7eb" }} />
//                             <div style={{ flex: 1 }}>
//                                 <p style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}>{resort.resort_name}</p>
//                             </div>
//                             <button onClick={() => handleToggleSelectResort(resort)} style={{ border: "none", background: "transparent", color: "#ef4444", fontSize: "16px", cursor: "pointer" }}>✕</button>
//                         </div>
//                     ))
//                 ) : ( <div style={{ textAlign: "center", color: "#9ca3af", fontSize: "14px", marginTop: "20px" }}>No resorts selected yet</div> )}
//             </div>

//             <div style={{ borderTop: "1px solid #e5e7eb", paddingTop: "16px", marginTop: "16px" }}>
//                 <Tooltip title={!canWrite ? disabledTooltip : ""}>
//                     <span>
//                         <button onClick={(e) => { if (!hasChanges() || !canWrite) { e.preventDefault(); return; } handleAddResortsToEvent(); }} disabled={!hasChanges() || !canWrite} style={{ width: "100%", padding: "14px", borderRadius: "12px", background: (!hasChanges() || !canWrite) ? "#e5e7eb" : "#2563eb", color: (!hasChanges() || !canWrite) ? "#9ca3af" : "#ffffff", border: "none", fontSize: "15px", fontWeight: 600, cursor: (!hasChanges() || !canWrite) ? "not-allowed" : "pointer", transition: "all 0.2s ease", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
//                             {!canWrite && <Lock size={16} />} Add / Update Resorts
//                         </button>
//                     </span>
//                 </Tooltip>
//             </div>
//         </div>
//     </div>
//   );

//   const changesMade = hasChanges();

//   if (isLoading) return <ResortSelectorSkeleton />;

//   // ==========================================
//   // 📱 RETURN 1: MOBILE VIEW (< 768px)
//   // ==========================================
//   if (viewMode === 'mobile') {
//     return (
//         <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", backgroundColor: "#f5f5f5", marginLeft: "0px", paddingBottom: "80px" }}>
//           <div style={{ padding: "16px", backgroundColor: "white" }}>
//             <h2 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "16px" }}>Select Resorts</h2>
//             <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "16px" }}>
//               {currentResorts.map(renderResortCard)}
//             </div>
            
//             {/* ✅ UPDATED PAGINATION */}
//             {resorts.length > resortsPerPage && (
//               <div style={{ display: "flex", justifyContent: "center", alignItems: "center", paddingTop: "16px", marginTop: "24px", gap: "8px" }}>
//                 <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} style={{ padding: "8px 16px", border: "1px solid #ddd", borderRadius: "6px", background: "white" }}>Prev</button>
//                 <span style={{ fontSize: "14px", color: "#666", margin: "0 8px" }}>Page {currentPage} of {totalPages}</span>
//                 <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} style={{ padding: "8px 16px", border: "1px solid #ddd", borderRadius: "6px", background: "white" }}>Next</button>
//               </div>
//             )}
//           </div>
          
//           {renderSelectedPanel(true)}
//           {renderSharedModals()}
//         </div>
//       );
//   }

//   // ==========================================
//   // 📟 RETURN 2: iPAD / TABLET VIEW (768px - 1100px)
//   // ==========================================
//   if (viewMode === 'tablet') {
//     return (
//         <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", backgroundColor: "#f5f5f5", marginLeft: "0px" }}>
//           <div style={{ padding: "24px", backgroundColor: "white", flex: 1 }}>
//             <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "24px" }}>Select Resorts (Tablet)</h2>
//             <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "16px" }}>
//               {currentResorts.map(renderResortCard)}
//             </div>
            
//             {/* ✅ UPDATED PAGINATION */}
//             {resorts.length > resortsPerPage && (
//               <div style={{ display: "flex", justifyContent: "center", alignItems: "center", paddingTop: "16px", marginTop: "24px", gap: "8px" }}>
//                 <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} style={{ padding: "8px 16px", border: "1px solid #ddd", borderRadius: "6px", background: "white" }}>Prev</button>
//                 <span style={{ fontSize: "14px", color: "#666", margin: "0 8px" }}>Page {currentPage} of {totalPages}</span>
//                 <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} style={{ padding: "8px 16px", border: "1px solid #ddd", borderRadius: "6px", background: "white" }}>Next</button>
//               </div>
//             )}
//           </div>
          
//           {renderSelectedPanel(true)}
//           {renderSharedModals()}
//         </div>
//       );
//   }

//   // ==========================================
//   // 💻 RETURN 3: DESKTOP VIEW (> 1100px)
//   // ==========================================
//   return (
//     <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#f5f5f5", marginLeft: "var(--drawer-width, 240px)", transition: "margin-left 0.3s ease-in-out" }}>
//       <div style={{ flex: 1, padding: "24px", backgroundColor: "white" }}>
//         <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "24px" }}>Select Resorts for Your Event</h2>
//         <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "16px" }}>
//           {currentResorts.map(renderResortCard)}
//         </div>
        
//         {resorts.length > resortsPerPage && (
//           <div style={{ display: "flex", justifyContent: "center", alignItems: "center", paddingTop: "16px", marginTop: "24px", borderTop: "1px solid #e0e0e0", gap: "4px" }}>
//             <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} style={{ padding: "4px 12px", border: "1px solid #ddd", borderRadius: "6px", backgroundColor: "white", color: "#333", cursor: currentPage === 1 ? "not-allowed" : "pointer", opacity: currentPage === 1 ? 0.5 : 1 }}>Prev</button>
//             <span style={{ fontSize: "14px", color: "#666", margin: "0 8px" }}>Page {currentPage} of {totalPages}</span>
//             <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} style={{ padding: "4px 12px", border: "1px solid #ddd", borderRadius: "6px", backgroundColor: "white", color: "#333", cursor: currentPage === totalPages ? "not-allowed" : "pointer", opacity: currentPage === totalPages ? 0.5 : 1 }}>Next</button>
//           </div>
//         )}
//       </div>
      
//       {renderSelectedPanel(false)}
//       {renderSharedModals()}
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
import CustomSnackbar from '../../components/CustomSnackbar'; 
import ResortSelectorSkeleton from '../../components/ui/skeletons/ResortSelectorSkeleton'; 
import { Tooltip } from "@mui/material";
import { Lock } from "lucide-react";
import { useAccess } from "../../hooks/useAccess"; 

interface Resort {
  id: string; 
  resort_name: string;
  resort_description: string;
  location: {
    address_line_1: string;
    city: string;
    state: string;
    country: string;
    zipcode?: string;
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
    check_in_time?: string;
    check_out_time?: string;
    cancellation_policy?: string;
    pet_policy?: string;
    smoking_policy?: string;
    guest_policy?: string;
    additional_policies?: Record<string, string>;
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
  const { canWrite } = useAccess();
  const disabledTooltip = "You need 'Write' access to update resorts.";

  const [resorts, setResorts] = useState<Resort[]>([]);
  const [selectedResorts, setSelectedResorts] = useState<Resort[]>([]);
  const [initialSelectedResorts, setInitialSelectedResorts] = useState<Resort[]>([]);
  const [modalResort, setModalResort] = useState<Resort | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const resortsPerPage = 4;

  const [viewMode, setViewMode] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');

  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error" | "warning";
  }>({
    open: false,
    message: "",
    severity: "success",
  });

  const { data: session } = useSession();
  const { selectedEvent } = useSelector((state: RootState) => state.event);

  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 768) {
        setViewMode('mobile');
      } else if (width >= 768 && width < 1100) {
        setViewMode('tablet'); 
      } else {
        setViewMode('desktop');
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      if (!selectedEvent?.id || !session?.accessToken) {
        setIsLoading(false);
        return;
      }
      
      const eventId = selectedEvent.id;
      setIsLoading(true);

      try {
        const [allResortsRes, eventResortsRes] = await Promise.all([
          fetch(`${API_URL}/api/resort`, {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${session.accessToken}`,
            }
          }),
          fetch(`${API_URL}/api/resort/by-event/${eventId}`, {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${session.accessToken}`,
            }})
        ]);

        if (!allResortsRes.ok || !eventResortsRes.ok) {
            throw new Error(`Failed to fetch resort data.`);
        }

        const allResorts = await allResortsRes.json();
        const eventResorts = await eventResortsRes.json();

        const resortsArray = Array.isArray(allResorts) ? allResorts : [];
        const eventResortsArray = Array.isArray(eventResorts) ? eventResorts : [];

        setResorts(resortsArray);
        setSelectedResorts(eventResortsArray);
        setInitialSelectedResorts(JSON.parse(JSON.stringify(eventResortsArray)));
        setCurrentPage(1);

      } catch (error) {
        console.error("Error fetching data:", error);
        setResorts([]);
        setSelectedResorts([]);
        setSnackbar({
          open: true,
          message: "Failed to load resort data. Please refresh the page.",
          severity: "error"
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [selectedEvent, session, API_URL]);


  const handleToggleSelectResort = (resort: Resort) => {
    setSelectedResorts((prev) => {
      const isSelected = prev.some((r) => r.id === resort.id);
      return isSelected ? prev.filter((r) => r.id !== resort.id) : [...prev, resort];
    });
  };

  const hasChanges = () => {
    if (selectedResorts.length !== initialSelectedResorts.length) return true;
    
    const selectedIds = selectedResorts.map(r => r.id).sort();
    const initialIds = initialSelectedResorts.map(r => r.id).sort();
    
    if (selectedIds.length !== initialIds.length) return true;
    
    for (let i = 0; i < selectedIds.length; i++) {
      if (selectedIds[i] !== initialIds[i]) return true;
    }
    return false;
  };

  const handleAddResortsToEvent = async () => {
    if (!canWrite) return;

    if (!selectedEvent?.id || !session?.accessToken) {
        setSnackbar({
          open: true,
          message: "Cannot update resorts. Event or user session is missing.",
          severity: "error"
        });
        return;
    }

    try {
      const resortIds = selectedResorts.map((r) => r.id);
      
      const response = await fetch(`${API_URL}/api/resort/${selectedEvent.id}/add-resorts`, {
        method: 'POST',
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

      setInitialSelectedResorts(JSON.parse(JSON.stringify(selectedResorts)));
      
      setSnackbar({
        open: true,
        message: "Successfully updated resorts for the event!",
        severity: "success"
      });

    } catch (error) {
      console.error("Error adding resorts to event:", error);
      
      setSnackbar({
        open: true,
        message: "Sorry, something went wrong while updating resorts. Please try again.",
        severity: "error"
      });
    }
  };

  const galleryImages = modalResort?.images?.gallery_images?.length
    ? modalResort.images.gallery_images
    : [modalResort?.images?.main_image || ""];

  const totalPages = Math.ceil(resorts.length / resortsPerPage);
  const indexOfLastResort = currentPage * resortsPerPage;
  const indexOfFirstResort = indexOfLastResort - resortsPerPage;
  const currentResorts = resorts.slice(indexOfFirstResort, indexOfLastResort);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const renderSharedModals = () => (
    <>
        {modalResort && (
            <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.6)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000, padding: "20px" }}>
            <div style={{ background: "#fff", borderRadius: "16px", padding: "24px", width: "100%", maxWidth: "950px", maxHeight: "90%", overflowY: "auto", boxShadow: "0 10px 30px rgba(0,0,0,0.2)", position: "relative" }}>
                <button onClick={() => setModalResort(null)} style={{ position: "absolute", top: "16px", right: "16px", border: "none", background: "#f5f5f5", borderRadius: "50%", width: "32px", height: "32px", cursor: "pointer", fontSize: "18px", fontWeight: "bold", lineHeight: "32px", textAlign: "center" }}>✕</button>
                <h2 style={{ fontSize: "26px", fontWeight: "bold", marginBottom: "8px" }}>{modalResort.resort_name}</h2>
                <p style={{ fontSize: "15px", color: "#555", marginBottom: "20px" }}>{modalResort.resort_description}</p>
                
                <div style={{ position: "relative", marginBottom: "28px" }}>
                    <img src={galleryImages[currentImageIndex]} alt="Gallery" style={{ width: "100%", borderRadius: "12px", height: "380px", objectFit: "cover" }} />
                    {galleryImages.length > 1 && (
                        <>
                        <button onClick={() => setCurrentImageIndex((prev) => prev === 0 ? galleryImages.length - 1 : prev - 1)} style={{ position: "absolute", top: "50%", left: "15px", transform: "translateY(-50%)", background: "rgba(0,0,0,0.6)", color: "white", border: "none", borderRadius: "50%", width: "40px", height: "40px", cursor: "pointer", fontSize: "20px" }}>‹</button>
                        <button onClick={() => setCurrentImageIndex((prev) => prev === galleryImages.length - 1 ? 0 : prev + 1)} style={{ position: "absolute", top: "50%", right: "15px", transform: "translateY(-50%)", background: "rgba(0,0,0,0.6)", color: "white", border: "none", borderRadius: "50%", width: "40px", height: "40px", cursor: "pointer", fontSize: "20px" }}>›</button>
                        </>
                    )}
                </div>

                <div style={{ display: "grid", gridTemplateColumns: viewMode === 'mobile' ? "1fr" : "1fr 1fr", gap: "24px" }}>
                    <div style={{ background: "#fafafa", borderRadius: "12px", padding: "16px" }}>
                        <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px" }}>📍 Location</h3>
                        <p style={{ fontSize: "14px", color: "#444", lineHeight: "1.6" }}>{(modalResort.location as any)?.address_line_1}, {(modalResort.location as any)?.city}</p>
                        <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px", marginTop: "10px" }}>📍 Amenities</h3>
                        <p style={{ fontSize: "14px", color: "#444", lineHeight: "1.6" }}>{modalResort.amenities?.join(", ")}</p>
                    </div>
                    <div style={{ background: "#fafafa", borderRadius: "12px", padding: "16px" }}>
                        <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px" }}>📝 Policies</h3>
                        <ul style={{ fontSize: "14px", color: "#444", paddingLeft: "20px", lineHeight: "1.6" }}>
                            {Object.entries(modalResort.policies || {}).filter(([key]) => key !== "additional_policies").map(([key, value]) => (
                                <li key={key}><strong>{key.replaceAll("_", " ")}</strong>: {String(value)}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
            </div>
        )}
        <CustomSnackbar open={snackbar.open} message={snackbar.message} severity={snackbar.severity} onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))} />
    </>
  );

  const renderResortCard = (resort: Resort) => {
    const isSelected = selectedResorts.some(r => r.id === resort.id);
    return (
        <div key={resort.id} style={{ border: isSelected ? "2px solid #1976d2" : "1px solid #ddd", borderRadius: "8px", overflow: "hidden", backgroundColor: "white", transition: 'border 0.2s', display: 'flex', flexDirection: 'column' }}>
            <img src={resort.images?.main_image} alt={resort.resort_name} style={{ width: "100%", height: "150px", objectFit: "cover", background: '#eee' }} />
            <div style={{ padding: "12px", flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: "16px", fontWeight: "bold" }}>{resort.resort_name}</h3>
                <p style={{ fontSize: "14px", color: "#666", flex: 1 }}>Capacity: {resort.capacity_info?.total_occupancy || 'N/A'}</p>
                <div style={{ display: "flex", gap: "8px", marginTop: '12px' }}>
                    <button style={{ flex: 1, padding: "8px", backgroundColor: isSelected ? "#1976d2" : "#e91e63", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }} onClick={() => handleToggleSelectResort(resort)}>{isSelected ? "Selected ✓" : "Select"}</button>
                    <button style={{ flex: 1, padding: "8px", border: "1px solid #ddd", borderRadius: "4px", backgroundColor: "transparent", cursor: "pointer" }} onClick={() => { setModalResort(resort); setCurrentImageIndex(0); }}>View Details</button>
                </div>
            </div>
        </div>
    );
  };

  const renderSelectedPanel = (isFullWidth = false) => (
    <div style={{ 
        width: isFullWidth ? "100%" : "360px", 
        padding: "24px", 
        position: isFullWidth ? "relative" : "sticky", 
        top: isFullWidth ? "0" : "80px", 
        height: isFullWidth ? "auto" : "calc(100vh - 160px)",
        marginBottom: isFullWidth ? "0" : "80px"
    }}>
        <div style={{ background: "#ffffff", borderRadius: "16px", boxShadow: "0 10px 30px rgba(0,0,0,0.08)", display: "flex", flexDirection: "column", height: isFullWidth ? "auto" : "100%", padding: "20px" }}>
            <h3 style={{ fontSize: "18px", fontWeight: 600, marginBottom: "12px" }}>Selected Resorts</h3>
            <p style={{ fontSize: "13px", color: "#6b7280", marginBottom: "16px" }}>{selectedResorts.length} resort{selectedResorts.length !== 1 ? "s" : ""} selected</p>
            
            <div style={{ flex: 1, overflowY: isFullWidth ? "visible" : "auto", display: "flex", flexDirection: "column", gap: "12px", paddingRight: "4px", maxHeight: isFullWidth ? '300px' : 'none', overflow: isFullWidth ? 'auto' : 'hidden' }}>
                {selectedResorts.length > 0 ? (
                    selectedResorts.map((resort) => (
                        <div key={resort.id} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px", background: "#f9fafb", borderRadius: "12px" }}>
                            <img src={resort.images?.main_image} alt={resort.resort_name} style={{ width: "48px", height: "48px", borderRadius: "8px", objectFit: "cover", background: "#e5e7eb" }} />
                            <div style={{ flex: 1 }}>
                                <p style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}>{resort.resort_name}</p>
                            </div>
                            <button onClick={() => handleToggleSelectResort(resort)} style={{ border: "none", background: "transparent", color: "#ef4444", fontSize: "16px", cursor: "pointer" }}>✕</button>
                        </div>
                    ))
                ) : ( <div style={{ textAlign: "center", color: "#9ca3af", fontSize: "14px", marginTop: "20px" }}>No resorts selected yet</div> )}
            </div>

            <div style={{ borderTop: "1px solid #e5e7eb", paddingTop: "16px", marginTop: "16px" }}>
                <Tooltip title={!canWrite ? disabledTooltip : ""}>
                    <span>
                        <button onClick={(e) => { if (!hasChanges() || !canWrite) { e.preventDefault(); return; } handleAddResortsToEvent(); }} disabled={!hasChanges() || !canWrite} style={{ width: "100%", padding: "14px", borderRadius: "12px", background: (!hasChanges() || !canWrite) ? "#e5e7eb" : "#2563eb", color: (!hasChanges() || !canWrite) ? "#9ca3af" : "#ffffff", border: "none", fontSize: "15px", fontWeight: 600, cursor: (!hasChanges() || !canWrite) ? "not-allowed" : "pointer", transition: "all 0.2s ease", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                            {!canWrite && <Lock size={16} />} Add / Update Resorts
                        </button>
                    </span>
                </Tooltip>
            </div>
        </div>
    </div>
  );

  const changesMade = hasChanges();

  if (isLoading) return <ResortSelectorSkeleton />;

  // ==========================================
  // 📱 RETURN 1: MOBILE VIEW (< 768px)
  // ==========================================
  if (viewMode === 'mobile') {
    return (
        <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", backgroundColor: "#f5f5f5", marginLeft: "0px", paddingBottom: "80px" }}>
          <div style={{ padding: "16px", backgroundColor: "white" }}>
            <h2 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "16px" }}>Select Resorts</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "16px" }}>
              {currentResorts.map(renderResortCard)}
            </div>
            
            {resorts.length > resortsPerPage && (
              <div style={{ display: "flex", justifyContent: "center", alignItems: "center", paddingTop: "16px", marginTop: "24px", gap: "8px" }}>
                <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} style={{ padding: "8px 16px", border: "1px solid #ddd", borderRadius: "6px", background: "white" }}>Prev</button>
                <span style={{ fontSize: "14px", color: "#666", margin: "0 8px" }}>Page {currentPage} of {totalPages}</span>
                <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} style={{ padding: "8px 16px", border: "1px solid #ddd", borderRadius: "6px", background: "white" }}>Next</button>
              </div>
            )}
          </div>
          
          {renderSelectedPanel(true)}
          {renderSharedModals()}
        </div>
      );
  }

  // ==========================================
  // 📟 RETURN 2: iPAD / TABLET VIEW (768px - 1100px)
  // ==========================================
  if (viewMode === 'tablet') {
    return (
        <div style={{ 
            display: "flex", 
            flexDirection: "column", 
            minHeight: "100vh", 
            backgroundColor: "#f5f5f5", 
            // ✅ UPDATED: Added side nav margin and transition
            marginLeft: "var(--drawer-width, 240px)", 
            transition: "margin-left 0.3s ease-in-out" 
        }}>
          <div style={{ padding: "24px", backgroundColor: "white", flex: 1 }}>
            <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "24px" }}>Select Resorts</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "16px" }}>
              {currentResorts.map(renderResortCard)}
            </div>
            
            {resorts.length > resortsPerPage && (
              <div style={{ display: "flex", justifyContent: "center", alignItems: "center", paddingTop: "16px", marginTop: "24px", gap: "8px" }}>
                <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} style={{ padding: "8px 16px", border: "1px solid #ddd", borderRadius: "6px", background: "white" }}>Prev</button>
                <span style={{ fontSize: "14px", color: "#666", margin: "0 8px" }}>Page {currentPage} of {totalPages}</span>
                <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} style={{ padding: "8px 16px", border: "1px solid #ddd", borderRadius: "6px", background: "white" }}>Next</button>
              </div>
            )}
          </div>
          
          {renderSelectedPanel(true)}
          {renderSharedModals()}
        </div>
      );
  }

  // ==========================================
  // 💻 RETURN 3: DESKTOP VIEW (> 1100px)
  // ==========================================
  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#f5f5f5", marginLeft: "var(--drawer-width, 240px)", transition: "margin-left 0.3s ease-in-out" }}>
      <div style={{ flex: 1, padding: "24px", backgroundColor: "white" }}>
        <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "24px" }}>Select Resorts for Your Event</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "16px" }}>
          {currentResorts.map(renderResortCard)}
        </div>
        
        {resorts.length > resortsPerPage && (
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", paddingTop: "16px", marginTop: "24px", borderTop: "1px solid #e0e0e0", gap: "4px" }}>
            <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} style={{ padding: "4px 12px", border: "1px solid #ddd", borderRadius: "6px", backgroundColor: "white", color: "#333", cursor: currentPage === 1 ? "not-allowed" : "pointer", opacity: currentPage === 1 ? 0.5 : 1 }}>Prev</button>
            <span style={{ fontSize: "14px", color: "#666", margin: "0 8px" }}>Page {currentPage} of {totalPages}</span>
            <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} style={{ padding: "4px 12px", border: "1px solid #ddd", borderRadius: "6px", backgroundColor: "white", color: "#333", cursor: currentPage === totalPages ? "not-allowed" : "pointer", opacity: currentPage === totalPages ? 0.5 : 1 }}>Next</button>
          </div>
        )}
      </div>
      
      {renderSelectedPanel(false)}
      {renderSharedModals()}
    </div>
  );
};

export default withAuth(ResortSelector);