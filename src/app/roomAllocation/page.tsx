// "use client";
// import React, { useState,useEffect } from "react";
// import { ChevronLeft, Search, ChevronDown, X, Plus } from "lucide-react";

// const RoomAllocationPage = () => {
//   const [rooms, setRooms] = useState([
//     {
//       id: 101,
//       image: "https://www.jaypeehotels.com/blog/wp-content/uploads/2024/09/Blog-6-scaled.jpg",
//       capacity: "2",
//       occupancy: "0",
//       available: true,
//       type: "Double",
//       specialRequirements: "None",
//       currentOccupants: []
//     },
//     {
//       id: 102,
//       image: "https://sthotelsmalta.com/wp-content/uploads/2022/06/modern-luxury-bedroom-suite-and-bathroom-with-working-table-scaled.jpg",
//       capacity: "2",
//       occupancy: "1",
//       available: true,
//       type: "Double",
//       specialRequirements: "None",
//       currentOccupants: [
//         {
//           name: "Sophie Carter",
//           role: "Bride's Family",
//           avatar: "https://randomuser.me/api/portraits/women/44.jpg"
//         }
//       ]
//     },
//     {
//       id: 103,
//       image: "https://cdn.prod.website-files.com/67069e5f7c7aab0dc21ade12/67372a109671c9cd16a05a73_Rooms%20Header%20(1).png",
//       capacity: "2",
//       occupancy: "2",
//       available: false,
//       type: "Double",
//       specialRequirements: "None",
//       currentOccupants: [
//         {
//           name: "Sophie Carter",
//           role: "Bride's Family",
//           avatar: "https://randomuser.me/api/portraits/women/44.jpg"
//         },
//         {
//           name: "Ethan Bennett",
//           role: "Groom's Family",
//           avatar: "https://randomuser.me/api/portraits/men/32.jpg"
//         }
//       ]
//     },
//     {
//       id: 104,
//       image: "https://images.oyoroomscdn.com/uploads/hotel_image/247104/medium/lgfdmxladhni.jpg",
//       capacity: "2",
//       occupancy: "0",
//       available: true,
//       type: "Double",
//       specialRequirements: "None",
//       currentOccupants: []
//     },
//     {
//       id: 105,
//       image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwt6tHCOE-0Tuf3CU96TtdMlZ7Cf3cR-qydg&s",
//       capacity: "2",
//       occupancy: "1",
//       available: true,
//       type: "Double",
//       specialRequirements: "None",
//       currentOccupants: [
//         {
//           name: "Ethan Bennett",
//           role: "Groom's Family",
//           avatar: "https://randomuser.me/api/portraits/men/32.jpg"
//         }
//       ]
//     },
//     {
//       id: 106,
//       image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTs-OHXLNLZFgt4njgZssF1qrCNZJ5wldfjag&s",
//       capacity: "2",
//       occupancy: "1",
//       available: true,
//       type: "Double",
//       specialRequirements: "None",
//       currentOccupants: [
//         {
//           name: "Sophie Carter",
//           role: "Bride's Family",
//           avatar: "https://randomuser.me/api/portraits/women/44.jpg"
//         }
//       ]
//     },
//     {
//       id: 107,
//       image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXqkvevCqk4jNgdPWUf7rBLPYVEIs6E18mow&s",
//       capacity: "2",
//       occupancy: "0",
//       available: true,
//       type: "Double",
//       specialRequirements: "None",
//       currentOccupants: []
//     },
//     {
//       id: 108,
//       image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8o_kP1LKpS4_w7yk27jEbWMinD6-CI2jAaQ&s",
//       capacity: "2",
//       occupancy: "1",
//       available: true,
//       type: "Double",
//       specialRequirements: "None",
//       currentOccupants: [
//         {
//           name: "Ethan Bennett",
//           role: "Groom's Family",
//           avatar: "https://randomuser.me/api/portraits/men/32.jpg"
//         }
//       ]
//     },
//     {
//       id: 109,
//       image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNKvbdUQLcHmF2tj0NlYLP4Ayvla0D0PeezA&s",
//       capacity: "2",
//       occupancy: "2",
//       available: false,
//       type: "Double",
//       specialRequirements: "None",
//       currentOccupants: [
//         {
//           name: "Sophie Carter",
//           role: "Bride's Family",
//           avatar: "https://randomuser.me/api/portraits/women/44.jpg"
//         },
//         {
//           name: "Ethan Bennett",
//           role: "Groom's Family",
//           avatar: "https://randomuser.me/api/portraits/men/32.jpg"
//         }
//       ]
//     }
//   ]); // Add your rooms data
//   const [filteredGuests, setFilteredGuests] = useState([]); // Add filtered guests data
//   // const [unallocatedGuests, setUnallocatedGuests] = useState([]); // Add unallocated guests data
//   const [selectedRoom, setSelectedRoom] = useState(null);
//   const [guestsToAdd, setGuestsToAdd] = useState([]);
// const [guestSearch, setGuestSearch] = useState(""); 
//   const [searchQuery, setSearchQuery] = useState("");
//   const [rsvpFilter, setRsvpFilter] = useState("RSVP");
//   const [sideFilter, setSideFilter] = useState("Side");

//   const [unallocatedGuests, setUnallocatedGuests] = useState([
//   {
//     name: "Olivia Carter",
//     role: "Bride",
//     avatar: "https://randomuser.me/api/portraits/women/44.jpg",
//     rsvp: "Confirmed",
//     side: "Bride",
//   },
//   {
//     name: "Ethan Parker",
//     role: "Groom",
//     avatar: "https://randomuser.me/api/portraits/men/32.jpg",
//     rsvp: "Pending",
//     side: "Groom",
//   },
//   {
//     name: "Sophie Bennett",
//     role: "Guest",
//     avatar: "https://randomuser.me/api/portraits/women/65.jpg",
//     rsvp: "Declined",
//     side: "Bride",
//   },
//   {
//     name: "Liam Foster",
//     role: "Guest",
//     avatar: "https://randomuser.me/api/portraits/men/71.jpg",
//     rsvp: "Confirmed",
//     side: "Groom",
//   },
// ]);
//   useEffect(() => {
//   let filtered = [...unallocatedGuests];

//   if (searchQuery) {
//     filtered = filtered.filter((g) =>
//       g.name.toLowerCase().includes(searchQuery.toLowerCase())
//     );
//   }

//   if (rsvpFilter !== "RSVP") {
//     filtered = filtered.filter((g) => g.rsvp === rsvpFilter);
//   }

//   if (sideFilter !== "Side") {
//     filtered = filtered.filter((g) => g.side === sideFilter);
//   }

//   setFilteredGuests(filtered);
// }, [searchQuery, rsvpFilter, sideFilter, unallocatedGuests]);

//   const handleRoomClick = (room) => {
//     setSelectedRoom(room);
//   };

//   const closeRoomModal = () => {
//     setSelectedRoom(null);
//     setGuestToAdd("");
//   };

//   const removeOccupant = (index) => {
//   const occupant = selectedRoom.currentOccupants[index];

//   const updatedRoom = {
//     ...selectedRoom,
//     currentOccupants: selectedRoom.currentOccupants.filter(
//       (_, i) => i !== index
//     ),
//     occupancy: String(selectedRoom.currentOccupants.length - 1),
//     available: true,
//   };

//   setSelectedRoom(updatedRoom);

//   // Update rooms array
//   setRooms((prev) =>
//     prev.map((room) => (room.id === updatedRoom.id ? updatedRoom : room))
//   );

//   // Add back removed guest to unallocated list
//   if (occupant) {
//     setUnallocatedGuests((prev) => [...prev, occupant]);
//   }
// };


//   const addGuestToRoom = () => {
//   if (!guestToAdd) return;

//   // Find full guest object
//   const guestObj = unallocatedGuests.find((g) => g.name === guestToAdd);

//   // Update selected room
//   const updatedRoom = {
//     ...selectedRoom,
//     currentOccupants: [
//       ...selectedRoom.currentOccupants,
//       guestObj || {
//         name: guestToAdd,
//         role: "Guest",
//         avatar: "https://via.placeholder.com/40",
//       },
//     ],
//     occupancy: String(selectedRoom.currentOccupants.length + 1),
//     available:
//       selectedRoom.currentOccupants.length + 1 < parseInt(selectedRoom.capacity),
//   };

//   setSelectedRoom(updatedRoom);

//   // Update rooms array
//   setRooms((prev) =>
//     prev.map((room) => (room.id === updatedRoom.id ? updatedRoom : room))
//   );

//   // Remove guest from unallocated
//   setUnallocatedGuests(unallocatedGuests.filter((g) => g.name !== guestToAdd));

//   setGuestToAdd("");
// };


//   return (
//     <div style={{ marginLeft: "var(--drawer-width, 240px)" }}>
//       <div className="p-6 bg-[#F4F6F8] h-screen flex">
//         {/* Main Content */}
//         <div className="flex-1 pr-6 flex flex-col">
//           {/* Header - Fixed */}
//           <div className="flex items-center mb-6">
//             <button className="mr-3 p-2 hover:bg-gray-100 rounded-lg">
//               <ChevronLeft className="w-5 h-5 text-gray-600" />
//             </button>
//             <h1 className="text-2xl font-bold text-gray-900">
//               Room Allocation
//             </h1>
//           </div>

//           {/* Rooms Title - Fixed */}
//           <h2 className="text-xl font-semibold text-gray-900 mb-4">Rooms</h2>

//           {/* Rooms Section - Scrollable */}
//           <div className="flex-1 overflow-y-auto pr-2">
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//               {rooms.map((room) => (
//                 <div
//                   key={room.id}
//                   onClick={() => handleRoomClick(room)}
//                   className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
//                 >
//                   <div className="aspect-video bg-gray-100 relative">
//                     <img
//                       src={room.image}
//                       alt={`Room ${room.id}`}
//                       className="w-full h-full object-cover"
//                     />
//                   </div>
//                   <div className="p-4">
//                     <h3 className="font-medium text-gray-900 mb-1">
//                       Room {room.id}
//                     </h3>
//                     <p className="text-sm text-gray-600">
//                       Capacity: {room.capacity}
//                     </p>
//                     <p className="text-sm text-gray-600">
//                       Occupancy: {room.occupancy}
//                     </p>
//                     {!room.available && (
//                       <div className="mt-2">
//                         <span className="inline-flex px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded-full">
//                           Full
//                         </span>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Sidebar - Fixed height with internal scrolling */}
//         <div className="w-80 bg-white border-l border-gray-200 p-6 flex flex-col h-full">
//           {/* Title - Fixed */}
//           <h2 className="text-lg font-medium text-gray-900 mb-4">
//             Unallocated Guests
//           </h2>

//           {/* Search and Filters - Fixed */}
//           <div className="space-y-3 mb-4">
//             <div className="relative">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
//               <input
//                 type="text"
//                 placeholder="Search guests"
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//               />
//             </div>

//             <div className="flex space-x-2">
//               <div className="relative flex-1">
//                 <select
//                   value={rsvpFilter}
//                   onChange={(e) => setRsvpFilter(e.target.value)}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg appearance-none bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 >
//                   <option>RSVP</option>
//                   <option>Confirmed</option>
//                   <option>Pending</option>
//                   <option>Declined</option>
//                 </select>
//                 <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
//               </div>

//               <div className="relative flex-1">
//                 <select
//                   value={sideFilter}
//                   onChange={(e) => setSideFilter(e.target.value)}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg appearance-none bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 >
//                   <option>Side</option>
//                   <option>Bride</option>
//                   <option>Groom</option>
//                   <option>Both</option>
//                 </select>
//                 <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
//               </div>
//             </div>
//           </div>

//           {/* Guest List - Scrollable */}
//           <div className="flex-1 overflow-y-auto space-y-3 pr-2">
//             {filteredGuests.map((guest, index) => (
//               <div
//                 key={index}
//                 draggable
//                 onDragStart={(e) => e.dataTransfer.setData("guestName", guest.name)}
//                 className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-grab"
//               >
//                 <div className="flex items-center space-x-3">
//                   <div className="w-10 h-10 bg-gray-300 rounded-full overflow-hidden">
//                     <img
//                       src={guest.avatar}
//                       alt={guest.name}
//                       className="w-full h-full object-cover"
//                     />
//                   </div>
//                   <div>
//                     <h4 className="text-sm font-medium text-gray-900">
//                       {guest.name}
//                     </h4>
//                     <p className="text-xs text-gray-500">
//                       {guest.rsvp} • {guest.side}
//                     </p>
//                   </div>
//                 </div>
//                 <button className="px-3 py-1 text-xs font-medium text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100 transition-colors">
//                   Allocate Room
//                 </button>
//               </div>
//             ))}

//             {filteredGuests.length === 0 && (
//               <div className="text-center py-8 text-gray-500">
//                 <p>No guests found.</p>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Room Details Modal */}
//       {selectedRoom && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl max-w-4xl w-full max-h-[85vh] flex flex-col shadow-2xl">
//             {/* Modal Header - Fixed */}
//             <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-white rounded-t-xl">
//               <h2 className="text-xl font-semibold text-gray-900">
//                 Room {selectedRoom.id}
//               </h2>
//               <button
//                 onClick={closeRoomModal}
//                 className="p-2 hover:bg-gray-100 rounded-full transition-colors"
//               >
//                 <X className="w-5 h-5 text-gray-500" />
//               </button>
//             </div>

//             {/* Modal Content - Scrollable */}
//             <div className="flex-1 overflow-y-auto">
//               <div className="p-6">
//                 <div className="flex gap-6 mb-6">
//                   {/* Room Image */}
//                   <div className="w-1/2">
//                     <div className="aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden">
//                       <img
//                         src={selectedRoom.image}
//                         alt={`Room ${selectedRoom.id}`}
//                         className="w-full h-full object-cover"
//                       />
//                     </div>
//                   </div>

//                   {/* Room Information */}
//                   <div className="w-1/2 space-y-4 mt-12">
//                     <div className="bg-gray-50 rounded-lg p-4">
//                       <h3 className="font-medium text-gray-900 mb-3">
//                         Room Information
//                       </h3>

//                       <div className="space-y-3">
//                         <div className="flex justify-between items-center">
//                           <span className="text-sm text-gray-600">Room Type:</span>
//                           <span className="text-sm font-medium text-gray-900">
//                             {selectedRoom.type}
//                           </span>
//                         </div>

//                         <div className="flex justify-between items-center">
//                           <span className="text-sm text-gray-600">Capacity:</span>
//                           <span className="text-sm font-medium text-gray-900">
//                             {selectedRoom.capacity}
//                           </span>
//                         </div>

//                         <div className="flex justify-between items-center">
//                           <span className="text-sm text-gray-600">
//                             Current Occupancy:
//                           </span>
//                           <div className="flex items-center gap-1">
//                             <span className="text-sm font-medium text-gray-900">
//                               {selectedRoom.currentOccupants.length}/
//                               {selectedRoom.capacity}
//                             </span>
//                             {selectedRoom.currentOccupants.length >
//                               parseInt(selectedRoom.capacity) && (
//                               <span className="inline-flex px-1.5 py-0.5 text-xs font-medium bg-orange-100 text-orange-800 rounded">
//                                 Over capacity
//                               </span>
//                             )}
//                           </div>
//                         </div>

//                         <div className="flex justify-between items-start">
//                           <span className="text-sm text-gray-600">
//                             Special Requirements:
//                           </span>
//                           <span className="text-sm font-medium text-gray-900 text-right">
//                             {selectedRoom.specialRequirements}
//                           </span>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Current Occupants Section */}
//                 <div className="bg-gray-50 rounded-lg p-4 mb-4">
//                   <h3 className="font-medium text-gray-900 mb-4">
//                     Current Occupants
//                   </h3>

//                   {selectedRoom.currentOccupants.length === 0 ? (
//                     <div className="text-center py-8 text-gray-500">
//                       <p className="text-sm italic">No current occupants</p>
//                     </div>
//                   ) : (
//                     <div className="grid gap-3">
//                       {selectedRoom.currentOccupants.map((occupant, index) => (
//                         <div
//                           key={index}
//                           className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
//                         >
//                           <div className="flex items-center space-x-3">
//                             <div className="w-10 h-10 bg-gray-300 rounded-full overflow-hidden">
//                               <img
//                                 src={occupant.avatar}
//                                 alt={occupant.name}
//                                 className="w-full h-full object-cover"
//                               />
//                             </div>
//                             <div>
//                               <p className="text-sm font-medium text-gray-900">
//                                 {occupant.name}
//                               </p>
//                               <p className="text-xs text-gray-500">
//                                 {occupant.role}
//                               </p>
//                             </div>
//                           </div>
//                           <button
//                             onClick={() => removeOccupant(index)}
//                             className="px-3 py-1 text-xs font-medium text-red-600 bg-red-50 rounded-md hover:bg-red-100 transition-colors"
//                           >
//                             Remove
//                           </button>
//                         </div>
//                       ))}
//                     </div>
//                   )}
//                 </div>

//                 {/* Add Guest Section */}
//                 <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-5 border border-blue-200 shadow-sm">
//                   <div className="flex items-center gap-2 mb-4">
//                     <Plus className="w-5 h-5 text-blue-600" />
//                     <h3 className="font-semibold text-gray-900 text-lg">
//                       Add Guest to Room
//                     </h3>
//                   </div>

//                   {unallocatedGuests.length === 0 ? (
//                     <p className="text-sm text-gray-500 italic">
//                       All guests are allocated 🎉
//                     </p>
//                   ) : (
//                     <div className="flex gap-3">
//                       <div className="flex-1">
//                         <select
//                           value={guestToAdd}
//                           onChange={(e) => setGuestToAdd(e.target.value)}
//                           className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white text-sm"
//                         >
//                           <option value="">Select a guest...</option>
//                           {unallocatedGuests.map((guest, index) => (
//                             <option key={index} value={guest.name}>
//                               {guest.name} • {guest.side} • {guest.rsvp}
//                             </option>
//                           ))}
//                         </select>
//                       </div>

//                       <button
//                         onClick={addGuestToRoom}
//                         disabled={!guestToAdd}
//                         className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg shadow-sm hover:from-blue-700 hover:to-indigo-700 disabled:from-gray-300 disabled:to-gray-300 disabled:cursor-not-allowed transition-all font-medium text-sm flex items-center gap-1"
//                       >
//                         <Plus className="w-4 h-4" />
//                         Add
//                       </button>
//                     </div>
//                   )}

//                   {/* Over capacity notice */}
//                   {selectedRoom.currentOccupants.length >
//                     parseInt(selectedRoom.capacity) && (
//                     <p className="mt-3 text-xs font-medium text-orange-600 bg-orange-100 rounded-md px-3 py-1 inline-block">
//                       ⚠ Over capacity:{" "}
//                       {selectedRoom.currentOccupants.length}/
//                       {selectedRoom.capacity}
//                     </p>
//                   )}
//                 </div>
//               </div>
//             </div>

//             {/* Modal Footer - Fixed */}
//             <div className="flex justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50 rounded-b-xl">
//               <button
//                 onClick={closeRoomModal}
//                 className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
//               >
//                 Close
//               </button>
//               <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
//                 Save Changes
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default RoomAllocationPage;


"use client";
import React, { useState, useEffect } from "react";
import { ChevronLeft, Search, ChevronDown, X, Plus } from "lucide-react";

const RoomAllocationPage = () => {
  const [rooms, setRooms] = useState([
    {
      id: 101,
      image: "https://www.jaypeehotels.com/blog/wp-content/uploads/2024/09/Blog-6-scaled.jpg",
      capacity: "2",
      occupancy: "0",
      available: true,
      type: "Double",
      specialRequirements: "None",
      currentOccupants: []
    },
    {
      id: 102,
      image: "https://sthotelsmalta.com/wp-content/uploads/2022/06/modern-luxury-bedroom-suite-and-bathroom-with-working-table-scaled.jpg",
      capacity: "2",
      occupancy: "1",
      available: true,
      type: "Double",
      specialRequirements: "None",
      currentOccupants: [
        {
          name: "Sophie Carter",
          role: "Bride's Family",
          avatar: "https://randomuser.me/api/portraits/women/44.jpg"
        }
      ]
    },
    {
      id: 103,
      image: "https://cdn.prod.website-files.com/67069e5f7c7aab0dc21ade12/67372a109671c9cd16a05a73_Rooms%20Header%20(1).png",
      capacity: "2",
      occupancy: "2",
      available: false,
      type: "Double",
      specialRequirements: "None",
      currentOccupants: [
        {
          name: "Sophie Carter",
          role: "Bride's Family",
          avatar: "https://randomuser.me/api/portraits/women/44.jpg"
        },
        {
          name: "Ethan Bennett",
          role: "Groom's Family",
          avatar: "https://randomuser.me/api/portraits/men/32.jpg"
        }
      ]
    },
    {
      id: 104,
      image: "https://images.oyoroomscdn.com/uploads/hotel_image/247104/medium/lgfdmxladhni.jpg",
      capacity: "2",
      occupancy: "0",
      available: true,
      type: "Double",
      specialRequirements: "None",
      currentOccupants: []
    },
    {
      id: 105,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwt6tHCOE-0Tuf3CU96TtdMlZ7Cf3cR-qydg&s",
      capacity: "2",
      occupancy: "1",
      available: true,
      type: "Double",
      specialRequirements: "None",
      currentOccupants: [
        {
          name: "Ethan Bennett",
          role: "Groom's Family",
          avatar: "https://randomuser.me/api/portraits/men/32.jpg"
        }
      ]
    },
    {
      id: 106,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTs-OHXLNLZFgt4njgZssF1qrCNZJ5wldfjag&s",
      capacity: "2",
      occupancy: "1",
      available: true,
      type: "Double",
      specialRequirements: "None",
      currentOccupants: [
        {
          name: "Sophie Carter",
          role: "Bride's Family",
          avatar: "https://randomuser.me/api/portraits/women/44.jpg"
        }
      ]
    },
    {
      id: 107,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXqkvevCqk4jNgdPWUf7rBLPYVEIs6E18mow&s",
      capacity: "2",
      occupancy: "0",
      available: true,
      type: "Double",
      specialRequirements: "None",
      currentOccupants: []
    },
    {
      id: 108,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8o_kP1LKpS4_w7yk27jEbWMinD6-CI2jAaQ&s",
      capacity: "2",
      occupancy: "1",
      available: true,
      type: "Double",
      specialRequirements: "None",
      currentOccupants: [
        {
          name: "Ethan Bennett",
          role: "Groom's Family",
          avatar: "https://randomuser.me/api/portraits/men/32.jpg"
        }
      ]
    },
    {
      id: 109,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNKvbdUQLcHmF2tj0NlYLP4Ayvla0D0PeezA&s",
      capacity: "2",
      occupancy: "2",
      available: false,
      type: "Double",
      specialRequirements: "None",
      currentOccupants: [
        {
          name: "Sophie Carter",
          role: "Bride's Family",
          avatar: "https://randomuser.me/api/portraits/women/44.jpg"
        },
        {
          name: "Ethan Bennett",
          role: "Groom's Family",
          avatar: "https://randomuser.me/api/portraits/men/32.jpg"
        }
      ]
    }
  ]);
  
  const [filteredGuests, setFilteredGuests] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [guestToAdd, setGuestToAdd] = useState(""); // Fixed: changed from guestsToAdd
  const [guestSearch, setGuestSearch] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [rsvpFilter, setRsvpFilter] = useState("RSVP");
  const [sideFilter, setSideFilter] = useState("Side");

  const [unallocatedGuests, setUnallocatedGuests] = useState([
    {
      name: "Olivia Carter",
      role: "Bride",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      rsvp: "Confirmed",
      side: "Bride",
    },
    {
      name: "Ethan Parker",
      role: "Groom",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      rsvp: "Pending",
      side: "Groom",
    },
    {
      name: "Sophie Bennett",
      role: "Guest",
      avatar: "https://randomuser.me/api/portraits/women/65.jpg",
      rsvp: "Declined",
      side: "Bride",
    },
    {
      name: "Liam Foster",
      role: "Guest",
      avatar: "https://randomuser.me/api/portraits/men/71.jpg",
      rsvp: "Confirmed",
      side: "Groom",
    },
  ]);

  useEffect(() => {
    let filtered = [...unallocatedGuests];

    if (searchQuery) {
      filtered = filtered.filter((g) =>
        g.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (rsvpFilter !== "RSVP") {
      filtered = filtered.filter((g) => g.rsvp === rsvpFilter);
    }

    if (sideFilter !== "Side") {
      filtered = filtered.filter((g) => g.side === sideFilter);
    }

    setFilteredGuests(filtered);
  }, [searchQuery, rsvpFilter, sideFilter, unallocatedGuests]);

  const handleRoomClick = (room) => {
    setSelectedRoom(room);
  };

  const closeRoomModal = () => {
    setSelectedRoom(null);
    setGuestToAdd(""); // Fixed: was guestToAdd
  };

  // Drag and drop handlers
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, roomId) => {
    e.preventDefault();
    const guestName = e.dataTransfer.getData("guestName");
    if (!guestName) return;

    const guestObj = unallocatedGuests.find((g) => g.name === guestName);
    if (!guestObj) return;

    const targetRoom = rooms.find((room) => room.id === roomId);
    if (!targetRoom) return;

    // Update the room with new occupant
    const updatedRoom = {
      ...targetRoom,
      currentOccupants: [...targetRoom.currentOccupants, guestObj],
      occupancy: String(targetRoom.currentOccupants.length + 1),
      available: targetRoom.currentOccupants.length + 1 < parseInt(targetRoom.capacity),
    };

    // Update rooms array
    setRooms((prev) =>
      prev.map((room) => (room.id === roomId ? updatedRoom : room))
    );

    // Remove guest from unallocated list
    setUnallocatedGuests((prev) => prev.filter((g) => g.name !== guestName));

    // Update selected room if it's the same room
    if (selectedRoom && selectedRoom.id === roomId) {
      setSelectedRoom(updatedRoom);
    }
  };

  const removeOccupant = (index) => {
    const occupant = selectedRoom.currentOccupants[index];

    const updatedRoom = {
      ...selectedRoom,
      currentOccupants: selectedRoom.currentOccupants.filter(
        (_, i) => i !== index
      ),
      occupancy: String(selectedRoom.currentOccupants.length - 1),
      available: true,
    };

    setSelectedRoom(updatedRoom);

    // Update rooms array
    setRooms((prev) =>
      prev.map((room) => (room.id === updatedRoom.id ? updatedRoom : room))
    );

    // Add back removed guest to unallocated list
    if (occupant) {
      setUnallocatedGuests((prev) => [...prev, occupant]);
    }
  };

  const addGuestToRoom = () => {
    if (!guestToAdd) return;

    // Find full guest object
    const guestObj = unallocatedGuests.find((g) => g.name === guestToAdd);

    // Update selected room
    const updatedRoom = {
      ...selectedRoom,
      currentOccupants: [
        ...selectedRoom.currentOccupants,
        guestObj || {
          name: guestToAdd,
          role: "Guest",
          avatar: "https://via.placeholder.com/40",
        },
      ],
      occupancy: String(selectedRoom.currentOccupants.length + 1),
      available:
        selectedRoom.currentOccupants.length + 1 < parseInt(selectedRoom.capacity),
    };

    setSelectedRoom(updatedRoom);

    // Update rooms array
    setRooms((prev) =>
      prev.map((room) => (room.id === updatedRoom.id ? updatedRoom : room))
    );

    // Remove guest from unallocated
    setUnallocatedGuests((prev) => prev.filter((g) => g.name !== guestToAdd));

    setGuestToAdd("");
  };

  return (
    <div style={{ marginLeft: "var(--drawer-width, 240px)" }}>
      <div className="p-6 bg-[#F4F6F8] h-screen flex">
        {/* Main Content */}
        <div className="flex-1 pr-6 flex flex-col">
          {/* Header - Fixed */}
          <div className="flex items-center mb-6">
            <button className="mr-3 p-2 hover:bg-gray-100 rounded-lg">
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <h1 className="text-2xl font-bold text-gray-900">
              Room Allocation
            </h1>
          </div>

          {/* Rooms Title - Fixed */}
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Rooms</h2>

          {/* Rooms Section - Scrollable */}
          <div className="flex-1 overflow-y-auto pr-2">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rooms.map((room) => (
                <div
                  key={room.id}
                  onClick={() => handleRoomClick(room)}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, room.id)}
                  className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer relative"
                >
                  {/* Drop zone indicator */}
                  <div className="absolute inset-0 bg-blue-100 border-2 border-dashed border-blue-400 rounded-lg opacity-0 transition-opacity duration-200 hover:opacity-20 pointer-events-none z-10"></div>
                  
                  <div className="aspect-video bg-gray-100 relative">
                    <img
                      src={room.image}
                      alt={`Room ${room.id}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-medium text-gray-900 mb-1">
                      Room {room.id}
                    </h3>
                    <p className="text-sm text-gray-600">
                      Capacity: {room.capacity}
                    </p>
                    <p className="text-sm text-gray-600">
                      Occupancy: {room.occupancy}
                    </p>
                    {!room.available && (
                      <div className="mt-2">
                        <span className="inline-flex px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded-full">
                          Full
                        </span>
                      </div>
                    )}
                    {/* Show current occupants preview */}
                    {room.currentOccupants.length > 0 && (
                      <div className="mt-2 flex -space-x-1">
                        {room.currentOccupants.slice(0, 3).map((occupant, idx) => (
                          <img
                            key={idx}
                            src={occupant.avatar}
                            alt={occupant.name}
                            className="w-6 h-6 rounded-full border-2 border-white"
                            title={occupant.name}
                          />
                        ))}
                        {room.currentOccupants.length > 3 && (
                          <div className="w-6 h-6 rounded-full bg-gray-300 border-2 border-white flex items-center justify-center text-xs font-medium text-gray-600">
                            +{room.currentOccupants.length - 3}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar - Fixed height with internal scrolling */}
        <div className="w-80 bg-white border-l border-gray-200 p-6 flex flex-col h-full">
          {/* Title - Fixed */}
          <h2 className="text-lg font-medium text-gray-900 mb-4">
            Unallocated Guests ({unallocatedGuests.length})
          </h2>

          {/* Search and Filters - Fixed */}
          <div className="space-y-3 mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search guests"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="flex space-x-2">
              <div className="relative flex-1">
                <select
                  value={rsvpFilter}
                  onChange={(e) => setRsvpFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg appearance-none bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option>RSVP</option>
                  <option>Confirmed</option>
                  <option>Pending</option>
                  <option>Declined</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>

              <div className="relative flex-1">
                <select
                  value={sideFilter}
                  onChange={(e) => setSideFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg appearance-none bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option>Side</option>
                  <option>Bride</option>
                  <option>Groom</option>
                  <option>Both</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Guest List - Scrollable */}
          <div className="flex-1 overflow-y-auto space-y-3 pr-2">
            {filteredGuests.map((guest, index) => (
              <div
                key={index}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData("guestName", guest.name);
                  e.currentTarget.style.opacity = "0.5";
                }}
                onDragEnd={(e) => {
                  e.currentTarget.style.opacity = "1";
                }}
                className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-grab active:cursor-grabbing hover:border-blue-300"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-300 rounded-full overflow-hidden">
                    <img
                      src={guest.avatar}
                      alt={guest.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">
                      {guest.name}
                    </h4>
                    <p className="text-xs text-gray-500">
                      {guest.rsvp} • {guest.side}
                    </p>
                  </div>
                </div>
                <div className="text-xs text-gray-400 font-medium">
                  Drag to room
                </div>
              </div>
            ))}

            {filteredGuests.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <p>No guests found.</p>
                {unallocatedGuests.length === 0 && (
                  <p className="text-sm mt-2 text-green-600">🎉 All guests allocated!</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Room Details Modal */}
      {selectedRoom && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[85vh] flex flex-col shadow-2xl">
            {/* Modal Header - Fixed */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-white rounded-t-xl">
              <h2 className="text-xl font-semibold text-gray-900">
                Room {selectedRoom.id}
              </h2>
              <button
                onClick={closeRoomModal}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Modal Content - Scrollable */}
            <div className="flex-1 overflow-y-auto">
              <div className="p-6">
                <div className="flex gap-6 mb-6">
                  {/* Room Image */}
                  <div className="w-1/2">
                    <div className="aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden">
                      <img
                        src={selectedRoom.image}
                        alt={`Room ${selectedRoom.id}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Room Information */}
                  <div className="w-1/2 space-y-4 mt-12">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h3 className="font-medium text-gray-900 mb-3">
                        Room Information
                      </h3>

                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Room Type:</span>
                          <span className="text-sm font-medium text-gray-900">
                            {selectedRoom.type}
                          </span>
                        </div>

                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Capacity:</span>
                          <span className="text-sm font-medium text-gray-900">
                            {selectedRoom.capacity}
                          </span>
                        </div>

                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">
                            Current Occupancy:
                          </span>
                          <div className="flex items-center gap-1">
                            <span className="text-sm font-medium text-gray-900">
                              {selectedRoom.currentOccupants.length}/
                              {selectedRoom.capacity}
                            </span>
                            {selectedRoom.currentOccupants.length >
                              parseInt(selectedRoom.capacity) && (
                              <span className="inline-flex px-1.5 py-0.5 text-xs font-medium bg-orange-100 text-orange-800 rounded">
                                Over capacity
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex justify-between items-start">
                          <span className="text-sm text-gray-600">
                            Special Requirements:
                          </span>
                          <span className="text-sm font-medium text-gray-900 text-right">
                            {selectedRoom.specialRequirements}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Current Occupants Section */}
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <h3 className="font-medium text-gray-900 mb-4">
                    Current Occupants ({selectedRoom.currentOccupants.length})
                  </h3>

                  {selectedRoom.currentOccupants.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <p className="text-sm italic">No current occupants</p>
                      <p className="text-xs mt-1">Drag guests here or use the form below</p>
                    </div>
                  ) : (
                    <div className="grid gap-3">
                      {selectedRoom.currentOccupants.map((occupant, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
                        >
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gray-300 rounded-full overflow-hidden">
                              <img
                                src={occupant.avatar}
                                alt={occupant.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-900">
                                {occupant.name}
                              </p>
                              <p className="text-xs text-gray-500">
                                {occupant.role}
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => removeOccupant(index)}
                            className="px-3 py-1 text-xs font-medium text-red-600 bg-red-50 rounded-md hover:bg-red-100 transition-colors"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Add Guest Section */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-5 border border-blue-200 shadow-sm">
                  <div className="flex items-center gap-2 mb-4">
                    <Plus className="w-5 h-5 text-blue-600" />
                    <h3 className="font-semibold text-gray-900 text-lg">
                      Add Guest to Room
                    </h3>
                  </div>

                  {unallocatedGuests.length === 0 ? (
                    <p className="text-sm text-gray-500 italic">
                      All guests are allocated 🎉
                    </p>
                  ) : (
                    <div className="flex gap-3">
                      <div className="flex-1">
                        <select
                          value={guestToAdd}
                          onChange={(e) => setGuestToAdd(e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white text-sm"
                        >
                          <option value="">Select a guest...</option>
                          {unallocatedGuests.map((guest, index) => (
                            <option key={index} value={guest.name}>
                              {guest.name} • {guest.side} • {guest.rsvp}
                            </option>
                          ))}
                        </select>
                      </div>

                      <button
                        onClick={addGuestToRoom}
                        disabled={!guestToAdd}
                        className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg shadow-sm hover:from-blue-700 hover:to-indigo-700 disabled:from-gray-300 disabled:to-gray-300 disabled:cursor-not-allowed transition-all font-medium text-sm flex items-center gap-1"
                      >
                        <Plus className="w-4 h-4" />
                        Add
                      </button>
                    </div>
                  )}

                  {/* Over capacity notice */}
                  {selectedRoom.currentOccupants.length >
                    parseInt(selectedRoom.capacity) && (
                    <p className="mt-3 text-xs font-medium text-orange-600 bg-orange-100 rounded-md px-3 py-1 inline-block">
                      ⚠ Over capacity:{" "}
                      {selectedRoom.currentOccupants.length}/
                      {selectedRoom.capacity}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Modal Footer - Fixed */}
            <div className="flex justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50 rounded-b-xl">
              <button
                onClick={closeRoomModal}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
              <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RoomAllocationPage;