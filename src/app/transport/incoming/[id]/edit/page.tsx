
// "use client";

// import React, { useState, useEffect, useRef } from "react";
// import { useRouter, useParams } from "next/navigation";
// import { useSession } from "next-auth/react";
// import { useSelector } from "react-redux";
// import { withAuth } from "../../../../../components/withAuth";
// import { RootState } from "../../../../../lib/store";
// import { EditIncomingSkeleton } from "../../../../../components/ui/skeletons/edit-incoming-skeleton";


// interface Guest {
//   id: string;
//   first_name: string;
//   last_name: string;
//   phoneNo: string | null;
// }

// function EditIncomingPage() {
//   const router = useRouter();
//   const params = useParams();
//   const id = params?.id as string;

//   const { data: session } = useSession();
//   const selectedEvent = useSelector((state: RootState) => state.event.selectedEvent);

//   const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

//   const [point, setPoint] = useState("");
//   const [date, setDate] = useState("");
//   const [time, setTime] = useState("");
//   const [method, setMethod] = useState("");

//   const [selectedGuestIds, setSelectedGuestIds] = useState<string[]>([]);
//   const [guests, setGuests] = useState<Guest[]>([]);

//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const [isGuestDropdownOpen, setIsGuestDropdownOpen] = useState(false);
//   const [guestSearch, setGuestSearch] = useState("");

//   const dropdownRef = useRef<HTMLDivElement>(null);

//   // Close dropdown
//   useEffect(() => {
//     const handleClickOutside = (event: any) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setIsGuestDropdownOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   // Load transport + guests
//   useEffect(() => {
//     if (!id) return;

//     fetchTransport();

//     if (selectedEvent?.id && session?.accessToken) {
//       fetchGuests();
//     }
//   }, [id, selectedEvent?.id, session?.accessToken]);

//   const fetchTransport = async () => {
//     try {
//       const res = await fetch(
//         `${API_BASE_URL}/api/transport/incoming-outgoing/${id}`,
//         {
//           headers: {
//             Authorization: `Bearer ${session?.accessToken}`,
//           },
//         }
//       );

//       if (!res.ok) throw new Error("Failed to fetch transport");

//       const data = await res.json();

//       setPoint(data.point || "");
//       setTime(data.time || "");
//       setMethod(data.method || "");
//       setDate(data.date ? data.date.split("T")[0] : "");
//       setSelectedGuestIds(data.guests?.map((g: any) => g.id) || []);
//     } catch (err) {
//       setError("Failed to load transport details.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchGuests = async () => {
//     try {
//       const res = await fetch(
//         `${API_BASE_URL}/api/eventguest/event/${selectedEvent?.id}`,
//         {
//           headers: {
//             Authorization: `Bearer ${session?.accessToken}`,
//           },
//         }
//       );

//       if (!res.ok) throw new Error("Failed to fetch guests");

//       const data = await res.json();
//       const guestList = data.data || data.guests || data;

//       if (Array.isArray(guestList)) {
//         const mappedGuests = guestList.map((g: any) => ({
//           id: g._id || g.id,
//           first_name: g.first_name || g.name || "Unknown",
//           last_name: g.last_name || g.surname || "",
//           phoneNo: g.phoneNo || ""
//         }));

//         setGuests(mappedGuests);
//       }
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const removeGuest = (idToRemove: string) => {
//     setSelectedGuestIds((prev) => prev.filter((id) => id !== idToRemove));
//   };

//   const filteredGuests = guests
//     .filter((g) =>
//       `${g.first_name} ${g.last_name}`
//         .toLowerCase()
//         .includes(guestSearch.toLowerCase())
//     )
//     .filter((g) => !selectedGuestIds.includes(g.id));

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     setSubmitting(true);
//     setError(null);

//     try {
//       const payload = {
//         type: "Incoming",
//         method,
//         point,
//         date,
//         time,
//         guestIds: selectedGuestIds
//       };

//       const res = await fetch(
//         `${API_BASE_URL}/api/transport/incoming-outgoing/${id}`,
//         {
//           method: "PUT",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${session?.accessToken || ""}`,
//           },
//           body: JSON.stringify(payload),
//         }
//       );

//       if (!res.ok) {
//         const errData = await res.json();
//         throw new Error(errData.error || "Failed to update transport");
//       }

//       router.push(`/transport/incoming/${id}/view`);
//     } catch (err: any) {
//       setError(err.message);
//       setSubmitting(false);
//     }
//   };

//   if (loading) return <EditIncomingSkeleton />;

//   return (
//     <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
//       <div className="bg-white rounded-xl shadow-lg w-full max-w-lg border border-gray-100">

//         <div className="bg-blue-600 px-6 py-4">
//           <h1 className="text-xl font-bold text-white">
//             ✏️ Edit Incoming Arrival
//           </h1>
//         </div>

//         <form onSubmit={handleSubmit} className="p-6 space-y-5">

//           {error && (
//             <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-100">
//               {error}
//             </div>
//           )}

//           {/* Transport Method */}
//           <select
//             required
//             value={method}
//             onChange={(e) => setMethod(e.target.value)}
//             className="w-full px-4 py-2 border border-gray-300 rounded-lg"
//           >
//             <option value="">Select method</option>
//             <option value="TRAIN">🚆 Train</option>
//             <option value="FLIGHT">✈️ Flight</option>
//             <option value="BUS">🚌 Bus</option>
//             <option value="CAR">🚗 Car</option>
//           </select>

//           <input
//             required
//             type="text"
//             value={point}
//             onChange={(e) => setPoint(e.target.value)}
//             className="w-full px-4 py-2 border border-gray-300 rounded-lg"
//           />

//           <div className="grid grid-cols-2 gap-4">
//             <input
//               required
//               type="date"
//               value={date}
//               onChange={(e) => setDate(e.target.value)}
//               className="w-full px-4 py-2 border border-gray-300 rounded-lg"
//             />

//             <input
//               required
//               type="time"
//               value={time}
//               onChange={(e) => setTime(e.target.value)}
//               className="w-full px-4 py-2 border border-gray-300 rounded-lg"
//             />
//           </div>

//           {/* Guest dropdown */}
//           <div className="relative" ref={dropdownRef}>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Select Guests
//             </label>

//             <div
//               onClick={() => setIsGuestDropdownOpen(!isGuestDropdownOpen)}
//               className="flex flex-wrap gap-2 p-2 min-h-[42px] border border-gray-300 rounded-lg bg-white cursor-pointer"
//             >
//               {selectedGuestIds.length > 0 ? (
//                 selectedGuestIds.map((gid) => {
//                   const guest = guests.find((g) => g.id === gid);

//                   return (
//                     <span
//                       key={gid}
//                       className="flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm"
//                     >
//                       {guest?.first_name} {guest?.last_name}

//                       <button
//                         type="button"
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           removeGuest(gid);
//                         }}
//                       >
//                         ×
//                       </button>
//                     </span>
//                   );
//                 })
//               ) : (
//                 <span className="text-gray-400 text-sm">
//                   Select guests...
//                 </span>
//               )}
//             </div>

//             {isGuestDropdownOpen && (
//               <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 flex flex-col">

//                 <div className="p-2 border-b">
//                   <input
//                     type="text"
//                     placeholder="Search guest..."
//                     value={guestSearch}
//                     onChange={(e) => setGuestSearch(e.target.value)}
//                     className="w-full px-3 py-1.5 text-sm border rounded-md"
//                   />
//                 </div>

//                 <div className="overflow-y-auto">

//                   {filteredGuests.length > 0 ? (
//                     filteredGuests.map((guest) => (
//                       <div
//                         key={guest.id}
//                         onClick={() => {
//                           setSelectedGuestIds((prev) => [...prev, guest.id]);
//                           setGuestSearch("");
//                         }}
//                         className="p-3 cursor-pointer hover:bg-gray-100"
//                       >
//                         <p className="font-semibold text-sm">
//                           {guest.first_name} {guest.last_name}
//                         </p>

//                         {guest.phoneNo && (
//                           <p className="text-xs text-gray-500">
//                             {guest.phoneNo}
//                           </p>
//                         )}
//                       </div>
//                     ))
//                   ) : (
//                     <div className="p-3 text-center text-sm text-gray-500">
//                       No matching guests
//                     </div>
//                   )}

//                 </div>
//               </div>
//             )}
//           </div>

//           <div className="pt-4 flex justify-end gap-3">
//             <button
//               type="button"
//               onClick={() => router.back()}
//               className="px-4 py-2 text-gray-600"
//             >
//               Cancel
//             </button>

//             <button
//               type="submit"
//               disabled={submitting}
//               className="px-6 py-2 bg-blue-600 text-white rounded-lg"
//             >
//               {submitting ? "Updating..." : "Update Schedule"}
//             </button>
//           </div>

//         </form>
//       </div>
//     </div>
//   );
// }

// export default withAuth(EditIncomingPage);

"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter, useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { useSelector } from "react-redux";
import { withAuth } from "../../../../../components/withAuth";
import { RootState } from "../../../../../lib/store";
import { EditIncomingSkeleton } from "../../../../../components/ui/skeletons/edit-incoming-skeleton";
import { Lock } from "lucide-react";
import { Tooltip } from "@mui/material";
import { useAccess } from "../../../../../hooks/useAccess";


interface Guest {
  id: string;
  first_name: string;
  last_name: string;
  phoneNo: string | null;
}

function EditIncomingPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  const { data: session } = useSession();
  const selectedEvent = useSelector((state: RootState) => state.event.selectedEvent);

  // ✅ RBAC
  const { canWrite } = useAccess();
  const disabledTooltip = "You need 'Write' access to perform this action.";

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  const [point, setPoint] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [method, setMethod] = useState("");

  const [selectedGuestIds, setSelectedGuestIds] = useState<string[]>([]);
  const [guests, setGuests] = useState<Guest[]>([]);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [isGuestDropdownOpen, setIsGuestDropdownOpen] = useState(false);
  const [guestSearch, setGuestSearch] = useState("");

  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: any) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsGuestDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Load transport + guests
  useEffect(() => {
    if (!id) return;

    fetchTransport();

    if (selectedEvent?.id && session?.accessToken) {
      fetchGuests();
    }
  }, [id, selectedEvent?.id, session?.accessToken]);

  const fetchTransport = async () => {
    try {
      const res = await fetch(
        `${API_BASE_URL}/api/transport/incoming-outgoing/${id}`,
        {
          headers: {
            Authorization: `Bearer ${session?.accessToken}`,
          },
        }
      );

      if (!res.ok) throw new Error("Failed to fetch transport");

      const data = await res.json();

      setPoint(data.point || "");
      setTime(data.time || "");
      setMethod(data.method || "");
      setDate(data.date ? data.date.split("T")[0] : "");
      setSelectedGuestIds(data.guests?.map((g: any) => g.id) || []);
    } catch (err) {
      setError("Failed to load transport details.");
    } finally {
      setLoading(false);
    }
  };

  const fetchGuests = async () => {
    try {
      const res = await fetch(
        `${API_BASE_URL}/api/eventguest/event/${selectedEvent?.id}`,
        {
          headers: {
            Authorization: `Bearer ${session?.accessToken}`,
          },
        }
      );

      if (!res.ok) throw new Error("Failed to fetch guests");

      const data = await res.json();
      const guestList = data.data || data.guests || data;

      if (Array.isArray(guestList)) {
        const mappedGuests = guestList.map((g: any) => ({
          id: g._id || g.id,
          first_name: g.first_name || g.name || "Unknown",
          last_name: g.last_name || g.surname || "",
          phoneNo: g.phoneNo || "",
        }));
        setGuests(mappedGuests);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const removeGuest = (idToRemove: string) => {
    setSelectedGuestIds((prev) => prev.filter((id) => id !== idToRemove));
  };

  const filteredGuests = guests
    .filter((g) =>
      `${g.first_name} ${g.last_name}`
        .toLowerCase()
        .includes(guestSearch.toLowerCase())
    )
    .filter((g) => !selectedGuestIds.includes(g.id));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // ✅ Guard: block submit if no write access
    if (!canWrite) return;

    setSubmitting(true);
    setError(null);

    try {
      const payload = {
        type: "Incoming",
        method,
        point,
        date,
        time,
        guestIds: selectedGuestIds,
      };

      const res = await fetch(
        `${API_BASE_URL}/api/transport/incoming-outgoing/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session?.accessToken || ""}`,
          },
          body: JSON.stringify(payload),
        }
      );

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to update transport");
      }

      router.push(`/transport/incoming/${id}/view`);
    } catch (err: any) {
      setError(err.message);
      setSubmitting(false);
    }
  };

  if (loading) return <EditIncomingSkeleton />;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-lg border border-gray-100">

        <div className="bg-blue-600 px-6 py-4">
          <h1 className="text-xl font-bold text-white">
            ✏️ Edit Incoming Arrival
          </h1>
        </div>

        {/* ✅ RBAC: Show locked banner if no write access */}
        {!canWrite && (
          <div className="mx-6 mt-4 flex items-center gap-2 bg-yellow-50 border border-yellow-200 text-yellow-700 text-sm px-4 py-3 rounded-lg">
            <Lock size={16} className="shrink-0" />
            <span>You have read-only access. Editing is disabled.</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-6 space-y-5">

          {error && (
            <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-100">
              {error}
            </div>
          )}

          {/* Transport Method */}
          <select
            required
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            disabled={!canWrite}
            className={`w-full px-4 py-2 border border-gray-300 rounded-lg ${
              !canWrite ? "bg-gray-100 text-gray-400 cursor-not-allowed" : ""
            }`}
          >
            <option value="">Select method</option>
            <option value="TRAIN">🚆 Train</option>
            <option value="FLIGHT">✈️ Flight</option>
            <option value="BUS">🚌 Bus</option>
            <option value="CAR">🚗 Car</option>
          </select>

          <input
            required
            type="text"
            value={point}
            onChange={(e) => setPoint(e.target.value)}
            disabled={!canWrite}
            placeholder="Arrival point"
            className={`w-full px-4 py-2 border border-gray-300 rounded-lg ${
              !canWrite ? "bg-gray-100 text-gray-400 cursor-not-allowed" : ""
            }`}
          />

          <div className="grid grid-cols-2 gap-4">
            <input
              required
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              disabled={!canWrite}
              className={`w-full px-4 py-2 border border-gray-300 rounded-lg ${
                !canWrite ? "bg-gray-100 text-gray-400 cursor-not-allowed" : ""
              }`}
            />
            <input
              required
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              disabled={!canWrite}
              className={`w-full px-4 py-2 border border-gray-300 rounded-lg ${
                !canWrite ? "bg-gray-100 text-gray-400 cursor-not-allowed" : ""
              }`}
            />
          </div>

          {/* Guest dropdown */}
          <div className="relative" ref={dropdownRef}>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select Guests
            </label>

            <div
              onClick={() => canWrite && setIsGuestDropdownOpen(!isGuestDropdownOpen)}
              className={`flex flex-wrap gap-2 p-2 min-h-[42px] border border-gray-300 rounded-lg bg-white ${
                canWrite ? "cursor-pointer" : "cursor-not-allowed bg-gray-100"
              }`}
            >
              {selectedGuestIds.length > 0 ? (
                selectedGuestIds.map((gid) => {
                  const guest = guests.find((g) => g.id === gid);
                  return (
                    <span
                      key={gid}
                      className="flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm"
                    >
                      {guest?.first_name} {guest?.last_name}
                      {/* ✅ Only show remove button if canWrite */}
                      {canWrite && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeGuest(gid);
                          }}
                        >
                          ×
                        </button>
                      )}
                    </span>
                  );
                })
              ) : (
                <span className="text-gray-400 text-sm">Select guests...</span>
              )}
            </div>

            {isGuestDropdownOpen && canWrite && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 flex flex-col">
                <div className="p-2 border-b">
                  <input
                    type="text"
                    placeholder="Search guest..."
                    value={guestSearch}
                    onChange={(e) => setGuestSearch(e.target.value)}
                    className="w-full px-3 py-1.5 text-sm border rounded-md"
                  />
                </div>
                <div className="overflow-y-auto">
                  {filteredGuests.length > 0 ? (
                    filteredGuests.map((guest) => (
                      <div
                        key={guest.id}
                        onClick={() => {
                          setSelectedGuestIds((prev) => [...prev, guest.id]);
                          setGuestSearch("");
                        }}
                        className="p-3 cursor-pointer hover:bg-gray-100"
                      >
                        <p className="font-semibold text-sm">
                          {guest.first_name} {guest.last_name}
                        </p>
                        {guest.phoneNo && (
                          <p className="text-xs text-gray-500">{guest.phoneNo}</p>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="p-3 text-center text-sm text-gray-500">
                      No matching guests
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => router.back()}
              className="px-4 py-2 text-gray-600"
            >
              Cancel
            </button>

            {/* ✅ RBAC: Locked vs Active submit button */}
            {canWrite ? (
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-60"
              >
                {submitting ? "Updating..." : "Update Schedule"}
              </button>
            ) : (
              <Tooltip title={disabledTooltip}>
                <div className="px-6 py-2 bg-gray-300 text-gray-500 rounded-lg cursor-not-allowed inline-flex items-center gap-2 select-none">
                  <Lock size={16} /> Update Schedule
                </div>
              </Tooltip>
            )}
          </div>

        </form>
      </div>
    </div>
  );
}

export default withAuth(EditIncomingPage);