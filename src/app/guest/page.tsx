"use client";

import React, { useRef, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

// Backend data types
interface BackendGuest {
  _id: string;
  family_head_name: string;
  first_name: string;
  last_name: string;
  gender: string;
  side: string;
  phoneNo: string;
  whatsappNo: string;
  is_family_head: boolean;
  number_of_kids: number;
  rsvpStatus: "Confirmed" | "Declined" | "Pending";
  guest_category: string;
  accomodation_status: "Required" | "Pending" | "Not Required";
  transport_status: "Arranged" | "Pending" | "Not Required";
  events: string[];
}

interface GuestResponse {
  eventId: string;
  totalGuests: number;
  roomsAllocated: number;
  transportArranged: number;
  guests: BackendGuest[];
}

// Frontend display types (enhanced with rsvpStatus)
interface Guest {
  _id: string; 
  name: string;
  side: string;
  attending: boolean;
  rsvpStatus: "Confirmed" | "Declined" | "Pending";
  // Additional backend data for potential future use
  phoneNo?: string;
  whatsappNo?: string;
  guest_category?: string;
  accomodation_status?: string;
  transport_status?: string;
}

const GuestPage = () => {
  const router = useRouter();
  
  // State management
  const [guests, setGuests] = useState<Guest[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterAttending, setFilterAttending] = useState<string | null>(null);
  const [filterAll, setFilterAll] = useState<string | null>(null);

  // State for filter dropdowns
  const [isAttendingOpen, setIsAttendingOpen] = useState(false);
  const [isAllOpen, setIsAllOpen] = useState(false);
  const attendingBtnRef = useRef<HTMLButtonElement | null>(null);
  const allBtnRef = useRef<HTMLButtonElement | null>(null);

  // Fetch guests from backend
  const fetchGuests = async (eventId: string) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(`http://localhost:5050/api/eventguest/by-event?eventId=${eventId}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: GuestResponse = await response.json();
      
      // Transform backend data to frontend format
      const transformedGuests: Guest[] = data.guests.map(guest => ({
        _id: guest._id,
        name: `${guest.first_name} ${guest.last_name}`,
        side: guest.side,
        attending: guest.rsvpStatus === "Confirmed",
        rsvpStatus: guest.rsvpStatus,
        // Store additional data for potential future use
        phoneNo: guest.phoneNo,
        whatsappNo: guest.whatsappNo,
        guest_category: guest.guest_category,
        accomodation_status: guest.accomodation_status,
        transport_status: guest.transport_status
      }));
      
      setGuests(transformedGuests);
    } catch (err) {
      console.error('Error fetching guests:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch guests');
      // Fallback to dummy data if API fails
      const dummyGuests: Guest[] = [
        { _id: '1', name: 'Sophia Carter', side: "Bride's side", attending: true, rsvpStatus: "Confirmed" },
        { _id: '2', name: 'Ethan Bennett', side: "Groom's side", attending: false, rsvpStatus: "Declined" },
        { _id: '3', name: 'Olivia Harper', side: "Bride's side", attending: true, rsvpStatus: "Confirmed" },
        { _id: '4', name: 'Noah Thompson', side: "Groom's side", attending: true, rsvpStatus: "Confirmed" },
        { _id: '5', name: 'Isabella Hayes', side: "Bride's side", attending: false, rsvpStatus: "Pending" },
      ];
      setGuests(dummyGuests);
    } finally {
      setLoading(false);
    }
  };

  // Fetch guests on component mount
  useEffect(() => {
    // TODO: Replace with actual eventId source
    // Options to get eventId:
    // 1. From URL params: const eventId = searchParams.get('eventId');
    // 2. From localStorage: const eventId = localStorage.getItem('currentEventId');
    // 3. From context/state management
    // 4. From props if this component receives it
    const eventId = "689dcd5186e367fbada3f4ad"; // Replace with actual eventId
    fetchGuests(eventId);
  }, []);
  
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const handleAttendingFilterClick = () => {
    setIsAttendingOpen((v) => !v);
    setIsAllOpen(false);
  };

  const handleAllFilterClick = () => {
    setIsAllOpen((v) => !v);
    setIsAttendingOpen(false);
  };

  const handleAttendingFilterClose = (filter: string | null) => {
    setFilterAttending(filter);
    setIsAttendingOpen(false);
  };

  const handleAllFilterClose = (filter: string | null) => {
    setFilterAll(filter);
    setIsAllOpen(false);
  };

  const filteredGuests = guests.filter(guest => {
    const matchesSearch = guest.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesAttending = filterAttending === null || (filterAttending === 'Attending' ? guest.attending : !guest.attending);
    const matchesAll = filterAll === null || guest.side.toLowerCase().includes(filterAll.toLowerCase());
    return matchesSearch && matchesAttending && matchesAll;
  });

  return (
    <div style={{ marginLeft: 'var(--drawer-width, 240px)' }}>
      <div className="p-6 min-h-screen relative" style={{ backgroundColor: 'var(--custom-grey)' }}>
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Guests</h1>
          <button
            className="inline-flex items-center gap-2 text-white px-4 py-2 rounded-md hover:opacity-90"
            style={{ backgroundColor: 'var(--custom-pink)' }}
            type="button"
          >
            <AddIcon sx={{ fontSize: 18 }} />
            <span className="leading-none">Add Guest</span>
          </button>
        </div>

        <div className="p-4 bg-white rounded-lg flex items-center gap-4 mb-8 shadow-[0_4px_6px_rgba(0,0,0,0.05)]">
          <div className="flex items-center gap-2 flex-1 rounded-md px-3 py-2" style={{ backgroundColor: 'var(--custom-grey)' }}>
            <SearchIcon sx={{ fontSize: 18, color: '#6B7280' }} />
            <input
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search guests"
              className="w-full bg-transparent outline-none text-[16px]"
            />
          </div>

          {/* Attending filter */}
          <div className="relative">
            <button
              ref={attendingBtnRef}
              onClick={handleAttendingFilterClick}
              type="button"
              className="inline-flex items-center gap-2 text-[#4A5568] border border-[#E2E8F0] rounded-md px-4 py-2"
            >
              <span className="leading-none">{filterAttending || 'All'}</span>
              <ExpandMoreIcon sx={{ fontSize: 16 }} />
            </button>
            {isAttendingOpen && (
              <div
                className="absolute right-0 mt-2 w-44 bg-white border border-[#E2E8F0] rounded-md shadow-lg z-10"
                role="menu"
              >
                <button
                  className="w-full text-left px-4 py-2 hover:bg-gray-50"
                  onClick={() => handleAttendingFilterClose('Attending')}
                >
                  Attending
                </button>
                <button
                  className="w-full text-left px-4 py-2 hover:bg-gray-50"
                  onClick={() => handleAttendingFilterClose('Not Attending')}
                >
                  Not Attending
                </button>
                <button
                  className="w-full text-left px-4 py-2 hover:bg-gray-50"
                  onClick={() => handleAttendingFilterClose(null)}
                >
                  All
                </button>

              </div>
            )}
          </div>

          {/* All filter */}
          <div className="relative">
            <button
              ref={allBtnRef}
              onClick={handleAllFilterClick}
              type="button"
              className="inline-flex items-center gap-2 text-[#4A5568] border border-[#E2E8F0] rounded-md px-4 py-2"
            >
              <span className="leading-none">{filterAll || 'All'}</span>
              <ExpandMoreIcon sx={{ fontSize: 16 }} />
            </button>
            {isAllOpen && (
              <div
                className="absolute right-0 mt-2 w-44 bg-white border border-[#E2E8F0] rounded-md shadow-lg z-10"
                role="menu"
              >
                <button
                  className="w-full text-left px-4 py-2 hover:bg-gray-50"
                  onClick={() => handleAllFilterClose("Bride's side")}
                >
                  Bride's side
                </button>
                <button
                  className="w-full text-left px-4 py-2 hover:bg-gray-50"
                  onClick={() => handleAllFilterClose("Groom's side")}
                >
                  Groom's side
                </button>
                <button
                  className="w-full text-left px-4 py-2 hover:bg-gray-50"
                  onClick={() => handleAllFilterClose(null)}
                >
                  All
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-[0_4px_6px_rgba(0,0,0,0.05)] min-h-[400px]">
          <div>
            <div className="flex justify-between items-center py-4 px-6 border-b border-[#E2E8F0]" style={{ backgroundColor: 'var(--custom-grey)' }}>
              <span className="font-bold text-[#4A5568]" style={{ flex: 1.5 }}>Name</span>
              <span className="font-bold text-[#4A5568]" style={{ flex: 1 }}>Side</span>
              <span className="font-bold text-[#4A5568]" style={{ flex: 0.5 }}>RSVP Status</span>
            </div>
          </div>

          <div 
            className="flex-1 overflow-y-auto guest-list-scroll"
            style={{
              height: 'calc(100vh - 280px)',
            }}
          >
            <style dangerouslySetInnerHTML={{
              __html: `
                .guest-list-scroll::-webkit-scrollbar {
                  width: 8px;
                }
                .guest-list-scroll::-webkit-scrollbar-track {
                  background: #f1f1f1;
                  border-radius: 4px;
                }
                .guest-list-scroll::-webkit-scrollbar-thumb {
                  background: #c1c1c1;
                  border-radius: 4px;
                }
                .guest-list-scroll::-webkit-scrollbar-thumb:hover {
                  background: #a8a8a8;
                }
              `
            }} />
            {loading ? (
              <div className="flex justify-center py-8">
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-gray-300 border-t-gray-500" />
              </div>
            ) : error ? (
              <p className="text-red-600 text-center py-8">{error}</p>
            ) : (
              <ul className="m-0 p-0 list-none">
                {filteredGuests.map((guest) => (
                  <li
                    key={guest._id}
                    className="flex justify-between items-center p-4 border-b border-[#E2E8F0] last:border-b-0"
                  >
                    <div className="flex items-center" style={{ flex: 1.5 }}>
                      <span className="text-[16px]">{guest.name}</span>
                    </div>
                    <div style={{ flex: 1 }}>
                      <span className="text-gray-500">{guest.side}</span>
                    </div>
                    <div style={{ flex: 0.5 }}>
                      <div className="flex items-center gap-2">
                        <span className={`text-sm px-2 py-1 rounded-full ${
                          guest.rsvpStatus === 'Confirmed' 
                            ? 'bg-green-100 text-green-800' 
                            : guest.rsvpStatus === 'Declined'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {guest.rsvpStatus}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setGuests(guests.map((ele) => {
                              if (ele._id === guest._id) {
                                const newAttending = !ele.attending;
                                const newStatus: "Confirmed" | "Declined" | "Pending" = newAttending ? "Confirmed" : "Declined";
                                return {
                                  ...ele,
                                  attending: newAttending,
                                  rsvpStatus: newStatus
                                };
                              }
                              return ele;
                            }));
                          }}
                          className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors"
                          style={{ backgroundColor: guest.attending ? 'var(--custom-pink)' : '#d1d5db' }}
                          aria-pressed={guest.attending}
                        >
                          <span
                            className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                              guest.attending ? 'translate-x-5' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuestPage;