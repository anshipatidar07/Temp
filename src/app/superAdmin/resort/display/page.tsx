"use client";
import React, { useEffect, useState } from "react";
import { withAuth } from '../../../../components/withAuth'; // Adjust path as needed
import { useSession } from 'next-auth/react';
import { useRouter } from "next/navigation";
import { useSelector } from 'react-redux';
import { RootState } from '../../../../lib/store'; // Adjust path as needed

// Use the same Resort interface from your ResortSelector
interface Resort {
  id: string; 
  resort_id: string;
  resort_name: string;
  location: {
    city: string;
    country: string;
  };
  images: {
    main_image: string;
  };
  // ... other fields you might want to display
}

const AllResortsPage: React.FC = () => {
  const [resorts, setResorts] = useState<Resort[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const { data: session } = useSession();
  const router = useRouter();
  
  // Your Express server URL
  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  useEffect(() => {
    const fetchResorts = async () => {
      if (!session?.accessToken) {
        setIsLoading(false);
        return;
      }
      
      setIsLoading(true);
      try {
        const authHeaders = {
            'Content-Type': 'application/json',
            // 'Authorization': `Bearer ${session.accessToken}`, // Uncomment if your route is protected
        };

        const response = await fetch(`${API_URL}/api/resort`, { headers: authHeaders });

        if (!response.ok) {
            throw new Error("Failed to fetch resorts");
        }

        const allResorts = await response.json();
        setResorts(Array.isArray(allResorts) ? allResorts : []);

      } catch (error) {
        console.error("Error fetching data:", error);
        setResorts([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchResorts();
  }, [session, API_URL]);

  const handleResortClick = (resortId: string) => {
    router.push(`display/${resortId}`);
  };

  if (isLoading) {
    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', marginLeft: "var(--drawer-width, 240px)" }}>
            <p style={{ fontSize: '18px', color: '#555' }}>Loading Resorts...</p>
            {/* You can add a CircularProgress component here */}
        </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f5f5f5", marginLeft: "var(--drawer-width, 240px)", padding: "24px" }}>
      <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "24px", color: '#333' }}>
        All Resorts
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "24px" }}>
        {resorts.map((resort) => (
          <div 
            key={resort.id} 
            style={{ 
              border: "1px solid #ddd", 
              borderRadius: "12px", 
              overflow: "hidden", 
              backgroundColor: "white", 
              boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
              cursor: 'pointer',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            }}
            onClick={() => handleResortClick(resort.id)}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.1)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'none';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.05)';
            }}
          >
            {/* Use the full URL from the DB */}
            <img 
              src={resort.images?.main_image} 
              alt={resort.resort_name} 
              style={{ width: "100%", height: "200px", objectFit: "cover", background: '#eee' }} 
            />
            <div style={{ padding: "16px" }}>
              <h3 style={{ fontSize: "18px", fontWeight: "bold", color: '#111' }}>{resort.resort_name}</h3>
              <p style={{ fontSize: "14px", color: "#666", marginTop: '4px' }}>
                {resort.location?.city}, {resort.location?.country}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default withAuth(AllResortsPage);