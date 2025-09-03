"use client";
import React, { useState } from "react";
import { ChevronLeft, Search, ChevronDown, X } from "lucide-react";

export default function RoomAllocationPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [rsvpFilter, setRsvpFilter] = useState("RSVP");
  const [sideFilter, setSideFilter] = useState("Side");
  const [selectedRoom, setSelectedRoom] = useState(null);

  const rooms = [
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
  ];

  const unallocatedGuests = [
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
  ];

  // Filtering logic: search + RSVP + Side
  const filteredGuests = unallocatedGuests.filter((guest) => {
    const matchesSearch = guest.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    const matchesRsvp =
      rsvpFilter === "RSVP" || guest.rsvp === rsvpFilter;

    const matchesSide =
      sideFilter === "Side" || guest.side === sideFilter;

    return matchesSearch && matchesRsvp && matchesSide;
  });

  const handleRoomClick = (room) => {
    setSelectedRoom(room);
  };

  const closeRoomModal = () => {
    setSelectedRoom(null);
  };

  const removeOccupant = (occupantIndex) => {
    if (selectedRoom) {
      const updatedOccupants = selectedRoom.currentOccupants.filter((_, index) => index !== occupantIndex);
      setSelectedRoom({
        ...selectedRoom,
        currentOccupants: updatedOccupants,
        occupancy: updatedOccupants.length.toString()
      });
    }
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
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Rooms
          </h2>

          {/* Rooms Section - Scrollable */}
          <div className="flex-1 overflow-y-auto pr-2">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rooms.map((room) => (
                <div
                  key={room.id}
                  onClick={() => handleRoomClick(room)}
                  className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                >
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
            Unallocated Guests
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
                className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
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
                <button className="px-3 py-1 text-xs font-medium text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100 transition-colors">
                  Allocate Room
                </button>
              </div>
            ))}

            {filteredGuests.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <p>No guests found.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Room Details Modal */}
      {selectedRoom && (
        <div className="fixed inset-0 bg-white/30 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">
                Room {selectedRoom.id}
              </h2>
              <button
                onClick={closeRoomModal}
                className="p-1 hover:bg-gray-100 rounded-full"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            
            <div className="p-6">
              <div className="flex gap-6">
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
                <div className="w-1/2 space-y-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h3 className="font-medium text-gray-900 mb-3">Room Information</h3>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Room Type:</span>
                        <span className="text-sm font-medium text-gray-900">{selectedRoom.type}</span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Capacity:</span>
                        <span className="text-sm font-medium text-gray-900">{selectedRoom.capacity}</span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Special Requirements:</span>
                        <span className="text-sm font-medium text-gray-900">{selectedRoom.specialRequirements}</span>
                      </div>
                    </div>
                  </div>

                  {/* Current Occupants */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h3 className="font-medium text-gray-900 mb-3">Current Occupants</h3>
                    
                    {selectedRoom.currentOccupants.length === 0 ? (
                      <p className="text-sm text-gray-500 italic">No current occupants</p>
                    ) : (
                      <div className="space-y-2">
                        {selectedRoom.currentOccupants.map((occupant, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-white rounded border border-gray-200">
                            <div className="flex items-center space-x-2">
                              <div className="w-8 h-8 bg-gray-300 rounded-full overflow-hidden">
                                <img
                                  src={occupant.avatar}
                                  alt={occupant.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div>
                                <p className="text-sm font-medium text-gray-900">{occupant.name}</p>
                                <p className="text-xs text-gray-500">{occupant.role}</p>
                              </div>
                            </div>
                            <button
                              onClick={() => removeOccupant(index)}
                              className="text-red-500 hover:text-red-700 text-xs"
                            >
                              Remove
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
                <button
                  onClick={closeRoomModal}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Close
                </button>
                <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
                  Edit Room
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}