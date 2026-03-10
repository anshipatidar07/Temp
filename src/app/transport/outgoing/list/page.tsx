
// "use client";

// import React, { useEffect, useState } from "react";
// import Link from "next/link";
// import { useSession } from "next-auth/react";
// import { withAuth } from "../../../../../src/components/withAuth";
// import { useTheme, useMediaQuery } from "@mui/material";
// import { useSelector } from "react-redux";
// import { RootState } from "../../../../lib/store";
// import { IncomingListSkeleton } from "../../../../components/ui/skeletons/incoming-list-skeleton";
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
//   method?: string;
//   guests: Guest[];
// }

// function OutgoingListPage() {

//   const { data: session } = useSession();
//   const selectedEvent = useSelector((state: RootState) => state.event.selectedEvent);

//   const [transports, setTransports] = useState<OutgoingTransport[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   const API_BASE_URL =
//     process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

//   const theme = useTheme();
//   const isMobileView = useMediaQuery(theme.breakpoints.down("md"));

//   useEffect(() => {
//     if (selectedEvent?.id && session?.accessToken) {
//       fetchOutgoingTransports();
//     }
//   }, [selectedEvent?.id, session?.accessToken]);

//   const fetchOutgoingTransports = async () => {
//     try {
//       setLoading(true);

//       const res = await fetch(
//         `${API_BASE_URL}/api/transport/incoming-outgoing?eventId=${selectedEvent?.id}&type=Outgoing`,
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
//       setError("Failed to load outgoing transport list.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const formatDate = (dateString: string) => {
//     if (!dateString) return "-";

//     return new Date(dateString).toLocaleDateString(undefined, {
//       weekday: "short",
//       month: "short",
//       day: "numeric",
//     });
//   };

//   if (loading) return <IncomingListSkeleton />;

//   if (error)
//     return (
//       <div className="flex justify-center items-center min-h-screen text-red-500">
//         {error}
//       </div>
//     );

//   return (
//     <div
//       className="min-h-screen bg-[#F4F6F8] transition-all duration-300"
//       style={{
//         marginLeft: isMobileView ? 0 : "var(--drawer-width, 240px)",
//         padding: isMobileView ? "16px" : "32px",
//       }}
//     >
//       <div className="max-w-5xl mx-auto">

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

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

//           {transports.length === 0 ? (
//             <div className="col-span-full text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
//               <p className="text-gray-400">
//                 No outgoing transports found for this event.
//               </p>
//             </div>
//           ) : (
//             transports.map((item) => (
//               <TransportCard
//                 key={item.id}
//                 data={item}
//                 formatDate={formatDate}
//               />
//             ))
//           )}

//         </div>

//       </div>
//     </div>
//   );
// }

// const TransportCard = ({
//   data,
//   formatDate
// }: {
//   data: OutgoingTransport;
//   formatDate: (d: string) => string;
// }) => {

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

//   return (
//     <div className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow flex flex-col h-full">

//       <div className="p-5 border-b border-gray-100">

//         <div className="flex justify-between items-start mb-2">
//           <h3 className="font-bold text-gray-800 text-lg">
//             {data.point || "Unknown Point"}
//           </h3>

//           <span className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded border border-blue-100 font-medium">
//             Outgoing
//           </span>
//         </div>

//         <div className="text-sm text-gray-500 flex items-center gap-2 mt-2 flex-wrap">
//           <span>📅 {formatDate(data.date)}</span>
//           <span>⏰ {data.time || "TBA"}</span>
//           <span>{getMethodLabel(data.method)}</span>
//         </div>

//       </div>

//       <div className="p-5 flex-grow">

//         <p className="text-xs font-semibold text-gray-400 uppercase mb-3">
//           Passengers ({data.guests.length})
//         </p>

//         <div className="space-y-2 max-h-40 overflow-y-auto pr-1">

//           {data.guests.length > 0 ? (
//             data.guests.map((guest) => (
//               <div key={guest.id} className="flex items-center gap-2">
//                 <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold">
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

//         </div>
//       </div>

//       <div className="p-4 bg-gray-50 border-t border-gray-100 rounded-b-xl grid grid-cols-2 gap-3">

//         <Link
//           href={`/transport/outgoing/${data.id}/view`}
//           className="flex items-center justify-center px-4 py-2 bg-white border border-gray-300 text-gray-700 text-sm rounded-lg hover:bg-gray-100"
//         >
//           View Details
//         </Link>

//         <Link
//           href={`/transport/outgoing/${data.id}/edit`}
//           className="flex items-center justify-center px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700"
//         >
//           Edit
//         </Link>

//       </div>

//     </div>
//   );
// };

// export default withAuth(OutgoingListPage);

"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { withAuth } from "../../../../../src/components/withAuth";
import { useTheme, useMediaQuery, Tooltip } from "@mui/material";
import { useSelector } from "react-redux";
import { RootState } from "../../../../lib/store";
import { IncomingListSkeleton } from "../../../../components/ui/skeletons/incoming-list-skeleton";
import { Lock } from "lucide-react";
// ✅ RBAC
import { useAccess } from "../../../../hooks/useAccess";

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
  method?: string;
  guests: Guest[];
}

function OutgoingListPage() {
  const { data: session } = useSession();
  const selectedEvent = useSelector((state: RootState) => state.event.selectedEvent);

  // ✅ RBAC
  const { canWrite } = useAccess();
  const disabledTooltip = "You need 'Write' access to perform this action.";

  const [transports, setTransports] = useState<OutgoingTransport[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  const theme = useTheme();
  const isMobileView = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    if (selectedEvent?.id && session?.accessToken) {
      fetchOutgoingTransports();
    }
  }, [selectedEvent?.id, session?.accessToken]);

  const fetchOutgoingTransports = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        `${API_BASE_URL}/api/transport/incoming-outgoing?eventId=${selectedEvent?.id}&type=Outgoing`,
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
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  if (loading) return <IncomingListSkeleton />;

  if (error)
    return (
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
            <h1 className="text-3xl font-bold text-gray-800">Outgoing Departures</h1>
            <p className="text-gray-500 text-sm mt-1">
              Manage all airport/station drop-offs
            </p>
          </div>

          {/* ✅ RBAC: Active vs Locked "Create New" button */}
          {canWrite ? (
            <Link
              href="/transport/outgoing/create"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium shadow-sm transition-colors"
            >
              + Create New
            </Link>
          ) : (
            <Tooltip title={disabledTooltip}>
              <div className="bg-gray-300 text-gray-500 px-4 py-2 rounded-md text-sm font-medium shadow-sm cursor-not-allowed inline-flex items-center gap-2 select-none">
                <Lock size={16} /> Create New
              </div>
            </Tooltip>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {transports.length === 0 ? (
            <div className="col-span-full text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
              <p className="text-gray-400">
                No outgoing transports found for this event.
              </p>
            </div>
          ) : (
            transports.map((item) => (
              // ✅ Pass canWrite down to each card
              <TransportCard
                key={item.id}
                data={item}
                formatDate={formatDate}
                canWrite={canWrite}
                disabledTooltip={disabledTooltip}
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
  formatDate,
  canWrite,
  disabledTooltip,
}: {
  data: OutgoingTransport;
  formatDate: (d: string) => string;
  canWrite: boolean;
  disabledTooltip: string;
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

      <div className="p-5 border-b border-gray-100">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-gray-800 text-lg">
            {data.point || "Unknown Point"}
          </h3>
          <span className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded border border-blue-100 font-medium">
            Outgoing
          </span>
        </div>

        <div className="text-sm text-gray-500 flex items-center gap-2 mt-2 flex-wrap">
          <span>📅 {formatDate(data.date)}</span>
          <span>⏰ {data.time || "TBA"}</span>
          <span>{getMethodLabel(data.method)}</span>
        </div>
      </div>

      <div className="p-5 flex-grow">
        <p className="text-xs font-semibold text-gray-400 uppercase mb-3">
          Passengers ({data.guests.length})
        </p>

        <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
          {data.guests.length > 0 ? (
            data.guests.map((guest) => (
              <div key={guest.id} className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold">
                  {guest.first_name[0]}
                </div>
                <span className="text-sm text-gray-700 truncate">
                  {guest.first_name} {guest.last_name}
                </span>
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-400 italic">No passengers assigned</p>
          )}
        </div>
      </div>

      <div className="p-4 bg-gray-50 border-t border-gray-100 rounded-b-xl grid grid-cols-2 gap-3">

        {/* View Details — always accessible (read-only action) */}
        <Link
          href={`/transport/outgoing/${data.id}/view`}
          className="flex items-center justify-center px-4 py-2 bg-white border border-gray-300 text-gray-700 text-sm rounded-md font-medium hover:bg-gray-100 transition-colors"
        >
          View Details
        </Link>

        {/* ✅ RBAC: Active vs Locked "Edit" button */}
        {canWrite ? (
          <Link
            href={`/transport/outgoing/${data.id}/edit`}
            className="flex items-center justify-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-md font-medium shadow-sm transition-colors"
          >
            Edit
          </Link>
        ) : (
          <Tooltip title={disabledTooltip}>
            <div className="flex items-center justify-center gap-1 px-4 py-2 bg-gray-300 text-gray-500 text-sm rounded-md font-medium shadow-sm cursor-not-allowed select-none">
              <Lock size={14} /> Edit
            </div>
          </Tooltip>
        )}

      </div>
    </div>
  );
};

export default withAuth(OutgoingListPage);