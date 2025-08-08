"use client"
import React, { useState } from 'react';

interface Venue {
  id: number;
  name: string;
  capacity: number;
  amenities: string[];
  location: string;
  image: string;
  type: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

const VenueSelector: React.FC = () => {
  const [selectedVenue, setSelectedVenue] = useState<Venue | null>(null);
  const [locationFilter, setLocationFilter] = useState<string>('');
  const [capacityFilter, setCapacityFilter] = useState<string>('');
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [marker, setMarker] = useState<google.maps.Marker | null>(null);

  // Initialize Google Maps
  React.useEffect(() => {
    const initializeMap = () => {
      if (typeof google === 'undefined') {
        // Load Google Maps API if not already loaded
        const script = document.createElement('script');
        script.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&libraries=places`;
        script.async = true;
        script.defer = true;
        script.onload = () => {
          createMap();
        };
        document.head.appendChild(script);
      } else {
        createMap();
      }
    };

    const createMap = () => {
      const mapElement = document.getElementById('google-map');
      if (mapElement && !map) {
        const newMap = new google.maps.Map(mapElement, {
          center: { lat: 37.7749, lng: -122.4194 }, // San Francisco default
          zoom: 10,
          styles: [
            {
              featureType: 'all',
              elementType: 'geometry',
              stylers: [{ color: '#f5f5f5' }]
            },
            {
              featureType: 'water',
              elementType: 'geometry',
              stylers: [{ color: '#e9e9e9' }]
            },
            {
              featureType: 'water',
              elementType: 'labels.text.fill',
              stylers: [{ color: '#9e9e9e' }]
            }
          ]
        });
        setMap(newMap);
      }
    };

    initializeMap();
  }, [map]);

  // Update map when venue is selected
  React.useEffect(() => {
    if (map && selectedVenue) {
      // Remove existing marker
      if (marker) {
        marker.setMap(null);
      }

      // Add new marker
      const newMarker = new google.maps.Marker({
        position: selectedVenue.coordinates,
        map: map,
        title: selectedVenue.name,
        animation: google.maps.Animation.DROP
      });

      // Center map on venue
      map.setCenter(selectedVenue.coordinates);
      map.setZoom(14);

      setMarker(newMarker);
    }
  }, [map, selectedVenue, marker]);  const venues: Venue[] = [
    {
      id: 1,
      name: "The Grand Resort",
      capacity: 500,
      amenities: ["Pool", "Spa"],
      location: "Mountain View",
      image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400&h=240&fit=crop",
      type: "resort",
      coordinates: { lat: 37.4419, lng: -122.1430 }
    },
    {
      id: 2,
      name: "Ocean View Retreat",
      capacity: 150,
      amenities: ["Beach Access", "Restaurant"],
      location: "Coastal",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=240&fit=crop",
      type: "retreat",
      coordinates: { lat: 36.9741, lng: -122.0308 }
    },
    {
      id: 3,
      name: "Mountain Lodge",
      capacity: 300,
      amenities: ["Hiking Trails", "Fire Pit"],
      location: "Mountains",
      image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=240&fit=crop",
      type: "lodge",
      coordinates: { lat: 37.8651, lng: -119.5383 }
    },
    {
      id: 4,
      name: "Lakeside Villa",
      capacity: 200,
      amenities: ["Lake View", "Dock"],
      location: "Lake Tahoe",
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=240&fit=crop",
      type: "villa",
      coordinates: { lat: 39.0968, lng: -120.0324 }
    },
    {
      id: 5,
      name: "Desert Oasis",
      capacity: 100,
      amenities: ["Pool", "Spa", "Desert Tours"],
      location: "Palm Springs",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=240&fit=crop",
      type: "resort",
      coordinates: { lat: 33.8303, lng: -116.5453 }
    },
    {
      id: 6,
      name: "Urban Rooftop",
      capacity: 75,
      amenities: ["City View", "Bar"],
      location: "Downtown",
      image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=240&fit=crop",
      type: "rooftop",
      coordinates: { lat: 37.7749, lng: -122.4194 }
    }
  ];

  const handleLocationChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setLocationFilter(event.target.value);
  };

  const handleCapacityChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setCapacityFilter(event.target.value);
  };

  const handleVenueSelect = (venue: Venue) => {
    setSelectedVenue(venue);
  };

  const handleBack = () => {
    console.log('Back button clicked');
  };

  const handleNext = () => {
    if (selectedVenue) {
      console.log('Selected venue:', selectedVenue);
    }
  };

  const handleRequestNewVenue = () => {
    console.log('Request new venue clicked');
  };

  const styles = {
    container: {
      display: 'flex',
      minHeight: '100vh',
      backgroundColor: '#f5f5f5',
      fontFamily: 'Arial, sans-serif'
    },
    leftPanel: {
      flex: 1,
      padding: '24px',
      backgroundColor: 'white'
    },
    header: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: '24px'
    },
    backButton: {
      backgroundColor: 'transparent',
      border: 'none',
      cursor: 'pointer',
      padding: '8px',
      borderRadius: '4px',
      marginRight: '8px',
      fontSize: '18px'
    },
    title: {
      fontSize: '24px',
      marginBottom: '24px',
      fontWeight: 'bold',
      color: '#333'
    },
    headerTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      color: '#333',
      margin: 0
    },
    filtersContainer: {
      display: 'flex',
      gap: '16px',
      marginBottom: '24px'
    },
    select: {
      padding: '8px 12px',
      border: '1px solid #ddd',
      borderRadius: '4px',
      fontSize: '14px',
      minWidth: '120px',
      backgroundColor: 'white'
    },
    venuesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '16px',
      marginBottom: '24px'
    },
    venueCard: {
      border: '1px solid #e0e0e0',
      borderRadius: '8px',
      overflow: 'hidden',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      backgroundColor: 'white',
      maxWidth: '100%'
    },
    venueCardSelected: {
      border: '2px solid #1976d2',
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
    },
    venueCardHover: {
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    },
    venueImage: {
      width: '100%',
      height: '120px',
      objectFit: 'cover'
    },
    venueContent: {
      padding: '16px'
    },
    venueName: {
      fontSize: '16px',
      fontWeight: 'bold',
      marginBottom: '8px',
      color: '#333'
    },
    venueDetails: {
      fontSize: '14px',
      color: '#666',
      lineHeight: '1.4'
    },
    requestNewVenue: {
      fontSize: '14px',
      color: '#666'
    },
    requestLink: {
      color: '#e91e63',
      textDecoration: 'none',
      cursor: 'pointer'
    },
    rightPanel: {
      width: '350px',
      padding: '24px',
      backgroundColor: '#fafafa',
      borderLeft: '1px solid #e0e0e0',
      display: 'flex',
      flexDirection: 'column' as const
    },
    rightPanelTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '24px',
      color: '#333'
    },
    selectedVenueCard: {
      backgroundColor: 'white',
      border: '1px solid #e0e0e0',
      borderRadius: '8px',
      overflow: 'hidden',
      marginBottom: '16px'
    },
    mapContainer: {
      width: '100%',
      height: '200px',
      border: '1px solid #e0e0e0',
      borderRadius: '8px',
      marginBottom: '16px',
      overflow: 'hidden'
    },
    emptyState: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column' as const,
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center' as const,
      color: '#666'
    },
    emptyStateIcon: {
      fontSize: '48px',
      color: '#bdbdbd',
      marginBottom: '16px'
    },
    emptyStateTitle: {
      fontSize: '18px',
      marginBottom: '8px',
      color: '#666'
    },
    emptyStateText: {
      fontSize: '14px',
      color: '#999'
    },
    buttonsContainer: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: '24px',
      gap: '16px'
    },
    button: {
      padding: '12px 24px',
      borderRadius: '4px',
      border: 'none',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '500',
      transition: 'background-color 0.2s ease'
    },
    backButtonStyle: {
      backgroundColor: 'white',
      border: '1px solid #ddd',
      color: '#666'
    },
    nextButton: {
      backgroundColor: '#e91e63',
      color: 'white'
    },
    nextButtonDisabled: {
      backgroundColor: '#f8bbd9',
      cursor: 'not-allowed'
    }
  };

  return (
    <div style={styles.container}>
      {/* Left Panel */}
      <div style={styles.leftPanel}>
        {/* Header */}
        <div style={styles.header}>
          <button style={styles.backButton} onClick={handleBack}>
            ← 
          </button>
          <h1 style={styles.headerTitle}>Venue</h1>
        </div>

        {/* Title */}
        <h2 style={styles.title}>Select a venue</h2>

        {/* Filters */}
        <div style={styles.filtersContainer}>
          <select
            style={styles.select}
            value={locationFilter}
            onChange={handleLocationChange}
          >
            <option value="">Location</option>
            <option value="mountain">Mountain View</option>
            <option value="coastal">Coastal</option>
            <option value="mountains">Mountains</option>
          </select>

          <select
            style={styles.select}
            value={capacityFilter}
            onChange={handleCapacityChange}
          >
            <option value="">Capacity</option>
            <option value="small">Under 200</option>
            <option value="medium">200-400</option>
            <option value="large">Over 400</option>
          </select>
        </div>

        {/* Venue Cards */}
        <div style={styles.venuesGrid}>
          {venues.map((venue) => (
            <div
              key={venue.id}
              style={{
                ...styles.venueCard,
                ...(selectedVenue?.id === venue.id ? styles.venueCardSelected : {})
              }}
              onClick={() => handleVenueSelect(venue)}
              onMouseEnter={(e) => {
                if (selectedVenue?.id !== venue.id) {
                  (e.currentTarget as HTMLElement).style.boxShadow = styles.venueCardHover.boxShadow;
                }
              }}
              onMouseLeave={(e) => {
                if (selectedVenue?.id !== venue.id) {
                  (e.currentTarget as HTMLElement).style.boxShadow = '';
                }
              }}
            >
              <img
                src={venue.image}
                alt={venue.name}
                style={styles.venueImage}
              />
              <div style={styles.venueContent}>
                <div style={styles.venueName}>{venue.name}</div>
                <div style={styles.venueDetails}>
                  Capacity: {venue.capacity}, Amenities: {venue.amenities.join(', ')}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Request New Venue */}
        <div style={styles.requestNewVenue}>
          Can't find what you're looking for?{' '}
          <a
            href="#"
            style={styles.requestLink}
            onClick={(e) => {
              e.preventDefault();
              handleRequestNewVenue();
            }}
          >
            Request New Venue
          </a>
        </div>
      </div>

      {/* Right Panel */}
      <div style={styles.rightPanel}>
        <h3 style={styles.rightPanelTitle}>Selected Venue</h3>

        {selectedVenue ? (
          <div style={{ flex: 1 }}>
            <div style={styles.selectedVenueCard}>
              <img
                src={selectedVenue.image}
                alt={selectedVenue.name}
                style={styles.venueImage}
              />
              <div style={styles.venueContent}>
                <div style={styles.venueName}>{selectedVenue.name}</div>
                <div style={styles.venueDetails}>
                  <div>Capacity: {selectedVenue.capacity}</div>
                  <div>Amenities: {selectedVenue.amenities.join(', ')}</div>
                  <div>Location: {selectedVenue.location}</div>
                </div>
              </div>
            </div>
            
            {/* Google Maps */}
            <div style={styles.mapContainer}>
              <div
                id="google-map"
                style={{ width: '100%', height: '100%' }}
              ></div>
            </div>
          </div>
        ) : (
          <div style={styles.emptyState}>
            <div style={styles.emptyStateIcon}>📍</div>
            <div style={styles.emptyStateTitle}>No venue selected</div>
            <div style={styles.emptyStateText}>
              Please select a venue from the list to see the details.
            </div>
          </div>
        )}

        {/* Bottom Buttons */}
        <div style={styles.buttonsContainer}>
          <button
            style={{
              ...styles.button,
              ...styles.backButtonStyle
            }}
            onClick={handleBack}
          >
            Back
          </button>
          <button
            style={{
              ...styles.button,
              ...(selectedVenue ? styles.nextButton : styles.nextButtonDisabled)
            }}
            onClick={handleNext}
            disabled={!selectedVenue}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default VenueSelector;