// "use client";
// import React, { useEffect, useState } from "react";
// import { withAuth } from '../../../../components/withAuth'; // Adjust path as needed
// import { useSession } from 'next-auth/react';
// import { useRouter } from "next/navigation";
// import { useSelector } from 'react-redux';
// import { RootState } from '../../../../lib/store'; // Adjust path as needed

// // Use the same Resort interface from your ResortSelector
// interface Resort {
//   id: string; 
//   resort_name: string;
//   location: {
//     city: string;
//     country: string;
//   };
//   images: {
//     main_image: string;
//   };
//   // ... other fields you might want to display
// }

// const AllResortsPage: React.FC = () => {
//   const [resorts, setResorts] = useState<Resort[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
  
//   const { data: session } = useSession();
//   const router = useRouter();
  
//   // Your Express server URL
//   const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

//   useEffect(() => {
//     const fetchResorts = async () => {
//       if (!session?.accessToken) {
//         setIsLoading(false);
//         return;
//       }
      
//       setIsLoading(true);
//       try {
//         const authHeaders = {
//             'Content-Type': 'application/json',
//             // 'Authorization': `Bearer ${session.accessToken}`, // Uncomment if your route is protected
//         };

//         const response = await fetch(`${API_URL}/api/resort`, { headers: authHeaders });

//         if (!response.ok) {
//             throw new Error("Failed to fetch resorts");
//         }

//         const allResorts = await response.json();
//         setResorts(Array.isArray(allResorts) ? allResorts : []);

//       } catch (error) {
//         console.error("Error fetching data:", error);
//         setResorts([]);
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchResorts();
//   }, [session, API_URL]);

//   const handleResortClick = (resortId: string) => {
//     router.push(`display/${resortId}`);
//   };

//   if (isLoading) {
//     return (
//         <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
//             <p style={{ fontSize: '18px', color: '#555' }}>Loading Resorts...</p>
//             {/* You can add a CircularProgress component here */}
//         </div>
//     );
//   }

//   return (
//     <div style={{ minHeight: "100vh", backgroundColor: "#f5f5f5", padding: "24px" }}>
//       <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "24px", color: '#333' }}>
//         All Resorts
//       </h2>
//       <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "24px" }}>
//         {resorts.map((resort) => (
//           <div 
//             key={resort.id} 
//             style={{ 
//               border: "1px solid #ddd", 
//               borderRadius: "12px", 
//               overflow: "hidden", 
//               backgroundColor: "white", 
//               boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
//               cursor: 'pointer',
//               transition: 'transform 0.2s ease, box-shadow 0.2s ease',
//             }}
//             onClick={() => handleResortClick(resort.id)}
//             onMouseOver={(e) => {
//               e.currentTarget.style.transform = 'translateY(-5px)';
//               e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.1)';
//             }}
//             onMouseOut={(e) => {
//               e.currentTarget.style.transform = 'none';
//               e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.05)';
//             }}
//           >
//             {/* Use the full URL from the DB */}
//             <img 
//               src={resort.images?.main_image} 
//               alt={resort.resort_name} 
//               style={{ width: "100%", height: "200px", objectFit: "cover", background: '#eee' }} 
//             />
//             <div style={{ padding: "16px" }}>
//               <h3 style={{ fontSize: "18px", fontWeight: "bold", color: '#111' }}>{resort.resort_name}</h3>
//               <p style={{ fontSize: "14px", color: "#666", marginTop: '4px' }}>
//                 {resort.location?.city}, {resort.location?.country}
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default withAuth(AllResortsPage);

"use client";
import React, { useEffect, useState } from "react";
import { withAuth } from "@/components/withAuth";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Edit as EditIcon, Delete as DeleteIcon, Visibility as ViewIcon } from "@mui/icons-material";
import { Button, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions } from "@mui/material";

interface Resort {
  id: string;
  resort_name: string;
  location?: {
    address?: string;
    city?: string;
    state?: string;
    country?: string;
    zipcode?: string;
  };
  images?: {
    main_image?: string;
    gallery_images?: string[];
  };
}

const AllResortsPage: React.FC = () => {
  const [resorts, setResorts] = useState<Resort[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [resortToDelete, setResortToDelete] = useState<Resort | null>(null);
  const [deleting, setDeleting] = useState(false);
  const { data: session } = useSession();
  const router = useRouter();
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
        };
        const response = await fetch(`${API_URL}/api/resort`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.accessToken}`,
          }, 
        });
        if (!response.ok) throw new Error("Failed to fetch resorts");
        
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

  const handleViewResort = (e: React.MouseEvent, resortId: string) => {
    e.stopPropagation();
    router.push(`display/${resortId}`);
  };

  const handleEditResort = (e: React.MouseEvent, resortId: string) => {
    e.stopPropagation();
    router.push(`display/${resortId}/edit`);
  };

  const handleDeleteClick = (e: React.MouseEvent, resort: Resort) => {
    e.stopPropagation();
    setResortToDelete(resort);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!resortToDelete || !session?.accessToken) return;
    setDeleting(true);
    try {
      const res = await fetch(`${API_URL}/api/resort/delete/${resortToDelete.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${session.accessToken}` },
      });
      if (res.ok) {
        setResorts((prev) => prev.filter((r) => r.id !== resortToDelete.id));
        setDeleteDialogOpen(false);
        setResortToDelete(null);
      } else {
        const err = await res.json();
        alert(err.error || "Failed to delete resort");
      }
    } catch (err) {
      console.error("Error deleting resort:", err);
      alert("Failed to delete resort");
    } finally {
      setDeleting(false);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setResortToDelete(null);
  };

  const handleCreateResort = () => {
    router.push('/superAdmin/resort/create');
  };

  if (isLoading) {
    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
            <p style={{ fontSize: '18px', color: '#555' }}>Loading Resorts...</p>
        </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f5f5f5", padding: "24px" }}>
      <div style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center", 
        marginBottom: "24px" 
      }}>
        <h2 style={{ fontSize: "24px", fontWeight: "bold", color: '#333', margin: 0 }}>
          All Resorts
        </h2>
        <button
            onClick={handleCreateResort}
            style={{
                backgroundColor: '#007bff', 
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                transition: 'background-color 0.2s ease'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#0056b3'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#007bff'}
        >
            + Add New Resort
        </button>
      </div>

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
            <img
              src={resort.images?.main_image || "/placeholder-image.jpg"}
              alt={resort.resort_name}
              style={{ width: "100%", height: "200px", objectFit: "cover", background: "#eee" }}
              onError={(e) => { (e.target as HTMLImageElement).src = "/placeholder-image.jpg"; }}
            />
            <div style={{ padding: "16px" }}>
              <h3 style={{ fontSize: "18px", fontWeight: "bold", color: "#111" }}>{resort.resort_name}</h3>
              <p style={{ fontSize: "14px", color: "#666", marginTop: "4px" }}>
                {resort.location?.city}, {resort.location?.country}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "12px" }}>
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<ViewIcon />}
                  onClick={(e) => handleViewResort(e, resort.id)}
                  sx={{ textTransform: "none" }}
                >
                  View
                </Button>
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<EditIcon />}
                  onClick={(e) => handleEditResort(e, resort.id)}
                  sx={{ textTransform: "none" }}
                >
                  Edit
                </Button>
                <Button
                  size="small"
                  variant="outlined"
                  color="error"
                  startIcon={<DeleteIcon />}
                  onClick={(e) => handleDeleteClick(e, resort)}
                  sx={{ textTransform: "none" }}
                >
                  Delete
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={deleteDialogOpen} onClose={handleDeleteCancel}>
        <DialogTitle>Delete Resort</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete &quot;{resortToDelete?.resort_name}&quot;? This will also remove all rooms and data for this resort. This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteCancel} disabled={deleting}>Cancel</Button>
          <Button onClick={handleDeleteConfirm} color="error" variant="contained" disabled={deleting}>
            {deleting ? "Deleting..." : "Delete"}
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

// FIX 2: Separate the wrapper from the default export
// This helps Next.js identify the component correctly
const ProtectedAllResortsPage = withAuth(AllResortsPage);
export default ProtectedAllResortsPage;