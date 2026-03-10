// "use client";

// import React, { useEffect, useState } from "react";
// import Link from "next/link";
// import { useSession } from "next-auth/react";
// import { useSelector } from "react-redux";
// import { RootState } from "../../../../lib/store";
// import { withAuth } from "../../../../../src/components/withAuth";
// import { useTheme, useMediaQuery } from "@mui/material";
// import { PickupDropListSkeleton } from "../../../../components/ui/skeletons/pickup-drop-list-skeleton";

// type PickupDropDirection = "PICKUP" | "DROP";

// interface PickupDropGuest {
//   id: string;
//   first_name: string;
//   last_name: string;
//   side: string;
// }

// interface LinkedIOTransport {
//   id: string;
//   type: string | null;
//   point: string | null;
//   time: string | null;
//   date: string | null;
//   method?: string | null;
// }

// interface PickupDropItem {
//   id: string;
//   eventId: string;
//   direction: PickupDropDirection;
//   pickupPoint: string;
//   dropPoint: string;
//   date: string;
//   time: string;
//   vehicleNo: string;
//   vehicleType: "CAR" | "BUS";
//   capacityType: "FOUR" | "SIX" | "CUSTOM";
//   capacity: number;
//   driverName: string;
//   driverPhone: string;
//   ioTransport?: LinkedIOTransport | null;
//   guests: PickupDropGuest[];
// }

// function PickupDropListPage({
//   fixedDirection,
// }: {
//   fixedDirection?: PickupDropDirection;
// }) {
//   const { data: session } = useSession();
//   const { selectedEvent } = useSelector((state: RootState) => state.event);
//   const API_BASE_URL =
//     process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

//   const theme = useTheme();
//   const isMobileView = useMediaQuery(theme.breakpoints.down("md"));

//   const [items, setItems] = useState<PickupDropItem[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   const directionFilter = fixedDirection || "";
//   const isPickup = fixedDirection === "PICKUP";

//   useEffect(() => {
//     if (!selectedEvent?.id || !session?.accessToken) {
//       setLoading(false);
//       return;
//     }
//     fetchPickupDrop();
//   }, [selectedEvent?.id, session?.accessToken]);

//   const fetchPickupDrop = async () => {
//     try {
//       setLoading(true);

//       const params = new URLSearchParams({ eventId: selectedEvent!.id });
//       if (directionFilter) params.append("direction", directionFilter);

//       const res = await fetch(
//         `${API_BASE_URL}/api/pickup-drop?${params.toString()}`,
//         {
//           headers: {
//             Authorization: `Bearer ${session?.accessToken}`,
//             "Cache-Control": "no-cache",
//           },
//         }
//       );

//       if (!res.ok) throw new Error("Failed to fetch");

//       const data = await res.json();
//       setItems(Array.isArray(data) ? data : []);
//     } catch (err) {
//       setError("Unable to load pickup/drop schedules.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const formatDate = (iso: string) =>
//     new Date(iso).toLocaleDateString(undefined, {
//       weekday: "short",
//       month: "short",
//       day: "numeric",
//     });

//     if (loading) return <PickupDropListSkeleton />;

//   if (error)
//     return (
//       <div className="flex justify-center items-center min-h-screen text-red-500">
//         {error}
//       </div>
//     );

//   if (!selectedEvent?.id)
//     return (
//       <div className="flex justify-center items-center min-h-screen text-gray-500">
//         Select an event first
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
//       <div className="max-w-6xl mx-auto">

//         {/* Page Header */}
//         <div className="flex justify-between items-center mb-8">
//           <div>
//             <h1 className="text-3xl font-bold text-gray-800">
//               {isPickup ? "Pickup Arrivals" : "Drop Departures"}
//             </h1>
//             <p className="text-gray-500 text-sm mt-1">
//               {isPickup
//                 ? "Manage all guest pickup schedules"
//                 : "Manage all guest drop-off schedules"}
//             </p>
//           </div>

//           <Link
//             href={isPickup ? "/transport/pickup/create" : "/transport/drop/create"}
//             className="bg-pink-500 hover:bg-pink-600 text-white px-5 py-2 rounded-lg font-medium shadow-sm transition-colors"
//           >
//             + Create New
//           </Link>
//         </div>

//         {/* Cards Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {items.length === 0 ? (
//             <div className="col-span-full text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
//               <p className="text-gray-400">No schedules created yet.</p>
//             </div>
//           ) : (
//             items.map((item) => (
//               <PickupDropCard
//                 key={item.id}
//                 data={item}
//                 isPickup={isPickup}
//                 formatDate={formatDate}
//               />
//             ))
//           )}
//         </div>

//       </div>
//     </div>
//   );
// }

// /* ─── Card Component ─────────────────────────────────────────────────────── */

// const PickupDropCard = ({
//   data,
//   isPickup,
//   formatDate,
// }: {
//   data: PickupDropItem;
//   isPickup: boolean;
//   formatDate: (d: string) => string;
// }) => {

//   const getVehicleLabel = (type: string) => {
//     switch (type) {
//       case "BUS": return "🚌 Bus";
//       case "CAR": return "🚗 Car";
//       default: return type;
//     }
//   };

//   const badgeColor = isPickup
//     ? "bg-pink-50 text-pink-700 border-pink-100"
//     : "bg-purple-50 text-purple-700 border-purple-100";

//   const editBgColor = isPickup
//     ? "bg-pink-500 hover:bg-pink-600"
//     : "bg-purple-600 hover:bg-purple-700";

//   return (
//     <div className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow flex flex-col h-full">

//       {/* Header */}
//       <div className="p-5 border-b border-gray-100">
//         <div className="flex justify-between items-start mb-2">
//           <h3 className="font-bold text-gray-800 text-lg leading-tight">
//             {isPickup ? data.pickupPoint : data.dropPoint}
//           </h3>
//           <span className={`text-xs px-2 py-1 rounded border font-medium ${badgeColor}`}>
//             {isPickup ? "Pickup" : "Drop"}
//           </span>
//         </div>

//         <div className="text-sm text-gray-500 flex items-center gap-2 mt-2 flex-wrap">
//           <span>📅 {formatDate(data.date)}</span>
//           <span className="w-1 h-1 bg-gray-300 rounded-full" />
//           <span>⏰ {data.time || "TBA"}</span>
//           <span className="w-1 h-1 bg-gray-300 rounded-full" />
//           <span>{getVehicleLabel(data.vehicleType)}</span>
//         </div>
//       </div>

//       {/* Body */}
//       <div className="p-5 flex-grow">

//         {/* Vehicle & Driver Info */}
//         <div className="mb-4 space-y-1">
//           <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
//             Vehicle Details
//           </p>
//           <p className="text-sm text-gray-600">
//             🔢 {data.vehicleNo} &nbsp;•&nbsp; Capacity: {data.capacity}
//           </p>
//           <p className="text-sm text-gray-600">
//             👤 {data.driverName}
//             {data.driverPhone && (
//               <span className="text-gray-400"> · {data.driverPhone}</span>
//             )}
//           </p>
//         </div>

//         {/* Guests */}
//         <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
//           Passengers ({data.guests.length})
//         </p>

//         <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
//           {data.guests.length > 0 ? (
//             data.guests.map((guest) => (
//               <div key={guest.id} className="flex items-center gap-2">
//                 <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs text-gray-600 font-bold flex-shrink-0">
//                   {guest.first_name[0]}
//                 </div>
//                 <span className="text-sm text-gray-700 truncate">
//                   {guest.first_name} {guest.last_name}
//                 </span>
//               </div>
//             ))
//           ) : (
//             <p className="text-sm text-gray-400 italic">No passengers assigned</p>
//           )}
//         </div>
//       </div>

//       {/* Footer */}
//       <div className="p-4 bg-gray-50 border-t border-gray-100 rounded-b-xl grid grid-cols-2 gap-3">
//         <Link
//           href={`/transport/${isPickup ? "pickup" : "drop"}/${data.id}/view`}
//           className="flex items-center justify-center px-4 py-2 bg-white border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-100 transition-colors"
//         >
//           View Details
//         </Link>

//         <Link
//           href={`/transport/${isPickup ? "pickup" : "drop"}/${data.id}/edit`}
//           className={`flex items-center justify-center px-4 py-2 text-white text-sm font-medium rounded-lg transition-colors ${editBgColor}`}
//         >
//           Edit
//         </Link>
//       </div>

//     </div>
//   );
// };

// export default withAuth(PickupDropListPage);
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useSelector } from "react-redux";
import { RootState } from "../../../../lib/store";
import { withAuth } from "../../../../../src/components/withAuth";
import { useTheme, useMediaQuery, Tooltip } from "@mui/material";
import { Lock } from "lucide-react";
import { PickupDropListSkeleton } from "../../../../components/ui/skeletons/pickup-drop-list-skeleton";
// ✅ RBAC
import { useAccess } from "../../../../hooks/useAccess";

type PickupDropDirection = "PICKUP" | "DROP";

interface PickupDropGuest {
  id: string;
  first_name: string;
  last_name: string;
  side: string;
}

interface LinkedIOTransport {
  id: string;
  type: string | null;
  point: string | null;
  time: string | null;
  date: string | null;
  method?: string | null;
}

interface PickupDropItem {
  id: string;
  eventId: string;
  direction: PickupDropDirection;
  pickupPoint: string;
  dropPoint: string;
  date: string;
  time: string;
  vehicleNo: string;
  vehicleType: "CAR" | "BUS";
  capacityType: "FOUR" | "SIX" | "CUSTOM";
  capacity: number;
  driverName: string;
  driverPhone: string;
  ioTransport?: LinkedIOTransport | null;
  guests: PickupDropGuest[];
}

function PickupDropListPage({
  fixedDirection,
}: {
  fixedDirection?: PickupDropDirection;
}) {
  const { data: session } = useSession();
  const { selectedEvent } = useSelector((state: RootState) => state.event);
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  const theme = useTheme();
  const isMobileView = useMediaQuery(theme.breakpoints.down("md"));

  // ✅ RBAC
  const { canWrite } = useAccess();
  const disabledTooltip = "You need 'Write' access to perform this action.";

  const [items, setItems] = useState<PickupDropItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const directionFilter = fixedDirection || "";
  const isPickup = fixedDirection === "PICKUP";

  useEffect(() => {
    if (!selectedEvent?.id || !session?.accessToken) {
      setLoading(false);
      return;
    }
    fetchPickupDrop();
  }, [selectedEvent?.id, session?.accessToken]);

  const fetchPickupDrop = async () => {
    try {
      setLoading(true);

      const params = new URLSearchParams({ eventId: selectedEvent!.id });
      if (directionFilter) params.append("direction", directionFilter);

      const res = await fetch(
        `${API_BASE_URL}/api/pickup-drop?${params.toString()}`,
        {
          headers: {
            Authorization: `Bearer ${session?.accessToken}`,
            "Cache-Control": "no-cache",
          },
        }
      );

      if (!res.ok) throw new Error("Failed to fetch");

      const data = await res.json();
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      setError("Unable to load pickup/drop schedules.");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric",
    });

  if (loading) return <PickupDropListSkeleton />;

  if (error)
    return (
      <div className="flex justify-center items-center min-h-screen text-red-500">
        {error}
      </div>
    );

  if (!selectedEvent?.id)
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-500">
        Select an event first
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
      <div className="max-w-6xl mx-auto">

        {/* Page Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              {isPickup ? "Pickup Arrivals" : "Drop Departures"}
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              {isPickup
                ? "Manage all guest pickup schedules"
                : "Manage all guest drop-off schedules"}
            </p>
          </div>

          {/* ✅ RBAC: Active vs Locked "Create New" button */}
          {canWrite ? (
            <Link
              href={isPickup ? "/transport/pickup/create" : "/transport/drop/create"}
              className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-md text-sm font-medium shadow-sm transition-colors"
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

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.length === 0 ? (
            <div className="col-span-full text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
              <p className="text-gray-400">No schedules created yet.</p>
            </div>
          ) : (
            items.map((item) => (
              // ✅ Pass canWrite down to each card
              <PickupDropCard
                key={item.id}
                data={item}
                isPickup={isPickup}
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

/* ─── Card Component ─────────────────────────────────────────────────────── */

const PickupDropCard = ({
  data,
  isPickup,
  formatDate,
  canWrite,
  disabledTooltip,
}: {
  data: PickupDropItem;
  isPickup: boolean;
  formatDate: (d: string) => string;
  canWrite: boolean;
  disabledTooltip: string;
}) => {

  const getVehicleLabel = (type: string) => {
    switch (type) {
      case "BUS": return "🚌 Bus";
      case "CAR": return "🚗 Car";
      default: return type;
    }
  };

  const badgeColor = isPickup
    ? "bg-pink-50 text-pink-700 border-pink-100"
    : "bg-purple-50 text-purple-700 border-purple-100";

  // Active edit button colour — preserves pickup pink / drop purple
  const editActiveBg = isPickup
    ? "bg-pink-500 hover:bg-pink-600"
    : "bg-purple-600 hover:bg-purple-700";

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow flex flex-col h-full">

      {/* Header */}
      <div className="p-5 border-b border-gray-100">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-gray-800 text-lg leading-tight">
            {isPickup ? data.pickupPoint : data.dropPoint}
          </h3>
          <span className={`text-xs px-2 py-1 rounded border font-medium ${badgeColor}`}>
            {isPickup ? "Pickup" : "Drop"}
          </span>
        </div>

        <div className="text-sm text-gray-500 flex items-center gap-2 mt-2 flex-wrap">
          <span>📅 {formatDate(data.date)}</span>
          <span className="w-1 h-1 bg-gray-300 rounded-full" />
          <span>⏰ {data.time || "TBA"}</span>
          <span className="w-1 h-1 bg-gray-300 rounded-full" />
          <span>{getVehicleLabel(data.vehicleType)}</span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex-grow">

        {/* Vehicle & Driver Info */}
        <div className="mb-4 space-y-1">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            Vehicle Details
          </p>
          <p className="text-sm text-gray-600">
            🔢 {data.vehicleNo} &nbsp;•&nbsp; Capacity: {data.capacity}
          </p>
          <p className="text-sm text-gray-600">
            👤 {data.driverName}
            {data.driverPhone && (
              <span className="text-gray-400"> · {data.driverPhone}</span>
            )}
          </p>
        </div>

        {/* Guests */}
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
          Passengers ({data.guests.length})
        </p>

        <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
          {data.guests.length > 0 ? (
            data.guests.map((guest) => (
              <div key={guest.id} className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs text-gray-600 font-bold flex-shrink-0">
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

      {/* Footer */}
      <div className="p-4 bg-gray-50 border-t border-gray-100 rounded-b-xl grid grid-cols-2 gap-3">

        {/* View Details — always accessible (read-only action) */}
        <Link
          href={`/transport/${isPickup ? "pickup" : "drop"}/${data.id}/view`}
          className="flex items-center justify-center px-4 py-2 bg-white border border-gray-300 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-100 transition-colors"
        >
          View Details
        </Link>

        {/* ✅ RBAC: Active vs Locked "Edit" button */}
        {canWrite ? (
          <Link
            href={`/transport/${isPickup ? "pickup" : "drop"}/${data.id}/edit`}
            className={`flex items-center justify-center px-4 py-2 text-white text-sm font-medium rounded-md shadow-sm transition-colors ${editActiveBg}`}
          >
            Edit
          </Link>
        ) : (
          <Tooltip title={disabledTooltip}>
            <div className="flex items-center justify-center gap-1 px-4 py-2 bg-gray-300 text-gray-500 text-sm font-medium rounded-md shadow-sm cursor-not-allowed select-none">
              <Lock size={14} /> Edit
            </div>
          </Tooltip>
        )}

      </div>
    </div>
  );
};

export default withAuth(PickupDropListPage);