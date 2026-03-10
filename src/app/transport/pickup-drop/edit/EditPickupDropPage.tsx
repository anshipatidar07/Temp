// "use client";

// import React, { useEffect, useMemo, useState } from "react";
// import { useRouter, useParams } from "next/navigation";
// import { useSession } from "next-auth/react";
// import { useSelector } from "react-redux";
// import { RootState } from "../../../../lib/store";
// import { withAuth } from "../../../../../src/components/withAuth";
// import { useTheme, useMediaQuery } from "@mui/material";
// import { CreatePickupDropSkeleton } from "../../../../components/ui/skeletons/create-pickup-drop-skeleton";

// type PickupDropDirection = "PICKUP" | "DROP";

// interface IOGuest {
//   id: string;
//   first_name: string;
//   last_name: string;
//   side: string;
// }

// interface IOTransport {
//   id: string;
//   time: string | null;
//   date: string;
//   point: string | null;
//   type: "Incoming" | "Outgoing" | string;
//   method?: string;
//   guests: IOGuest[];
// }

// function EditPickupDropPage({
//   fixedDirection,
// }: {
//   fixedDirection?: PickupDropDirection;
// }) {
//   const router = useRouter();
//   const params = useParams();
//   const id = params?.id as string;
//   const { data: session } = useSession();
//   const { selectedEvent } = useSelector((state: RootState) => state.event);

//   const theme = useTheme();
//   const isMobileView = useMediaQuery(theme.breakpoints.down("md"));

//   const API_BASE_URL =
//     process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

//   const isPickup = fixedDirection === "PICKUP";

//   // Form state
//   const [pickupPoint, setPickupPoint] = useState("");
//   const [dropPoint, setDropPoint] = useState("");
//   const [date, setDate] = useState("");
//   const [time, setTime] = useState("");
//   const [vehicleNo, setVehicleNo] = useState("");
//   const [vehicleType, setVehicleType] = useState<"CAR" | "BUS">("CAR");
//   const [capacityType, setCapacityType] = useState<"FOUR" | "SIX" | "CUSTOM">("FOUR");
//   const [capacity, setCapacity] = useState<number>(4);
//   const [driverName, setDriverName] = useState("");
//   const [driverPhone, setDriverPhone] = useState("");
//   const [linkedIOId, setLinkedIOId] = useState("");
//   const [selectedGuestIds, setSelectedGuestIds] = useState<string[]>([]);
//   const [guestSearch, setGuestSearch] = useState("");

//   // IO transports for linking + guest grouping
//   const [incomingIO, setIncomingIO] = useState<IOTransport[]>([]);
//   const [outgoingIO, setOutgoingIO] = useState<IOTransport[]>([]);

//   const [loadingData, setLoadingData] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const vehicleRegex = /^[A-Z]{2}\s?[0-9]{1,2}\s?[A-Z]{1,2}\s?[0-9]{4}$/i;

//   const formatDate = (dateString: string) =>
//     new Date(dateString).toLocaleDateString("en-IN", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });

//   // Fetch existing record + IO transports in parallel
//   useEffect(() => {
//     if (!id || !session?.accessToken) return;
//     fetchAll();
//   }, [id, session?.accessToken]);

//   const fetchAll = async () => {
//     try {
//       setLoadingData(true);
//       setError(null);

//       const headers = { Authorization: `Bearer ${session?.accessToken}` };

//       const [recordRes, incomingRes, outgoingRes] = await Promise.all([
//         fetch(`${API_BASE_URL}/api/pickup-drop/${id}`, { headers }),
//         fetch(`${API_BASE_URL}/api/transport/incoming-outgoing?type=Incoming`, { headers }),
//         fetch(`${API_BASE_URL}/api/transport/incoming-outgoing?type=Outgoing`, { headers }),
//       ]);

//       if (!recordRes.ok) throw new Error("Failed to load schedule");
//       if (!incomingRes.ok || !outgoingRes.ok)
//         throw new Error("Failed to load transports");

//       const record = await recordRes.json();
//       const incomingData = await incomingRes.json();
//       const outgoingData = await outgoingRes.json();

//       // Populate form with existing data
//       setPickupPoint(record.pickupPoint || "");
//       setDropPoint(record.dropPoint || "");
//       setDate(record.date ? record.date.split("T")[0] : "");
//       setTime(record.time || "");
//       setVehicleNo(record.vehicleNo || "");
//       setVehicleType(record.vehicleType || "CAR");
//       setCapacityType(record.capacityType || "FOUR");
//       setCapacity(record.capacity || 4);
//       setDriverName(record.driverName || "");
//       setDriverPhone(record.driverPhone || "");
//       setLinkedIOId(record.ioTransportId || "");
//       setSelectedGuestIds((record.guests || []).map((g: IOGuest) => g.id));

//       setIncomingIO(Array.isArray(incomingData) ? incomingData : []);
//       setOutgoingIO(Array.isArray(outgoingData) ? outgoingData : []);
//     } catch (err: any) {
//       setError(err.message || "Failed to load data.");
//     } finally {
//       setLoadingData(false);
//     }
//   };

//   const allIOTransports = useMemo(() => {
//     return [...incomingIO, ...outgoingIO].sort((a, b) => {
//       const dateA = new Date(`${a.date}T${a.time || "00:00"}`).getTime();
//       const dateB = new Date(`${b.date}T${b.time || "00:00"}`).getTime();
//       return dateA - dateB;
//     });
//   }, [incomingIO, outgoingIO]);

//   const groupedGuests = useMemo(() => {
//     const groups: { key: string; label: string; guests: IOGuest[] }[] = [];
//     for (const io of allIOTransports) {
//       if (!io.guests || io.guests.length === 0) continue;
//       groups.push({
//         key: io.id,
//         label: `${io.type} • ${io.point || "-"} • ${formatDate(io.date)} • ${io.time || "TBA"}`,
//         guests: io.guests,
//       });
//     }
//     return groups;
//   }, [allIOTransports]);

//   // When linked IO changes, auto-select its guests (but preserve manual edits)
//   const prevLinkedIOId = React.useRef(linkedIOId);
//   useEffect(() => {
//     if (prevLinkedIOId.current === linkedIOId) return;
//     prevLinkedIOId.current = linkedIOId;

//     if (!linkedIOId) {
//       setSelectedGuestIds([]);
//       return;
//     }
//     const linked = allIOTransports.find((io) => io.id === linkedIOId);
//     if (linked) setSelectedGuestIds(linked.guests.map((g) => g.id));
//   }, [linkedIOId, allIOTransports]);

//   const filteredGuestsByGroup = (guests: IOGuest[]) =>
//     guests.filter((g) =>
//       `${g.first_name} ${g.last_name}`
//         .toLowerCase()
//         .includes(guestSearch.toLowerCase())
//     );

//   const toggleGuest = (guestId: string) => {
//     setSelectedGuestIds((prev) =>
//       prev.includes(guestId) ? prev.filter((id) => id !== guestId) : [...prev, guestId]
//     );
//   };

//   useEffect(() => {
//     if (capacityType === "FOUR") setCapacity(4);
//     if (capacityType === "SIX") setCapacity(6);
//   }, [capacityType]);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!vehicleRegex.test(vehicleNo)) {
//       setError("Enter valid vehicle number (MH 01 AB 1234)");
//       return;
//     }

//     try {
//       setSubmitting(true);
//       setError(null);

//       const payload = {
//         pickupPoint: isPickup ? pickupPoint : null,
//         dropPoint: !isPickup ? dropPoint : null,
//         date,
//         time,
//         vehicleNo,
//         vehicleType,
//         capacityType,
//         capacity,
//         driverName,
//         driverPhone,
//         ioTransportId: linkedIOId || null,
//         guestIds: selectedGuestIds,
//       };

//       const res = await fetch(`${API_BASE_URL}/api/pickup-drop/${id}`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${session?.accessToken}`,
//         },
//         body: JSON.stringify(payload),
//       });

//       if (!res.ok) throw new Error("Failed to update schedule");

//       router.push(
//         isPickup ? "/transport/pickup/list" : "/transport/drop/list"
//       );
//     } catch (err: any) {
//       setError(err.message || "Something went wrong.");
//       setSubmitting(false);
//     }
//   };

//   if (!selectedEvent?.id) {
//     return (
//       <div className="min-h-screen flex items-center justify-center text-gray-500">
//         Please select an event first.
//       </div>
//     );
//   }

//   if (loadingData) return <CreatePickupDropSkeleton />;

//   return (
//     <div
//       className="min-h-screen bg-gray-50 transition-all duration-300"
//       style={{
//         marginLeft: isMobileView ? 0 : "var(--drawer-width, 240px)",
//         padding: isMobileView ? "16px" : "32px",
//       }}
//     >
//       <div className="max-w-5xl mx-auto">
//         <div className="bg-white rounded-2xl shadow-lg border border-gray-100">

//           {/* Header */}
//           <div className="px-6 py-4 border-b border-gray-100">
//             <h1 className="page-title text-2xl">
//               {isPickup ? "Edit Pickup Transport" : "Edit Drop Transport"}
//             </h1>
//             <p className="small-text">
//               For event: {selectedEvent?.name || "Loading…"}
//             </p>
//           </div>

//           <form
//             onSubmit={handleSubmit}
//             className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6"
//           >

//             {/* LEFT SIDE */}
//             <div className="space-y-4">

//               {error && (
//                 <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-100">
//                   {error}
//                 </div>
//               )}

//               {/* Point */}
//               {isPickup ? (
//                 <div>
//                   <label className="label-text mb-1 block">Pickup Point</label>
//                   <input
//                     required
//                     value={pickupPoint}
//                     onChange={(e) => setPickupPoint(e.target.value)}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
//                     placeholder="e.g. Hotel A"
//                   />
//                 </div>
//               ) : (
//                 <div>
//                   <label className="label-text mb-1 block">Drop Point</label>
//                   <input
//                     required
//                     value={dropPoint}
//                     onChange={(e) => setDropPoint(e.target.value)}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
//                     placeholder="e.g. Venue"
//                   />
//                 </div>
//               )}

//               {/* Date & Time */}
//               <div className="grid grid-cols-2 gap-3">
//                 <div>
//                   <label className="label-text mb-1 block">Date</label>
//                   <input
//                     required
//                     type="date"
//                     value={date}
//                     onChange={(e) => setDate(e.target.value)}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
//                   />
//                 </div>
//                 <div>
//                   <label className="label-text mb-1 block">Time</label>
//                   <input
//                     required
//                     type="time"
//                     value={time}
//                     onChange={(e) => setTime(e.target.value)}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
//                   />
//                 </div>
//               </div>

//               {/* Vehicle */}
//               <div className="grid grid-cols-2 gap-3">
//                 <div>
//                   <label className="label-text mb-1 block">Vehicle Number</label>
//                   <input
//                     required
//                     value={vehicleNo}
//                     onChange={(e) => setVehicleNo(e.target.value.toUpperCase())}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
//                     placeholder="MH 01 AB 1234"
//                   />
//                 </div>
//                 <div>
//                   <label className="label-text mb-1 block">Vehicle Type</label>
//                   <select
//                     value={vehicleType}
//                     onChange={(e) => setVehicleType(e.target.value as "CAR" | "BUS")}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white"
//                   >
//                     <option value="CAR">Car</option>
//                     <option value="BUS">Bus</option>
//                   </select>
//                 </div>
//               </div>

//               {/* Capacity */}
//               <div className="grid grid-cols-2 gap-3">
//                 <div>
//                   <label className="label-text mb-1 block">Capacity Type</label>
//                   <select
//                     value={capacityType}
//                     onChange={(e) =>
//                       setCapacityType(e.target.value as "FOUR" | "SIX" | "CUSTOM")
//                     }
//                     className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white"
//                   >
//                     <option value="FOUR">4 seats</option>
//                     <option value="SIX">6 seats</option>
//                     <option value="CUSTOM">Custom</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="label-text mb-1 block">Capacity</label>
//                   <input
//                     required
//                     type="number"
//                     min={1}
//                     value={capacity}
//                     onChange={(e) => setCapacity(Number(e.target.value) || 0)}
//                     disabled={capacityType !== "CUSTOM"}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm disabled:bg-gray-50"
//                   />
//                 </div>
//               </div>

//               {/* Driver */}
//               <div className="grid grid-cols-2 gap-3">
//                 <div>
//                   <label className="label-text mb-1 block">Driver Name</label>
//                   <input
//                     required
//                     value={driverName}
//                     onChange={(e) => setDriverName(e.target.value)}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
//                   />
//                 </div>
//                 <div>
//                   <label className="label-text mb-1 block">Driver Phone</label>
//                   <input
//                     required
//                     value={driverPhone}
//                     onChange={(e) => setDriverPhone(e.target.value)}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
//                   />
//                 </div>
//               </div>

//               {/* Link IO */}
//               <div>
//                 <label className="label-text mb-1 block">
//                   Link to Arrival / Departure (Optional)
//                 </label>
//                 <select
//                   value={linkedIOId}
//                   onChange={(e) => setLinkedIOId(e.target.value)}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white"
//                 >
//                   <option value="">Not linked</option>
//                   {allIOTransports.map((io) => (
//                     <option key={io.id} value={io.id}>
//                       {io.type} • {io.point || "-"} • {formatDate(io.date)} •{" "}
//                       {io.time || "TBA"}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//             </div>

//             {/* RIGHT SIDE — GUEST PANEL */}
//             <div>
//               <label className="label-text mb-1 block">
//                 Guests grouped by Incoming / Outgoing
//               </label>

//               <input
//                 type="text"
//                 value={guestSearch}
//                 onChange={(e) => setGuestSearch(e.target.value)}
//                 placeholder="Search guest by name…"
//                 className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm mb-3"
//               />

//               <div className="max-h-[460px] overflow-y-auto space-y-3 border border-gray-100 rounded-lg p-2 bg-gray-50">
//                 {groupedGuests.length === 0 ? (
//                   <p className="text-sm text-gray-400 italic text-center py-6">
//                     No guests found in any transport.
//                   </p>
//                 ) : (
//                   groupedGuests.map((group) => {
//                     const guests = filteredGuestsByGroup(group.guests);
//                     if (guests.length === 0) return null;
//                     return (
//                       <div
//                         key={group.key}
//                         className="bg-white rounded-lg border border-gray-200 p-3"
//                       >
//                         <p className="small-text font-semibold mb-2">{group.label}</p>
//                         <div className="space-y-1">
//                           {guests.map((g) => {
//                             const checked = selectedGuestIds.includes(g.id);
//                             return (
//                               <label
//                                 key={g.id}
//                                 className="flex items-center gap-2 text-xs cursor-pointer"
//                               >
//                                 <input
//                                   type="checkbox"
//                                   checked={checked}
//                                   onChange={() => toggleGuest(g.id)}
//                                   className="w-3 h-3"
//                                 />
//                                 <span className="truncate">
//                                   {g.first_name} {g.last_name} • {g.side}
//                                 </span>
//                               </label>
//                             );
//                           })}
//                         </div>
//                       </div>
//                     );
//                   })
//                 )}
//               </div>

//               <div className="flex justify-end gap-3 pt-2 mt-3">
//                 <button
//                   type="button"
//                   onClick={() => router.back()}
//                   className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className={`px-6 py-2 text-white rounded-lg text-sm font-semibold shadow-sm disabled:opacity-60 transition-colors ${
//                     isPickup
//                       ? "bg-pink-500 hover:bg-pink-600"
//                       : "bg-purple-600 hover:bg-purple-700"
//                   }`}
//                 >
//                   {submitting ? "Saving…" : "Save Changes"}
//                 </button>
//               </div>
//             </div>

//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default withAuth(EditPickupDropPage);
"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { useSelector } from "react-redux";
import { RootState } from "../../../../lib/store";
import { withAuth } from "../../../../../src/components/withAuth";
import { useTheme, useMediaQuery, Tooltip } from "@mui/material";
import { Lock } from "lucide-react";
import { CreatePickupDropSkeleton } from "../../../../components/ui/skeletons/create-pickup-drop-skeleton";
// ✅ RBAC
import { useAccess } from "../../../../hooks/useAccess";

type PickupDropDirection = "PICKUP" | "DROP";

interface IOGuest {
  id: string;
  first_name: string;
  last_name: string;
  side: string;
}

interface IOTransport {
  id: string;
  time: string | null;
  date: string;
  point: string | null;
  type: "Incoming" | "Outgoing" | string;
  method?: string;
  guests: IOGuest[];
}

function EditPickupDropPage({
  fixedDirection,
}: {
  fixedDirection?: PickupDropDirection;
}) {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;
  const { data: session } = useSession();
  const { selectedEvent } = useSelector((state: RootState) => state.event);

  const theme = useTheme();
  const isMobileView = useMediaQuery(theme.breakpoints.down("md"));

  // ✅ RBAC
  const { canWrite } = useAccess();
  const disabledTooltip = "You need 'Write' access to perform this action.";

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  const isPickup = fixedDirection === "PICKUP";

  // Form state
  const [pickupPoint, setPickupPoint] = useState("");
  const [dropPoint, setDropPoint] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [vehicleNo, setVehicleNo] = useState("");
  const [vehicleType, setVehicleType] = useState<"CAR" | "BUS">("CAR");
  const [capacityType, setCapacityType] = useState<"FOUR" | "SIX" | "CUSTOM">("FOUR");
  const [capacity, setCapacity] = useState<number>(4);
  const [driverName, setDriverName] = useState("");
  const [driverPhone, setDriverPhone] = useState("");
  const [linkedIOId, setLinkedIOId] = useState("");
  const [selectedGuestIds, setSelectedGuestIds] = useState<string[]>([]);
  const [guestSearch, setGuestSearch] = useState("");

  const [incomingIO, setIncomingIO] = useState<IOTransport[]>([]);
  const [outgoingIO, setOutgoingIO] = useState<IOTransport[]>([]);

  const [loadingData, setLoadingData] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const vehicleRegex = /^[A-Z]{2}\s?[0-9]{1,2}\s?[A-Z]{1,2}\s?[0-9]{4}$/i;

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  useEffect(() => {
    if (!id || !session?.accessToken) return;
    fetchAll();
  }, [id, session?.accessToken]);

  const fetchAll = async () => {
    try {
      setLoadingData(true);
      setError(null);

      const headers = { Authorization: `Bearer ${session?.accessToken}` };

      const [recordRes, incomingRes, outgoingRes] = await Promise.all([
        fetch(`${API_BASE_URL}/api/pickup-drop/${id}`, { headers }),
        fetch(`${API_BASE_URL}/api/transport/incoming-outgoing?type=Incoming`, { headers }),
        fetch(`${API_BASE_URL}/api/transport/incoming-outgoing?type=Outgoing`, { headers }),
      ]);

      if (!recordRes.ok) throw new Error("Failed to load schedule");
      if (!incomingRes.ok || !outgoingRes.ok) throw new Error("Failed to load transports");

      const record = await recordRes.json();
      const incomingData = await incomingRes.json();
      const outgoingData = await outgoingRes.json();

      setPickupPoint(record.pickupPoint || "");
      setDropPoint(record.dropPoint || "");
      setDate(record.date ? record.date.split("T")[0] : "");
      setTime(record.time || "");
      setVehicleNo(record.vehicleNo || "");
      setVehicleType(record.vehicleType || "CAR");
      setCapacityType(record.capacityType || "FOUR");
      setCapacity(record.capacity || 4);
      setDriverName(record.driverName || "");
      setDriverPhone(record.driverPhone || "");
      setLinkedIOId(record.ioTransportId || "");
      setSelectedGuestIds((record.guests || []).map((g: IOGuest) => g.id));

      setIncomingIO(Array.isArray(incomingData) ? incomingData : []);
      setOutgoingIO(Array.isArray(outgoingData) ? outgoingData : []);
    } catch (err: any) {
      setError(err.message || "Failed to load data.");
    } finally {
      setLoadingData(false);
    }
  };

  const allIOTransports = useMemo(() => {
    return [...incomingIO, ...outgoingIO].sort((a, b) => {
      const dateA = new Date(`${a.date}T${a.time || "00:00"}`).getTime();
      const dateB = new Date(`${b.date}T${b.time || "00:00"}`).getTime();
      return dateA - dateB;
    });
  }, [incomingIO, outgoingIO]);

  const groupedGuests = useMemo(() => {
    const groups: { key: string; label: string; guests: IOGuest[] }[] = [];
    for (const io of allIOTransports) {
      if (!io.guests || io.guests.length === 0) continue;
      groups.push({
        key: io.id,
        label: `${io.type} • ${io.point || "-"} • ${formatDate(io.date)} • ${io.time || "TBA"}`,
        guests: io.guests,
      });
    }
    return groups;
  }, [allIOTransports]);

  const prevLinkedIOId = React.useRef(linkedIOId);
  useEffect(() => {
    if (prevLinkedIOId.current === linkedIOId) return;
    prevLinkedIOId.current = linkedIOId;
    if (!linkedIOId) {
      setSelectedGuestIds([]);
      return;
    }
    const linked = allIOTransports.find((io) => io.id === linkedIOId);
    if (linked) setSelectedGuestIds(linked.guests.map((g) => g.id));
  }, [linkedIOId, allIOTransports]);

  const filteredGuestsByGroup = (guests: IOGuest[]) =>
    guests.filter((g) =>
      `${g.first_name} ${g.last_name}`
        .toLowerCase()
        .includes(guestSearch.toLowerCase())
    );

  const toggleGuest = (guestId: string) => {
    if (!canWrite) return; // ✅ Guard
    setSelectedGuestIds((prev) =>
      prev.includes(guestId) ? prev.filter((id) => id !== guestId) : [...prev, guestId]
    );
  };

  useEffect(() => {
    if (capacityType === "FOUR") setCapacity(4);
    if (capacityType === "SIX") setCapacity(6);
  }, [capacityType]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // ✅ Guard: block submit if no write access
    if (!canWrite) return;

    if (!vehicleRegex.test(vehicleNo)) {
      setError("Enter valid vehicle number (MH 01 AB 1234)");
      return;
    }

    try {
      setSubmitting(true);
      setError(null);

      const payload = {
        pickupPoint: isPickup ? pickupPoint : null,
        dropPoint: !isPickup ? dropPoint : null,
        date,
        time,
        vehicleNo,
        vehicleType,
        capacityType,
        capacity,
        driverName,
        driverPhone,
        ioTransportId: linkedIOId || null,
        guestIds: selectedGuestIds,
      };

      const res = await fetch(`${API_BASE_URL}/api/pickup-drop/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session?.accessToken}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to update schedule");

      router.push(isPickup ? "/transport/pickup/list" : "/transport/drop/list");
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
      setSubmitting(false);
    }
  };

  if (!selectedEvent?.id) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Please select an event first.
      </div>
    );
  }

  if (loadingData) return <CreatePickupDropSkeleton />;

  // Shared disabled input class
  const disabledInput = !canWrite ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "";

  return (
    <div
      className="min-h-screen bg-gray-50 transition-all duration-300"
      style={{
        marginLeft: isMobileView ? 0 : "var(--drawer-width, 240px)",
        padding: isMobileView ? "16px" : "32px",
      }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100">

          {/* Header */}
          <div className="px-6 py-4 border-b border-gray-100">
            <h1 className="page-title text-2xl">
              {isPickup ? "Edit Pickup Transport" : "Edit Drop Transport"}
            </h1>
            <p className="small-text">
              For event: {selectedEvent?.name || "Loading…"}
            </p>
          </div>

          {/* ✅ RBAC: Read-only banner */}
          {!canWrite && (
            <div className="mx-6 mt-4 flex items-center gap-2 bg-yellow-50 border border-yellow-200 text-yellow-700 text-sm px-4 py-3 rounded-lg">
              <Lock size={16} className="shrink-0" />
              <span>You have read-only access. Editing is disabled.</span>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6"
          >

            {/* LEFT SIDE */}
            <div className="space-y-4">

              {error && (
                <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-100">
                  {error}
                </div>
              )}

              {/* Point */}
              {isPickup ? (
                <div>
                  <label className="label-text mb-1 block">Pickup Point</label>
                  <input
                    required
                    value={pickupPoint}
                    onChange={(e) => setPickupPoint(e.target.value)}
                    disabled={!canWrite}
                    className={`w-full px-3 py-2 border border-gray-300 rounded-lg text-sm ${disabledInput}`}
                    placeholder="e.g. Hotel A"
                  />
                </div>
              ) : (
                <div>
                  <label className="label-text mb-1 block">Drop Point</label>
                  <input
                    required
                    value={dropPoint}
                    onChange={(e) => setDropPoint(e.target.value)}
                    disabled={!canWrite}
                    className={`w-full px-3 py-2 border border-gray-300 rounded-lg text-sm ${disabledInput}`}
                    placeholder="e.g. Venue"
                  />
                </div>
              )}

              {/* Date & Time */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label-text mb-1 block">Date</label>
                  <input
                    required
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    disabled={!canWrite}
                    className={`w-full px-3 py-2 border border-gray-300 rounded-lg text-sm ${disabledInput}`}
                  />
                </div>
                <div>
                  <label className="label-text mb-1 block">Time</label>
                  <input
                    required
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    disabled={!canWrite}
                    className={`w-full px-3 py-2 border border-gray-300 rounded-lg text-sm ${disabledInput}`}
                  />
                </div>
              </div>

              {/* Vehicle */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label-text mb-1 block">Vehicle Number</label>
                  <input
                    required
                    value={vehicleNo}
                    onChange={(e) => setVehicleNo(e.target.value.toUpperCase())}
                    disabled={!canWrite}
                    className={`w-full px-3 py-2 border border-gray-300 rounded-lg text-sm ${disabledInput}`}
                    placeholder="MH 01 AB 1234"
                  />
                </div>
                <div>
                  <label className="label-text mb-1 block">Vehicle Type</label>
                  <select
                    value={vehicleType}
                    onChange={(e) => setVehicleType(e.target.value as "CAR" | "BUS")}
                    disabled={!canWrite}
                    className={`w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white ${disabledInput}`}
                  >
                    <option value="CAR">Car</option>
                    <option value="BUS">Bus</option>
                  </select>
                </div>
              </div>

              {/* Capacity */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label-text mb-1 block">Capacity Type</label>
                  <select
                    value={capacityType}
                    onChange={(e) => setCapacityType(e.target.value as "FOUR" | "SIX" | "CUSTOM")}
                    disabled={!canWrite}
                    className={`w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white ${disabledInput}`}
                  >
                    <option value="FOUR">4 seats</option>
                    <option value="SIX">6 seats</option>
                    <option value="CUSTOM">Custom</option>
                  </select>
                </div>
                <div>
                  <label className="label-text mb-1 block">Capacity</label>
                  <input
                    required
                    type="number"
                    min={1}
                    value={capacity}
                    onChange={(e) => setCapacity(Number(e.target.value) || 0)}
                    disabled={capacityType !== "CUSTOM" || !canWrite}
                    className={`w-full px-3 py-2 border border-gray-300 rounded-lg text-sm ${
                      capacityType !== "CUSTOM" || !canWrite
                        ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                        : ""
                    }`}
                  />
                </div>
              </div>

              {/* Driver */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label-text mb-1 block">Driver Name</label>
                  <input
                    required
                    value={driverName}
                    onChange={(e) => setDriverName(e.target.value)}
                    disabled={!canWrite}
                    className={`w-full px-3 py-2 border border-gray-300 rounded-lg text-sm ${disabledInput}`}
                  />
                </div>
                <div>
                  <label className="label-text mb-1 block">Driver Phone</label>
                  <input
                    required
                    value={driverPhone}
                    onChange={(e) => setDriverPhone(e.target.value)}
                    disabled={!canWrite}
                    className={`w-full px-3 py-2 border border-gray-300 rounded-lg text-sm ${disabledInput}`}
                  />
                </div>
              </div>

              {/* Link IO */}
              <div>
                <label className="label-text mb-1 block">
                  Link to Arrival / Departure (Optional)
                </label>
                <select
                  value={linkedIOId}
                  onChange={(e) => setLinkedIOId(e.target.value)}
                  disabled={!canWrite}
                  className={`w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white ${disabledInput}`}
                >
                  <option value="">Not linked</option>
                  {allIOTransports.map((io) => (
                    <option key={io.id} value={io.id}>
                      {io.type} • {io.point || "-"} • {formatDate(io.date)} •{" "}
                      {io.time || "TBA"}
                    </option>
                  ))}
                </select>
              </div>

            </div>

            {/* RIGHT SIDE — GUEST PANEL */}
            <div>
              <label className="label-text mb-1 block">
                Guests grouped by Incoming / Outgoing
              </label>

              <input
                type="text"
                value={guestSearch}
                onChange={(e) => setGuestSearch(e.target.value)}
                placeholder="Search guest by name…"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm mb-3"
              />

              <div className={`max-h-[460px] overflow-y-auto space-y-3 border border-gray-100 rounded-lg p-2 bg-gray-50 ${!canWrite ? "opacity-70" : ""}`}>
                {groupedGuests.length === 0 ? (
                  <p className="text-sm text-gray-400 italic text-center py-6">
                    No guests found in any transport.
                  </p>
                ) : (
                  groupedGuests.map((group) => {
                    const guests = filteredGuestsByGroup(group.guests);
                    if (guests.length === 0) return null;
                    return (
                      <div
                        key={group.key}
                        className="bg-white rounded-lg border border-gray-200 p-3"
                      >
                        <p className="small-text font-semibold mb-2">{group.label}</p>
                        <div className="space-y-1">
                          {guests.map((g) => {
                            const checked = selectedGuestIds.includes(g.id);
                            return (
                              <label
                                key={g.id}
                                className={`flex items-center gap-2 text-xs ${canWrite ? "cursor-pointer" : "cursor-not-allowed"}`}
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleGuest(g.id)}
                                  disabled={!canWrite}
                                  className="w-3 h-3"
                                />
                                <span className="truncate">
                                  {g.first_name} {g.last_name} • {g.side}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <div className="flex justify-end gap-3 pt-2 mt-3">
                {/* Cancel — always accessible */}
                <button
                  type="button"
                  onClick={() => router.back()}
                  className="px-4 py-2 text-sm font-medium text-gray-600 rounded-md hover:bg-gray-100 transition-colors"
                >
                  Cancel
                </button>

                {/* ✅ RBAC: Locked vs Active — dashboard-matched style, preserving pickup/drop colours */}
                {canWrite ? (
                  <button
                    type="submit"
                    disabled={submitting}
                    className={`px-4 py-2 text-white rounded-md text-sm font-medium shadow-sm transition-colors disabled:opacity-60 ${
                      isPickup
                        ? "bg-pink-500 hover:bg-pink-600"
                        : "bg-purple-600 hover:bg-purple-700"
                    }`}
                  >
                    {submitting ? "Saving…" : "Save Changes"}
                  </button>
                ) : (
                  <Tooltip title={disabledTooltip}>
                    <div className="px-4 py-2 bg-gray-300 text-gray-500 rounded-md text-sm font-medium shadow-sm cursor-not-allowed inline-flex items-center gap-2 select-none">
                      <Lock size={16} /> Save Changes
                    </div>
                  </Tooltip>
                )}
              </div>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}

export default withAuth(EditPickupDropPage);