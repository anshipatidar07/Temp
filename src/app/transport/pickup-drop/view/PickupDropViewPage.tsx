// "use client";

// import React, { useEffect, useState, useMemo } from "react";
// import { useRouter, useParams } from "next/navigation";
// import Link from "next/link";
// import { useSession } from "next-auth/react";
// import { withAuth } from "../../../../../src/components/withAuth";
// import { useTheme, useMediaQuery } from "@mui/material";
// import { PickupDropViewSkeleton } from "../../../../components/ui/skeletons/pickup-drop-view-skeleton";

// // --- Types ---
// type PickupDropDirection = "PICKUP" | "DROP";

// interface PickupDropGuest {
//   id: string;
//   first_name: string;
//   last_name: string;
//   side: string;
//   phoneNo?: string | null;
//   gender?: string;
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

// function PickupDropViewPage({
//   fixedDirection,
// }: {
//   fixedDirection?: PickupDropDirection;
// }) {
//   const router = useRouter();
//   const params = useParams();
//   const id = params?.id as string;
//   const { data: session } = useSession();

//   const [item, setItem] = useState<PickupDropItem | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [searchTerm, setSearchTerm] = useState("");

//   const API_BASE_URL =
//     process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

//   const isPickup = fixedDirection === "PICKUP";

//   const theme = useTheme();
//   const isMobileView = useMediaQuery(theme.breakpoints.down("md"));
//   const accentFrom = isPickup ? "from-pink-500" : "from-purple-600";
//   const accentTo = isPickup ? "to-pink-600" : "to-purple-700";
//   const accentRing = isPickup ? "focus:ring-pink-400" : "focus:ring-purple-400";
//   const accentAvatar = isPickup
//     ? "bg-pink-100 text-pink-600"
//     : "bg-purple-100 text-purple-600";
//   const accentSpinner = isPickup ? "border-pink-500" : "border-purple-600";
//   const editBtnClass = isPickup
//     ? "bg-pink-500 hover:bg-pink-600"
//     : "bg-purple-600 hover:bg-purple-700";

//   useEffect(() => {
//     if (id && session?.accessToken) fetchItem();
//   }, [id, session?.accessToken]);

//   const fetchItem = async () => {
//     try {
//       setLoading(true);
//       const res = await fetch(`${API_BASE_URL}/api/pickup-drop/${id}`, {
//         headers: {
//           Authorization: `Bearer ${session?.accessToken}`,
//           "Cache-Control": "no-cache",
//         },
//       });
//       if (!res.ok) throw new Error("Failed to fetch");
//       const data = await res.json();
//       setItem(data);
//     } catch (err) {
//       setError("Could not load schedule details.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const formatDate = (iso: string) => {
//     if (!iso) return "—";
//     return new Date(iso).toLocaleDateString(undefined, {
//       weekday: "long",
//       year: "numeric",
//       month: "long",
//       day: "numeric",
//     });
//   };

//   const getVehicleLabel = (type: string) => {
//     switch (type) {
//       case "BUS": return "🚌 Bus";
//       case "CAR": return "🚗 Car";
//       default: return type;
//     }
//   };

//   const getMethodLabel = (method?: string | null) => {
//     if (!method) return "Not specified";
//     switch (method) {
//       case "TRAIN": return "🚆 Train";
//       case "FLIGHT": return "✈️ Flight";
//       case "BUS": return "🚌 Bus";
//       case "CAR": return "🚗 Car";
//       default: return method;
//     }
//   };

//   const filteredGuests = useMemo(() => {
//     if (!item) return [];
//     return item.guests.filter((g) =>
//       `${g.first_name} ${g.last_name}`
//         .toLowerCase()
//         .includes(searchTerm.toLowerCase())
//     );
//   }, [item, searchTerm]);

//   if (loading) return <PickupDropViewSkeleton />;


//   if (error || !item)
//     return (
//       <div className="flex justify-center items-center min-h-screen text-red-500">
//         {error || "Schedule not found"}
//       </div>
//     );

//   const point = isPickup ? item.pickupPoint : item.dropPoint;

//   return (
//     <div
//       className="min-h-screen bg-gray-50 transition-all duration-300"
//       style={{
//         marginLeft: isMobileView ? 0 : "var(--drawer-width, 240px)",
//         padding: isMobileView ? "16px" : "40px",
//       }}
//     >
//       <div className="max-w-4xl mx-auto">

//         {/* Navigation Header */}
//         <div className="flex items-center justify-between mb-6">
//           <button
//             onClick={() => router.back()}
//             className="flex items-center text-gray-500 hover:text-gray-800 transition-colors text-sm"
//           >
//             ← Back to List
//           </button>

//           <Link
//             href={`/transport/${isPickup ? "pickup" : "drop"}/${id}/edit`}
//             className={`px-4 py-2 text-white rounded-lg font-medium text-sm transition-colors shadow-sm ${editBtnClass}`}
//           >
//             Edit Details
//           </Link>
//         </div>

//         <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">

//           {/* Header Banner */}
//           <div className={`bg-gradient-to-r ${accentFrom} ${accentTo} px-8 py-6 text-white`}>
//             <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
//               <div>
//                 <span className="inline-block px-2 py-1 bg-white/20 rounded text-xs font-semibold mb-2 backdrop-blur-sm">
//                   {isPickup ? "PICKUP" : "DROP"}
//                 </span>
//                 <h1 className="text-2xl md:text-3xl font-bold">{point}</h1>
//                 <p className="mt-2 text-sm opacity-80">
//                   {getVehicleLabel(item.vehicleType)}&nbsp;·&nbsp;{item.vehicleNo}&nbsp;·&nbsp;Capacity: {item.capacity}
//                 </p>
//               </div>
//               <div className="text-right shrink-0">
//                 <p className="text-lg opacity-90">{item.time || "Time TBA"}</p>
//                 <p className="font-medium opacity-80 text-sm">{formatDate(item.date)}</p>
//               </div>
//             </div>
//           </div>

//           {/* Driver & Linked Transport */}
//           <div className="px-8 pt-6 pb-2 grid grid-cols-1 md:grid-cols-2 gap-4">

//             {/* Driver */}
//             <div className="bg-gray-50 rounded-xl border border-gray-100 p-4">
//               <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
//                 Driver Details
//               </p>
//               <div className="space-y-2">
//                 <p className="text-sm text-gray-700">
//                   <span className="mr-2">👤</span>
//                   <span className="font-medium">{item.driverName || "—"}</span>
//                 </p>
//                 <p className="text-sm text-gray-700">
//                   <span className="mr-2">📞</span>
//                   {item.driverPhone || "—"}
//                 </p>
//               </div>
//             </div>

//             {/* Linked IO Transport */}
//             {item.ioTransport ? (
//               <div className="bg-gray-50 rounded-xl border border-gray-100 p-4">
//                 <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
//                   Linked Transport
//                 </p>
//                 <div className="space-y-2">
//                   <p className="text-sm text-gray-700">
//                     <span className="mr-2">🔗</span>{item.ioTransport.type || "—"}
//                   </p>
//                   <p className="text-sm text-gray-700">
//                     <span className="mr-2">📍</span>{item.ioTransport.point || "—"}
//                   </p>
//                   <p className="text-sm text-gray-700">
//                     <span className="mr-2">⏰</span>{item.ioTransport.time || "—"}
//                   </p>
//                   <p className="text-sm text-gray-700">
//                     <span className="mr-2">🚌</span>{getMethodLabel(item.ioTransport.method)}
//                   </p>
//                 </div>
//               </div>
//             ) : (
//               <div className="bg-gray-50 rounded-xl border border-dashed border-gray-200 p-4 flex items-center justify-center">
//                 <p className="text-sm text-gray-400 italic">No linked transport</p>
//               </div>
//             )}
//           </div>

//           {/* Passenger Section */}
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
//                 className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:outline-none ${accentRing}`}
//               />
//             </div>

//             {filteredGuests.length === 0 ? (
//               <div className="text-center py-10 bg-gray-50 rounded-lg border border-dashed border-gray-200">
//                 <p className="text-gray-400 italic">No matching passengers found.</p>
//               </div>
//             ) : (
//               <div className="max-h-96 overflow-y-auto pr-2 grid grid-cols-1 md:grid-cols-2 gap-4">
//                 {filteredGuests.map((guest) => (
//                   <div
//                     key={guest.id}
//                     className="flex items-start p-4 rounded-xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-sm hover:border-gray-200 transition-all"
//                   >
//                     <div
//                       className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg mr-4 shrink-0 ${accentAvatar}`}
//                     >
//                       {guest.first_name[0]}
//                     </div>
//                     <div>
//                       <h3 className="font-bold text-gray-800">
//                         {guest.first_name} {guest.last_name}
//                       </h3>
//                       <div className="text-sm text-gray-500 mt-1 space-y-1">
//                         {guest.phoneNo && (
//                           <p className="flex items-center gap-2">
//                             📞 {guest.phoneNo}
//                           </p>
//                         )}
//                         {guest.side && (
//                           <p className="flex items-center gap-2 capitalize">
//                             👥 {guest.side}
//                           </p>
//                         )}
//                         {guest.gender && (
//                           <p className="flex items-center gap-2 capitalize">
//                             👤 {guest.gender}
//                           </p>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>

          

//         </div>
//       </div>
//     </div>
//   );
// }

// export default withAuth(PickupDropViewPage);
"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { withAuth } from "../../../../../src/components/withAuth";
import { useTheme, useMediaQuery, Tooltip } from "@mui/material";
import { Lock } from "lucide-react";
import { PickupDropViewSkeleton } from "../../../../components/ui/skeletons/pickup-drop-view-skeleton";
// ✅ RBAC
import { useAccess } from "../../../../hooks/useAccess";

// --- Types ---
type PickupDropDirection = "PICKUP" | "DROP";

interface PickupDropGuest {
  id: string;
  first_name: string;
  last_name: string;
  side: string;
  phoneNo?: string | null;
  gender?: string;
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

function PickupDropViewPage({
  fixedDirection,
}: {
  fixedDirection?: PickupDropDirection;
}) {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;
  const { data: session } = useSession();

  // ✅ RBAC
  const { canWrite } = useAccess();
  const disabledTooltip = "You need 'Write' access to perform this action.";

  const [item, setItem] = useState<PickupDropItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  const isPickup = fixedDirection === "PICKUP";

  const theme = useTheme();
  const isMobileView = useMediaQuery(theme.breakpoints.down("md"));

  const accentFrom = isPickup ? "from-pink-500" : "from-purple-600";
  const accentTo = isPickup ? "to-pink-600" : "to-purple-700";
  const accentRing = isPickup ? "focus:ring-pink-400" : "focus:ring-purple-400";
  const accentAvatar = isPickup
    ? "bg-pink-100 text-pink-600"
    : "bg-purple-100 text-purple-600";
  // Active edit button colour — preserves pickup pink / drop purple
  const editActiveBg = isPickup
    ? "bg-pink-500 hover:bg-pink-600"
    : "bg-purple-600 hover:bg-purple-700";

  useEffect(() => {
    if (id && session?.accessToken) fetchItem();
  }, [id, session?.accessToken]);

  const fetchItem = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE_URL}/api/pickup-drop/${id}`, {
        headers: {
          Authorization: `Bearer ${session?.accessToken}`,
          "Cache-Control": "no-cache",
        },
      });
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setItem(data);
    } catch (err) {
      setError("Could not load schedule details.");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (iso: string) => {
    if (!iso) return "—";
    return new Date(iso).toLocaleDateString(undefined, {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getVehicleLabel = (type: string) => {
    switch (type) {
      case "BUS": return "🚌 Bus";
      case "CAR": return "🚗 Car";
      default: return type;
    }
  };

  const getMethodLabel = (method?: string | null) => {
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
    if (!item) return [];
    return item.guests.filter((g) =>
      `${g.first_name} ${g.last_name}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );
  }, [item, searchTerm]);

  if (loading) return <PickupDropViewSkeleton />;

  if (error || !item)
    return (
      <div className="flex justify-center items-center min-h-screen text-red-500">
        {error || "Schedule not found"}
      </div>
    );

  const point = isPickup ? item.pickupPoint : item.dropPoint;

  return (
    <div
      className="min-h-screen bg-gray-50 transition-all duration-300"
      style={{
        marginLeft: isMobileView ? 0 : "var(--drawer-width, 240px)",
        padding: isMobileView ? "16px" : "40px",
      }}
    >
      <div className="max-w-4xl mx-auto">

        {/* Navigation Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => router.back()}
            className="flex items-center text-gray-500 hover:text-gray-800 transition-colors text-sm"
          >
            ← Back to List
          </button>

          {/* ✅ RBAC: Active vs Locked "Edit Details" button */}
          {canWrite ? (
            <Link
              href={`/transport/${isPickup ? "pickup" : "drop"}/${id}/edit`}
              className={`px-4 py-2 text-white rounded-md text-sm font-medium shadow-sm transition-colors ${editActiveBg}`}
            >
              Edit Details
            </Link>
          ) : (
            <Tooltip title={disabledTooltip}>
              <div className="px-4 py-2 bg-gray-300 text-gray-500 rounded-md text-sm font-medium shadow-sm cursor-not-allowed inline-flex items-center gap-2 select-none">
                <Lock size={15} /> Edit Details
              </div>
            </Tooltip>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">

          {/* Header Banner */}
          <div className={`bg-gradient-to-r ${accentFrom} ${accentTo} px-8 py-6 text-white`}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="inline-block px-2 py-1 bg-white/20 rounded text-xs font-semibold mb-2 backdrop-blur-sm">
                  {isPickup ? "PICKUP" : "DROP"}
                </span>
                <h1 className="text-2xl md:text-3xl font-bold">{point}</h1>
                <p className="mt-2 text-sm opacity-80">
                  {getVehicleLabel(item.vehicleType)}&nbsp;·&nbsp;{item.vehicleNo}&nbsp;·&nbsp;Capacity: {item.capacity}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-lg opacity-90">{item.time || "Time TBA"}</p>
                <p className="font-medium opacity-80 text-sm">{formatDate(item.date)}</p>
              </div>
            </div>
          </div>

          {/* Driver & Linked Transport */}
          <div className="px-8 pt-6 pb-2 grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* Driver */}
            <div className="bg-gray-50 rounded-xl border border-gray-100 p-4">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                Driver Details
              </p>
              <div className="space-y-2">
                <p className="text-sm text-gray-700">
                  <span className="mr-2">👤</span>
                  <span className="font-medium">{item.driverName || "—"}</span>
                </p>
                <p className="text-sm text-gray-700">
                  <span className="mr-2">📞</span>
                  {item.driverPhone || "—"}
                </p>
              </div>
            </div>

            {/* Linked IO Transport */}
            {item.ioTransport ? (
              <div className="bg-gray-50 rounded-xl border border-gray-100 p-4">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                  Linked Transport
                </p>
                <div className="space-y-2">
                  <p className="text-sm text-gray-700">
                    <span className="mr-2">🔗</span>{item.ioTransport.type || "—"}
                  </p>
                  <p className="text-sm text-gray-700">
                    <span className="mr-2">📍</span>{item.ioTransport.point || "—"}
                  </p>
                  <p className="text-sm text-gray-700">
                    <span className="mr-2">⏰</span>{item.ioTransport.time || "—"}
                  </p>
                  <p className="text-sm text-gray-700">
                    <span className="mr-2">🚌</span>{getMethodLabel(item.ioTransport.method)}
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-gray-50 rounded-xl border border-dashed border-gray-200 p-4 flex items-center justify-center">
                <p className="text-sm text-gray-400 italic">No linked transport</p>
              </div>
            )}
          </div>

          {/* Passenger Section */}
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
                className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:outline-none ${accentRing}`}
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
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg mr-4 shrink-0 ${accentAvatar}`}
                    >
                      {guest.first_name[0]}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">
                        {guest.first_name} {guest.last_name}
                      </h3>
                      <div className="text-sm text-gray-500 mt-1 space-y-1">
                        {guest.phoneNo && (
                          <p className="flex items-center gap-2">📞 {guest.phoneNo}</p>
                        )}
                        {guest.side && (
                          <p className="flex items-center gap-2 capitalize">👥 {guest.side}</p>
                        )}
                        {guest.gender && (
                          <p className="flex items-center gap-2 capitalize">👤 {guest.gender}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default withAuth(PickupDropViewPage);