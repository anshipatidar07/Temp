// "use client";

// import React, { useEffect, useState } from 'react';
// import Link from 'next/link';
// import { useSession } from "next-auth/react";
// import { useRouter } from 'next/navigation';
// import { withAuth } from "../../../../../src/components/withAuth";
// import { useTheme, useMediaQuery } from "@mui/material";

// // --- Types ---
// interface Guest {
//   id: string;
//   first_name: string;
//   last_name: string;
// }

// interface OutgoingTransport {
//   id: string;
//   time: string | null;
//   date: string;
//   point: string | null;
//   guests: Guest[];
// }

// function OutgoingListPage() {
//   const router = useRouter();
//   const [transports, setTransports] = useState<OutgoingTransport[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const { data: session } = useSession();

//   const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

//   // ✅ Navbar Responsive Hooks (same as other pages)
//   const theme = useTheme();
//   const isMobileView = useMediaQuery(theme.breakpoints.down("md"));

//   useEffect(() => {
//     fetchOutgoingTransports();
//   }, []);

//   const fetchOutgoingTransports = async () => {
//     try {
//       setLoading(true);
//       const res = await fetch(
//         `${API_BASE_URL}/api/transport/incoming-outgoing?type=Outgoing`,
//         {
//           headers: {
//             Authorization: `Bearer ${session?.accessToken}`,
//             "Cache-Control": "no-cache",
//           },
//         }
//       );

//       if (!res.ok) throw new Error("Failed to fetch transports");

//       const data = await res.json();
//       setTransports(data);
//     } catch (err) {
//       console.error(err);
//       setError("Failed to load Outgoing transport list.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const formatDate = (dateString: string) => {
//     if (!dateString) return '-';
//     return new Date(dateString).toLocaleDateString(undefined, {
//       weekday: 'short',
//       month: 'short',
//       day: 'numeric'
//     });
//   };

//   if (loading) return (
//     <div className="flex justify-center items-center min-h-screen text-gray-500">
//       Loading Outgoing schedules...
//     </div>
//   );

//   if (error) return (
//     <div className="flex justify-center items-center min-h-screen text-red-500">
//       {error}
//     </div>
//   );

//   return (
//     <div
//       className="min-h-screen bg-[#F4F6F8] transition-all duration-300"
//       style={{
//         marginLeft: isMobileView ? 0 : "var(--drawer-width, 240px)",
//         padding: isMobileView ? "16px" : "32px",
//       }}
//     >
//       <div className="max-w-5xl mx-auto">

//         {/* Header Section */}
//         <div className="flex justify-between items-center mb-8">
//           <div>
//             <h1 className="text-3xl font-bold text-gray-800">
//               Outgoing Departures
//             </h1>
//             <p className="text-gray-500 text-sm mt-1">
//               Manage all airport/station drop-offs
//             </p>
//           </div>

//           <Link
//             href="/transport/outgoing/create"
//             className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium shadow-sm transition-colors"
//           >
//             + Create New
//           </Link>
//         </div>

//         {/* Grid List */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {transports.length === 0 ? (
//             <div className="col-span-full text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
//               <p className="text-gray-400">
//                 No Outgoing transports found.
//               </p>
//             </div>
//           ) : (
//             transports.map((item) => (
//               <TransportCard key={item.id} data={item} formatDate={formatDate} />
//             ))
//           )}
//         </div>

//       </div>
//     </div>
//   );
// }

// // --- Sub-Component: Individual Card ---
// const TransportCard = ({
//   data,
//   formatDate
// }: {
//   data: OutgoingTransport,
//   formatDate: (d: string) => string
// }) => {

//   const visibleGuests = data.guests.slice(0, 4);
//   const remainingCount = data.guests.length - 4;

//   return (
//     <div className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow flex flex-col h-full">

//       {/* Header */}
//       <div className="p-5 border-b border-gray-100">
//         <div className="flex justify-between items-start mb-2">
//           <h3 className="font-bold text-gray-800 text-lg leading-tight">
//             {data.point || "Unknown Point"}
//           </h3>
//           <span className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded border border-blue-100 font-medium">
//             Outgoing
//           </span>
//         </div>

//         <div className="text-sm text-gray-500 flex items-center gap-2 mt-2">
//           <span>📅 {formatDate(data.date)}</span>
//           <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
//           <span>⏰ {data.time || "TBA"}</span>
//         </div>
//       </div>

//       {/* Body */}
//       <div className="p-5 flex-grow">
//         <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
//           Passengers ({data.guests.length})
//         </p>

//         <div className="space-y-2">
//           {visibleGuests.length > 0 ? (
//             visibleGuests.map((guest) => (
//               <div key={guest.id} className="flex items-center gap-2">
//                 <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs text-gray-600 font-bold">
//                   {guest.first_name[0]}
//                 </div>
//                 <span className="text-sm text-gray-700 truncate">
//                   {guest.first_name} {guest.last_name}
//                 </span>
//               </div>
//             ))
//           ) : (
//             <p className="text-sm text-gray-400 italic">
//               No passengers assigned
//             </p>
//           )}

//           {remainingCount > 0 && (
//             <p className="text-xs text-blue-600 font-medium pl-8">
//               +{remainingCount} more...
//             </p>
//           )}
//         </div>
//       </div>

//       {/* Footer */}
//       <div className="p-4 bg-gray-50 border-t border-gray-100 rounded-b-xl grid grid-cols-2 gap-3">
//         <Link
//           href={`/transport/outgoing/${data.id}/view`}
//           className="flex items-center justify-center px-4 py-2 bg-white border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-100 transition-colors"
//         >
//           View Details
//         </Link>

//         <Link
//           href={`/transport/outgoing/${data.id}/edit`}
//           className="flex items-center justify-center px-4 py-2 bg-blue-600 border border-transparent text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
//         >
//           Edit
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default withAuth(OutgoingListPage);
"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSession } from "next-auth/react";
import { withAuth } from "../../../../../src/components/withAuth";
import { useTheme, useMediaQuery } from "@mui/material";

interface Guest {
  id: string;
  first_name: string;
  last_name: string;
}

interface OutgoingTransport {
  id: string;
  time: string | null;
  date: string;
  point: string | null;
  method?: string; // ✅ Added like Incoming
  guests: Guest[];
}

function OutgoingListPage() {
  const router = useRouter();
  const [transports, setTransports] = useState<OutgoingTransport[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { data: session } = useSession();
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  const theme = useTheme();
  const isMobileView = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    fetchOutgoingTransports();
  }, []);

  const fetchOutgoingTransports = async () => {
    try {
      setLoading(true);
      const res = await fetch(
        `${API_BASE_URL}/api/transport/incoming-outgoing?type=Outgoing`,
        {
          headers: {
            Authorization: `Bearer ${session?.accessToken}`,
            "Cache-Control": "no-cache",
          },
        }
      );

      if (!res.ok) throw new Error("Failed to fetch transports");

      const data = await res.json();
      setTransports(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load outgoing transport list.");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString(undefined, {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen text-gray-500">
      Loading outgoing schedules...
    </div>
  );

  if (error) return (
    <div className="flex justify-center items-center min-h-screen text-red-500">
      {error}
    </div>
  );

  return (
    <div
      className="min-h-screen bg-[#F4F6F8] transition-all duration-300"
      style={{
        marginLeft: isMobileView ? 0 : "var(--drawer-width, 240px)",
        padding: isMobileView ? "16px" : "32px",
      }}
    >
      <div className="max-w-5xl mx-auto">

        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Outgoing Departures
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Manage all airport/station drop-offs
            </p>
          </div>

          <Link
            href="/transport/outgoing/create"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium shadow-sm transition-colors"
          >
            + Create New
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {transports.length === 0 ? (
            <div className="col-span-full text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
              <p className="text-gray-400">
                No outgoing transports found.
              </p>
            </div>
          ) : (
            transports.map((item) => (
              <TransportCard
                key={item.id}
                data={item}
                formatDate={formatDate}
              />
            ))
          )}
        </div>

      </div>
    </div>
  );
}

const TransportCard = ({
  data,
  formatDate
}: {
  data: OutgoingTransport;
  formatDate: (d: string) => string;
}) => {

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

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow flex flex-col h-full">

      {/* Header */}
      <div className="p-5 border-b border-gray-100">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-gray-800 text-lg leading-tight">
            {data.point || "Unknown Point"}
          </h3>
          <span className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded border border-blue-100 font-medium">
            Outgoing
          </span>
        </div>

        <div className="text-sm text-gray-500 flex items-center gap-2 mt-2 flex-wrap">
          <span>📅 {formatDate(data.date)}</span>
          <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
          <span>⏰ {data.time || "TBA"}</span>
          <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
          <span>{getMethodLabel(data.method)}</span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex-grow">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
          Passengers ({data.guests.length})
        </p>

        <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
          {data.guests.length > 0 ? (
            data.guests.map((guest) => (
              <div key={guest.id} className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs text-gray-600 font-bold">
                  {guest.first_name[0]}
                </div>
                <span className="text-sm text-gray-700 truncate">
                  {guest.first_name} {guest.last_name}
                </span>
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-400 italic">
              No passengers assigned
            </p>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 bg-gray-50 border-t border-gray-100 rounded-b-xl grid grid-cols-2 gap-3">
        <Link
          href={`/transport/outgoing/${data.id}/view`}
          className="flex items-center justify-center px-4 py-2 bg-white border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-100 transition-colors"
        >
          View Details
        </Link>

        <Link
          href={`/transport/outgoing/${data.id}/edit`}
          className="flex items-center justify-center px-4 py-2 bg-blue-600 border border-transparent text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          Edit
        </Link>
      </div>
    </div>
  );
};

export default withAuth(OutgoingListPage);