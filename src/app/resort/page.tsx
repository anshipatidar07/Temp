  // "use client"
  // import React, { useState } from 'react';

  // interface Venue {
  //   id: number;
  //   name: string;
  //   capacity: number;
  //   amenities: string[];
  //   location: string;
  //   image: string[];
  //   type: string;
  //   coordinates: {
  //     lat: number;
  //     lng: number;
  //   };
  // }

  // const VenueSelector: React.FC = () => {
  //   const [selectedVenue, setSelectedVenue] = useState<Venue | null>(null);
  //   const [locationFilter, setLocationFilter] = useState<string>('');
  //   const [capacityFilter, setCapacityFilter] = useState<string>('');
  //   const [map, setMap] = useState<google.maps.Map | null>(null);
  //   const [marker, setMarker] = useState<google.maps.Marker | null>(null);
  //   const [currentImageIndex, setCurrentImageIndex] = useState(0);

  //   // Initialize Google Maps
  //   React.useEffect(() => {
  //     const initializeMap = () => {
  //       if (typeof google === 'undefined') {
  //         // Load Google Maps API if not already loaded
  //         const script = document.createElement('script');
  //         script.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&libraries=places`;
  //         script.async = true;
  //         script.defer = true;
  //         script.onload = () => {
  //           createMap();
  //         };
  //         document.head.appendChild(script);
  //       } else {
  //         createMap();
  //       }
  //     };

  //     const createMap = () => {
  //       const mapElement = document.getElementById('google-map');
  //       if (mapElement && !map) {
  //         const newMap = new google.maps.Map(mapElement, {
  //           center: { lat: 37.7749, lng: -122.4194 }, // San Francisco default
  //           zoom: 10,
  //           styles: [
  //             {
  //               featureType: 'all',
  //               elementType: 'geometry',
  //               stylers: [{ color: '#f5f5f5' }]
  //             },
  //             {
  //               featureType: 'water',
  //               elementType: 'geometry',
  //               stylers: [{ color: '#e9e9e9' }]
  //             },
  //             {
  //               featureType: 'water',
  //               elementType: 'labels.text.fill',
  //               stylers: [{ color: '#9e9e9e' }]
  //             }
  //           ]
  //         });
  //         setMap(newMap);
  //       }
  //     };

  //     initializeMap();
  //   }, [map]);

  //   // Update map when venue is selected
  //   React.useEffect(() => {
  //     if (map && selectedVenue) {
  //       // Remove existing marker
  //       if (marker) {
  //         marker.setMap(null);
  //       }

  //       // Add new marker
  //       const newMarker = new google.maps.Marker({
  //         position: selectedVenue.coordinates,
  //         map: map,
  //         title: selectedVenue.name,
  //         animation: google.maps.Animation.DROP
  //       });

  //       // Center map on venue
  //       map.setCenter(selectedVenue.coordinates);
  //       map.setZoom(14);

  //       setMarker(newMarker);
  //     }
  //   }, [map, selectedVenue, marker]);

  //   const venues: Venue[] = [
  //     {
  //       id: 1,
  //       name: "The Grand Resort",
  //       capacity: 500,
  //       amenities: ["Pool", "Spa"],
  //       location: "Mountain View",
  //       image: ["https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400&h=240&fit=crop","https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=240&fit=crop","https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=240&fit=crop"],
  //       type: "resort",
  //       coordinates: { lat: 37.4419, lng: -122.1430 }
  //     },
  //     {
  //       id: 2,
  //       name: "Ocean View Retreat",
  //       capacity: 150,
  //       amenities: ["Beach Access", "Restaurant"],
  //       location: "Coastal",
  //       image: ["https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=240&fit=crop","https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=240&fit=crop"],
  //       type: "retreat",
  //       coordinates: { lat: 36.9741, lng: -122.0308 }
  //     },
  //     {
  //       id: 3,
  //       name: "Mountain Lodge",
  //       capacity: 300,
  //       amenities: ["Hiking Trails", "Fire Pit"],
  //       location: "Mountains",
  //       image: ["https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=240&fit=crop","https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400&h=240&fit=crop","https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=240&fit=crop","https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=240&fit=crop"],
  //       type: "lodge",
  //       coordinates: { lat: 37.8651, lng: -119.5383 }
  //     },
  //     {
  //       id: 4,
  //       name: "Lakeside Villa",
  //       capacity: 200,
  //       amenities: ["Lake View", "Dock"],
  //       location: "Lake Tahoe",
  //       image: ["https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=240&fit=crop","https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400&h=240&fit=crop","https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=240&fit=crop","https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=240&fit=crop"],
  //       type: "villa",
  //       coordinates: { lat: 39.0968, lng: -120.0324 }
  //     },
  //     {
  //       id: 5,
  //       name: "Desert Oasis",
  //       capacity: 100,
  //       amenities: ["Pool", "Spa", "Desert Tours"],
  //       location: "Palm Springs",
  //       image: ["https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=240&fit=crop","https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400&h=240&fit=crop","https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=240&fit=crop","https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=240&fit=crop"],
  //       type: "resort",
  //       coordinates: { lat: 33.8303, lng: -116.5453 }
  //     },
  //     {
  //       id: 6,
  //       name: "Urban Rooftop",
  //       capacity: 75,
  //       amenities: ["City View", "Bar"],
  //       location: "Downtown",
  //       image: ["https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=240&fit=crop","https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400&h=240&fit=crop","https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=240&fit=crop","https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=240&fit=crop"],
  //       type: "rooftop",
  //       coordinates: { lat: 37.7749, lng: -122.4194 }
  //     }
  //   ];

  //   const [modalVenue, setModalVenue] = useState<Venue | null>(null);

  //   const handleLocationChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
  //     setLocationFilter(event.target.value);
  //   };

  //   const handleCapacityChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
  //     setCapacityFilter(event.target.value);
  //   };

  //   const handleVenueSelect = (venue: Venue) => {
  //     setSelectedVenue(venue);
  //   };

  //   const handleViewDetails = (venue: Venue) => {
  //     setModalVenue(venue);
  //     setCurrentImageIndex(0);
  //   };

  //   const handleBack = () => {
  //     console.log('Back button clicked');
  //   };

  //   const handleNext = () => {
  //     if (selectedVenue) {
  //       console.log('Selected venue:', selectedVenue);
  //     }
  //   };

  //   const handleRequestNewVenue = () => {
  //     console.log('Request new venue clicked');
  //   };

  //   const styles = {
  //     container: {
  //       display: 'flex',
  //       minHeight: '100vh',
  //       backgroundColor: '#f5f5f5',
  //       fontFamily: 'Arial, sans-serif'
  //     },
  //     leftPanel: {
  //       flex: 1,
  //       padding: '24px',
  //       backgroundColor: 'white'
  //     },
  //     header: {
  //       display: 'flex',
  //       alignItems: 'center',
  //       marginBottom: '24px'
  //     },
  //     backButton: {
  //       backgroundColor: 'transparent',
  //       border: 'none',
  //       cursor: 'pointer',
  //       padding: '8px',
  //       borderRadius: '4px',
  //       marginRight: '8px',
  //       fontSize: '18px'
  //     },
  //     title: {
  //       fontSize: '24px',
  //       marginBottom: '24px',
  //       fontWeight: 'bold',
  //       color: '#333'
  //     },
  //     headerTitle: {
  //       fontSize: '18px',
  //       fontWeight: 'bold',
  //       color: '#333',
  //       margin: 0
  //     },
  //     filtersContainer: {
  //       display: 'flex',
  //       gap: '16px',
  //       marginBottom: '24px'
  //     },
  //     select: {
  //       padding: '8px 12px',
  //       border: '1px solid #ddd',
  //       borderRadius: '4px',
  //       fontSize: '14px',
  //       minWidth: '120px',
  //       backgroundColor: 'white'
  //     },
  //     venuesGrid: {
  //       display: 'grid',
  //       gridTemplateColumns: 'repeat(2, 1fr)',
  //       gap: '16px',
  //       marginBottom: '24px'
  //     },
  //     venueCard: {
  //       border: '1px solid #e0e0e0',
  //       borderRadius: '8px',
  //       overflow: 'hidden',
  //       transition: 'all 0.2s ease',
  //       backgroundColor: 'white',
  //       maxWidth: '100%'
  //     },
  //     venueCardSelected: {
  //       border: '2px solid #1976d2',
  //       transform: 'translateY(-2px)',
  //       boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
  //     },
  //     venueCardHover: {
  //       boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
  //     },
  //     venueImage: {
  //       width: '100%',
  //       height: '120px',
  //       objectFit: 'cover'
  //     },
  //     venueContent: {
  //       padding: '16px'
  //     },
  //     venueName: {
  //       fontSize: '16px',
  //       fontWeight: 'bold',
  //       marginBottom: '8px',
  //       color: '#333'
  //     },
  //     venueDetails: {
  //       fontSize: '14px',
  //       color: '#666',
  //       lineHeight: '1.4',
  //       marginBottom: '12px'
  //     },
  //     venueButtons: {
  //       display: 'flex',
  //       gap: '8px',
  //       justifyContent: 'space-between'
  //     },
  //     selectButton: {
  //       flex: 1,
  //       padding: '8px 12px',
  //       backgroundColor: '#e91e63',
  //       color: 'white',
  //       border: 'none',
  //       borderRadius: '4px',
  //       fontSize: '12px',
  //       fontWeight: '500',
  //       cursor: 'pointer',
  //       transition: 'background-color 0.2s ease'
  //     },
  //     selectButtonSelected: {
  //       backgroundColor: '#1976d2'
  //     },
  //     viewDetailsButton: {
  //       flex: 1,
  //       padding: '8px 12px',
  //       backgroundColor: 'transparent',
  //       color: '#666',
  //       border: '1px solid #ddd',
  //       borderRadius: '4px',
  //       fontSize: '12px',
  //       fontWeight: '500',
  //       cursor: 'pointer',
  //       transition: 'all 0.2s ease'
  //     },
  //     requestNewVenue: {
  //       fontSize: '14px',
  //       color: '#666'
  //     },
  //     requestLink: {
  //       color: '#e91e63',
  //       textDecoration: 'none',
  //       cursor: 'pointer'
  //     },
  //     rightPanel: {
  //       width: '350px',
  //       padding: '24px',
  //       backgroundColor: '#fafafa',
  //       borderLeft: '1px solid #e0e0e0',
  //       display: 'flex',
  //       flexDirection: 'column' as const
  //     },
  //     rightPanelTitle: {
  //       fontSize: '18px',
  //       fontWeight: 'bold',
  //       marginBottom: '24px',
  //       color: '#333'
  //     },
  //     selectedVenueCard: {
  //       backgroundColor: 'white',
  //       border: '1px solid #e0e0e0',
  //       borderRadius: '8px',
  //       overflow: 'hidden',
  //       marginBottom: '16px'
  //     },
  //     mapContainer: {
  //       width: '100%',
  //       height: '200px',
  //       border: '1px solid #e0e0e0',
  //       borderRadius: '8px',
  //       marginBottom: '16px',
  //       overflow: 'hidden'
  //     },
  //     emptyState: {
  //       flex: 1,
  //       display: 'flex',
  //       flexDirection: 'column' as const,
  //       alignItems: 'center',
  //       justifyContent: 'center',
  //       textAlign: 'center' as const,
  //       color: '#666'
  //     },
  //     emptyStateIcon: {
  //       fontSize: '48px',
  //       color: '#bdbdbd',
  //       marginBottom: '16px'
  //     },
  //     emptyStateTitle: {
  //       fontSize: '18px',
  //       marginBottom: '8px',
  //       color: '#666'
  //     },
  //     emptyStateText: {
  //       fontSize: '14px',
  //       color: '#999'
  //     },
  //     buttonsContainer: {
  //       display: 'flex',
  //       justifyContent: 'space-between',
  //       marginTop: '24px',
  //       gap: '16px'
  //     },
  //     button: {
  //       padding: '12px 24px',
  //       borderRadius: '4px',
  //       border: 'none',
  //       cursor: 'pointer',
  //       fontSize: '14px',
  //       fontWeight: '500',
  //       transition: 'background-color 0.2s ease'
  //     },
  //     backButtonStyle: {
  //       backgroundColor: 'white',
  //       border: '1px solid #ddd',
  //       color: '#666'
  //     },
  //     nextButton: {
  //       backgroundColor: '#e91e63',
  //       color: 'white'
  //     },
  //     nextButtonDisabled: {
  //       backgroundColor: '#f8bbd9',
  //       cursor: 'not-allowed'
  //     }
  //   };

  //   // Filtered venues before rendering
  //   const filteredVenues = venues.filter((venue) => {
  //     let matchesLocation = true;
  //     let matchesCapacity = true;

  //     // Location filter
  //     if (locationFilter) {
  //       matchesLocation =
  //         venue.location.toLowerCase().replace(/\s/g, '') === locationFilter;
  //     }

  //     // Capacity filter
  //     if (capacityFilter) {
  //       if (capacityFilter === 'small') {
  //         matchesCapacity = venue.capacity < 200;
  //       } else if (capacityFilter === 'medium') {
  //         matchesCapacity = venue.capacity >= 200 && venue.capacity <= 400;
  //       } else if (capacityFilter === 'large') {
  //         matchesCapacity = venue.capacity > 400;
  //       }
  //     }

  //     return matchesLocation && matchesCapacity;
  //   });

  //   return (
  //     <>
  //       <div style={styles.container}>
  //         {/* Left Panel */}
  //         <div style={styles.leftPanel}>
  //           {/* Header */}
  //           <div style={styles.header}>
  //             <button style={styles.backButton} onClick={handleBack}>
  //               ← 
  //             </button>
  //             <h1 style={styles.headerTitle}>Venue</h1>
  //           </div>

  //           {/* Title */}
  //           <h2 style={styles.title}>Select a venue</h2>

  //           {/* Filters */}
  //           <div style={styles.filtersContainer}>
  //             <select
  //               style={styles.select}
  //               value={locationFilter}
  //               onChange={handleLocationChange}
  //             >
  //               <option value="">Location</option>
  //               <option value="mountainview">Mountain View</option>
  //               <option value="coastal">Coastal</option>
  //               <option value="mountains">Mountains</option>
  //               <option value="laketahoe">Lake Tahoe</option>
  //               <option value="palmsprings">Palm Springs</option>
  //               <option value="downtown">Downtown</option>
  //             </select>

  //             <select
  //               style={styles.select}
  //               value={capacityFilter}
  //               onChange={handleCapacityChange}
  //             >
  //               <option value="">Capacity</option>
  //               <option value="small">Under 200</option>
  //               <option value="medium">200-400</option>
  //               <option value="large">Over 400</option>
  //             </select>
  //           </div>

  //           {/* Venue Cards */}
  //           <div style={styles.venuesGrid}>
  //             {filteredVenues.map((venue) => (
  //               <div
  //                 key={venue.id}
  //                 style={{
  //                   ...styles.venueCard,
  //                   ...(selectedVenue?.id === venue.id ? styles.venueCardSelected : {})
  //                 }}
  //                 onMouseEnter={(e) => {
  //                   if (selectedVenue?.id !== venue.id) {
  //                     (e.currentTarget as HTMLElement).style.boxShadow = styles.venueCardHover.boxShadow;
  //                   }
  //                 }}
  //                 onMouseLeave={(e) => {
  //                   if (selectedVenue?.id !== venue.id) {
  //                     (e.currentTarget as HTMLElement).style.boxShadow = '';
  //                   }
  //                 }}
  //               >
  //                 <img
  //                   src={venue.image[0]}
  //                   alt={venue.name}
  //                   style={styles.venueImage}
  //                 />
  //                 <div style={styles.venueContent}>
  //                   <div style={styles.venueName}>{venue.name}</div>
  //                   <div style={styles.venueDetails}>
  //                     Capacity: {venue.capacity}, Amenities: {venue.amenities.join(', ')}
  //                   </div>
                    
  //                   {/* Action Buttons */}
  //                   <div style={styles.venueButtons}>
  //                     <button
  //                       style={{
  //                         ...styles.selectButton,
  //                         ...(selectedVenue?.id === venue.id ? styles.selectButtonSelected : {})
  //                       }}
  //                       onClick={(e) => {
  //                         e.stopPropagation();
  //                         handleVenueSelect(venue);
  //                       }}
  //                       onMouseEnter={(e) => {
  //                         if (selectedVenue?.id !== venue.id) {
  //                           (e.currentTarget as HTMLElement).style.backgroundColor = '#d81b60';
  //                         }
  //                       }}
  //                       onMouseLeave={(e) => {
  //                         if (selectedVenue?.id !== venue.id) {
  //                           (e.currentTarget as HTMLElement).style.backgroundColor = '#e91e63';
  //                         } else {
  //                           (e.currentTarget as HTMLElement).style.backgroundColor = '#1976d2';
  //                         }
  //                       }}
  //                     >
  //                       {selectedVenue?.id === venue.id ? 'Selected' : 'Select'}
  //                     </button>
  //                     <button
  //                       style={styles.viewDetailsButton}
  //                       onClick={(e) => {
  //                         e.stopPropagation();
  //                         handleViewDetails(venue);
  //                       }}
  //                       onMouseEnter={(e) => {
  //                         (e.currentTarget as HTMLElement).style.backgroundColor = '#f5f5f5';
  //                         (e.currentTarget as HTMLElement).style.borderColor = '#999';
  //                       }}
  //                       onMouseLeave={(e) => {
  //                         (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
  //                         (e.currentTarget as HTMLElement).style.borderColor = '#ddd';
  //                       }}
  //                     >
  //                       View Details
  //                     </button>
  //                   </div>
  //                 </div>
  //               </div>
  //             ))}
  //           </div>

  //           {/* Request New Venue */}
  //           <div style={styles.requestNewVenue}>
  //             Can't find what you're looking for?{' '}
  //             <a
  //               href="#"
  //               style={styles.requestLink}
  //               onClick={(e) => {
  //                 e.preventDefault();
  //                 handleRequestNewVenue();
  //               }}
  //             >
  //               Request New Venue
  //             </a>
  //           </div>
  //           <div style={styles.requestNewVenue}>
  //             Find any issue with the resort?{' '}
  //             <a
  //               href="#"
  //               style={styles.requestLink}
  //               onClick={(e) => {
  //                 e.preventDefault();
  //                 handleRequestNewVenue();
  //               }}
  //             >
  //               Report the Resort
  //             </a>
  //           </div>
  //         </div>

  //         {/* Right Panel */}
  //         <div style={styles.rightPanel}>
  //           <h3 style={styles.rightPanelTitle}>Selected Venue</h3>

  //           {selectedVenue ? (
  //             <div style={{ flex: 1 }}>
  //               <div style={styles.selectedVenueCard}>
  //                 <img
  //                   src={selectedVenue.image[0]}
  //                   alt={selectedVenue.name}
  //                   style={styles.venueImage}
  //                 />
  //                 <div style={styles.venueContent}>
  //                   <div style={styles.venueName}>{selectedVenue.name}</div>
  //                   <div style={styles.venueDetails}>
  //                     <div>Capacity: {selectedVenue.capacity}</div>
  //                     <div>Amenities: {selectedVenue.amenities.join(', ')}</div>
  //                     <div>Location: {selectedVenue.location}</div>
  //                   </div>
  //                 </div>
  //               </div>
                
  //               {/* Google Maps */}
  //               {/* <div style={styles.mapContainer}>
  //                 <div
  //                   id="google-map"
  //                   style={{ width: '100%', height: '100%' }}
  //                 ></div>
  //               </div> */}
  //             </div>
  //           ) : (
  //             <div style={styles.emptyState}>
  //               <div style={styles.emptyStateIcon}>📍</div>
  //               <div style={styles.emptyStateTitle}>No venue selected</div>
  //               <div style={styles.emptyStateText}>
  //                 Please select a venue from the list to see the details.
  //               </div>
  //             </div>
  //           )}

  //           {/* Bottom Buttons */}
  //           <div style={styles.buttonsContainer}>
  //             <button
  //               style={{
  //                 ...styles.button,
  //                 ...styles.backButtonStyle
  //               }}
  //               onClick={handleBack}
  //             >
  //               Back
  //             </button>
  //             <button
  //               style={{
  //                 ...styles.button,
  //                 ...(selectedVenue ? styles.nextButton : styles.nextButtonDisabled)
  //               }}
  //               onClick={handleNext}
  //               disabled={!selectedVenue}
  //             >
  //               Next
  //             </button>
  //           </div>
  //         </div>
  //       </div>

  //       {/* Modal for Venue Details */}
  //       {modalVenue && (
  //         <div
  //           style={{
  //             position: "fixed",
  //             top: 0,
  //             left: 0,
  //             width: "100%",
  //             height: "100%",
  //             backgroundColor: "rgba(0,0,0,0.6)",
  //             display: "flex",
  //             justifyContent: "center",
  //             alignItems: "center",
  //             zIndex: 9999
  //           }}
  //         >
  //           <div
  //             style={{
  //               background: "white",
  //               borderRadius: "8px",
  //               padding: "20px",
  //               maxWidth: "800px",
  //               width: "90%",
  //               position: "relative"
  //             }}
  //           >
  //             {/* Close Button */}
  //             <button
  //               onClick={() => {
  //                 setModalVenue(null);
  //                 setCurrentImageIndex(0);
  //               }}
  //               style={{
  //                 position: "absolute",
  //                 top: "10px",
  //                 right: "10px",
  //                 background: "transparent",
  //                 border: "none",
  //                 fontSize: "18px",
  //                 cursor: "pointer"
  //               }}
  //             >
  //               ✖
  //             </button>

  //             <h2>{modalVenue.name}</h2>

  //             {/* Image slider */}
  //             <div style={{ position: "relative", height: "300px" }}>
  //               <img
  //                 src={modalVenue.image[currentImageIndex]}
  //                 alt={modalVenue.name}
  //                 style={{
  //                   width: "100%",
  //                   height: "100%",
  //                   objectFit: "cover",
  //                   borderRadius: "8px"
  //                 }}
  //               />

  //               {/* Left arrow */}
  //               <button
  //                 onClick={() =>
  //                   setCurrentImageIndex((prev) =>
  //                     prev === 0 ? modalVenue.image.length - 1 : prev - 1
  //                   )
  //                 }
  //                 style={{
  //                   position: "absolute",
  //                   top: "50%",
  //                   left: "10px",
  //                   transform: "translateY(-50%)",
  //                   background: "rgba(0,0,0,0.5)",
  //                   color: "white",
  //                   border: "none",
  //                   borderRadius: "50%",
  //                   width: "35px",
  //                   height: "35px",
  //                   cursor: "pointer"
  //                 }}
  //               >
  //                 ‹
  //               </button>

  //               {/* Right arrow */}
  //               <button
  //                 onClick={() =>
  //                   setCurrentImageIndex((prev) =>
  //                     prev === modalVenue.image.length - 1 ? 0 : prev + 1
  //                   )
  //                 }
  //                 style={{
  //                   position: "absolute",
  //                   top: "50%",
  //                   right: "10px",
  //                   transform: "translateY(-50%)",
  //                   background: "rgba(0,0,0,0.5)",
  //                   color: "white",
  //                   border: "none",
  //                   borderRadius: "50%",
  //                   width: "35px",
  //                   height: "35px",
  //                   cursor: "pointer"
  //                 }}
  //               >
  //                 ›
  //               </button>
  //             </div>

  //             {/* Venue info */}
  //             <p style={{ marginTop: "10px" }}>
  //               Capacity: {modalVenue.capacity}
  //               <br />
  //               Amenities: {modalVenue.amenities.join(", ")}
  //               <br />
  //               Location: {modalVenue.location}
  //             </p>

  //             <button
  //               style={{
  //                 marginTop: "15px",
  //                 padding: "10px 20px",
  //                 backgroundColor: "#e91e63",
  //                 color: "white",
  //                 border: "none",
  //                 borderRadius: "4px",
  //                 cursor: "pointer"
  //               }}
  //               onClick={() => {
  //                 setSelectedVenue(modalVenue);
  //                 setModalVenue(null);
  //                 setCurrentImageIndex(0);
  //               }}
  //             >
  //               Select this Venue
  //             </button>
  //           </div>
  //         </div>
  //       )}
  //     </>
  //   );
  // };

  // export default VenueSelector;

  "use client";
import React, { useEffect, useState } from "react";
import { withAuth } from '../../components/withAuth';


interface Resort {
  _id: string;
  resort_id: string;
  resort_name: string;
  resort_description: string;
  location: {
    address_line_1: string;
    address_line_2: string;
    city: string;
    state: string;
    country: string;
    postal_code: string;
    latitude: number;
    longitude: number;
  };
  contact_details: {
    primary_phone: string;
    secondary_phone?: string;
    email: string;
    website?: string;
  };
  amenities: string[];
  images: {
    main_image: string;
    gallery_images: string[];
    room_images: string[];
    facility_images: string[];
  };
  capacity_info: {
    total_rooms: number;
    total_occupancy: number;
    room_type_breakdown: {
      standard: number;
      deluxe: number;
      suite: number;
      premium: number;
    };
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
    decoration_allowed: boolean;
    outside_catering_allowed: boolean;
    dj_music_allowed: boolean;
    fireworks_allowed: boolean;
    max_guest_capacity: number;
    event_spaces: {
      space_name: string;
      space_type: string;
      capacity: number;
      indoor_outdoor: string;
      image?: string;
    }[];
  };
}

const ResortSelector: React.FC = () => {
  const [resorts, setResorts] = useState<Resort[]>([]);
  const [selectedResort, setSelectedResort] = useState<Resort | null>(null);
  const [modalResort, setModalResort] = useState<Resort | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Fetch resorts from backend
  useEffect(() => {
    const fetchResorts = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/resort");
        const data = await res.json();
        setResorts(data);
      } catch (error) {
        console.error("Error fetching resorts:", error);
      }
    };
    fetchResorts();
  }, []);

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#f5f5f5",marginLeft: "var(--drawer-width, 240px)",  transition: "margin-left 0.3s ease-in-out" }}>
      {/* Left Panel */}
      <div style={{ flex: 1, padding: "24px", backgroundColor: "white" }}>
        <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "24px" }}>
          Select a Resort
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "16px" }}>
          {resorts.map((resort) => (
            <div
              key={resort._id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                overflow: "hidden",
                backgroundColor: "white",
              }}
            >
              <img
                src={resort.images?.main_image}
                alt={resort.resort_name}
                style={{ width: "100%", height: "150px", objectFit: "cover" }}
              />
              <div style={{ padding: "12px" }}>
                <h3 style={{ fontSize: "16px", fontWeight: "bold" }}>{resort.resort_name}</h3>
                <p style={{ fontSize: "14px", color: "#666" }}>
                  Capacity: {resort.capacity_info?.total_occupancy} <br />
                  Amenities: {resort.amenities?.slice(0, 3).join(", ")}...
                </p>

                <div style={{ display: "flex", gap: "8px" }}>
                  <button
                    style={{
                      flex: 1,
                      padding: "8px",
                      backgroundColor:
                        selectedResort?._id === resort._id ? "#1976d2" : "#e91e63",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                    onClick={() => setSelectedResort(resort)}
                  >
                    {selectedResort?._id === resort._id ? "Selected" : "Select"}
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
          ))}
        </div>
      </div>

      {/* Right Panel */}
      <div
        style={{
          width: "350px",
          padding: "24px",
          backgroundColor: "#fafafa",
          borderLeft: "1px solid #e0e0e0",
        }}
      >
        <h3 style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "16px" }}>
          Selected Resort
        </h3>
        {selectedResort ? (
          <div>
            <img
              src={selectedResort.images?.main_image}
              alt={selectedResort.resort_name}
              style={{ width: "100%", height: "150px", borderRadius: "8px", objectFit: "cover" }}
            />
            <h4 style={{fontSize: "20px", fontWeight: "bold", marginTop: "10px" }}>{selectedResort.resort_name}</h4>
            {/* <p>{selectedResort.resort_description}</p> */}
          </div>
        ) : (
          <p>No resort selected</p>
        )}
      </div>

      {/* Modal for Resort Details */}
      {modalResort && (
  <div
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "rgba(0,0,0,0.6)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 1000,
      padding: "20px",
    }}
  >
    <div
      style={{
        background: "#fff",
        borderRadius: "16px",
        padding: "24px",
        width: "100%",
        maxWidth: "950px",
        maxHeight: "90%",
        overflowY: "auto",
        boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
        position: "relative",
      }}
    >
      {/* Close Button */}
      <button
        onClick={() => setModalResort(null)}
        style={{
          position: "absolute",
          top: "16px",
          right: "16px",
          border: "none",
          background: "#f5f5f5",
          borderRadius: "50%",
          width: "32px",
          height: "32px",
          cursor: "pointer",
          fontSize: "18px",
          fontWeight: "bold",
          lineHeight: "32px",
          textAlign: "center",
        }}
      >
        ✖
      </button>

      {/* Resort Header */}
      <h2 style={{ fontSize: "26px", fontWeight: "bold", marginBottom: "8px" }}>
        {modalResort.resort_name}
      </h2>
      <p style={{ fontSize: "15px", color: "#555", marginBottom: "20px" }}>
        {modalResort.resort_description}
      </p>

      {/* Image Slider */}
      <div style={{ position: "relative", marginBottom: "28px" }}>
        <img
          src={modalResort.images?.gallery_images[currentImageIndex]}
          alt="Gallery"
          style={{
            width: "100%",
            borderRadius: "12px",
            height: "380px",
            objectFit: "cover",
          }}
        />
        <button
          onClick={() =>
            setCurrentImageIndex((prev) =>
              prev === 0 ? modalResort.images.gallery_images.length - 1 : prev - 1
            )
          }
          style={{
            position: "absolute",
            top: "50%",
            left: "15px",
            transform: "translateY(-50%)",
            background: "rgba(0,0,0,0.6)",
            color: "white",
            border: "none",
            borderRadius: "50%",
            width: "40px",
            height: "40px",
            cursor: "pointer",
            fontSize: "20px",
          }}
        >
          ‹
        </button>
        <button
          onClick={() =>
            setCurrentImageIndex((prev) =>
              prev === modalResort.images.gallery_images.length - 1 ? 0 : prev + 1
            )
          }
          style={{
            position: "absolute",
            top: "50%",
            right: "15px",
            transform: "translateY(-50%)",
            background: "rgba(0,0,0,0.6)",
            color: "white",
            border: "none",
            borderRadius: "50%",
            width: "40px",
            height: "40px",
            cursor: "pointer",
            fontSize: "20px",
          }}
        >
          ›
        </button>
      </div>

      {/* Resort Info */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
        {/* Location */}
        <div
          style={{
            background: "#fafafa",
            borderRadius: "12px",
            padding: "16px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
          }}
        >
          <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px" }}>
            📍 Location
          </h3>
          <p style={{ fontSize: "14px", color: "#444", lineHeight: "1.6" }}>
            {modalResort.location.address_line_1}, {modalResort.location.city},{" "}
            {modalResort.location.state}, {modalResort.location.country}
          </p>
          <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px",marginTop: "10px" }}>
            📍 Amenities
          </h3>
          <p style={{ fontSize: "14px", color: "#444", lineHeight: "1.6" }}>
            {modalResort.amenities?.join(", ")}
          </p>
        </div>

        {/* Policies */}
        <div
          style={{
            background: "#fafafa",
            borderRadius: "12px",
            padding: "16px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
          }}
        >
          <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px" }}>
            📝 Policies
          </h3>
          <ul style={{ fontSize: "14px", color: "#444", paddingLeft: "20px", lineHeight: "1.6" }}>
            <li>Check-in: {modalResort.policies.check_in_time}</li>
            <li>Check-out: {modalResort.policies.check_out_time}</li>
            <li>Cancellation: {modalResort.policies.cancellation_policy}</li>
            <li>Pets: {modalResort.policies.pet_policy}</li>
            <li>Smoking: {modalResort.policies.smoking_policy}</li>
            <li>Guest Policy: {modalResort.policies.guest_policy}</li>
          </ul>
        </div>
      </div>

      {/* Facilities */}
      <div
        style={{
          marginTop: "24px",
          background: "#fafafa",
          borderRadius: "12px",
          padding: "16px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
        }}
      >
        <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px" }}>
          🏢 Facilities
        </h3>
        <ul style={{ fontSize: "14px", color: "#444", paddingLeft: "20px", lineHeight: "1.6" }}>
          {modalResort.facilities.event_spaces.map((space, idx) => (
            <li key={idx}>
              <strong>{space.space_name}</strong> - {space.capacity} people ({space.indoor_outdoor})
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
)}

    </div>
  );
};

export default withAuth(ResortSelector);
