// // wedworks-fe/src/app/communication/page.tsx
// "use client";
// import React, { useState, useEffect } from "react";
// import { useSession } from "next-auth/react";
// import { useSelector } from "react-redux";
// import { withAuth } from "../../components/withAuth";
// import { RootState } from "../../lib/store";
// import TestMessageModal from "../../components/TestMessageModal"; // Import the new modal component

// interface Template {
//   id: string;
//   templateName: string;
//   templateContent: string;
// }

// type Recipient = "Everyone" | "Family" | "Friends" | "Relatives" | "Colleagues";
// type SendOption = "now" | "schedule";

// // Helper function to split an array into chunks
// const chunkArray = <T,>(array: T[], size: number): T[][] => {
//   const chunks: T[][] = [];
//   for (let i = 0; i < array.length; i += size) {
//     chunks.push(array.slice(i, i + size));
//   }
//   return chunks;
// };

// interface SendMessageProps {
//   eventId?: string;
// }

// const SendMessage: React.FC<SendMessageProps> = ({ eventId }) => {
//   const { data: session } = useSession();

//   const [templates, setTemplates] = useState<Template[]>([]);
//   const [selectedTemplateId, setSelectedTemplateId] = useState<string>("");
//   const [messageContent, setMessageContent] = useState<string>("");
//   const [isLoadingTemplates, setIsLoadingTemplates] = useState<boolean>(false);
//   const [selectedRecipient, setSelectedRecipient] = useState<Recipient>("Family");
//   const [sendOption, setSendOption] = useState<SendOption>("now");
//   const [channels, setChannels] = useState({ whatsapp: true, sms: false });
//   const [guestCounts, setGuestCounts] = useState<Record<string, number>>({});
//   const [isSending, setIsSending] = useState(false);
//   const [isFamilyBased, setIsFamilyBased] = useState(false);
//   const [familyHeads, setFamilyHeads] = useState<any[]>([]);

//   const [sentCount, setSentCount] = useState(0);
//   const [totalRecipients, setTotalRecipients] = useState(0);

//   // State for controlling the Test Message Modal
//   const [isTestModalOpen, setIsTestModalOpen] = useState(false);

//   // Subevent State
//   const [subEvents, setSubEvents] = useState<any[]>([]);
//   const [selectedSubEventId, setSelectedSubEventId] = useState<string>("");

//   // ---------------------------
//   // Fetch Templates
//   // ---------------------------
//   useEffect(() => {
//     const fetchTemplates = async () => {
//       if (!session?.accessToken || !eventId) return;
//       setIsLoadingTemplates(true);
//       try {
//         const res = await fetch(
//           `${process.env.NEXT_PUBLIC_API_URL}/api/templates/${eventId}`,
//           { headers: { Authorization: `Bearer ${session.accessToken}` } }
//         );
//         if (!res.ok) throw new Error("Failed to fetch templates");
//         const data = await res.json();
//         const templatesArray = Array.isArray(data.templates)
//           ? data.templates.map((t: any) => ({
//             id: t.id,
//             templateName: t.name,
//             templateContent: t.content,
//           }))
//           : [];
//         templatesArray.push({
//           id: "static-rsvp-template",
//           templateName: "RSVP Template",
//           templateContent:
//             "Hey {{guest_name}},\\nWe'd love to know if you'll be attending our event!\\nPlease confirm here: [RSVP Link will be added automatically]",
//         });
//         // Add new static transport template
//         templatesArray.push({
//           id: "static-transport-template",
//           templateName: "Transport Details Request",
//           templateContent:
//             "Dear {{guest_name}},\\nPlease provide your transport details for our event here: [TRANSPORT LINK will be added automatically]",
//         });
//         // Add new static subevent template
//         templatesArray.push({
//           id: "static-subevent-template",
//           templateName: "Subevent Message 🎊",
//           templateContent:
//             "Hey {{guest_name}}! 🌟 We can't wait to see you at *{{subevent_name}}*! 💃🕺\n📅 Date: {{date}}\n📍 Venue: {{venue}}\n⏰ Time: {{time}}\n👗 Dress Code: {{dress_code}}\nIt's going to be amazing! 🥳"

//         });
//         setTemplates(templatesArray);
//       } catch (err) {
//         console.error("Error fetching templates:", err);
//         setTemplates([]);
//       } finally {
//         setIsLoadingTemplates(false);
//       }
//     };
//     fetchTemplates();
//   }, [session, eventId]);

//   // ---------------------------
//   // Fetch Subevents
//   // ---------------------------
//   useEffect(() => {
//     const fetchSubEvents = async () => {
//       if (!session?.accessToken || !eventId) return;
//       try {
//         const res = await fetch(
//           `${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/${eventId}`,
//           { headers: { Authorization: `Bearer ${session.accessToken}` } }
//         );
//         if (!res.ok) throw new Error("Failed to fetch subevents");
//         const data = await res.json();
//         // Handle inconsistent API response (array vs object with subEvents property)
//         if (Array.isArray(data)) {
//           setSubEvents(data);
//         } else if (data.subEvents && Array.isArray(data.subEvents)) {
//           setSubEvents(data.subEvents);
//         } else {
//           setSubEvents([]);
//         }
//       } catch (err) {
//         console.error("Error fetching subevents:", err);
//         setSubEvents([]);
//       }
//     };
//     fetchSubEvents();
//   }, [session, eventId]);

//   // ---------------------------\
//   // Fetch Guest Counts
//   // ---------------------------\
//   useEffect(() => {
//     const fetchGuestCounts = async () => {
//       if (!eventId || !session?.accessToken) return;
//       try {
//         const res = await fetch(
//           `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/counts-by-category/${eventId}`,
//           { headers: { Authorization: `Bearer ${session.accessToken}` } }
//         );
//         if (!res.ok) throw new Error("Failed to fetch guest counts");
//         const data = await res.json();
//         setGuestCounts(data.counts || {});
//       } catch (err) {
//         console.error("Error fetching guest counts:", err);
//         setGuestCounts({});
//       }
//     };
//     fetchGuestCounts();
//   }, [eventId, session]);

//   const fetchFamilyHeads = async () => {
//     if (!eventId || !session?.accessToken) return;
//     try {
//       const res = await fetch(
//         `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/family-heads/${eventId}`,
//         { headers: { Authorization: `Bearer ${session.accessToken}` } }
//       );
//       if (!res.ok) throw new Error("Failed to fetch family heads");
//       const data = await res.json();
//       setFamilyHeads(data.familyHeads || []);
//     } catch (err) {
//       console.error("Error fetching family heads:", err);
//       setFamilyHeads([]);
//     }
//   };
//   // Add this useEffect
//   useEffect(() => {
//     if (isFamilyBased && selectedRecipient === "Family") {
//       fetchFamilyHeads();
//     }
//   }, [isFamilyBased, selectedRecipient, eventId, session]);

//   // ---------------------------\
//   // Get Numbers by Recipient
//   // ---------------------------\
//   const getRecipientNumbers = async (): Promise<string[]> => {
//     if (!eventId || !session?.accessToken) return [];

//     if (isFamilyBased && selectedRecipient === "Family") {
//       // Return only family head numbers
//       const numbers: string[] = [];
//       familyHeads.forEach((head) => {
//         if (channels.whatsapp && head.whatsappNo)
//           numbers.push("+91" + head.whatsappNo);
//         if (channels.sms && head.phoneNo) numbers.push("+91" + head.phoneNo);
//       });
//       return [...new Set(numbers)]; // Remove duplicates
//     }

//     // Existing individual logic
//     try {
//       const res = await fetch(
//         `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/event/${eventId}`,
//         { headers: { Authorization: `Bearer ${session.accessToken}` } }
//       );
//       if (!res.ok) throw new Error("Failed to fetch guests");
//       const data = await res.json();
//       const guests = data.guests || [];

//       let filteredGuests = guests;
//       if (selectedRecipient !== "Everyone") {
//         filteredGuests = guests.filter(
//           (g: any) => g.guest_category === selectedRecipient
//         );
//       }

//       const smsNumbers: string[] = [];
//       const whatsappNumbers: string[] = [];

//       filteredGuests.forEach((g: any) => {
//         if (g.phoneNo) smsNumbers.push("+91" + g.phoneNo);
//         if (g.whatsappNo) whatsappNumbers.push("+91" + g.whatsappNo);
//       });

//       // Return unique numbers based on selected channels
//       const numberSet = new Set<string>();
//       if (channels.whatsapp) {
//         whatsappNumbers.forEach((n) => numberSet.add(n));
//       }
//       if (channels.sms) {
//         smsNumbers.forEach((n) => numberSet.add(n));
//       }
//       return Array.from(numberSet);
//     } catch (err) {
//       console.error("Error fetching recipient numbers:", err);
//       return [];
//     }
//   };

//   // ---------------------------\
//   // Send Message
//   // ---------------------------\
//   const handleSendMessage = async () => {
//     if (!messageContent.trim()) {
//       alert("Message cannot be empty.");
//       return;
//     }

//     if (selectedTemplateId === "static-subevent-template" && !selectedSubEventId) {
//       alert("Please select a subevent.");
//       return;
//     }

//     const numbers = await getRecipientNumbers();
//     if (numbers.length === 0) {
//       alert("No recipient numbers found.");
//       return;
//     }

//     const types: ("sms" | "whatsapp")[] = [];
//     if (channels.sms) types.push("sms");
//     if (channels.whatsapp) types.push("whatsapp");
//     if (types.length === 0) {
//       alert("Please select at least one channel (SMS or WhatsApp).");
//       return;
//     }

//     setSentCount(0);
//     setTotalRecipients(numbers.length);
//     setIsSending(true);

//     // Fetch guest details for all numbers once
//     const guestDetailsRes = await fetch(
//       `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/by-phone-numbers`,
//       {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${session?.accessToken}`,
//         },
//         body: JSON.stringify({ numbers }), // Send all numbers at once
//       }
//     );
//     const guestDetailsData = await guestDetailsRes.json();
//     if (!guestDetailsRes.ok) {
//       setIsSending(false);
//       alert(guestDetailsData.error || "Failed to fetch guest details for linking.");
//       return;
//     }

//     const guestsWithTokens = guestDetailsData.guests;

//     const CHUNK_SIZE = 50; // Send in batches of 50
//     const numberChunks = chunkArray(numbers, CHUNK_SIZE);

//     try {
//       for (const chunk of numberChunks) {
//         // For each number in the chunk, prepare and send an individual message
//         for (const number of chunk) {
//           const guest = guestsWithTokens.find(
//             (g: any) => g.phoneNo === number.replace('+91', '') || g.whatsappNo === number.replace('+91', '')
//           );

//           let personalizedMessage = messageContent;
//           const guestName = `${guest?.first_name || 'Guest'} ${guest?.last_name || ''}`.trim();

//           // First replace guest_name placeholder
//           personalizedMessage = personalizedMessage.replace("{{guest_name}}", guestName);

//           if (selectedTemplateId === "static-rsvp-template") {
//             if (guest?.rsvpToken) {
//               const rsvpLink = `${process.env.NEXT_PUBLIC_FE_URL}/rsvp/${guest.rsvpToken}`;
//               personalizedMessage = personalizedMessage.replace("[RSVP Link will be added automatically]", rsvpLink);
//             } else {
//               // Handle case where rsvpToken might be missing for some guests
//               console.warn(`RSVP token missing for guest ${guestName} (${number}).`);
//               personalizedMessage = personalizedMessage.replace("[RSVP Link will be added automatically]", "(Link not available)");
//             }
//           } else if (selectedTemplateId === "static-transport-template") {
//             // Keep the placeholder so the backend can replace it with a fresh tokenized link
//             personalizedMessage = personalizedMessage.replace(
//               "[TRANSPORT LINK will be added automatically]",
//               "[TRANSPORT LINK will be added automatically]"
//             );
//           } else if (selectedTemplateId === "static-subevent-template") {
//             const subEvent = subEvents.find(se => se.id === selectedSubEventId);
//             if (subEvent) {
//               personalizedMessage = personalizedMessage
//                 .replace("{{subevent_name}}", subEvent.name || "")
//                 .replace("{{date}}", subEvent.date ? new Date(subEvent.date).toLocaleDateString() : "")
//                 .replace("{{venue}}", subEvent.venue || "")
//                 .replace("{{time}}", subEvent.time || "")
//                 .replace("{{dress_code}}", subEvent.dressCode || "");
//             } else {
//               // Fallback if subevent not found (shouldn't happen due to validation)
//               personalizedMessage = personalizedMessage
//                 .replace("{{subevent_name}}", "our event")
//                 .replace("{{date}}", "")
//                 .replace("{{venue}}", "")
//                 .replace("{{time}}", "")
//                 .replace("{{dress_code}}", "");
//             }
//           }
//           // No else needed here, as personalizedMessage already has guestName replaced and default message content


//           // Now send this personalized message for each selected type (SMS/WhatsApp)
//           for (const type of types) {
//             const res = await fetch(
//               `${process.env.NEXT_PUBLIC_API_URL}/api/message/send`,
//               {
//                 method: "POST",
//                 headers: {
//                   "Content-Type": "application/json",
//                   Authorization: `Bearer ${session?.accessToken}`,
//                 },
//                 body: JSON.stringify({
//                   recipients: [number], // Send to one recipient at a time for personalization
//                   message: personalizedMessage,
//                   type,
//                   templateId: selectedTemplateId,
//                   eventId,
//                   isFamilyBased: isFamilyBased && selectedRecipient === "Family",
//                 }),
//               }
//             );
//             const data = await res.json();
//             if (!data.success) {
//               throw new Error(data.error || `Failed to send ${type} message to ${number}`);
//             }
//           }
//         }
//         setSentCount((prev) => prev + chunk.length);
//       }

//       alert("Messages sent successfully!");
//       setMessageContent("");
//       setSelectedTemplateId("");
//       setSelectedSubEventId("");
//     } catch (err: any) {
//       console.error("Error sending messages:", err);
//       alert("Failed to send messages: " + err.message);
//     } finally {
//       setIsSending(false);
//     }
//   };

//   // ---------------------------\
//   // Render
//   // ---------------------------\
//   const recipients: { name: Recipient; count: string }[] = [
//     {
//       name: "Everyone",
//       count:
//         Object.values(guestCounts).reduce((a, b) => a + (b || 0), 0) +
//         " Guests",
//     },
//     { name: "Family", count: (guestCounts["Family"] || 0) + " Guests" },
//     { name: "Friends", count: (guestCounts["Friends"] || 0) + " Guests" },
//     { name: "Relatives", count: (guestCounts["Relatives"] || 0) + " Guests" },
//     { name: "Colleagues", count: (guestCounts["Colleagues"] || 0) + " Guests" },
//   ];

//   const progressPercentage =
//     totalRecipients > 0 ? (sentCount / totalRecipients) * 100 : 0;

//   return (
//     <div className="bg-white rounded-lg shadow-sm p-6 h-full">
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//         {/* Recipients */}
//         <div>
//           <h3 className="text-md font-semibold text-gray-700 mb-4">
//             Recipients
//           </h3>
//           <div className="space-y-3">
//             {recipients
//               .filter((r) => {
//                 const countNum = parseInt(r.count.split(" ")[0], 10);
//                 return countNum > 0;
//               })
//               .map((r) => (
//                 <div
//                   key={r.name}
//                   onClick={() => setSelectedRecipient(r.name)}
//                   className={`p-4 border rounded-lg cursor-pointer transition-all duration-200 ${selectedRecipient === r.name
//                       ? "border-pink-500 bg-pink-50 ring-2 ring-pink-200"
//                       : "border-gray-200 hover:border-gray-400"
//                     }`}
//                 >
//                   <p className="font-semibold text-gray-800">{r.name}</p>
//                   <p className="text-sm text-gray-500">{r.count}</p>
//                 </div>
//               ))}
//           </div>
//         </div>

//         {/* Message & Options */}
//         <div className="space-y-6 flex flex-col">
//           {/* Test Message Button */}
//           <div className="mb-4">
//             <button
//               onClick={() => setIsTestModalOpen(true)}
//               className="w-full px-6 py-3 border border-transparent rounded-lg shadow-sm font-medium text-pink-700 bg-pink-100 hover:bg-pink-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition-colors"
//             >
//               Test Message
//             </button>
//           </div>

//           <div>
//             <h3 className="text-md font-semibold text-gray-700 mb-2">
//               Message
//             </h3>
//             <textarea
//               rows={5}
//               placeholder="Write your message here or select a template..."
//               value={messageContent}
//               onChange={(e) => setMessageContent(e.target.value)}
//               className="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
//             />
//             <select
//               value={selectedTemplateId}
//               onChange={(e) => {
//                 const templateId = e.target.value;
//                 setSelectedTemplateId(templateId);
//                 const t = templates.find((t) => t.id === templateId);
//                 setMessageContent(t?.templateContent || "");
//                 // Reset subevent selection when template changes
//                 if (templateId !== "static-subevent-template") {
//                   setSelectedSubEventId("");
//                 }
//               }}
//               disabled={isLoadingTemplates || !eventId}
//               className="mt-3 w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-gray-900 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm disabled:bg-gray-100"
//             >
//               <option value="">
//                 {isLoadingTemplates
//                   ? "Loading..."
//                   : !eventId
//                     ? "Select an event first"
//                     : "Select a template"}
//               </option>
//               {templates.map((t) => (
//                 <option key={t.id} value={t.id}>
//                   {t.templateName}
//                 </option>
//               ))}
//             </select>

//             {/* Subevent Dropdown */}
//             {selectedTemplateId === "static-subevent-template" && (
//               <div className="mt-3">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Select Subevent
//                 </label>
//                 <select
//                   value={selectedSubEventId}
//                   onChange={(e) => setSelectedSubEventId(e.target.value)}
//                   className="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-gray-900 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
//                 >
//                   <option value="">Select a subevent...</option>
//                   {subEvents.map((se) => (
//                     <option key={se.id} value={se.id}>
//                       {se.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             )}
//           </div>
//           <div>
//             <h3 className="text-md font-semibold text-gray-700 mb-3">
//               Invitation Type
//             </h3>
//             <div className="flex space-x-6">
//               <label className="flex items-center cursor-pointer">
//                 <input
//                   type="radio"
//                   name="invitationType"
//                   value="individual"
//                   checked={!isFamilyBased}
//                   onChange={() => setIsFamilyBased(false)}
//                   className="h-4 w-4 text-pink-600 border-gray-300 focus:ring-pink-500"
//                 />
//                 <span className="ml-2 text-gray-700">Individual</span>
//               </label>
//               <label className="flex items-center cursor-pointer">
//                 <input
//                   type="radio"
//                   name="invitationType"
//                   value="family"
//                   checked={isFamilyBased}
//                   onChange={() => setIsFamilyBased(true)}
//                   className="h-4 w-4 text-pink-600 border-gray-300 focus:ring-pink-500"
//                 />
//                 <span className="ml-2 text-gray-700">Family-based</span>
//               </label>
//             </div>
//             {isFamilyBased && selectedRecipient === "Family" && (
//               <p className="text-sm text-gray-500 mt-2">
//                 Only family heads will receive invitations with all family
//                 members listed
//               </p>
//             )}
//           </div>

//           {/* Send Option */}
//           <div>
//             <h3 className="text-md font-semibold text-gray-700 mb-3">Send</h3>
//             <div className="flex space-x-6">
//               <label className="flex items-center cursor-pointer">
//                 <input
//                   type="radio"
//                   name="sendOption"
//                   value="now"
//                   checked={sendOption === "now"}
//                   onChange={() => setSendOption("now")}
//                   className="h-4 w-4 text-pink-600 border-gray-300 focus:ring-pink-500"
//                 />
//                 <span className="ml-2 text-gray-700">Send Now</span>
//               </label>
//               <label className="flex items-center cursor-pointer">
//                 <input
//                   type="radio"
//                   name="sendOption"
//                   value="schedule"
//                   checked={sendOption === "schedule"}
//                   onChange={() => setSendOption("schedule")}
//                   className="h-4 w-4 text-pink-600 border-gray-300 focus:ring-pink-500"
//                 />
//                 <span className="ml-2 text-gray-700">Schedule</span>
//               </label>
//             </div>
//           </div>

//           {/* Channels */}
//           <div>
//             <h3 className="text-md font-semibold text-gray-700 mb-3">
//               Channel
//             </h3>
//             <div className="flex space-x-6">
//               <label className="flex items-center cursor-pointer">
//                 <input
//                   type="checkbox"
//                   name="whatsapp"
//                   checked={channels.whatsapp}
//                   onChange={(e) =>
//                     setChannels((prev) => ({
//                       ...prev,
//                       whatsapp: e.target.checked,
//                     }))
//                   }
//                   className="h-4 w-4 text-pink-600 border-gray-300 rounded focus:ring-pink-500"
//                 />
//                 <span className="ml-2 text-gray-700">WhatsApp</span>
//               </label>
//               <label className="flex items-center cursor-pointer">
//                 <input
//                   type="checkbox"
//                   name="sms"
//                   checked={channels.sms}
//                   onChange={(e) =>
//                     setChannels((prev) => ({ ...prev, sms: e.target.checked }))
//                   }
//                   className="h-4 w-4 text-pink-600 border-gray-300 rounded focus:ring-pink-500"
//                 />
//                 <span className="ml-2 text-gray-700">SMS</span>
//               </label>
//             </div>
//           </div>

//           {/* Send Button */}
//           <div className="flex-grow flex items-end">
//             <button
//               type="button"
//               onClick={handleSendMessage}
//               disabled={isSending}
//               className={`relative w-full px-6 py-3 border border-transparent rounded-lg shadow-sm font-medium text-white ${isSending
//                   ? "bg-gray-400 cursor-not-allowed"
//                   : "bg-pink-500 hover:bg-pink-600"
//                 } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition-colors overflow-hidden`}
//             >
//               {isSending ? (
//                 <>
//                   {/* Progress bar background */}
//                   <div
//                     className="absolute top-0 left-0 h-full bg-pink-400 transition-all duration-300"
//                     style={{ width: `${progressPercentage}%` }}
//                   ></div>
//                   {/* Text on top */}
//                   <span className="relative z-10">
//                     Sending... ({sentCount} / {totalRecipients})
//                   </span>
//                 </>
//               ) : (
//                 "Send"
//               )}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Test Message Modal */}
//       <TestMessageModal
//         isOpen={isTestModalOpen}
//         onClose={() => setIsTestModalOpen(false)}
//         templates={templates}
//         eventId={eventId}
//         session={session}
//         isLoadingTemplates={isLoadingTemplates}
//         subEvents={subEvents}
//       />
//     </div>
//   );
// };

// // ---------------------------\
// // Main Page Component
// // ---------------------------\
// const CommunicationPage: React.FC = () => {
//   const { selectedEvent } = useSelector((state: RootState) => state.event);
//   const eventId = selectedEvent?.id;

//   return (
//     <div>
//       {/* Desktop View */}
//       <div
//         className="hidden md:block p-6 bg-gray-50 min-h-svh"
//         style={{ marginLeft: "var(--drawer-width, 240px)" }}
//       >
//         <h1 className="text-4xl font-bold text-gray-800 mb-8">Send Message</h1>
//         <SendMessage eventId={eventId} />
//       </div>

//       {/* Mobile View */}
//       <div className="block md:hidden bg-white min-h-screen">
//         <div className="flex items-center justify-between p-4 border-b border-gray-200">
//           <h1 className="text-xl font-semibold text-gray-900}">Send Message</h1>
//         </div>
//         <div className="p-4">
//           <SendMessage eventId={eventId} />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default withAuth(CommunicationPage);


// wedworks-fe/src/app/communication/page.tsx
// "use client";
// import React, { useState, useEffect } from "react";
// import { useSession } from "next-auth/react";
// import { useSelector } from "react-redux";
// import { withAuth } from "../../components/withAuth";
// import { RootState } from "../../lib/store";
// import TestMessageModal from "../../components/TestMessageModal";
// import CustomSnackbar from "../../components/CustomSnackbar"; // ✅ Import CustomSnackbar

// interface Template {
//   id: string;
//   templateName: string;
//   templateContent: string;
// }

// type Recipient = "Everyone" | "Family" | "Friends" | "Relatives" | "Colleagues";
// type SendOption = "now" | "schedule";

// // Helper function to split an array into chunks
// const chunkArray = <T,>(array: T[], size: number): T[][] => {
//   const chunks: T[][] = [];
//   for (let i = 0; i < array.length; i += size) {
//     chunks.push(array.slice(i, i + size));
//   }
//   return chunks;
// };

// interface SendMessageProps {
//   eventId?: string;
// }

// const SendMessage: React.FC<SendMessageProps> = ({ eventId }) => {
//   const { data: session } = useSession();

//   const [templates, setTemplates] = useState<Template[]>([]);
//   const [selectedTemplateId, setSelectedTemplateId] = useState<string>("");
//   const [messageContent, setMessageContent] = useState<string>("");
//   const [isLoadingTemplates, setIsLoadingTemplates] = useState<boolean>(false);
//   const [selectedRecipient, setSelectedRecipient] = useState<Recipient>("Family");
//   const [sendOption, setSendOption] = useState<SendOption>("now");
//   const [channels, setChannels] = useState({ whatsapp: true, sms: false });
//   const [guestCounts, setGuestCounts] = useState<Record<string, number>>({});
//   const [isSending, setIsSending] = useState(false);
//   const [isFamilyBased, setIsFamilyBased] = useState(false);
//   const [familyHeads, setFamilyHeads] = useState<any[]>([]);

//   const [sentCount, setSentCount] = useState(0);
//   const [totalRecipients, setTotalRecipients] = useState(0);

//   // State for controlling the Test Message Modal
//   const [isTestModalOpen, setIsTestModalOpen] = useState(false);

//   // Subevent State
//   const [subEvents, setSubEvents] = useState<any[]>([]);
//   const [selectedSubEventId, setSelectedSubEventId] = useState<string>("");

//   // ✅ Snackbar State
//   const [snackbar, setSnackbar] = useState<{
//     open: boolean;
//     message: string;
//     severity: "success" | "error" | "warning";
//   }>({
//     open: false,
//     message: "",
//     severity: "success",
//   });

//   // ---------------------------
//   // Fetch Templates
//   // ---------------------------
//   useEffect(() => {
//     const fetchTemplates = async () => {
//       if (!session?.accessToken || !eventId) return;
//       setIsLoadingTemplates(true);
//       try {
//         const res = await fetch(
//           `${process.env.NEXT_PUBLIC_API_URL}/api/templates/${eventId}`,
//           { headers: { Authorization: `Bearer ${session.accessToken}` } }
//         );
//         if (!res.ok) throw new Error("Failed to fetch templates");
//         const data = await res.json();
//         const templatesArray = Array.isArray(data.templates)
//           ? data.templates.map((t: any) => ({
//               id: t.id,
//               templateName: t.name,
//               templateContent: t.content,
//             }))
//           : [];
//         templatesArray.push({
//           id: "static-rsvp-template",
//           templateName: "RSVP Template",
//           templateContent:
//             "Hey {{guest_name}},\\nWe'd love to know if you'll be attending our event!\\nPlease confirm here: [RSVP Link will be added automatically]",
//         });
//         // Add new static transport template
//         templatesArray.push({
//           id: "static-transport-template",
//           templateName: "Transport Details Request",
//           templateContent:
//             "Dear {{guest_name}},\\nPlease provide your transport details for our event here: [TRANSPORT LINK will be added automatically]",
//         });
//         // Add new static subevent template
//         templatesArray.push({
//           id: "static-subevent-template",
//           templateName: "Subevent Message 🎊",
//           templateContent:
//             "Hey {{guest_name}}! 🌟 We can't wait to see you at *{{subevent_name}}*! 💃🕺\n📅 Date: {{date}}\n📍 Venue: {{venue}}\n⏰ Time: {{time}}\n👗 Dress Code: {{dress_code}}\nIt's going to be amazing! 🥳",
//         });
//         setTemplates(templatesArray);
//       } catch (err) {
//         console.error("Error fetching templates:", err);
//         setTemplates([]);
//       } finally {
//         setIsLoadingTemplates(false);
//       }
//     };
//     fetchTemplates();
//   }, [session, eventId]);

//   // ---------------------------
//   // Fetch Subevents
//   // ---------------------------
//   useEffect(() => {
//     const fetchSubEvents = async () => {
//       if (!session?.accessToken || !eventId) return;
//       try {
//         const res = await fetch(
//           `${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/${eventId}`,
//           { headers: { Authorization: `Bearer ${session.accessToken}` } }
//         );
//         if (!res.ok) throw new Error("Failed to fetch subevents");
//         const data = await res.json();
//         // Handle inconsistent API response (array vs object with subEvents property)
//         if (Array.isArray(data)) {
//           setSubEvents(data);
//         } else if (data.subEvents && Array.isArray(data.subEvents)) {
//           setSubEvents(data.subEvents);
//         } else {
//           setSubEvents([]);
//         }
//       } catch (err) {
//         console.error("Error fetching subevents:", err);
//         setSubEvents([]);
//       }
//     };
//     fetchSubEvents();
//   }, [session, eventId]);

//   // ---------------------------
//   // Fetch Guest Counts
//   // ---------------------------
//   useEffect(() => {
//     const fetchGuestCounts = async () => {
//       if (!eventId || !session?.accessToken) return;
//       try {
//         const res = await fetch(
//           `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/counts-by-category/${eventId}`,
//           { headers: { Authorization: `Bearer ${session.accessToken}` } }
//         );
//         if (!res.ok) throw new Error("Failed to fetch guest counts");
//         const data = await res.json();
//         setGuestCounts(data.counts || {});
//       } catch (err) {
//         console.error("Error fetching guest counts:", err);
//         setGuestCounts({});
//       }
//     };
//     fetchGuestCounts();
//   }, [eventId, session]);

//   const fetchFamilyHeads = async () => {
//     if (!eventId || !session?.accessToken) return;
//     try {
//       const res = await fetch(
//         `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/family-heads/${eventId}`,
//         { headers: { Authorization: `Bearer ${session.accessToken}` } }
//       );
//       if (!res.ok) throw new Error("Failed to fetch family heads");
//       const data = await res.json();
//       setFamilyHeads(data.familyHeads || []);
//     } catch (err) {
//       console.error("Error fetching family heads:", err);
//       setFamilyHeads([]);
//     }
//   };
  
//   useEffect(() => {
//     if (isFamilyBased && selectedRecipient === "Family") {
//       fetchFamilyHeads();
//     }
//   }, [isFamilyBased, selectedRecipient, eventId, session]);

//   // ---------------------------
//   // Get Numbers by Recipient
//   // ---------------------------
//   const getRecipientNumbers = async (): Promise<string[]> => {
//     if (!eventId || !session?.accessToken) return [];

//     if (isFamilyBased && selectedRecipient === "Family") {
//       // Return only family head numbers
//       const numbers: string[] = [];
//       familyHeads.forEach((head) => {
//         if (channels.whatsapp && head.whatsappNo)
//           numbers.push("+91" + head.whatsappNo);
//         if (channels.sms && head.phoneNo) numbers.push("+91" + head.phoneNo);
//       });
//       return [...new Set(numbers)]; // Remove duplicates
//     }

//     // Existing individual logic
//     try {
//       const res = await fetch(
//         `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/event/${eventId}`,
//         { headers: { Authorization: `Bearer ${session.accessToken}` } }
//       );
//       if (!res.ok) throw new Error("Failed to fetch guests");
//       const data = await res.json();
//       const guests = data.guests || [];

//       let filteredGuests = guests;
//       if (selectedRecipient !== "Everyone") {
//         filteredGuests = guests.filter(
//           (g: any) => g.guest_category === selectedRecipient
//         );
//       }

//       const smsNumbers: string[] = [];
//       const whatsappNumbers: string[] = [];

//       filteredGuests.forEach((g: any) => {
//         if (g.phoneNo) smsNumbers.push("+91" + g.phoneNo);
//         if (g.whatsappNo) whatsappNumbers.push("+91" + g.whatsappNo);
//       });

//       // Return unique numbers based on selected channels
//       const numberSet = new Set<string>();
//       if (channels.whatsapp) {
//         whatsappNumbers.forEach((n) => numberSet.add(n));
//       }
//       if (channels.sms) {
//         smsNumbers.forEach((n) => numberSet.add(n));
//       }
//       return Array.from(numberSet);
//     } catch (err) {
//       console.error("Error fetching recipient numbers:", err);
//       return [];
//     }
//   };

//   // ---------------------------
//   // Send Message
//   // ---------------------------
//   const handleSendMessage = async () => {
//     if (!messageContent.trim()) {
//       setSnackbar({
//         open: true,
//         message: "Message cannot be empty.",
//         severity: "warning",
//       });
//       return;
//     }

//     if (selectedTemplateId === "static-subevent-template" && !selectedSubEventId) {
//       setSnackbar({
//         open: true,
//         message: "Please select a subevent.",
//         severity: "warning",
//       });
//       return;
//     }

//     const numbers = await getRecipientNumbers();
//     if (numbers.length === 0) {
//       setSnackbar({
//         open: true,
//         message: "No recipient numbers found.",
//         severity: "warning",
//       });
//       return;
//     }

//     const types: ("sms" | "whatsapp")[] = [];
//     if (channels.sms) types.push("sms");
//     if (channels.whatsapp) types.push("whatsapp");
//     if (types.length === 0) {
//       setSnackbar({
//         open: true,
//         message: "Please select at least one channel (SMS or WhatsApp).",
//         severity: "warning",
//       });
//       return;
//     }

//     setSentCount(0);
//     setTotalRecipients(numbers.length);
//     setIsSending(true);

//     // Fetch guest details for all numbers once
//     const guestDetailsRes = await fetch(
//       `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/by-phone-numbers`,
//       {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${session?.accessToken}`,
//         },
//         body: JSON.stringify({ numbers }), // Send all numbers at once
//       }
//     );
//     const guestDetailsData = await guestDetailsRes.json();
//     if (!guestDetailsRes.ok) {
//       setIsSending(false);
//       setSnackbar({
//         open: true,
//         message: guestDetailsData.error || "Failed to fetch guest details for linking.",
//         severity: "error",
//       });
//       return;
//     }

//     const guestsWithTokens = guestDetailsData.guests;

//     const CHUNK_SIZE = 50; // Send in batches of 50
//     const numberChunks = chunkArray(numbers, CHUNK_SIZE);

//     try {
//       for (const chunk of numberChunks) {
//         // For each number in the chunk, prepare and send an individual message
//         for (const number of chunk) {
//           const guest = guestsWithTokens.find(
//             (g: any) =>
//               g.phoneNo === number.replace("+91", "") ||
//               g.whatsappNo === number.replace("+91", "")
//           );

//           let personalizedMessage = messageContent;
//           const guestName = `${guest?.first_name || "Guest"} ${
//             guest?.last_name || ""
//           }`.trim();

//           // First replace guest_name placeholder
//           personalizedMessage = personalizedMessage.replace(
//             "{{guest_name}}",
//             guestName
//           );

//           if (selectedTemplateId === "static-rsvp-template") {
//             if (guest?.rsvpToken) {
//               const rsvpLink = `${process.env.NEXT_PUBLIC_FE_URL}/rsvp/${guest.rsvpToken}`;
//               personalizedMessage = personalizedMessage.replace(
//                 "[RSVP Link will be added automatically]",
//                 rsvpLink
//               );
//             } else {
//               // Handle case where rsvpToken might be missing for some guests
//               console.warn(`RSVP token missing for guest ${guestName} (${number}).`);
//               personalizedMessage = personalizedMessage.replace(
//                 "[RSVP Link will be added automatically]",
//                 "(Link not available)"
//               );
//             }
//           } else if (selectedTemplateId === "static-transport-template") {
//             // Keep the placeholder so the backend can replace it with a fresh tokenized link
//             personalizedMessage = personalizedMessage.replace(
//               "[TRANSPORT LINK will be added automatically]",
//               "[TRANSPORT LINK will be added automatically]"
//             );
//           } else if (selectedTemplateId === "static-subevent-template") {
//             const subEvent = subEvents.find(
//               (se) => se.id === selectedSubEventId
//             );
//             if (subEvent) {
//               personalizedMessage = personalizedMessage
//                 .replace("{{subevent_name}}", subEvent.name || "")
//                 .replace(
//                   "{{date}}",
//                   subEvent.date
//                     ? new Date(subEvent.date).toLocaleDateString()
//                     : ""
//                 )
//                 .replace("{{venue}}", subEvent.venue || "")
//                 .replace("{{time}}", subEvent.time || "")
//                 .replace("{{dress_code}}", subEvent.dressCode || "");
//             } else {
//               // Fallback if subevent not found (shouldn't happen due to validation)
//               personalizedMessage = personalizedMessage
//                 .replace("{{subevent_name}}", "our event")
//                 .replace("{{date}}", "")
//                 .replace("{{venue}}", "")
//                 .replace("{{time}}", "")
//                 .replace("{{dress_code}}", "");
//             }
//           }

//           // Now send this personalized message for each selected type (SMS/WhatsApp)
//           for (const type of types) {
//             const res = await fetch(
//               `${process.env.NEXT_PUBLIC_API_URL}/api/message/send`,
//               {
//                 method: "POST",
//                 headers: {
//                   "Content-Type": "application/json",
//                   Authorization: `Bearer ${session?.accessToken}`,
//                 },
//                 body: JSON.stringify({
//                   recipients: [number], // Send to one recipient at a time for personalization
//                   message: personalizedMessage,
//                   type,
//                   templateId: selectedTemplateId,
//                   eventId,
//                   isFamilyBased: isFamilyBased && selectedRecipient === "Family",
//                 }),
//               }
//             );
//             const data = await res.json();
//             if (!data.success) {
//               throw new Error(
//                 data.error || `Failed to send ${type} message to ${number}`
//               );
//             }
//           }
//         }
//         setSentCount((prev) => prev + chunk.length);
//       }

//       setSnackbar({
//         open: true,
//         message: "Messages sent successfully!",
//         severity: "success",
//       });
//       setMessageContent("");
//       setSelectedTemplateId("");
//       setSelectedSubEventId("");
//     } catch (err: any) {
//       console.error("Error sending messages:", err);
//       setSnackbar({
//         open: true,
//         message: "Failed to send messages: " + err.message,
//         severity: "error",
//       });
//     } finally {
//       setIsSending(false);
//     }
//   };

//   // ---------------------------
//   // Render
//   // ---------------------------
//   const recipients: { name: Recipient; count: string }[] = [
//     {
//       name: "Everyone",
//       count:
//         Object.values(guestCounts).reduce((a, b) => a + (b || 0), 0) +
//         " Guests",
//     },
//     { name: "Family", count: (guestCounts["Family"] || 0) + " Guests" },
//     { name: "Friends", count: (guestCounts["Friends"] || 0) + " Guests" },
//     { name: "Relatives", count: (guestCounts["Relatives"] || 0) + " Guests" },
//     { name: "Colleagues", count: (guestCounts["Colleagues"] || 0) + " Guests" },
//   ];

//   const progressPercentage =
//     totalRecipients > 0 ? (sentCount / totalRecipients) * 100 : 0;

//   return (
//     <div className="bg-white rounded-lg shadow-sm p-6 h-full relative">
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//         {/* Recipients */}
//         <div>
//           <h3 className="text-md font-semibold text-gray-700 mb-4">
//             Recipients
//           </h3>
//           <div className="space-y-3">
//             {recipients
//               .filter((r) => {
//                 const countNum = parseInt(r.count.split(" ")[0], 10);
//                 return countNum > 0;
//               })
//               .map((r) => (
//                 <div
//                   key={r.name}
//                   onClick={() => setSelectedRecipient(r.name)}
//                   className={`p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
//                     selectedRecipient === r.name
//                       ? "border-pink-500 bg-pink-50 ring-2 ring-pink-200"
//                       : "border-gray-200 hover:border-gray-400"
//                   }`}
//                 >
//                   <p className="font-semibold text-gray-800">{r.name}</p>
//                   <p className="text-sm text-gray-500">{r.count}</p>
//                 </div>
//               ))}
//           </div>
//         </div>

//         {/* Message & Options */}
//         <div className="space-y-6 flex flex-col">
//           {/* Test Message Button */}
//           <div className="mb-4">
//             <button
//               onClick={() => setIsTestModalOpen(true)}
//               className="w-full px-6 py-3 border border-transparent rounded-lg shadow-sm font-medium text-pink-700 bg-pink-100 hover:bg-pink-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition-colors"
//             >
//               Test Message
//             </button>
//           </div>

//           <div>
//             <h3 className="text-md font-semibold text-gray-700 mb-2">
//               Message
//             </h3>
//             <textarea
//               rows={5}
//               placeholder="Write your message here or select a template..."
//               value={messageContent}
//               onChange={(e) => setMessageContent(e.target.value)}
//               className="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
//             />
//             <select
//               value={selectedTemplateId}
//               onChange={(e) => {
//                 const templateId = e.target.value;
//                 setSelectedTemplateId(templateId);
//                 const t = templates.find((t) => t.id === templateId);
//                 setMessageContent(t?.templateContent || "");
//                 // Reset subevent selection when template changes
//                 if (templateId !== "static-subevent-template") {
//                   setSelectedSubEventId("");
//                 }
//               }}
//               disabled={isLoadingTemplates || !eventId}
//               className="mt-3 w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-gray-900 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm disabled:bg-gray-100"
//             >
//               <option value="">
//                 {isLoadingTemplates
//                   ? "Loading..."
//                   : !eventId
//                   ? "Select an event first"
//                   : "Select a template"}
//               </option>
//               {templates.map((t) => (
//                 <option key={t.id} value={t.id}>
//                   {t.templateName}
//                 </option>
//               ))}
//             </select>

//             {/* Subevent Dropdown */}
//             {selectedTemplateId === "static-subevent-template" && (
//               <div className="mt-3">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Select Subevent
//                 </label>
//                 <select
//                   value={selectedSubEventId}
//                   onChange={(e) => setSelectedSubEventId(e.target.value)}
//                   className="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-gray-900 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
//                 >
//                   <option value="">Select a subevent...</option>
//                   {subEvents.map((se) => (
//                     <option key={se.id} value={se.id}>
//                       {se.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             )}
//           </div>
//           <div>
//             <h3 className="text-md font-semibold text-gray-700 mb-3">
//               Invitation Type
//             </h3>
//             <div className="flex space-x-6">
//               <label className="flex items-center cursor-pointer">
//                 <input
//                   type="radio"
//                   name="invitationType"
//                   value="individual"
//                   checked={!isFamilyBased}
//                   onChange={() => setIsFamilyBased(false)}
//                   className="h-4 w-4 text-pink-600 border-gray-300 focus:ring-pink-500"
//                 />
//                 <span className="ml-2 text-gray-700">Individual</span>
//               </label>
//               <label className="flex items-center cursor-pointer">
//                 <input
//                   type="radio"
//                   name="invitationType"
//                   value="family"
//                   checked={isFamilyBased}
//                   onChange={() => setIsFamilyBased(true)}
//                   className="h-4 w-4 text-pink-600 border-gray-300 focus:ring-pink-500"
//                 />
//                 <span className="ml-2 text-gray-700">Family-based</span>
//               </label>
//             </div>
//             {isFamilyBased && selectedRecipient === "Family" && (
//               <p className="text-sm text-gray-500 mt-2">
//                 Only family heads will receive invitations with all family
//                 members listed
//               </p>
//             )}
//           </div>

//           {/* Send Option */}
//           <div>
//             <h3 className="text-md font-semibold text-gray-700 mb-3">Send</h3>
//             <div className="flex space-x-6">
//               <label className="flex items-center cursor-pointer">
//                 <input
//                   type="radio"
//                   name="sendOption"
//                   value="now"
//                   checked={sendOption === "now"}
//                   onChange={() => setSendOption("now")}
//                   className="h-4 w-4 text-pink-600 border-gray-300 focus:ring-pink-500"
//                 />
//                 <span className="ml-2 text-gray-700">Send Now</span>
//               </label>
//               <label className="flex items-center cursor-pointer">
//                 <input
//                   type="radio"
//                   name="sendOption"
//                   value="schedule"
//                   checked={sendOption === "schedule"}
//                   onChange={() => setSendOption("schedule")}
//                   className="h-4 w-4 text-pink-600 border-gray-300 focus:ring-pink-500"
//                 />
//                 <span className="ml-2 text-gray-700">Schedule</span>
//               </label>
//             </div>
//           </div>

//           {/* Channels */}
//           <div>
//             <h3 className="text-md font-semibold text-gray-700 mb-3">
//               Channel
//             </h3>
//             <div className="flex space-x-6">
//               <label className="flex items-center cursor-pointer">
//                 <input
//                   type="checkbox"
//                   name="whatsapp"
//                   checked={channels.whatsapp}
//                   onChange={(e) =>
//                     setChannels((prev) => ({
//                       ...prev,
//                       whatsapp: e.target.checked,
//                     }))
//                   }
//                   className="h-4 w-4 text-pink-600 border-gray-300 rounded focus:ring-pink-500"
//                 />
//                 <span className="ml-2 text-gray-700">WhatsApp</span>
//               </label>
//               <label className="flex items-center cursor-pointer">
//                 <input
//                   type="checkbox"
//                   name="sms"
//                   checked={channels.sms}
//                   onChange={(e) =>
//                     setChannels((prev) => ({ ...prev, sms: e.target.checked }))
//                   }
//                   className="h-4 w-4 text-pink-600 border-gray-300 rounded focus:ring-pink-500"
//                 />
//                 <span className="ml-2 text-gray-700">SMS</span>
//               </label>
//             </div>
//           </div>

//           {/* Send Button */}
//           <div className="flex-grow flex items-end">
//             <button
//               type="button"
//               onClick={handleSendMessage}
//               disabled={isSending}
//               className={`relative w-full px-6 py-3 border border-transparent rounded-lg shadow-sm font-medium text-white ${
//                 isSending
//                   ? "bg-gray-400 cursor-not-allowed"
//                   : "bg-pink-500 hover:bg-pink-600"
//               } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition-colors overflow-hidden`}
//             >
//               {isSending ? (
//                 <>
//                   {/* Progress bar background */}
//                   <div
//                     className="absolute top-0 left-0 h-full bg-pink-400 transition-all duration-300"
//                     style={{ width: `${progressPercentage}%` }}
//                   ></div>
//                   {/* Text on top */}
//                   <span className="relative z-10">
//                     Sending... ({sentCount} / {totalRecipients})
//                   </span>
//                 </>
//               ) : (
//                 "Send"
//               )}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Test Message Modal */}
//       <TestMessageModal
//         isOpen={isTestModalOpen}
//         onClose={() => setIsTestModalOpen(false)}
//         templates={templates}
//         eventId={eventId}
//         session={session}
//         isLoadingTemplates={isLoadingTemplates}
//         subEvents={subEvents}
//       />

//       {/* ✅ Added CustomSnackbar */}
//       <CustomSnackbar
//         open={snackbar.open}
//         message={snackbar.message}
//         severity={
//           snackbar.severity === "warning"
//             ? "warning"
//             : snackbar.severity === "error"
//             ? "error"
//             : "success"
//         }
//         onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
//       />
//     </div>
//   );
// };

// // ---------------------------
// // Main Page Component
// // ---------------------------
// const CommunicationPage: React.FC = () => {
//   const { selectedEvent } = useSelector((state: RootState) => state.event);
//   const eventId = selectedEvent?.id;

//   return (
//     <div>
//       {/* Desktop View */}
//       <div
//         className="hidden md:block p-6 bg-gray-50 min-h-svh"
//         style={{ marginLeft: "var(--drawer-width, 240px)" }}
//       >
//         <h1 className="text-4xl font-bold text-gray-800 mb-8">Send Message</h1>
//         <SendMessage eventId={eventId} />
//       </div>

//       {/* Mobile View */}
//       <div className="block md:hidden bg-white min-h-screen">
//         <div className="flex items-center justify-between p-4 border-b border-gray-200">
//           <h1 className="text-xl font-semibold text-gray-900">Send Message</h1>
//         </div>
//         <div className="p-4">
//           <SendMessage eventId={eventId} />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default withAuth(CommunicationPage);

"use client";
import React, { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useSelector } from "react-redux";
import { withAuth } from "../../components/withAuth";
import { RootState } from "../../lib/store";
import TestMessageModal from "../../components/TestMessageModal";
import CustomSnackbar from "../../components/CustomSnackbar";
import { useAccess } from "../../hooks/useAccess"; // ✅ Import RBAC Hook
import { Alert as MuiAlert } from "@mui/material"; // ✅ Import Alert

interface Template {
  id: string;
  templateName: string;
  templateContent: string;
}

type Recipient = "Everyone" | "Family" | "Friends" | "Relatives" | "Colleagues";
type SendOption = "now" | "schedule";

// Helper function to split an array into chunks
const chunkArray = <T,>(array: T[], size: number): T[][] => {
  const chunks: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
};

interface SendMessageProps {
  eventId?: string;
}

const SendMessage: React.FC<SendMessageProps> = ({ eventId }) => {
  const { data: session } = useSession();

  // ✅ FIXED: RBAC Hook
  const { role, isFullAccess } = useAccess();
  
  // ✅ STRICT PERMISSION: Only 'FULL' or 'OWNER' can send messages.
  const canSend = isFullAccess || role === "OWNER";

  const [templates, setTemplates] = useState<Template[]>([]);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>("");
  const [messageContent, setMessageContent] = useState<string>("");
  const [isLoadingTemplates, setIsLoadingTemplates] = useState<boolean>(false);
  const [selectedRecipient, setSelectedRecipient] = useState<Recipient>("Family");
  const [sendOption, setSendOption] = useState<SendOption>("now");
  const [channels, setChannels] = useState({ whatsapp: true, sms: false });
  const [guestCounts, setGuestCounts] = useState<Record<string, number>>({});
  const [isSending, setIsSending] = useState(false);
  const [isFamilyBased, setIsFamilyBased] = useState(false);
  const [familyHeads, setFamilyHeads] = useState<any[]>([]);

  const [sentCount, setSentCount] = useState(0);
  const [totalRecipients, setTotalRecipients] = useState(0);

  // State for controlling the Test Message Modal
  const [isTestModalOpen, setIsTestModalOpen] = useState(false);

  // Subevent State
  const [subEvents, setSubEvents] = useState<any[]>([]);
  const [selectedSubEventId, setSelectedSubEventId] = useState<string>("");

  // Snackbar State
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error" | "warning";
  }>({
    open: false,
    message: "",
    severity: "success",
  });

  // ---------------------------
  // Fetch Templates
  // ---------------------------
  useEffect(() => {
    const fetchTemplates = async () => {
      if (!session?.accessToken || !eventId) return;
      setIsLoadingTemplates(true);
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/templates/${eventId}`,
          { headers: { Authorization: `Bearer ${session.accessToken}` } }
        );
        if (!res.ok) throw new Error("Failed to fetch templates");
        const data = await res.json();
        const templatesArray = Array.isArray(data.templates)
          ? data.templates.map((t: any) => ({
              id: t.id,
              templateName: t.name,
              templateContent: t.content,
            }))
          : [];
        templatesArray.push({
          id: "static-rsvp-template",
          templateName: "RSVP Template",
          templateContent:
            "Hey {{guest_name}},\\nWe'd love to know if you'll be attending our event!\\nPlease confirm here: [RSVP Link will be added automatically]",
        });
        templatesArray.push({
          id: "static-transport-template",
          templateName: "Transport Details Request",
          templateContent:
            "Dear {{guest_name}},\\nPlease provide your transport details for our event here: [TRANSPORT LINK will be added automatically]",
        });
        templatesArray.push({
          id: "static-subevent-template",
          templateName: "Subevent Message 🎊",
          templateContent:
            "Hey {{guest_name}}! 🌟 We can't wait to see you at *{{subevent_name}}*! 💃🕺\n📅 Date: {{date}}\n📍 Venue: {{venue}}\n⏰ Time: {{time}}\n👗 Dress Code: {{dress_code}}\nIt's going to be amazing! 🥳",
        });
        setTemplates(templatesArray);
      } catch (err) {
        console.error("Error fetching templates:", err);
        setTemplates([]);
      } finally {
        setIsLoadingTemplates(false);
      }
    };
    fetchTemplates();
  }, [session, eventId]);

  // ---------------------------
  // Fetch Subevents
  // ---------------------------
  useEffect(() => {
    const fetchSubEvents = async () => {
      if (!session?.accessToken || !eventId) return;
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/${eventId}`,
          { headers: { Authorization: `Bearer ${session.accessToken}` } }
        );
        if (!res.ok) throw new Error("Failed to fetch subevents");
        const data = await res.json();
        if (Array.isArray(data)) {
          setSubEvents(data);
        } else if (data.subEvents && Array.isArray(data.subEvents)) {
          setSubEvents(data.subEvents);
        } else {
          setSubEvents([]);
        }
      } catch (err) {
        console.error("Error fetching subevents:", err);
        setSubEvents([]);
      }
    };
    fetchSubEvents();
  }, [session, eventId]);

  // ---------------------------
  // Fetch Guest Counts
  // ---------------------------
  useEffect(() => {
    const fetchGuestCounts = async () => {
      if (!eventId || !session?.accessToken) return;
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/counts-by-category/${eventId}`,
          { headers: { Authorization: `Bearer ${session.accessToken}` } }
        );
        if (!res.ok) throw new Error("Failed to fetch guest counts");
        const data = await res.json();
        setGuestCounts(data.counts || {});
      } catch (err) {
        console.error("Error fetching guest counts:", err);
        setGuestCounts({});
      }
    };
    fetchGuestCounts();
  }, [eventId, session]);

  const fetchFamilyHeads = async () => {
    if (!eventId || !session?.accessToken) return;
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/family-heads/${eventId}`,
        { headers: { Authorization: `Bearer ${session.accessToken}` } }
      );
      if (!res.ok) throw new Error("Failed to fetch family heads");
      const data = await res.json();
      setFamilyHeads(data.familyHeads || []);
    } catch (err) {
      console.error("Error fetching family heads:", err);
      setFamilyHeads([]);
    }
  };
  
  useEffect(() => {
    if (isFamilyBased && selectedRecipient === "Family") {
      fetchFamilyHeads();
    }
  }, [isFamilyBased, selectedRecipient, eventId, session]);

  // ---------------------------
  // Get Numbers by Recipient
  // ---------------------------
  const getRecipientNumbers = async (): Promise<string[]> => {
    if (!eventId || !session?.accessToken) return [];

    if (isFamilyBased && selectedRecipient === "Family") {
      const numbers: string[] = [];
      familyHeads.forEach((head) => {
        if (channels.whatsapp && head.whatsappNo)
          numbers.push("+91" + head.whatsappNo);
        if (channels.sms && head.phoneNo) numbers.push("+91" + head.phoneNo);
      });
      return [...new Set(numbers)];
    }

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/event/${eventId}`,
        { headers: { Authorization: `Bearer ${session.accessToken}` } }
      );
      if (!res.ok) throw new Error("Failed to fetch guests");
      const data = await res.json();
      const guests = data.guests || [];

      let filteredGuests = guests;
      if (selectedRecipient !== "Everyone") {
        filteredGuests = guests.filter(
          (g: any) => g.guest_category === selectedRecipient
        );
      }

      const smsNumbers: string[] = [];
      const whatsappNumbers: string[] = [];

      filteredGuests.forEach((g: any) => {
        if (g.phoneNo) smsNumbers.push("+91" + g.phoneNo);
        if (g.whatsappNo) whatsappNumbers.push("+91" + g.whatsappNo);
      });

      const numberSet = new Set<string>();
      if (channels.whatsapp) {
        whatsappNumbers.forEach((n) => numberSet.add(n));
      }
      if (channels.sms) {
        smsNumbers.forEach((n) => numberSet.add(n));
      }
      return Array.from(numberSet);
    } catch (err) {
      console.error("Error fetching recipient numbers:", err);
      return [];
    }
  };

  // ---------------------------
  // Send Message
  // ---------------------------
  const handleSendMessage = async () => {
    if (!canSend) return;

    if (!messageContent.trim()) {
      setSnackbar({
        open: true,
        message: "Message cannot be empty.",
        severity: "warning",
      });
      return;
    }

    if (selectedTemplateId === "static-subevent-template" && !selectedSubEventId) {
      setSnackbar({
        open: true,
        message: "Please select a subevent.",
        severity: "warning",
      });
      return;
    }

    const numbers = await getRecipientNumbers();
    if (numbers.length === 0) {
      setSnackbar({
        open: true,
        message: "No recipient numbers found.",
        severity: "warning",
      });
      return;
    }

    const types: ("sms" | "whatsapp")[] = [];
    if (channels.sms) types.push("sms");
    if (channels.whatsapp) types.push("whatsapp");
    if (types.length === 0) {
      setSnackbar({
        open: true,
        message: "Please select at least one channel (SMS or WhatsApp).",
        severity: "warning",
      });
      return;
    }

    setSentCount(0);
    setTotalRecipients(numbers.length);
    setIsSending(true);

    const guestDetailsRes = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/by-phone-numbers`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session?.accessToken}`,
        },
        body: JSON.stringify({ numbers }),
      }
    );
    const guestDetailsData = await guestDetailsRes.json();
    if (!guestDetailsRes.ok) {
      setIsSending(false);
      setSnackbar({
        open: true,
        message: guestDetailsData.error || "Failed to fetch guest details for linking.",
        severity: "error",
      });
      return;
    }

    const guestsWithTokens = guestDetailsData.guests;
    const CHUNK_SIZE = 50;
    const numberChunks = chunkArray(numbers, CHUNK_SIZE);

    try {
      for (const chunk of numberChunks) {
        for (const number of chunk) {
          const guest = guestsWithTokens.find(
            (g: any) =>
              g.phoneNo === number.replace("+91", "") ||
              g.whatsappNo === number.replace("+91", "")
          );

          let personalizedMessage = messageContent;
          const guestName = `${guest?.first_name || "Guest"} ${
            guest?.last_name || ""
          }`.trim();

          personalizedMessage = personalizedMessage.replace(
            "{{guest_name}}",
            guestName
          );

          if (selectedTemplateId === "static-rsvp-template") {
            if (guest?.rsvpToken) {
              const rsvpLink = `${process.env.NEXT_PUBLIC_FE_URL}/rsvp/${guest.rsvpToken}`;
              personalizedMessage = personalizedMessage.replace(
                "[RSVP Link will be added automatically]",
                rsvpLink
              );
            } else {
              console.warn(`RSVP token missing for guest ${guestName} (${number}).`);
              personalizedMessage = personalizedMessage.replace(
                "[RSVP Link will be added automatically]",
                "(Link not available)"
              );
            }
          } else if (selectedTemplateId === "static-transport-template") {
            personalizedMessage = personalizedMessage.replace(
              "[TRANSPORT LINK will be added automatically]",
              "[TRANSPORT LINK will be added automatically]"
            );
          } else if (selectedTemplateId === "static-subevent-template") {
            const subEvent = subEvents.find(
              (se) => se.id === selectedSubEventId
            );
            if (subEvent) {
              personalizedMessage = personalizedMessage
                .replace("{{subevent_name}}", subEvent.name || "")
                .replace(
                  "{{date}}",
                  subEvent.date
                    ? new Date(subEvent.date).toLocaleDateString()
                    : ""
                )
                .replace("{{venue}}", subEvent.venue || "")
                .replace("{{time}}", subEvent.time || "")
                .replace("{{dress_code}}", subEvent.dressCode || "");
            } else {
              personalizedMessage = personalizedMessage
                .replace("{{subevent_name}}", "our event")
                .replace("{{date}}", "")
                .replace("{{venue}}", "")
                .replace("{{time}}", "")
                .replace("{{dress_code}}", "");
            }
          }

          for (const type of types) {
            const res = await fetch(
              `${process.env.NEXT_PUBLIC_API_URL}/api/message/send`,
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${session?.accessToken}`,
                },
                body: JSON.stringify({
                  recipients: [number],
                  message: personalizedMessage,
                  type,
                  templateId: selectedTemplateId,
                  eventId,
                  isFamilyBased: isFamilyBased && selectedRecipient === "Family",
                }),
              }
            );
            const data = await res.json();
            if (!data.success) {
              throw new Error(
                data.error || `Failed to send ${type} message to ${number}`
              );
            }
          }
        }
        setSentCount((prev) => prev + chunk.length);
      }

      setSnackbar({
        open: true,
        message: "Messages sent successfully!",
        severity: "success",
      });
      setMessageContent("");
      setSelectedTemplateId("");
      setSelectedSubEventId("");
    } catch (err: any) {
      console.error("Error sending messages:", err);
      setSnackbar({
        open: true,
        message: "Failed to send messages: " + err.message,
        severity: "error",
      });
    } finally {
      setIsSending(false);
    }
  };

  // ---------------------------
  // Render
  // ---------------------------
  const recipients: { name: Recipient; count: string }[] = [
    {
      name: "Everyone",
      count:
        Object.values(guestCounts).reduce((a, b) => a + (b || 0), 0) +
        " Guests",
    },
    { name: "Family", count: (guestCounts["Family"] || 0) + " Guests" },
    { name: "Friends", count: (guestCounts["Friends"] || 0) + " Guests" },
    { name: "Relatives", count: (guestCounts["Relatives"] || 0) + " Guests" },
    { name: "Colleagues", count: (guestCounts["Colleagues"] || 0) + " Guests" },
  ];

  const progressPercentage =
    totalRecipients > 0 ? (sentCount / totalRecipients) * 100 : 0;

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 md:p-6 lg:p-8 h-full relative">
      {/* ✅ RBAC Alert */}
      {!canSend && (
         <div className="mb-6">
           <MuiAlert severity="warning">
             You need <strong>FULL Access</strong> to send messages. Your current role does not allow this action.
           </MuiAlert>
         </div>
      )}

      {/* ✅ Responsive Grid: 1 col on mobile, 2 cols on Tablet (md) and Desktop (lg) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-10">
        
        {/* Recipients Column */}
        <div>
          <h3 className="text-md font-semibold text-gray-700 mb-4">
            Recipients
          </h3>
          <div className="space-y-3">
            {recipients
              .filter((r) => {
                const countNum = parseInt(r.count.split(" ")[0], 10);
                return countNum > 0;
              })
              .map((r) => (
                <div
                  key={r.name}
                  onClick={() => setSelectedRecipient(r.name)}
                  className={`p-3 md:p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
                    selectedRecipient === r.name
                      ? "border-pink-500 bg-pink-50 ring-2 ring-pink-200"
                      : "border-gray-200 hover:border-gray-400"
                  }`}
                >
                  <p className="font-semibold text-gray-800 text-sm md:text-base">{r.name}</p>
                  <p className="text-xs md:text-sm text-gray-500">{r.count}</p>
                </div>
              ))}
          </div>
        </div>

        {/* Message & Options Column */}
        <div className="space-y-6 flex flex-col">
          {/* Test Message Button */}
          <div className="mb-2 md:mb-4">
            <button
              onClick={() => setIsTestModalOpen(true)}
              disabled={!canSend} // ✅ RBAC Disable
              className={`w-full px-4 py-2 md:px-6 md:py-3 border border-transparent rounded-lg shadow-sm font-medium transition-colors text-sm md:text-base ${
                  !canSend 
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "text-pink-700 bg-pink-100 hover:bg-pink-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
              }`}
            >
              Test Message
            </button>
          </div>

          <div>
            <h3 className="text-md font-semibold text-gray-700 mb-2">
              Message
            </h3>
            <textarea
              rows={5}
              placeholder="Write your message here or select a template..."
              value={messageContent}
              onChange={(e) => setMessageContent(e.target.value)}
              disabled={!canSend} // ✅ RBAC Disable
              className={`w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm md:text-base ${
                  !canSend ? "bg-gray-100 cursor-not-allowed" : ""
              }`}
            />
            <select
              value={selectedTemplateId}
              onChange={(e) => {
                const templateId = e.target.value;
                setSelectedTemplateId(templateId);
                const t = templates.find((t) => t.id === templateId);
                setMessageContent(t?.templateContent || "");
                if (templateId !== "static-subevent-template") {
                  setSelectedSubEventId("");
                }
              }}
              disabled={isLoadingTemplates || !eventId || !canSend} // ✅ RBAC Disable
              className="mt-3 w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-gray-900 focus:outline-none focus:ring-pink-500 focus:border-pink-500 text-sm md:text-base disabled:bg-gray-100"
            >
              <option value="">
                {isLoadingTemplates
                  ? "Loading..."
                  : !eventId
                  ? "Select an event first"
                  : "Select a template"}
              </option>
              {templates.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.templateName}
                </option>
              ))}
            </select>

            {/* Subevent Dropdown */}
            {selectedTemplateId === "static-subevent-template" && (
              <div className="mt-3">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Select Subevent
                </label>
                <select
                  value={selectedSubEventId}
                  onChange={(e) => setSelectedSubEventId(e.target.value)}
                  disabled={!canSend} // ✅ RBAC Disable
                  className="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-gray-900 focus:outline-none focus:ring-pink-500 focus:border-pink-500 text-sm md:text-base disabled:bg-gray-100"
                >
                  <option value="">Select a subevent...</option>
                  {subEvents.map((se) => (
                    <option key={se.id} value={se.id}>
                      {se.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
          <div>
            <h3 className="text-md font-semibold text-gray-700 mb-3">
              Invitation Type
            </h3>
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-6">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="invitationType"
                  value="individual"
                  checked={!isFamilyBased}
                  onChange={() => setIsFamilyBased(false)}
                  disabled={!canSend} // ✅ RBAC Disable
                  className="h-4 w-4 text-pink-600 border-gray-300 focus:ring-pink-500 disabled:text-gray-400"
                />
                <span className="ml-2 text-gray-700 text-sm md:text-base">Individual</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="invitationType"
                  value="family"
                  checked={isFamilyBased}
                  onChange={() => setIsFamilyBased(true)}
                  disabled={!canSend} // ✅ RBAC Disable
                  className="h-4 w-4 text-pink-600 border-gray-300 focus:ring-pink-500 disabled:text-gray-400"
                />
                <span className="ml-2 text-gray-700 text-sm md:text-base">Family-based</span>
              </label>
            </div>
            {isFamilyBased && selectedRecipient === "Family" && (
              <p className="text-xs md:text-sm text-gray-500 mt-2">
                Only family heads will receive invitations with all family
                members listed
              </p>
            )}
          </div>

          {/* Send Option */}
          <div>
            <h3 className="text-md font-semibold text-gray-700 mb-3">Send</h3>
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-6">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="sendOption"
                  value="now"
                  checked={sendOption === "now"}
                  onChange={() => setSendOption("now")}
                  disabled={!canSend} // ✅ RBAC Disable
                  className="h-4 w-4 text-pink-600 border-gray-300 focus:ring-pink-500 disabled:text-gray-400"
                />
                <span className="ml-2 text-gray-700 text-sm md:text-base">Send Now</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="sendOption"
                  value="schedule"
                  checked={sendOption === "schedule"}
                  onChange={() => setSendOption("schedule")}
                  disabled={!canSend} // ✅ RBAC Disable
                  className="h-4 w-4 text-pink-600 border-gray-300 focus:ring-pink-500 disabled:text-gray-400"
                />
                <span className="ml-2 text-gray-700 text-sm md:text-base">Schedule</span>
              </label>
            </div>
          </div>

          {/* Channels */}
          <div>
            <h3 className="text-md font-semibold text-gray-700 mb-3">
              Channel
            </h3>
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-6">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="whatsapp"
                  checked={channels.whatsapp}
                  disabled={!canSend} // ✅ RBAC Disable
                  onChange={(e) =>
                    setChannels((prev) => ({
                      ...prev,
                      whatsapp: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 text-pink-600 border-gray-300 rounded focus:ring-pink-500 disabled:text-gray-400"
                />
                <span className="ml-2 text-gray-700 text-sm md:text-base">WhatsApp</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="sms"
                  checked={channels.sms}
                  disabled={!canSend} // ✅ RBAC Disable
                  onChange={(e) =>
                    setChannels((prev) => ({ ...prev, sms: e.target.checked }))
                  }
                  className="h-4 w-4 text-pink-600 border-gray-300 rounded focus:ring-pink-500 disabled:text-gray-400"
                />
                <span className="ml-2 text-gray-700 text-sm md:text-base">SMS</span>
              </label>
            </div>
          </div>

          {/* Send Button */}
          <div className="flex-grow flex items-end">
            <button
              type="button"
              onClick={handleSendMessage}
              disabled={isSending || !canSend} // ✅ RBAC Disable
              className={`relative w-full px-6 py-3 border border-transparent rounded-lg shadow-sm font-medium text-white transition-colors overflow-hidden text-sm md:text-base ${
                isSending || !canSend
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-pink-500 hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
              }`}
            >
              {isSending ? (
                <>
                  {/* Progress bar background */}
                  <div
                    className="absolute top-0 left-0 h-full bg-pink-400 transition-all duration-300"
                    style={{ width: `${progressPercentage}%` }}
                  ></div>
                  {/* Text on top */}
                  <span className="relative z-10">
                    Sending... ({sentCount} / {totalRecipients})
                  </span>
                </>
              ) : (
                "Send"
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Test Message Modal */}
      <TestMessageModal
        isOpen={isTestModalOpen}
        onClose={() => setIsTestModalOpen(false)}
        templates={templates}
        eventId={eventId}
        session={session}
        isLoadingTemplates={isLoadingTemplates}
        subEvents={subEvents}
      />

      {/* CustomSnackbar */}
      <CustomSnackbar
        open={snackbar.open}
        message={snackbar.message}
        severity={
          snackbar.severity === "warning"
            ? "warning"
            : snackbar.severity === "error"
            ? "error"
            : "success"
        }
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
};

// ---------------------------
// Main Page Component
// ---------------------------
const CommunicationPage: React.FC = () => {
  const { selectedEvent } = useSelector((state: RootState) => state.event);
  const eventId = selectedEvent?.id;

  return (
    <div>
      {/* Desktop & Tablet View */}
      {/* Hidden on mobile, block on tablet (md) and up. 
          Uses marginLeft to respect sidebar on larger screens */}
      <div
        className="hidden md:block p-6 lg:p-8 bg-gray-50 min-h-svh"
        style={{ marginLeft: "var(--drawer-width, 240px)" }}
      >
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-8">Send Message</h1>
        <SendMessage eventId={eventId} />
      </div>

      {/* Mobile View */}
      <div className="block md:hidden bg-white min-h-screen">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h1 className="text-xl font-semibold text-gray-900">Send Message</h1>
        </div>
        <div className="p-4">
          <SendMessage eventId={eventId} />
        </div>
      </div>
    </div>
  );
};

export default withAuth(CommunicationPage);