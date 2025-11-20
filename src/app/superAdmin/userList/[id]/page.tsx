// "use client";

// import React, { useEffect, useState } from 'react';
// import { useParams } from 'next/navigation';
// import { Mail, User, Calendar, Clock, Users, Hotel, Truck, Phone, Hash } from 'lucide-react';
// import EventlyNavbar from '../../navbar/page'; // Adjust path if necessary

// interface Event {
//   id: string;
//   adminId: string;
//   name: string;
//   description: string;
//   startDate: string;
//   endDate: string;
//   totalGuests: number;
//   totalRooms: number;
//   totalTransports: number;
//   contactPerson: string | null;
//   contactNo: string | null;
//   checkinTime: string | null;
//   checkoutTime: string | null;
//   draft: boolean;
// }

// interface AdminDetail {
//   id: string;
//   email: string;
//   fullName: string;
//   events: Event[];
// }

// const AdminDetailPage = () => {
//   const { id } = useParams(); // Get the adminId from the URL
//   const adminId = Array.isArray(id) ? id[0] : id; // Ensure adminId is a string

//   const [admin, setAdmin] = useState<AdminDetail | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     if (!adminId) {
//       setError("Admin ID not provided.");
//       setLoading(false);
//       return;
//     }

//     const fetchAdminDetails = async () => {
//       setLoading(true);
//       setError(null);
//       try {
//         const response = await fetch(`http://localhost:5000/api/admin/single/${adminId}`);
//         if (!response.ok) {
//           throw new Error(`Failed to fetch admin details. HTTP status: ${response.status}`);
//         }
//         const data = await response.json();
//         if (data.admin) {
//           setAdmin(data.admin);
//         } else {
//           throw new Error("API response is missing the 'admin' object.");
//         }
//       } catch (err: any) {
//         console.error("API Fetch Error:", err);
//         setError("Could not load admin details. Please ensure the backend is running and the ID is valid.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchAdminDetails();
//   }, [adminId]); // Re-run effect if adminId changes

//   const formatDate = (dateString: string) => {
//     if (!dateString) return 'N/A';
//     const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
//     return new Date(dateString).toLocaleDateString(undefined, options);
//   };

//   if (loading) {
//     return (
//       <div>
//         <EventlyNavbar />
//         <div className="min-h-screen bg-gray-50 p-8 flex items-center justify-center">
//           <div className="text-center text-gray-500">Loading user details...</div>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div>
//         <EventlyNavbar />
//         <div className="min-h-screen bg-gray-50 p-8 flex items-center justify-center">
//           <div className="text-center text-red-600">{error}</div>
//         </div>
//       </div>
//     );
//   }

//   if (!admin) {
//     return (
//       <div>
//         <EventlyNavbar />
//         <div className="min-h-screen bg-gray-50 p-8 flex items-center justify-center">
//           <div className="text-center text-gray-500">No admin found.</div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div>
//       <EventlyNavbar />
//       <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
//         <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg border border-gray-200 p-6 md:p-8">
//           <h1 className="text-3xl font-bold text-gray-900 mb-6 border-b pb-4">Admin Details</h1>

//           {/* Admin Information */}
//           <div className="mb-8">
//             <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
//               <User className="w-6 h-6 mr-3 text-blue-600" />
//               {admin.fullName}
//             </h2>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
//               <p className="flex items-center text-lg">
//                 <Mail className="w-5 h-5 mr-3 text-gray-500" />
//                 <span className="font-medium">Email:</span> {admin.email}
//               </p>
            
//             </div>
//           </div>

//           {/* Events Section */}
//           <div>
//             <h2 className="text-2xl font-semibold text-gray-800 mb-4 border-b pb-3 flex items-center">
//               <Calendar className="w-6 h-6 mr-3 text-purple-600" />
//               Associated Events ({admin.events.length})
//             </h2>

//             {admin.events.length > 0 ? (
//               <div className="space-y-6">
//                 {admin.events.map((event) => (
//                   <div key={event.id} className="bg-gray-50 p-5 rounded-lg border border-gray-200 shadow-sm">
//                     <h3 className="text-xl font-semibold text-gray-900 mb-2">{event.name}</h3>
//                     <p className="text-gray-700 mb-3">{event.description}</p>
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-600">
//                       <p className="flex items-center">
//                         <Calendar className="w-4 h-4 mr-2 text-gray-500" />
//                         <span className="font-medium">Start Date:</span> {formatDate(event.startDate)}
//                       </p>
//                       <p className="flex items-center">
//                         <Calendar className="w-4 h-4 mr-2 text-gray-500" />
//                         <span className="font-medium">End Date:</span> {formatDate(event.endDate)}
//                       </p>
//                       <p className="flex items-center">
//                         <Users className="w-4 h-4 mr-2 text-gray-500" />
//                         <span className="font-medium">Total Guests:</span> {event.totalGuests}
//                       </p>
                       
                      
//                       {event.contactPerson && (
//                         <p className="flex items-center">
//                           <User className="w-4 h-4 mr-2 text-gray-500" />
//                           <span className="font-medium">Contact Person:</span> {event.contactPerson}
//                         </p>
//                       )}
//                       {event.contactNo && (
//                         <p className="flex items-center">
//                           <Phone className="w-4 h-4 mr-2 text-gray-500" />
//                           <span className="font-medium">Contact No:</span> {event.contactNo}
//                         </p>
//                       )}
//                       {event.checkinTime && (
//                         <p className="flex items-center">
//                           <Clock className="w-4 h-4 mr-2 text-gray-500" />
//                           <span className="font-medium">Check-in:</span> {formatDate(event.checkinTime)}
//                         </p>
//                       )}
//                       {event.checkoutTime && (
//                         <p className="flex items-center">
//                           <Clock className="w-4 h-4 mr-2 text-gray-500" />
//                           <span className="font-medium">Check-out:</span> {formatDate(event.checkoutTime)}
//                         </p>
//                       )}
                    
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             ) : (
//               <p className="text-gray-600">No events associated with this admin.</p>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminDetailPage;

"use client";

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { 
  Mail, 
  User, 
  Calendar, 
  Clock, 
  Users, 
  // Removed unused icons: Hotel, Truck, Hash, Phone 
  Phone // Phone is used for contactNo, keeping it
} from 'lucide-react';
import EventlyNavbar from '../../navbar/page'; // Adjust path if necessary

interface Event {
  id: string;
  adminId: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  totalGuests: number;
  totalRooms: number;
  totalTransports: number;
  contactPerson: string | null;
  contactNo: string | null;
  checkinTime: string | null;
  checkoutTime: string | null;
  draft: boolean;
}

// Define the expected API structure for the entire response
interface AdminDetailResponse {
  admin: AdminDetail;
}

interface AdminDetail {
  id: string;
  email: string;
  fullName: string;
  events: Event[];
}

const AdminDetailPage = () => {
  const params = useParams<{ id: string }>();
const id = params?.id;
// Get the adminId from the URL
  // Type assertion or check for safety
  const adminId = typeof id === 'string' ? id : (Array.isArray(id) ? id[0] : null);

  const [admin, setAdmin] = useState<AdminDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!adminId) {
      setError("Admin ID not provided or is invalid.");
      setLoading(false);
      return;
    }

    const fetchAdminDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/single/${adminId}`);
        if (!response.ok) {
          throw new Error(`Failed to fetch admin details. HTTP status: ${response.status}`);
        }
        
        // Explicitly type the data structure from the API
        const data: AdminDetailResponse = await response.json(); 
        
        if (data.admin) {
          setAdmin(data.admin);
        } else {
          throw new Error("API response is missing the 'admin' object.");
        }
      } catch (err) {
        // Replaced 'any' with 'unknown' for safer error handling (removes the error)
        const errorMessage = err instanceof Error 
          ? err.message 
          : "An unknown error occurred during API fetch.";
        
        console.error("API Fetch Error:", errorMessage);
        setError("Could not load admin details. Please ensure the backend is running and the ID is valid.");
      } finally {
        setLoading(false);
      }
    };

    fetchAdminDetails();
  }, [adminId]); // Re-run effect if adminId changes

  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    // Remove time options if the backend only returns a date and not a full datetime stamp
    // Here we assume it might be a full stamp, but we simplify the output format
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  if (loading) {
    return (
      <div>
        <EventlyNavbar />
        <div className="min-h-screen bg-gray-50 p-8 flex items-center justify-center">
          <div className="text-center text-gray-500">Loading user details...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <EventlyNavbar />
        <div className="min-h-screen bg-gray-50 p-8 flex items-center justify-center">
          <div className="text-center text-red-600">{error}</div>
        </div>
      </div>
    );
  }

  if (!admin) {
    return (
      <div>
        <EventlyNavbar />
        <div className="min-h-screen bg-gray-50 p-8 flex items-center justify-center">
          <div className="text-center text-gray-500">No admin found.</div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <EventlyNavbar />
      <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg border border-gray-200 p-6 md:p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6 border-b pb-4">Admin Details</h1>

          {/* Admin Information */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
              <User className="w-6 h-6 mr-3 text-blue-600" />
              {admin.fullName}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
              <p className="flex items-center text-lg">
                <Mail className="w-5 h-5 mr-3 text-gray-500" />
                <span className="font-medium">Email:</span> {admin.email}
              </p>
            
            </div>
          </div>

          {/* Events Section */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 border-b pb-3 flex items-center">
              <Calendar className="w-6 h-6 mr-3 text-purple-600" />
              Associated Events ({admin.events.length})
            </h2>

            {admin.events.length > 0 ? (
              <div className="space-y-6">
                {admin.events.map((event) => (
                  <div key={event.id} className="bg-gray-50 p-5 rounded-lg border border-gray-200 shadow-sm">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{event.name}</h3>
                    <p className="text-gray-700 mb-3">{event.description}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-600">
                      <p className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2 text-gray-500" />
                        <span className="font-medium">Start Date:</span> {formatDate(event.startDate)}
                      </p>
                      <p className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2 text-gray-500" />
                        <span className="font-medium">End Date:</span> {formatDate(event.endDate)}
                      </p>
                      <p className="flex items-center">
                        <Users className="w-4 h-4 mr-2 text-gray-500" />
                        <span className="font-medium">Total Guests:</span> {event.totalGuests}
                      </p>
                        
                      
                      {event.contactPerson && (
                        <p className="flex items-center">
                          <User className="w-4 h-4 mr-2 text-gray-500" />
                          <span className="font-medium">Contact Person:</span> {event.contactPerson}
                        </p>
                      )}
                      {event.contactNo && (
                        <p className="flex items-center">
                          <Phone className="w-4 h-4 mr-2 text-gray-500" />
                          <span className="font-medium">Contact No:</span> {event.contactNo}
                        </p>
                      )}
                      {event.checkinTime && (
                        <p className="flex items-center">
                          <Clock className="w-4 h-4 mr-2 text-gray-500" />
                          <span className="font-medium">Check-in:</span> {formatDate(event.checkinTime)}
                        </p>
                      )}
                      {event.checkoutTime && (
                        <p className="flex items-center">
                          <Clock className="w-4 h-4 mr-2 text-gray-500" />
                          <span className="font-medium">Check-out:</span> {formatDate(event.checkoutTime)}
                        </p>
                      )}
                    
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">No events associated with this admin.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDetailPage;