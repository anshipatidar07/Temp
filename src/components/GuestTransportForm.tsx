// // // wedworks-fe/src/components/GuestTransportForm.tsx

// // import React, { useState, useEffect } from "react";
// // import { format, parseISO, isValid } from "date-fns"; // Import isValid for robust date checking
// // import { useRouter } from "next/router"; // Correct import for pages directory

// // interface Transport {
// //   id: string;
// //   transportMode: string;
// //   transportId?: string;
// //   title: string;
// //   notes?: string;
// //   dropPoint: string;
// //   pickupAt: string; // This will be an ISO string from the backend
// //   pickupPoint: string;
// //   serviceType: "Pickup" | "Drop";
// // }

// // interface Guest {
// //   id: string;
// //   first_name: string;
// //   last_name: string;
// //   is_family_head: boolean;
// //   family_head_name?: string;
// //   transports: Transport[]; // Adjust type based on your actual Transport model
// //   transport_status: string; // e.g., "Arranged", "Pending", "NotRequired"
// //   eventId: string; // Added eventId to Guest interface for clarity in event access
// //   events: EventData[]; // Added events array to Guest interface
// // }

// // interface EventData {
// //   id: string;
// //   name: string;
// //   checkinTime?: string;
// //   checkoutTime?: string;
// // }

// // interface TransportDetail {
// //   pickupPoint: string;
// //   pickupDate: string;
// //   pickupTime: string;
// //   dropPoint: string;
// //   dropDate: string;
// //   dropTime: string;
// //   transportMode: string;
// //   transportId: string; // Flight/Train number
// //   notes: string;
// // }

// // interface GuestTransportFormProps {
// //   token: string;
// // }

// // const GuestTransportForm: React.FC<GuestTransportFormProps> = ({ token }) => {
// //   const router = useRouter();

// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState<string | null>(null);
// //   const [guestData, setGuestData] = useState<{
// //     guest: Guest;
// //     familyMembers: Guest[];
// //   } | null>(null);
// //   const [isSubmitted, setIsSubmitted] = useState(false);
// //   const [submitting, setSubmitting] = useState(false);

// //   const [transportDetails, setTransportDetails] = useState<TransportDetail>({
// //     pickupPoint: "",
// //     pickupDate: "",
// //     pickupTime: "",
// //     dropPoint: "",
// //     dropDate: "",
// //     dropTime: "",
// //     transportMode: "",
// //     transportId: "",
// //     notes: "",
// //   });

// //   const [selectedFamilyMembers, setSelectedFamilyMembers] = useState<string[]>([]);

// //   useEffect(() => {
// //     const fetchGuestData = async () => {
// //       try {
// //         const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/guest-transport/${token}`);
// //         const data = await res.json();

// //         if (!res.ok) {
// //           throw new Error(data.message || "Failed to fetch guest details.");
// //         }

// //         setGuestData(data);
// //         if (data.guest.is_family_head) {
// //           // Pre-select all family members for family head
// //           setSelectedFamilyMembers(data.familyMembers.map((member: Guest) => member.id));
// //         } else {
// //           // For individual guest, pre-select only themselves
// //           setSelectedFamilyMembers([data.guest.id]);
// //         }

// //         const allRelevantGuests: Guest[] = data.guest.is_family_head ? data.familyMembers : [data.guest];
// //         const hasArrangedTransport = allRelevantGuests.some((g: Guest) => g.transport_status === "Arranged");
// //         setIsSubmitted(hasArrangedTransport);

// //         // Pre-fill form if existing guest-provided transport data is found
// //         if (hasArrangedTransport) {
// //           // Find a guest-provided pickup transport among the relevant guests
// //           const pickupTransport = allRelevantGuests
// //             .flatMap(g => g.transports)
// //             .find(t => t.serviceType === "Pickup" && t.title.includes("Guest Provided Pickup"));

// //           // Find a guest-provided drop transport among the relevant guests
// //           const dropTransport = allRelevantGuests
// //             .flatMap(g => g.transports)
// //             .find(t => t.serviceType === "Drop" && t.title.includes("Guest Provided Drop"));

// //           const getFormattedDate = (isoString?: string) => {
// //             if (isoString) {
// //               const date = parseISO(isoString);
// //               return isValid(date) ? format(date, "yyyy-MM-dd") : "";
// //             }
// //             return "";
// //           };

// //           const getFormattedTime = (isoString?: string) => {
// //             if (isoString) {
// //               const date = parseISO(isoString);
// //               return isValid(date) ? format(date, "HH:mm") : "";
// //             }
// //             return "";
// //           };

// //           setTransportDetails({
// //             pickupPoint: pickupTransport?.pickupPoint || "",
// //             pickupDate: getFormattedDate(pickupTransport?.pickupAt),
// //             pickupTime: getFormattedTime(pickupTransport?.pickupAt),
// //             dropPoint: dropTransport?.dropPoint || "",
// //             dropDate: getFormattedDate(dropTransport?.pickupAt), // Assuming pickupAt is used for drop-off time
// //             dropTime: getFormattedTime(dropTransport?.pickupAt), // Assuming pickupAt is used for drop-off time
// //             transportMode: pickupTransport?.transportMode || dropTransport?.transportMode || "",
// //             transportId: pickupTransport?.transportId || dropTransport?.transportId || "",
// //             notes: pickupTransport?.notes || dropTransport?.notes || "",
// //           });
// //         }
// //       } catch (err: any) {
// //         setError(err.message);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };
// //     fetchGuestData();
// //   }, [token]);

// //   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
// //     const { name, value } = e.target;
// //     setTransportDetails((prev) => ({ ...prev, [name]: value }));
// //   };

// //   const handleFamilyMemberToggle = (id: string) => {
// //     setSelectedFamilyMembers((prev) =>
// //       prev.includes(id) ? prev.filter((mid) => mid !== id) : [...prev, id]
// //     );
// //   };

// //   const handleSubmit = async (e: React.FormEvent) => {
// //     e.preventDefault();
// //     if (selectedFamilyMembers.length === 0) {
// //       alert("Please select at least one family member for transport.");
// //       return;
// //     }

// //     // Basic validation for required fields
// //     if (!transportDetails.pickupPoint || !transportDetails.pickupDate || !transportDetails.pickupTime || !transportDetails.transportMode) {
// //         alert("Please fill in all required Arrival details and Mode of Transport.");
// //         return;
// //     }

// //     setSubmitting(true);
// //     setError(null);

// //     try {
// //       const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/guest-transport/${token}`, {
// //         method: "POST",
// //         headers: {
// //           "Content-Type": "application/json",
// //         },
// //         body: JSON.stringify({
// //           transportDetails,
// //           guestIdsToUpdate: selectedFamilyMembers,
// //         }),
// //       });

// //       const data = await res.json();
// //       if (!res.ok) {
// //         throw new Error(data.message || "Failed to submit transport details.");
// //       }

// //       setIsSubmitted(true);
// //       alert("Transport details submitted successfully!");
// //     } catch (err: any) {
// //       setError(err.message);
// //     } finally {
// //       setSubmitting(false);
// //     }
// //   };

// //   if (loading) {
// //     return <div className="min-h-screen flex items-center justify-center bg-gray-100"><p>Loading transport details...</p></div>;
// //   }

// //   if (error) {
// //     return <div className="min-h-screen flex items-center justify-center bg-gray-100 text-red-600"><p>Error: {error}</p></div>;
// //   }

// //   if (!guestData) {
// //     return <div className="min-h-screen flex items-center justify-center bg-gray-100"><p>No guest data found.</p></div>;
// //   }

// //   const { guest, familyMembers } = guestData;
// //   // Ensure event is safely accessed, guest.events might be empty or undefined
// //   const event = guest.events && guest.events.length > 0 ? guest.events[0] : null;

// //   const today = format(new Date(), "yyyy-MM-dd");

// //   return (
// //     <div className="min-h-screen bg-gray-100 p-4 md:p-8 flex items-center justify-center">
// //       <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-2xl">
// //         <h1 className="text-2xl font-bold text-gray-800 mb-4">
// //           Transport Details for {event?.name || "Your Event"}
// //         </h1>
// //         <p className="text-gray-600 mb-6">
// //           Please provide your transport information for arrival and departure.
// //         </p>

// //         {isSubmitted && (
// //           <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-6" role="alert">
// //             <strong className="font-bold">Thank You!</strong>
// //             <span className="block sm:inline"> Your transport details have been submitted. You can re-submit if changes are needed.</span>
// //           </div>
// //         )}

// //         <form onSubmit={handleSubmit} className="space-y-6">
// //           {guest.is_family_head && familyMembers.length > 1 && (
// //             <div className="border p-4 rounded-md bg-blue-50">
// //               <h3 className="text-lg font-semibold text-gray-700 mb-3">
// //                 Select Family Members for Transport
// //               </h3>
// //               <div className="space-y-2">
// //                 {familyMembers.map((member) => (
// //                   <label key={member.id} className="flex items-center space-x-2">
// //                     <input
// //                       type="checkbox"
// //                       checked={selectedFamilyMembers.includes(member.id)}
// //                       onChange={() => handleFamilyMemberToggle(member.id)}
// //                       className="form-checkbox h-4 w-4 text-pink-600 transition duration-150 ease-in-out"
// //                     />
// //                     <span className="text-gray-700">
// //                       {member.first_name} {member.last_name} {member.is_family_head ? "(Family Head)" : ""}
// //                     </span>
// //                   </label>
// //                 ))}
// //               </div>
// //             </div>
// //           )}

// //           {!guest.is_family_head && (
// //             <div className="border p-4 rounded-md bg-blue-50">
// //               <h3 className="text-lg font-semibold text-gray-700 mb-3">
// //                 Providing details for: {guest.first_name} {guest.last_name}
// //               </h3>
// //             </div>
// //           )}

// //           {/* Pickup Details */}
// //           <fieldset className="border p-4 rounded-md shadow-sm">
// //             <legend className="text-lg font-semibold text-gray-700 px-2">Arrival Details</legend>
// //             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
// //               <div>
// //                 <label htmlFor="pickupPoint" className="block text-sm font-medium text-gray-700">
// //                   Arrival Point
// //                 </label>
// //                 <input
// //                   type="text"
// //                   name="pickupPoint"
// //                   id="pickupPoint"
// //                   value={transportDetails.pickupPoint}
// //                   onChange={handleChange}
// //                   className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
// //                   required
// //                 />
// //               </div>
// //               <div>
// //                 <label htmlFor="pickupDate" className="block text-sm font-medium text-gray-700">
// //                   Arrival Date
// //                 </label>
// //                 <input
// //                   type="date"
// //                   name="pickupDate"
// //                   id="pickupDate"
// //                   value={transportDetails.pickupDate}
// //                   onChange={handleChange}
// //                   min={today}
// //                   className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
// //                   required
// //                 />
// //               </div>
// //               <div>
// //                 <label htmlFor="pickupTime" className="block text-sm font-medium text-gray-700">
// //                   Arrival Time
// //                 </label>
// //                 <input
// //                   type="time"
// //                   name="pickupTime"
// //                   id="pickupTime"
// //                   value={transportDetails.pickupTime}
// //                   onChange={handleChange}
// //                   className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
// //                   required
// //                 />
// //               </div>
// //             </div>
// //           </fieldset>

// //           {/* Drop Details (Optional) */}
// //           <fieldset className="border p-4 rounded-md shadow-sm">
// //             <legend className="text-lg font-semibold text-gray-700 px-2">Departure Details (Optional)</legend>
// //             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
// //               <div>
// //                 <label htmlFor="dropPoint" className="block text-sm font-medium text-gray-700">
// //                   Departure Point
// //                 </label>
// //                 <input
// //                   type="text"
// //                   name="dropPoint"
// //                   id="dropPoint"
// //                   value={transportDetails.dropPoint}
// //                   onChange={handleChange}
// //                   className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
// //                 />
// //               </div>
// //               <div>
// //                 <label htmlFor="dropDate" className="block text-sm font-medium text-gray-700">
// //                   Departure Date
// //                 </label>
// //                 <input
// //                   type="date"
// //                   name="dropDate"
// //                   id="dropDate"
// //                   value={transportDetails.dropDate}
// //                   onChange={handleChange}
// //                   min={today}
// //                   className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
// //                 />
// //               </div>
// //               <div>
// //                 <label htmlFor="dropTime" className="block text-sm font-medium text-gray-700">
// //                   Departure Time
// //                 </label>
// //                 <input
// //                   type="time"
// //                   name="dropTime"
// //                   id="dropTime"
// //                   value={transportDetails.dropTime}
// //                   onChange={handleChange}
// //                   className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
// //                 />
// //               </div>
// //             </div>
// //           </fieldset>

// //           {/* Transport Mode & ID */}
// //           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// //             <div>
// //               <label htmlFor="transportMode" className="block text-sm font-medium text-gray-700">
// //                 Mode of Transport
// //               </label>
// //               <select
// //                 name="transportMode"
// //                 id="transportMode"
// //                 value={transportDetails.transportMode}
// //                 onChange={handleChange}
// //                 className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
// //                 required
// //               >
// //                 <option value="">Select Mode</option>
// //                 <option value="Flight">Flight</option>
// //                 <option value="Train">Train</option>
// //                 <option value="Bus">Bus</option>
// //                 <option value="Car">Personal Car</option>
// //                 <option value="Other">Other</option>
// //               </select>
// //             </div>
// //             <div>
// //               <label htmlFor="transportId" className="block text-sm font-medium text-gray-700">
// //                 Flight/Train Number (Optional)
// //               </label>
// //               <input
// //                 type="text"
// //                 name="transportId"
// //                 id="transportId"
// //                 value={transportDetails.transportId}
// //                 onChange={handleChange}
// //                 placeholder="e.g., BA123, Rajdhani Express"
// //                 className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
// //               />
// //             </div>
// //           </div>

// //           {/* Additional Notes */}
// //           <div>
// //             <label htmlFor="notes" className="block text-sm font-medium text-gray-700">
// //               Additional Notes (Optional)
// //             </label>
// //             <textarea
// //               name="notes"
// //               id="notes"
// //               rows={3}
// //               value={transportDetails.notes}
// //               onChange={handleChange}
// //               className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
// //               placeholder="Any specific requests or details..."
// //             ></textarea>
// //           </div>

// //           <button
// //             type="submit"
// //             disabled={submitting || selectedFamilyMembers.length === 0}
// //             className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
// //               submitting || selectedFamilyMembers.length === 0
// //                 ? "bg-gray-400 cursor-not-allowed"
// //                 : "bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
// //             }`}
// //           >
// //             {submitting ? "Submitting..." : "Submit Transport Details"}
// //           </button>
// //         </form>
// //       </div>
// //     </div>
// //   );
// // };

// // export default GuestTransportForm;  

// import React, { useEffect, useMemo, useState } from "react";
// import { format, isValid, parseISO } from "date-fns";
// import { v4 as uuid } from "uuid";
// import { useRouter } from "next/router";

// interface Transport {
//   id: string;
//   transportMode: string;
//   transportId?: string;
//   title: string;
//   notes?: string;
//   dropPoint: string;
//   pickupAt: string;
//   pickupPoint: string;
//   serviceType: "Pickup" | "Drop";
// }

// interface Guest {
//   id: string;
//   first_name: string;
//   last_name: string;
//   is_family_head: boolean;
//   family_head_name?: string;
//   transports: Transport[];
//   transport_status: string;
//   eventId: string;
//   events: EventData[];
// }

// interface EventData {
//   id: string;
//   name: string;
//   checkinTime?: string;
//   checkoutTime?: string;
// }

// type SegmentType = "arrival" | "departure";

// interface TransportSegment {
//   id: string;
//   type: SegmentType;
//   point: string;
//   date: string;
//   time: string;
//   transportMode: string;
//   transportId: string;
//   notes: string;
//   guestIds: string[];
// }

// interface GuestTransportFormProps {
//   token: string;
// }

// const createEmptySegment = (
//   type: SegmentType,
//   defaultGuests: string[]
// ): TransportSegment => ({
//   id: uuid(),
//   type,
//   point: "",
//   date: "",
//   time: "",
//   transportMode: "",
//   transportId: "",
//   notes: "",
//   guestIds: [...defaultGuests],
// });

// const GuestTransportForm: React.FC<GuestTransportFormProps> = ({ token }) => {
//   const router = useRouter();
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [guestData, setGuestData] = useState<{
//     guest: Guest;
//     familyMembers: Guest[];
//   } | null>(null);
//   const [submitting, setSubmitting] = useState(false);
//   const [isSubmitted, setIsSubmitted] = useState(false);
//   const [activeTab, setActiveTab] = useState<SegmentType>("arrival");
//   const [groupMode, setGroupMode] = useState<"individual" | "family">("individual");
//   const familyEligible =
//     guestData?.guest.is_family_head && guestData.familyMembers.length > 1;
//   const [segments, setSegments] = useState<Record<
//     SegmentType,
//     TransportSegment[]
//   > | null>(null);

//   useEffect(() => {
//     const fetchGuestData = async () => {
//       try {
//         const res = await fetch(
//           `${process.env.NEXT_PUBLIC_API_URL}/api/guest-transport/${token}`
//         );
//         const data = await res.json();

//         if (!res.ok) {
//           throw new Error(data.message || "Failed to fetch guest details.");
//         }

//         setGuestData(data);

//         const relevantGuests: Guest[] = data.guest.is_family_head
//           ? data.familyMembers
//           : [data.guest];

//         const hasArranged = relevantGuests.some(
//           (g) => g.transport_status === "Arranged"
//         );
//         setIsSubmitted(hasArranged);

//         const defaultGuests = data.guest.is_family_head
//           ? relevantGuests.map((g) => g.id)
//           : [data.guest.id];

//         const prefilledArrival: TransportSegment[] = [];
//         const prefilledDeparture: TransportSegment[] = [];

//         relevantGuests.forEach((g) => {
//           g.transports.forEach((t) => {
//             const segmentGuests = relevantGuests
//               .filter((rg) =>
//                 rg.transports.some((rt) => rt.id === t.id && rt.serviceType === t.serviceType)
//               )
//               .map((rg) => rg.id);

//             const baseSegment: TransportSegment = {
//               id: uuid(),
//               type: t.serviceType === "Pickup" ? "arrival" : "departure",
//               point:
//                 t.serviceType === "Pickup" ? t.pickupPoint : t.dropPoint || "",
//               date: "",
//               time: "",
//               transportMode: t.transportMode || "",
//               transportId: t.transportId || "",
//               notes: t.notes || "",
//               guestIds: segmentGuests.length ? segmentGuests : defaultGuests,
//             };

//             const setDateTime = (iso?: string) => {
//               if (!iso) return { date: "", time: "" };
//               const parsed = parseISO(iso);
//               if (!isValid(parsed)) return { date: "", time: "" };
//               return {
//                 date: format(parsed, "yyyy-MM-dd"),
//                 time: format(parsed, "HH:mm"),
//               };
//             };

//             const { date, time } = setDateTime(t.pickupAt);
//             baseSegment.date = date;
//             baseSegment.time = time;

//             if (baseSegment.type === "arrival") {
//               prefilledArrival.push(baseSegment);
//             } else {
//               prefilledDeparture.push(baseSegment);
//             }
//           });
//         });

//         setSegments({
//           arrival:
//             prefilledArrival.length > 0
//               ? prefilledArrival
//               : [createEmptySegment("arrival", defaultGuests)],
//           departure:
//             prefilledDeparture.length > 0
//               ? prefilledDeparture
//               : [createEmptySegment("departure", defaultGuests)],
//         });
//       } catch (err: any) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchGuestData();
//   }, [token]);

//   const today = useMemo(() => format(new Date(), "yyyy-MM-dd"), []);

//   const updateSegment = (
//     type: SegmentType,
//     id: string,
//     patch: Partial<TransportSegment>
//   ) => {
//     setSegments((prev) =>
//       prev
//         ? {
//             ...prev,
//             [type]: prev[type].map((seg) =>
//               seg.id === id ? { ...seg, ...patch } : seg
//             ),
//           }
//         : prev
//     );
//   };

//   const addSegment = (type: SegmentType) => {
//     if (!guestData || !segments) return;
//     const defaultGuests = guestData.guest.is_family_head
//       ? guestData.familyMembers.map((g) => g.id)
//       : [guestData.guest.id];
//     setSegments({
//       ...segments,
//       [type]: [...segments[type], createEmptySegment(type, defaultGuests)],
//     });
//   };

//   const removeSegment = (type: SegmentType, id: string) => {
//     if (!segments) return;
//     setSegments({
//       ...segments,
//       [type]:
//         segments[type].length === 1
//           ? segments[type]
//           : segments[type].filter((seg) => seg.id !== id),
//     });
//   };

//   const toggleGuest = (segment: TransportSegment, guestId: string) => {
//     const next = segment.guestIds.includes(guestId)
//       ? segment.guestIds.filter((id) => id !== guestId)
//       : [...segment.guestIds, guestId];

//     updateSegment(segment.type, segment.id, { guestIds: next });
//   };

//   const validateSegment = (segment: TransportSegment) => {
//     const hasBasics =
//       segment.point && segment.date && segment.time && segment.transportMode;
//     return hasBasics && segment.guestIds.length > 0;
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!segments) return;

//     const allSegments = [...segments.arrival, ...segments.departure];
//     if (
//       allSegments.length === 0 ||
//       allSegments.some((seg) => !validateSegment(seg))
//     ) {
//       alert(
//         "Please complete all required fields and choose at least one family member per transport."
//       );
//       return;
//     }

//     setSubmitting(true);
//     setError(null);

//     try {
//       for (const seg of allSegments) {
//         const payload =
//           seg.type === "arrival"
//             ? {
//                 pickupPoint: seg.point,
//                 pickupDate: seg.date,
//                 pickupTime: seg.time,
//                 dropPoint: "",
//                 dropDate: "",
//                 dropTime: "",
//               }
//             : {
//                 pickupPoint: "",
//                 pickupDate: "",
//                 pickupTime: "",
//                 dropPoint: seg.point,
//                 dropDate: seg.date,
//                 dropTime: seg.time,
//               };

//         const res = await fetch(
//           `${process.env.NEXT_PUBLIC_API_URL}/api/guest-transport/${token}`,
//           {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({
//               transportDetails: {
//                 ...payload,
//                 transportMode: seg.transportMode,
//                 transportId: seg.transportId,
//                 notes: seg.notes,
//               },
//               guestIdsToUpdate: seg.guestIds,
//             }),
//           }
//         );

//         const data = await res.json();
//         if (!res.ok) {
//           throw new Error(data.message || "Failed to submit transport.");
//         }
//       }

//       setIsSubmitted(true);
//       alert("Transport details submitted successfully!");
//     } catch (err: any) {
//       setError(err.message);
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   if (loading || !segments) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-100">
//         <p>Loading transport details...</p>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-100 text-red-600">
//         <p>Error: {error}</p>
//       </div>
//     );
//   }

//   if (!guestData) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-100">
//         <p>No guest data found.</p>
//       </div>
//     );
//   }

//   const { guest, familyMembers } = guestData;
//   const event = guest.events?.[0] || null;
//   const peopleList = guest.is_family_head ? familyMembers : [guest];

//   return (
//     <div className="min-h-screen bg-gray-100 p-4 md:p-8 flex items-center justify-center">
//       <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-3xl">
//         <h1 className="text-2xl font-bold text-gray-800 mb-2">
//           Transport Details for {event?.name || "Your Event"}
//         </h1>
//         <p className="text-gray-600 mb-4">
//           Provide arrival and departure plans for each family member.
//         </p>

//         {isSubmitted && (
//           <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
//             <strong className="font-bold">Thank you!</strong>{" "}
//             <span>Your information is saved. Submit again anytime to update.</span>
//           </div>
//         )}

//         <div className="flex rounded-md border mb-6 overflow-hidden">
//           {(["arrival", "departure"] as SegmentType[]).map((tab) => (
//             <button
//               key={tab}
//               type="button"
//               onClick={() => setActiveTab(tab)}
//               className={`flex-1 py-2 text-sm font-semibold ${
//                 activeTab === tab
//                   ? "bg-pink-600 text-white"
//                   : "bg-white text-gray-600"
//               }`}
//             >
//               {tab === "arrival" ? "Arrival" : "Departure"}
//             </button>
//           ))}
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-6">
//           {segments[activeTab].map((segment, idx) => (
//             <div key={segment.id} className="border rounded-md p-4 space-y-4">
//               <div className="flex justify-between items-center">
//                 <h3 className="text-lg font-semibold text-gray-700">
//                   {activeTab === "arrival"
//                     ? `Arrival ${idx + 1}`
//                     : `Departure ${idx + 1}`}
//                 </h3>
//                 {segments[activeTab].length > 1 && (
//                   <button
//                     type="button"
//                     className="text-sm text-red-600"
//                     onClick={() => removeSegment(activeTab, segment.id)}
//                   >
//                     Remove
//                   </button>
//                 )}
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700">
//                     {activeTab === "arrival"
//                       ? "Arrival Point"
//                       : "Departure Point"}
//                   </label>
//                   <input
//                     type="text"
//                     value={segment.point}
//                     onChange={(e) =>
//                       updateSegment(segment.type, segment.id, {
//                         point: e.target.value,
//                       })
//                     }
//                     className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-pink-500 focus:border-pink-500"
//                     required
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700">
//                     {activeTab === "arrival" ? "Arrival Date" : "Departure Date"}
//                   </label>
//                   <input
//                     type="date"
//                     min={today}
//                     value={segment.date}
//                     onChange={(e) =>
//                       updateSegment(segment.type, segment.id, {
//                         date: e.target.value,
//                       })
//                     }
//                     className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-pink-500 focus:border-pink-500"
//                     required
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700">
//                     {activeTab === "arrival" ? "Arrival Time" : "Departure Time"}
//                   </label>
//                   <input
//                     type="time"
//                     value={segment.time}
//                     onChange={(e) =>
//                       updateSegment(segment.type, segment.id, {
//                         time: e.target.value,
//                       })
//                     }
//                     className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-pink-500 focus:border-pink-500"
//                     required
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700">
//                     Mode of Transport
//                   </label>
//                   <select
//                     value={segment.transportMode}
//                     onChange={(e) =>
//                       updateSegment(segment.type, segment.id, {
//                         transportMode: e.target.value,
//                       })
//                     }
//                     className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-pink-500 focus:border-pink-500"
//                     required
//                   >
//                     <option value="">Select mode</option>
//                     <option value="Flight">Flight</option>
//                     <option value="Train">Train</option>
//                     <option value="Bus">Bus</option>
//                     <option value="Car">Personal Car</option>
//                     <option value="Other">Other</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700">
//                     Flight/Train Number (Optional)
//                   </label>
//                   <input
//                     type="text"
//                     value={segment.transportId}
//                     onChange={(e) =>
//                       updateSegment(segment.type, segment.id, {
//                         transportId: e.target.value,
//                       })
//                     }
//                     placeholder="e.g., BA123"
//                     className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-pink-500 focus:border-pink-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700">
//                     Notes (Optional)
//                   </label>
//                   <textarea
//                     rows={3}
//                     value={segment.notes}
//                     onChange={(e) =>
//                       updateSegment(segment.type, segment.id, {
//                         notes: e.target.value,
//                       })
//                     }
//                     className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-pink-500 focus:border-pink-500"
//                     placeholder="Any extra details"
//                   />
//                 </div>
//               </div>

//               <div className="border rounded-md p-3 bg-blue-50">
//                 <p className="text-sm font-medium text-gray-700 mb-2">
//                   Select family members for this {segment.type === "arrival"
//                     ? "arrival"
//                     : "departure"}
//                 </p>
//                 <div className="space-y-2">
//                   {peopleList.map((person) => (
//                     <label
//                       key={person.id}
//                       className="flex items-center space-x-2 text-sm text-gray-700"
//                     >
//                       <input
//                         type="checkbox"
//                         className="form-checkbox h-4 w-4 text-pink-600"
//                         checked={segment.guestIds.includes(person.id)}
//                         onChange={() => toggleGuest(segment, person.id)}
//                       />
//                       <span>
//                         {person.first_name} {person.last_name}
//                         {person.is_family_head ? " (Family Head)" : ""}
//                       </span>
//                     </label>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           ))}

//           <button
//             type="button"
//             onClick={() => addSegment(activeTab)}
//             className="w-full border-2 border-dashed border-gray-300 rounded-md py-2 text-sm font-semibold text-gray-600 hover:border-pink-500 hover:text-pink-600 transition"
//           >
//             Add another {activeTab === "arrival" ? "arrival" : "departure"}
//           </button>

//           <button
//             type="submit"
//             disabled={submitting}
//             className={`w-full py-2 px-4 rounded-md text-sm font-medium text-white ${
//               submitting
//                 ? "bg-gray-400 cursor-not-allowed"
//                 : "bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
//             }`}
//           >
//             {submitting ? "Submitting..." : "Submit Transport Details"}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default GuestTransportForm;

import React, { useEffect, useMemo, useState } from "react";
import { format, isValid, parseISO } from "date-fns";
import { v4 as uuid } from "uuid";
import { useRouter } from "next/router";

interface Transport {
  id: string;
  transportMode: string;
  transportId?: string;
  title: string;
  notes?: string;
  dropPoint: string;
  pickupAt: string;
  pickupPoint: string;
  serviceType: "Pickup" | "Drop";
}

interface Guest {
  id: string;
  first_name: string;
  last_name: string;
  is_family_head: boolean;
  family_head_name?: string;
  transports: Transport[];
  transport_status: string;
  eventId: string;
  events: EventData[];
}

interface EventData {
  id: string;
  name: string;
  checkinTime?: string;
  checkoutTime?: string;
}

type SegmentType = "arrival" | "departure";

interface TransportSegment {
  id: string;
  type: SegmentType;
  point: string;
  date: string;
  time: string;
  transportMode: string;
  transportId: string;
  notes: string;
  guestIds: string[];
}

interface GuestTransportFormProps {
  token: string;
}

const createEmptySegment = (
  type: SegmentType,
  defaultGuests: string[]
): TransportSegment => ({
  id: uuid(),
  type,
  point: "",
  date: "",
  time: "",
  transportMode: "",
  transportId: "",
  notes: "",
  guestIds: [...defaultGuests],
});

const GuestTransportForm: React.FC<GuestTransportFormProps> = ({ token }) => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [guestData, setGuestData] = useState<{
    guest: Guest;
    familyMembers: Guest[];
  } | null>(null);
  const [groupMode, setGroupMode] = useState<"individual" | "family">(
    "individual"
  );
  const [submitting, setSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeTab, setActiveTab] = useState<SegmentType>("arrival");
  const [segments, setSegments] = useState<Record<
    SegmentType,
    TransportSegment[]
  > | null>(null);

  useEffect(() => {
    const fetchGuestData = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/guest-transport/${token}`
        );
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to fetch guest details.");
        }

        setGuestData(data);

        const canUseFamily =
          data.guest.is_family_head && data.familyMembers.length > 1;
        const mode = canUseFamily ? "family" : "individual";
        setGroupMode(mode);

        const relevantGuests =
          mode === "family" ? data.familyMembers : [data.guest];
        const defaultGuests = relevantGuests.map((g: { id: any; }) => g.id);

        const hasArranged = relevantGuests.some(
          (g: { transport_status: string; }) => g.transport_status === "Arranged"
        );
        setIsSubmitted(hasArranged);

        const prefilledArrival: TransportSegment[] = [];
        const prefilledDeparture: TransportSegment[] = [];

        const toSegment = (transport: Transport, type: SegmentType) => {
          const allowedGuests = defaultGuests;
          const segment: TransportSegment = {
            id: uuid(),
            type,
            point:
              type === "arrival"
                ? transport.pickupPoint
                : transport.dropPoint || "",
            date: "",
            time: "",
            transportMode: transport.transportMode || "",
            transportId: transport.transportId || "",
            notes: transport.notes || "",
            guestIds: [...allowedGuests],
          };

          const applyDateTime = (iso?: string) => {
            if (!iso) return { date: "", time: "" };
            const parsed = parseISO(iso);
            if (!isValid(parsed)) return { date: "", time: "" };
            return {
              date: format(parsed, "yyyy-MM-dd"),
              time: format(parsed, "HH:mm"),
            };
          };

          const { date, time } = applyDateTime(transport.pickupAt);
          segment.date = date;
          segment.time = time;
          return segment;
        };

        relevantGuests.forEach((g: { transports: any[]; }) => {
          g.transports.forEach((t) => {
            if (t.serviceType === "Pickup") {
              prefilledArrival.push(toSegment(t, "arrival"));
            } else {
              prefilledDeparture.push(toSegment(t, "departure"));
            }
          });
        });

        setSegments({
          arrival:
            prefilledArrival.length > 0
              ? prefilledArrival
              : [createEmptySegment("arrival", defaultGuests)],
          departure:
            prefilledDeparture.length > 0
              ? prefilledDeparture
              : [createEmptySegment("departure", defaultGuests)],
        });
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchGuestData();
  }, [token]);

  const familyEligible =
    guestData?.guest.is_family_head && guestData.familyMembers.length > 1;

  useEffect(() => {
    if (!segments || !guestData) return;
    const allowedIds =
      groupMode === "family"
        ? guestData.familyMembers.map((g) => g.id)
        : [guestData.guest.id];

    setSegments({
      arrival: segments.arrival.map((seg) => {
        const ids = seg.guestIds.filter((id) => allowedIds.includes(id));
        return { ...seg, guestIds: ids.length ? ids : [...allowedIds] };
      }),
      departure: segments.departure.map((seg) => {
        const ids = seg.guestIds.filter((id) => allowedIds.includes(id));
        return { ...seg, guestIds: ids.length ? ids : [...allowedIds] };
      }),
    });
  }, [groupMode, guestData]);

  const today = useMemo(() => format(new Date(), "yyyy-MM-dd"), []);

  const updateSegment = (
    type: SegmentType,
    id: string,
    patch: Partial<TransportSegment>
  ) => {
    setSegments((prev) =>
      prev
        ? {
            ...prev,
            [type]: prev[type].map((seg) =>
              seg.id === id ? { ...seg, ...patch } : seg
            ),
          }
        : prev
    );
  };

  const addSegment = (type: SegmentType) => {
    if (!guestData || !segments) return;
    const defaults =
      groupMode === "family"
        ? guestData.familyMembers.map((g) => g.id)
        : [guestData.guest.id];
    setSegments({
      ...segments,
      [type]: [...segments[type], createEmptySegment(type, defaults)],
    });
  };

  const removeSegment = (type: SegmentType, id: string) => {
    if (!segments) return;
    setSegments({
      ...segments,
      [type]:
        segments[type].length === 1
          ? segments[type]
          : segments[type].filter((seg) => seg.id !== id),
    });
  };

  const toggleGuest = (segment: TransportSegment, guestId: string) => {
    if (groupMode !== "family") return;
    const next = segment.guestIds.includes(guestId)
      ? segment.guestIds.filter((id) => id !== guestId)
      : [...segment.guestIds, guestId];
    updateSegment(segment.type, segment.id, { guestIds: next });
  };

  const validateSegment = (segment: TransportSegment) => {
    const hasBasics =
      segment.point && segment.date && segment.time && segment.transportMode;
    return hasBasics && segment.guestIds.length > 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!segments) return;

    const allSegments = [...segments.arrival, ...segments.departure];
    if (
      allSegments.length === 0 ||
      allSegments.some((seg) => !validateSegment(seg))
    ) {
      alert(
        "Please complete all required fields and select at least one guest for each transport."
      );
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      for (const seg of allSegments) {
        const payload =
          seg.type === "arrival"
            ? {
                pickupPoint: seg.point,
                pickupDate: seg.date,
                pickupTime: seg.time,
                dropPoint: "",
                dropDate: "",
                dropTime: "",
              }
            : {
                pickupPoint: "",
                pickupDate: "",
                pickupTime: "",
                dropPoint: seg.point,
                dropDate: seg.date,
                dropTime: seg.time,
              };

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/guest-transport/${token}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              transportDetails: {
                ...payload,
                transportMode: seg.transportMode,
                transportId: seg.transportId,
                notes: seg.notes,
              },
              guestIdsToUpdate: seg.guestIds,
            }),
          }
        );

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.message || "Failed to submit transport.");
        }
      }

      setIsSubmitted(true);
      alert("Transport details submitted successfully!");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || !segments) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p>Loading transport details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 text-red-600">
        <p>Error: {error}</p>
      </div>
    );
  }

  if (!guestData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p>No guest data found.</p>
      </div>
    );
  }

  const { guest, familyMembers } = guestData;
  const event = guest.events?.[0] || null;
  const showFamilySelector = groupMode === "family" && familyEligible;
  const peopleList = showFamilySelector ? familyMembers : [guest];

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-3xl">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Transport Details for {event?.name || "Your Event"}
        </h1>
        <p className="text-gray-600 mb-4">
          Provide arrival and departure plans for each traveler.
        </p>

        {isSubmitted && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
            <strong className="font-bold">Thank you!</strong>{" "}
            <span>Your information is saved. Update anytime.</span>
          </div>
        )}

        {familyEligible && (
          <div className="flex gap-6 mb-6 text-sm text-gray-700">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                value="family"
                checked={groupMode === "family"}
                onChange={() => setGroupMode("family")}
                className="text-pink-600"
              />
              Family
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                value="individual"
                checked={groupMode === "individual"}
                onChange={() => setGroupMode("individual")}
                className="text-pink-600"
              />
              Individual
            </label>
          </div>
        )}

        {!showFamilySelector && (
          <div className="border p-4 rounded-md bg-blue-50 mb-6">
            <p className="text-sm text-gray-700">
              Providing details for: {guest.first_name} {guest.last_name}
            </p>
          </div>
        )}

        <div className="flex rounded-md border mb-6 overflow-hidden">
          {(["arrival", "departure"] as SegmentType[]).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 text-sm font-semibold ${
                activeTab === tab
                  ? "bg-pink-600 text-white"
                  : "bg-white text-gray-600"
              }`}
            >
              {tab === "arrival" ? "Arrival" : "Departure"}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {segments[activeTab].map((segment, idx) => (
            <div key={segment.id} className="border rounded-md p-4 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-700">
                  {activeTab === "arrival"
                    ? `Arrival ${idx + 1}`
                    : `Departure ${idx + 1}`}
                </h3>
                {segments[activeTab].length > 1 && (
                  <button
                    type="button"
                    className="text-sm text-red-600"
                    onClick={() => removeSegment(activeTab, segment.id)}
                  >
                    Remove
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    {activeTab === "arrival"
                      ? "Arrival Point"
                      : "Departure Point"}
                  </label>
                  <input
                    type="text"
                    value={segment.point}
                    onChange={(e) =>
                      updateSegment(segment.type, segment.id, {
                        point: e.target.value,
                      })
                    }
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-pink-500 focus:border-pink-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    {activeTab === "arrival" ? "Arrival Date" : "Departure Date"}
                  </label>
                  <input
                    type="date"
                    min={today}
                    value={segment.date}
                    onChange={(e) =>
                      updateSegment(segment.type, segment.id, {
                        date: e.target.value,
                      })
                    }
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-pink-500 focus:border-pink-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    {activeTab === "arrival" ? "Arrival Time" : "Departure Time"}
                  </label>
                  <input
                    type="time"
                    value={segment.time}
                    onChange={(e) =>
                      updateSegment(segment.type, segment.id, {
                        time: e.target.value,
                      })
                    }
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-pink-500 focus:border-pink-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Mode of Transport
                  </label>
                  <select
                    value={segment.transportMode}
                    onChange={(e) =>
                      updateSegment(segment.type, segment.id, {
                        transportMode: e.target.value,
                      })
                    }
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-pink-500 focus:border-pink-500"
                    required
                  >
                    <option value="">Select mode</option>
                    <option value="Flight">Flight</option>
                    <option value="Train">Train</option>
                    <option value="Bus">Bus</option>
                    <option value="Car">Personal Car</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Flight/Train Number (Optional)
                  </label>
                  <input
                    type="text"
                    value={segment.transportId}
                    onChange={(e) =>
                      updateSegment(segment.type, segment.id, {
                        transportId: e.target.value,
                      })
                    }
                    placeholder="e.g., BA123"
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-pink-500 focus:border-pink-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Notes (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={segment.notes}
                    onChange={(e) =>
                      updateSegment(segment.type, segment.id, {
                        notes: e.target.value,
                      })
                    }
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-pink-500 focus:border-pink-500"
                    placeholder="Any extra details"
                  />
                </div>
              </div>

              {showFamilySelector ? (
                <div className="border rounded-md p-3 bg-blue-50">
                  <p className="text-sm font-medium text-gray-700 mb-2">
                    Select family members for this{" "}
                    {segment.type === "arrival" ? "arrival" : "departure"}
                  </p>
                  <div className="space-y-2">
                    {peopleList.map((person) => (
                      <label
                        key={person.id}
                        className="flex items-center space-x-2 text-sm text-gray-700"
                      >
                        <input
                          type="checkbox"
                          className="form-checkbox h-4 w-4 text-pink-600"
                          checked={segment.guestIds.includes(person.id)}
                          onChange={() => toggleGuest(segment, person.id)}
                        />
                        <span>
                          {person.first_name} {person.last_name}
                          {person.is_family_head ? " (Family Head)" : ""}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-sm text-gray-600">
                  This transport will be saved for {guest.first_name}{" "}
                  {guest.last_name}.
                </p>
              )}
            </div>
          ))}

          <button
            type="button"
            onClick={() => addSegment(activeTab)}
            className="w-full border-2 border-dashed border-gray-300 rounded-md py-2 text-sm font-semibold text-gray-600 hover:border-pink-500 hover:text-pink-600 transition"
          >
            Add another {activeTab === "arrival" ? "arrival" : "departure"}
          </button>

          <button
            type="submit"
            disabled={submitting}
            className={`w-full py-2 px-4 rounded-md text-sm font-medium text-white ${
              submitting
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
            }`}
          >
            {submitting ? "Submitting..." : "Submit Transport Details"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default GuestTransportForm;