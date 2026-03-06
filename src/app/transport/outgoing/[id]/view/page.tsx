
// // "use client";

// // import React, { useEffect, useState, useMemo } from 'react';
// // import { useRouter, useParams } from 'next/navigation';
// // import Link from 'next/link';
// // import { useSession } from "next-auth/react";
// // import { withAuth } from "../../../../../../src/components/withAuth";

// // // --- Types ---
// // interface Guest {
// //   id: string;
// //   first_name: string;
// //   last_name: string;
// //   phoneNo: string | null;
// //   gender: string;
// // }

// // interface TransportDetails {
// //   id: string;
// //   time: string | null;
// //   date: string;
// //   point: string | null;
// //   type: string;
// //   method?: string;
// //   guests: Guest[];
// // }

// // function ViewOutgoingTransportPage() {
// //   const router = useRouter();
// //   const params = useParams();
// //   const id = params?.id as string;
// //   const { data: session } = useSession();

// //   const [transport, setTransport] = useState<TransportDetails | null>(null);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState<string | null>(null);
// //   const [searchTerm, setSearchTerm] = useState("");

// //   const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// //   useEffect(() => {
// //     if (id) fetchTransportDetails();
// //   }, [id]);

// //   const fetchTransportDetails = async () => {
// //     try {
// //       setLoading(true);
// //       const res = await fetch(
// //         `${API_BASE_URL}/api/transport/incoming-outgoing/${id}`,
// //         {
// //           headers: {
// //             Authorization: `Bearer ${session?.accessToken}`,
// //             "Cache-Control": "no-cache",
// //           },
// //         }
// //       );

// //       if (!res.ok) throw new Error("Failed to fetch transport details");

// //       const data = await res.json();
// //       setTransport(data);
// //     } catch (err) {
// //       console.error(err);
// //       setError("Could not load transport details.");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const formatDate = (dateString: string) => {
// //     if (!dateString) return '-';
// //     return new Date(dateString).toLocaleDateString(undefined, {
// //       weekday: 'long',
// //       year: 'numeric',
// //       month: 'long',
// //       day: 'numeric'
// //     });
// //   };

// //   const getMethodLabel = (method?: string) => {
// //     if (!method) return "Not specified";
// //     switch (method) {
// //       case "TRAIN": return "🚆 Train";
// //       case "FLIGHT": return "✈️ Flight";
// //       case "BUS": return "🚌 Bus";
// //       case "CAR": return "🚗 Car";
// //       default: return method;
// //     }
// //   };

// //   const filteredGuests = useMemo(() => {
// //     if (!transport) return [];
// //     return transport.guests.filter((guest) =>
// //       `${guest.first_name} ${guest.last_name}`
// //         .toLowerCase()
// //         .includes(searchTerm.toLowerCase())
// //     );
// //   }, [transport, searchTerm]);

// //   if (loading) return (
// //     <div className="flex flex-col justify-center items-center min-h-screen gap-4">
// //       <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
// //       <p className="text-gray-500">Loading details...</p>
// //     </div>
// //   );

// //   if (error || !transport) return (
// //     <div className="flex justify-center items-center min-h-screen text-red-500">
// //       {error || "Transport not found"}
// //     </div>
// //   );

// //   return (
// //     <div className="min-h-screen bg-gray-50 p-6 md:p-10">
// //       <div className="max-w-4xl mx-auto">

// //         {/* Navigation Header */}
// //         <div className="flex items-center justify-between mb-6">
// //           <button 
// //             onClick={() => router.back()}
// //             className="flex items-center text-gray-500 hover:text-gray-800 transition-colors"
// //           >
// //             ← Back to List
// //           </button>

// //           <Link
// //             href={`/transport/outgoing/${id}/edit`}
// //             className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium text-sm transition-colors shadow-sm"
// //           >
// //             Edit Details
// //           </Link>
// //         </div>

// //         <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          
// //           {/* Header Banner */}
// //           <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6 text-white">
// //             <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
// //               <div>
// //                 <span className="inline-block px-2 py-1 bg-white/20 rounded text-xs font-semibold mb-2 backdrop-blur-sm">
// //                   {transport.type.toUpperCase()}
// //                 </span>
// //                 <h1 className="text-2xl md:text-3xl font-bold">
// //                   {transport.point}
// //                 </h1>

// //                 <p className="mt-2 text-sm text-blue-100">
// //                   {getMethodLabel(transport.method)}
// //                 </p>
// //               </div>
// //               <div className="text-right">
// //                 <p className="text-blue-100 text-lg">{transport.time || "Time TBA"}</p>
// //                 <p className="font-medium opacity-90">{formatDate(transport.date)}</p>
// //               </div>
// //             </div>
// //           </div>

// //           {/* Passenger Section */}
// //           <div className="p-8">
// //             <div className="flex items-center justify-between mb-4">
// //               <h2 className="text-xl font-bold text-gray-800">
// //                 Passenger Manifest
// //                 <span className="ml-2 bg-gray-100 text-gray-600 text-sm px-2 py-1 rounded-full">
// //                   {filteredGuests.length}
// //                 </span>
// //               </h2>
// //             </div>

// //             <div className="mb-4">
// //               <input
// //                 type="text"
// //                 placeholder="Search passenger..."
// //                 value={searchTerm}
// //                 onChange={(e) => setSearchTerm(e.target.value)}
// //                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
// //               />
// //             </div>

// //             {filteredGuests.length === 0 ? (
// //               <div className="text-center py-10 bg-gray-50 rounded-lg border border-dashed border-gray-200">
// //                 <p className="text-gray-400 italic">No matching passengers found.</p>
// //               </div>
// //             ) : (
// //               <div className="max-h-96 overflow-y-auto pr-2 grid grid-cols-1 md:grid-cols-2 gap-4">
// //                 {filteredGuests.map((guest) => (
// //                   <div 
// //                     key={guest.id} 
// //                     className="flex items-start p-4 rounded-xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-sm hover:border-gray-200 transition-all"
// //                   >
// //                     <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg mr-4 shrink-0">
// //                       {guest.first_name[0]}
// //                     </div>
// //                     <div>
// //                       <h3 className="font-bold text-gray-800">
// //                         {guest.first_name} {guest.last_name}
// //                       </h3>
// //                       <div className="text-sm text-gray-500 mt-1 space-y-1">
// //                         {guest.phoneNo && (
// //                           <p className="flex items-center gap-2">
// //                             📞 {guest.phoneNo}
// //                           </p>
// //                         )}
// //                         <p className="flex items-center gap-2 capitalize">
// //                           👤 {guest.gender || 'Guest'}
// //                         </p>
// //                       </div>
// //                     </div>
// //                   </div>
// //                 ))}
// //               </div>
// //             )}
// //           </div>

// //           <div className="px-8 py-4 bg-gray-50 border-t border-gray-100 text-xs text-gray-400 flex justify-end">
// //              <span>Last Updated: Today</span>
// //           </div>

// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // export default withAuth(ViewOutgoingTransportPage);

// "use client";

// import React, { useEffect, useState, useMemo } from "react";
// import { useRouter, useParams } from "next/navigation";
// import Link from "next/link";
// import { useSession } from "next-auth/react";
// import { withAuth } from "../../../../../../src/components/withAuth";

// interface Guest {
//   id: string;
//   first_name: string;
//   last_name: string;
//   phoneNo: string | null;
//   gender: string;
// }

// interface TransportDetails {
//   id: string;
//   time: string | null;
//   date: string;
//   point: string | null;
//   type: string;
//   method?: string;
//   guests: Guest[];
// }

// function ViewOutgoingTransportPage() {
//   const router = useRouter();
//   const params = useParams();
//   const id = params?.id as string;

//   const { data: session } = useSession();

//   const [transport, setTransport] = useState<TransportDetails | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [searchTerm, setSearchTerm] = useState("");

//   const API_BASE_URL =
//     process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

//   useEffect(() => {
//     if (id && session?.accessToken) {
//       fetchTransportDetails();
//     }
//   }, [id, session?.accessToken]);

//   const fetchTransportDetails = async () => {
//     try {
//       setLoading(true);

//       const res = await fetch(
//         `${API_BASE_URL}/api/transport/incoming-outgoing/${id}`,
//         {
//           headers: {
//             Authorization: `Bearer ${session?.accessToken}`,
//             "Cache-Control": "no-cache",
//           },
//         }
//       );

//       if (!res.ok) throw new Error("Failed to fetch transport details");

//       const data = await res.json();
//       setTransport(data);

//     } catch (err) {
//       console.error(err);
//       setError("Could not load transport details.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const formatDate = (dateString: string) => {
//     if (!dateString) return "-";

//     return new Date(dateString).toLocaleDateString(undefined, {
//       weekday: "long",
//       year: "numeric",
//       month: "long",
//       day: "numeric",
//     });
//   };

//   const getMethodLabel = (method?: string) => {
//     if (!method) return "Not specified";

//     switch (method) {
//       case "TRAIN":
//         return "🚆 Train";
//       case "FLIGHT":
//         return "✈️ Flight";
//       case "BUS":
//         return "🚌 Bus";
//       case "CAR":
//         return "🚗 Car";
//       default:
//         return method;
//     }
//   };

//   const filteredGuests = useMemo(() => {
//     if (!transport?.guests) return [];

//     return transport.guests.filter((guest) =>
//       `${guest.first_name} ${guest.last_name}`
//         .toLowerCase()
//         .includes(searchTerm.toLowerCase())
//     );
//   }, [transport, searchTerm]);

//   if (loading)
//     return (
//       <div className="flex flex-col justify-center items-center min-h-screen gap-4">
//         <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
//         <p className="text-gray-500">Loading details...</p>
//       </div>
//     );

//   if (error || !transport)
//     return (
//       <div className="flex justify-center items-center min-h-screen text-red-500">
//         {error || "Transport not found"}
//       </div>
//     );

//   return (
//     <div className="min-h-screen bg-gray-50 p-6 md:p-10">
//       <div className="max-w-4xl mx-auto">

//         {/* Navigation */}
//         <div className="flex items-center justify-between mb-6">

//           <button
//             onClick={() => router.back()}
//             className="flex items-center text-gray-500 hover:text-gray-800"
//           >
//             ← Back to List
//           </button>

//           <Link
//             href={`/transport/outgoing/${id}/edit`}
//             className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm shadow-sm"
//           >
//             Edit Details
//           </Link>

//         </div>

//         <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">

//           {/* Header */}
//           <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6 text-white">

//             <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

//               <div>
//                 <span className="inline-block px-2 py-1 bg-white/20 rounded text-xs font-semibold mb-2">
//                   {transport.type?.toUpperCase()}
//                 </span>

//                 <h1 className="text-2xl md:text-3xl font-bold">
//                   {transport.point || "Departure Point"}
//                 </h1>

//                 <p className="mt-2 text-sm text-blue-100">
//                   {getMethodLabel(transport.method)}
//                 </p>
//               </div>

//               <div className="text-right">
//                 <p className="text-blue-100 text-lg">
//                   {transport.time || "Time TBA"}
//                 </p>
//                 <p className="font-medium opacity-90">
//                   {formatDate(transport.date)}
//                 </p>
//               </div>

//             </div>
//           </div>

//           {/* Passenger List */}
//           <div className="p-8">

//             <div className="flex items-center justify-between mb-4">
//               <h2 className="text-xl font-bold text-gray-800">
//                 Passenger Manifest
//                 <span className="ml-2 bg-gray-100 text-gray-600 text-sm px-2 py-1 rounded-full">
//                   {filteredGuests.length}
//                 </span>
//               </h2>
//             </div>

//             <div className="mb-4">
//               <input
//                 type="text"
//                 placeholder="Search passenger..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//               />
//             </div>

//             {filteredGuests.length === 0 ? (
//               <div className="text-center py-10 bg-gray-50 rounded-lg border border-dashed border-gray-200">
//                 <p className="text-gray-400 italic">
//                   No matching passengers found.
//                 </p>
//               </div>
//             ) : (
//               <div className="max-h-96 overflow-y-auto pr-2 grid grid-cols-1 md:grid-cols-2 gap-4">

//                 {filteredGuests.map((guest) => (
//                   <div
//                     key={guest.id}
//                     className="flex items-start p-4 rounded-xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-sm"
//                   >

//                     <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg mr-4">
//                       {guest.first_name?.[0]}
//                     </div>

//                     <div>
//                       <h3 className="font-bold text-gray-800">
//                         {guest.first_name} {guest.last_name}
//                       </h3>

//                       <div className="text-sm text-gray-500 mt-1 space-y-1">

//                         {guest.phoneNo && (
//                           <p>📞 {guest.phoneNo}</p>
//                         )}

//                         <p className="capitalize">
//                           👤 {guest.gender || "Guest"}
//                         </p>

//                       </div>
//                     </div>

//                   </div>
//                 ))}

//               </div>
//             )}

//           </div>

//           <div className="px-8 py-4 bg-gray-50 border-t text-xs text-gray-400 flex justify-end">
//             <span>Last Updated: Today</span>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }

// export default withAuth(ViewOutgoingTransportPage);
"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { withAuth } from "../../../../../../src/components/withAuth";
import { useTheme, useMediaQuery } from "@mui/material";
import { ViewIncomingTransportSkeleton } from "../../../../../components/ui/skeletons/view-incoming-transport-skeleton";

interface Guest {
  id: string;
  first_name: string;
  last_name: string;
  phoneNo: string | null;
  gender: string;
}

interface TransportDetails {
  id: string;
  time: string | null;
  date: string;
  point: string | null;
  type: string;
  method?: string;
  guests: Guest[];
}

function ViewOutgoingTransportPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  const { data: session } = useSession();

  const theme = useTheme();
  const isMobileView = useMediaQuery(theme.breakpoints.down("md"));

  const [transport, setTransport] = useState<TransportDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  useEffect(() => {
    if (id && session?.accessToken) {
      fetchTransportDetails();
    }
  }, [id, session?.accessToken]);

  const fetchTransportDetails = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        `${API_BASE_URL}/api/transport/incoming-outgoing/${id}`,
        {
          headers: {
            Authorization: `Bearer ${session?.accessToken}`,
            "Cache-Control": "no-cache",
          },
        }
      );

      if (!res.ok) throw new Error("Failed to fetch transport details");

      const data = await res.json();
      setTransport(data);
    } catch (err) {
      console.error(err);
      setError("Could not load transport details.");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString(undefined, {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getMethodLabel = (method?: string) => {
    if (!method) return "Not specified";
    switch (method) {
      case "TRAIN": return "🚆 Train";
      case "FLIGHT": return "✈️ Flight";
      case "BUS": return "🚌 Bus";
      case "CAR": return "🚗 Car";
      default: return method;
    }
  };

  const filteredGuests = useMemo(() => {
    if (!transport?.guests) return [];
    return transport.guests.filter((guest) =>
      `${guest.first_name} ${guest.last_name}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );
  }, [transport, searchTerm]);

  if (loading)
    return (
      <div className="flex flex-col justify-center items-center min-h-screen gap-4">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-gray-500">Loading details...</p>
      </div>
    );

  if (error || !transport)
    return (
      <div className="flex justify-center items-center min-h-screen text-red-500">
        {error || "Transport not found"}
      </div>
    );

  return (
    <div
      className="min-h-screen bg-gray-50 transition-all duration-300"
      style={{
        marginLeft: isMobileView ? 0 : "var(--drawer-width, 240px)",
        padding: isMobileView ? "16px" : "40px",
      }}
    >
      <div className="max-w-4xl mx-auto">

        {/* Navigation */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => router.back()}
            className="flex items-center text-gray-500 hover:text-gray-800 text-sm transition-colors"
          >
            ← Back to List
          </button>

          <Link
            href={`/transport/outgoing/${id}/edit`}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm shadow-sm transition-colors"
          >
            Edit Details
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">

          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6 text-white">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="inline-block px-2 py-1 bg-white/20 rounded text-xs font-semibold mb-2">
                  {transport.type?.toUpperCase()}
                </span>
                <h1 className="text-2xl md:text-3xl font-bold">
                  {transport.point || "Departure Point"}
                </h1>
                <p className="mt-2 text-sm text-blue-100">
                  {getMethodLabel(transport.method)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-blue-100 text-lg">{transport.time || "Time TBA"}</p>
                <p className="font-medium opacity-90">{formatDate(transport.date)}</p>
              </div>
            </div>
          </div>

          {/* Passenger List */}
          <div className="p-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800">
                Passenger Manifest
                <span className="ml-2 bg-gray-100 text-gray-600 text-sm px-2 py-1 rounded-full">
                  {filteredGuests.length}
                </span>
              </h2>
            </div>

            <div className="mb-4">
              <input
                type="text"
                placeholder="Search passenger..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            {filteredGuests.length === 0 ? (
              <div className="text-center py-10 bg-gray-50 rounded-lg border border-dashed border-gray-200">
                <p className="text-gray-400 italic">No matching passengers found.</p>
              </div>
            ) : (
              <div className="max-h-96 overflow-y-auto pr-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredGuests.map((guest) => (
                  <div
                    key={guest.id}
                    className="flex items-start p-4 rounded-xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-sm hover:border-gray-200 transition-all"
                  >
                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg mr-4 shrink-0">
                      {guest.first_name?.[0]}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">
                        {guest.first_name} {guest.last_name}
                      </h3>
                      <div className="text-sm text-gray-500 mt-1 space-y-1">
                        {guest.phoneNo && <p>📞 {guest.phoneNo}</p>}
                        <p className="capitalize">👤 {guest.gender || "Guest"}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="px-8 py-4 bg-gray-50 border-t text-xs text-gray-400 flex justify-end">
            <span>Last Updated: Today</span>
          </div>

        </div>
      </div>
    </div>
  );
}

export default withAuth(ViewOutgoingTransportPage);