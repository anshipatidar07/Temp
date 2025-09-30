// "use client";

// import React, { useEffect, useState } from "react";
// import { useParams, useRouter } from "next/navigation";
// import { withAuth } from '../../../components/withAuth';

// import { 
//   Calendar, 
//   Clock, 
//   Users, 
//   Bus, 
//   Car, 
//   Train, 
//   Plane,
//   MapPin,
//   ArrowLeft,
//   Edit,
//   Trash2
// } from 'lucide-react';
// import { useNavbar } from '../../../contexts/NavbarContext';

// const API_BASE_URL = "http://localhost:5000";

// interface Member {
//   _id: string;
//   first_name: string;
//   email: string;
//   last_name?: string;
// }

// interface TransportData {
//   _id: string;
//   eventId: string;
//   date: string;
//   transportId?: string;
//   transportMode: string;
//   title: string;
//   arrival: string;
//   destination: string;
//   notes?: string;
//   guests: Member[];
//   isDraft?: boolean;
//   createdAt?: string;
// }


// export default function TransportDetailsPage() {
//   const { id } = useParams();
//   const router = useRouter();
//   const { drawerOpen, isMobile } = useNavbar();
//   const [transport, setTransport] = useState<TransportData | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//     // 🔹 New state for delete confirmation popup
//   const [showDeletePopup, setShowDeletePopup] = useState(false);
//   const [deleting, setDeleting] = useState(false);

//   useEffect(() => {
//     const fetchTransport = async () => {
//       try {
//         setError(null);
//         console.log("Fetching transport with ID:", id);
//         console.log("API URL:", `${API_BASE_URL}/api/transport/single/${id}`);
        
//         const response = await fetch(`${API_BASE_URL}/api/transport/single/${id}`);
//         // console.log("list of members are: ",response);
        
//         if (!response.ok) {
//           if (response.status === 404) {
//             setError("Transport not found");
//           } else {
//             setError("Failed to fetch transport details");
//           }
//           return;
//         }
        
//         const data = await response.json();
//         console.log("Transport data received:", data);
//         setTransport(data);
//       } catch (err) {
//         console.error("Error fetching transport:", err);
//         setError("Network error. Please try again.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (id) fetchTransport();
//   }, [id]);

//   const getTransportIcon = (mode: string) => {
//     const iconClass = "w-6 h-6";
//     switch (mode) {
//       case 'bus': return <Bus className={iconClass} />;
//       case 'cab': return <Car className={iconClass} />;
//       case 'train': return <Train className={iconClass} />;
//       case 'flight': return <Plane className={iconClass} />;
//       default: return <Car className={iconClass} />;
//     }
//   };

//   const getTransportColor = (mode: string) => {
//     switch (mode) {
//       case 'bus': return 'bg-blue-100 text-blue-700 border-blue-200';
//       case 'cab': return 'bg-purple-100 text-purple-700 border-purple-200';
//       case 'train': return 'bg-green-100 text-green-700 border-green-200';
//       case 'flight': return 'bg-orange-100 text-orange-700 border-orange-200';
//       default: return 'bg-gray-100 text-gray-700 border-gray-200';
//     }
//   };

//   const formatDate = (dateString: string) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-US', { 
//       weekday: 'long', 
//       month: 'long', 
//       day: 'numeric',
//       year: 'numeric'
//     });
//   };

//   const formatTime = (timeString: string) => {
//     if (!timeString) return "";
    
//     if (/^\d{2}:\d{2}$/.test(timeString)) {
//       return timeString;
//     }
    
//     const date = new Date(timeString);
//     if (isNaN(date.getTime())) return timeString;
    
//     return date.toLocaleTimeString('en-US', {
//       hour: '2-digit',
//       minute: '2-digit',
//       hour12: true,
//     });
//   };

//    // 🔹 Delete handler
//   const handleDelete = async () => {
//     if (!id) return;
//     try {
//       setDeleting(true);
//       const response = await fetch(`${API_BASE_URL}/api/transport/delete/${id}`, {
//         method: "DELETE",
//       });

//       if (response.ok) {
//         alert("Transport deleted successfully.");
//         router.push("/transport/list");
//       } else {
//         alert("Failed to delete transport.");
//       }
//     } catch (err) {
//       console.error("Delete error:", err);
//       alert("Error deleting transport.");
//     } finally {
//       setDeleting(false);
//       setShowDeletePopup(false);
//     }
//   };

//   //-------------------------------LOADING PAGE ----------------------------------
//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="flex items-center space-x-3">
//           <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
//           <span className="text-gray-600 font-medium">Loading transport details...</span>
//         </div>
//       </div>
//     );
//   }

//   // ------------------------ ERROR PAGE----------------
//   if (error) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="mx-auto h-24 w-24 text-gray-400 mb-4">
//             <Bus className="w-full h-full" />
//           </div>
//           <h3 className="text-lg font-medium text-gray-900 mb-2">Error</h3>
//           <p className="text-gray-600 mb-6">{error}</p>
//           <button
//             onClick={() => router.back()}
//             className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2 mx-auto"
//           >
//             <ArrowLeft className="w-4 h-4" />
//             <span>Go Back</span>
//           </button>
//         </div>
//       </div>
//     );
//   }

//   if (!transport) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="mx-auto h-24 w-24 text-gray-400 mb-4">
//             <Bus className="w-full h-full" />
//           </div>
//           <h3 className="text-lg font-medium text-gray-900 mb-2">Transport not found</h3>
//           <p className="text-gray-600 mb-6">The transport you're looking for doesn't exist.</p>
//           <button
//             onClick={() => router.back()}
//             className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2 mx-auto"
//           >
//             <ArrowLeft className="w-4 h-4" />
//             <span>Go Back</span>
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 content-area">
//       {/* Header */}
//       <div className="bg-gray-50 ">
//         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="py-6">
//             <div className="flex items-center justify-between">
//               <button
//                 onClick={() => router.back()}
//                 className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors duration-200"
//               >
//                 <ArrowLeft className="w-5 h-5" />
//                 <span>Back to Transport List</span>
//               </button>
              
//               <div className="flex items-center space-x-3">
//                 <button    onClick={() => router.push(`/transport/${id}/edit`)} className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors duration-200">
//                   <Edit className="w-4 h-4" />
//                   <span>Edit</span>
//                 </button>
//                 <button onClick={() => setShowDeletePopup(true)} className="flex items-center space-x-2 px-4 py-2 text-red-600 hover:text-red-900 hover:bg-red-50 rounded-lg transition-colors duration-200">
//                   <Trash2 className="w-4 h-4" />
//                   <span>Delete</span>
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Content */}
//       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
//           {/* Main Header */}
//           <div className="p-8 border-b border-gray-200">
//             <div className="flex items-start justify-between">
//               <div className="flex-1">
//                 <div className="flex items-center gap-4 mb-4">
//                   <div className={`p-4 rounded-xl border ${getTransportColor(transport.transportMode)}`}>
//                     {getTransportIcon(transport.transportMode)}
//                   </div>
//                   <div>
//                     <h1 className="text-3xl font-bold text-gray-900">{transport.title}</h1>
//                     <div className="flex items-center gap-4 mt-2">
//                       <span className="text-lg text-gray-600 capitalize">{transport.transportMode}</span>
//                       {transport.transportId && (
//                         <span className="text-lg font-medium text-gray-900">{transport.transportId}</span>
//                       )}
//                       {transport.isDraft && (
//                         <span className="bg-yellow-100 text-yellow-800 text-sm font-medium px-3 py-1 rounded-full">
//                           Draft
//                         </span>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Details Grid */}
//           <div className="p-4 sm:p-6 lg:p-8">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
//               {/* Date & Time */}
//               <div className="space-y-6">
//                 <div className="flex items-center space-x-4">
//                   <div className="p-3 rounded-lg bg-gray-100 text-gray-600">
//                     <Calendar className="w-6 h-6" />
//                   </div>
//                   <div>
//                     <p className="text-sm text-gray-500">Date</p>
//                     <p className="text-lg font-medium text-gray-900">{formatDate(transport.date)}</p>
//                   </div>
//                 </div>

//                 <div className="flex items-center space-x-4">
//                   <div className="p-3 rounded-lg bg-gray-100 text-gray-600">
//                     <Clock className="w-6 h-6" />
//                   </div>
//                   <div>
//                     <p className="text-sm text-gray-500">Departure → Arrival</p>
//                     <p className="text-lg font-medium text-gray-900">
//                       {formatTime(transport.arrival)} → {formatTime(transport.destination)}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex items-center space-x-4">
//                   <div className="p-3 rounded-lg bg-gray-100 text-gray-600">
//                     <MapPin className="w-6 h-6" />
//                   </div>
//                   <div>
//                     <p className="text-sm text-gray-500">Route</p>
//                     <p className="text-lg font-medium text-gray-900">
//                       {transport.arrival} → {transport.destination}
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* Members Count */}
//               <div className="space-y-6">
//                 <div className="flex items-center space-x-4">
//                   <div className="p-3 rounded-lg bg-gray-100 text-gray-600">
//                     <Users className="w-6 h-6" />
//                   </div>
//                   <div>
//                     <p className="text-sm text-gray-500">Total Members</p>
//                     <p className="text-2xl font-bold text-gray-900">{transport.guests.length} people</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Notes */}
//             {transport.notes && (
//               <div className="mt-8">
//                 <h3 className="text-lg font-semibold text-gray-900 mb-4">Notes</h3>
//                 <div className="bg-gray-50 p-6 rounded-lg">
//                   <p className="text-gray-700 leading-relaxed">{transport.notes}</p>
//                 </div>
//               </div>
//             )}

//                         {/* Members List */}
//             <div className="mt-6 sm:mt-8">
//               <h3 className="text-lg font-semibold text-gray-900 mb-4 sm:mb-6">Members ({transport.guests.length})</h3>
//               <div className="bg-gray-50 rounded-lg p-4">
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
//                   {transport.guests.map((member) => (
//                     <div key={member._id} className="text-sm text-gray-700 py-1">
//                       {member.first_name} {member.last_name || ''}
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>

           
//           </div>

          
//         </div>
//       </div>

//        {showDeletePopup && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <div className="bg-white rounded-xl p-6 w-96 shadow-lg">
//             <h2 className="text-xl font-semibold text-gray-900 mb-4">
//               Confirm Delete
//             </h2>
//             <p className="text-gray-600 mb-6">
//               Are you sure you want to delete <b>{transport?.title}</b>? This
//               action cannot be undone.
//             </p>
//             <div className="flex justify-end gap-3">
//               <button
//                 onClick={() => setShowDeletePopup(false)}
//                 className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleDelete}
//                 disabled={deleting}
//                 className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
//               >
//                 {deleting ? "Deleting..." : "Delete"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
      
//     </div>

    
//   );
// }

"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { withAuth } from '../../../components/withAuth';
import { useSession } from "next-auth/react";

import { 
  Calendar, 
  Clock, 
  Users, 
  Bus, 
  Car, 
  Train, 
  Plane,
  MapPin,
  ArrowLeft,
  Edit,
  Trash2
} from 'lucide-react';

const API_BASE_URL = "http://localhost:5000";

interface Member {
  _id: string;
  first_name: string;
  email: string;
  last_name?: string;
}

interface TransportData {
  _id: string;
  eventId: string;
  date: string;
  transportId?: string;
  transportMode: string;
  title: string;
  arrival: string;
  destination: string;
  notes?: string;
  guests: Member[];
  isDraft?: boolean;
  createdAt?: string;
}

const TransportDetailsPage: React.FC = () => {
  const { id } = useParams();
  const router = useRouter();
  const { data: session } = useSession();
  const [transport, setTransport] = useState<TransportData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // State for delete confirmation popup
  const [showDeletePopup, setShowDeletePopup] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchTransport = async () => {
        if (!id || !session?.accessToken) {
            setLoading(false);
            return;
        }
      try {
        setError(null);
        
        const response = await fetch(`${API_BASE_URL}/api/transport/single/${id}`, {
            headers: {
                "Authorization": `Bearer ${session.accessToken}`,
            }
        });
        
        if (!response.ok) {
          if (response.status === 404) {
            setError("Transport not found");
          } else {
            setError("Failed to fetch transport details");
          }
          return;
        }
        
        const data = await response.json();
        setTransport(data);
      } catch (err) {
        console.error("Error fetching transport:", err);
        setError("Network error. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchTransport();
  }, [id, session?.accessToken]);

  const getTransportIcon = (mode: string) => {
    const iconClass = "w-6 h-6";
    switch (mode) {
      case 'bus': return <Bus className={iconClass} />;
      case 'cab': return <Car className={iconClass} />;
      case 'train': return <Train className={iconClass} />;
      case 'flight': return <Plane className={iconClass} />;
      default: return <Car className={iconClass} />;
    }
  };

  const getTransportColor = (mode: string) => {
    switch (mode) {
      case 'bus': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'cab': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'train': return 'bg-green-100 text-green-700 border-green-200';
      case 'flight': return 'bg-orange-100 text-orange-700 border-orange-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      month: 'long', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTime = (timeString: string) => {
    if (!timeString) return "";
    
    if (/^\d{2}:\d{2}$/.test(timeString)) {
      return timeString;
    }
    
    const date = new Date(timeString);
    if (isNaN(date.getTime())) return timeString;
    
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

  const handleDelete = async () => {
    if (!id || !session?.accessToken) return;
    try {
      setDeleting(true);
      const response = await fetch(`${API_BASE_URL}/api/transport/delete/${id}`, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${session.accessToken}`,
        }
      });

      if (response.ok) {
        alert("Transport deleted successfully.");
        router.push("/transport/list");
      } else {
        alert("Failed to delete transport.");
      }
    } catch (err) {
      console.error("Delete error:", err);
      alert("Error deleting transport.");
    } finally {
      setDeleting(false);
      setShowDeletePopup(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex items-center space-x-3">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="text-gray-600 font-medium">Loading transport details...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-24 w-24 text-gray-400 mb-4">
            <Bus className="w-full h-full" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Error</h3>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => router.back()}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2 mx-auto"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Go Back</span>
          </button>
        </div>
      </div>
    );
  }

  if (!transport) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-24 w-24 text-gray-400 mb-4">
            <Bus className="w-full h-full" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Transport not found</h3>
          {/* FIX: Replaced ' with &apos; to fix build error */}
          <p className="text-gray-600 mb-6">The transport you&apos;re looking for doesn&apos;t exist.</p>
          <button
            onClick={() => router.back()}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2 mx-auto"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Go Back</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 content-area">
      {/* Header */}
      <div className="bg-gray-50 ">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-6">
            <div className="flex items-center justify-between">
              <button
                onClick={() => router.back()}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors duration-200"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Transport List</span>
              </button>
              
              <div className="flex items-center space-x-3">
                <button  onClick={() => router.push(`/transport/${id}/edit`)} className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors duration-200">
                  <Edit className="w-4 h-4" />
                  <span>Edit</span>
                </button>
                <button onClick={() => setShowDeletePopup(true)} className="flex items-center space-x-2 px-4 py-2 text-red-600 hover:text-red-900 hover:bg-red-50 rounded-lg transition-colors duration-200">
                  <Trash2 className="w-4 h-4" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          {/* Main Header */}
          <div className="p-8 border-b border-gray-200">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`p-4 rounded-xl border ${getTransportColor(transport.transportMode)}`}>
                    {getTransportIcon(transport.transportMode)}
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900">{transport.title}</h1>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-lg text-gray-600 capitalize">{transport.transportMode}</span>
                      {transport.transportId && (
                        <span className="text-lg font-medium text-gray-900">{transport.transportId}</span>
                      )}
                      {transport.isDraft && (
                        <span className="bg-yellow-100 text-yellow-800 text-sm font-medium px-3 py-1 rounded-full">
                          Draft
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Details Grid */}
          <div className="p-4 sm:p-6 lg:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {/* Date & Time */}
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-lg bg-gray-100 text-gray-600">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Date</p>
                    <p className="text-lg font-medium text-gray-900">{formatDate(transport.date)}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-lg bg-gray-100 text-gray-600">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Departure → Arrival</p>
                    <p className="text-lg font-medium text-gray-900">
                      {formatTime(transport.arrival)} → {formatTime(transport.destination)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-lg bg-gray-100 text-gray-600">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Route</p>
                    <p className="text-lg font-medium text-gray-900">
                      {transport.arrival} → {transport.destination}
                    </p>
                  </div>
                </div>
              </div>

              {/* Members Count */}
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-lg bg-gray-100 text-gray-600">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Total Members</p>
                    <p className="text-2xl font-bold text-gray-900">{transport.guests.length} people</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Notes */}
            {transport.notes && (
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Notes</h3>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <p className="text-gray-700 leading-relaxed">{transport.notes}</p>
                </div>
              </div>
            )}

            {/* Members List */}
            <div className="mt-6 sm:mt-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 sm:mb-6">Members ({transport.guests.length})</h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {transport.guests.map((member) => (
                    <div key={member._id} className="text-sm text-gray-700 py-1">
                      {member.first_name} {member.last_name || ''}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showDeletePopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-xl p-6 w-96 shadow-lg">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Confirm Delete
            </h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete <b>{transport?.title}</b>? This
              action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeletePopup(false)}
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
      
    </div>
  );
}
