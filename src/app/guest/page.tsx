 
"use client";

import React, { useRef, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { withAuth } from '../../components/withAuth';
import { useSession } from 'next-auth/react';
import { useSelector } from 'react-redux';
import { RootState } from '../../lib/store';
import { GuestListSkeleton } from '@/components/ui/skeletons/guest-list';

// Backend data types
interface BackendGuest {
  id: string;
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

// Frontend display types
interface Guest {
  id: string;
  name: string;
  side: string;
  attending: boolean;
  rsvpStatus: "Confirmed" | "Declined" | "Pending";
}

const GuestPage = () => {
  const router = useRouter();
  const [guests, setGuests] = useState<Guest[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterAttending, setFilterAttending] = useState<string | null>(null);
  const [filterAll, setFilterAll] = useState<string | null>(null);
  const { data: session } = useSession();
  const { selectedEvent } = useSelector((state: RootState) => state.event);

  // State for filter dropdowns
  const [isAttendingOpen, setIsAttendingOpen] = useState(false);
  const [isAllOpen, setIsAllOpen] = useState(false);
  const attendingBtnRef = useRef<HTMLButtonElement | null>(null);
  const allBtnRef = useRef<HTMLButtonElement | null>(null);

  const fetchGuests = useCallback(async () => {
    if (!selectedEvent?.id || !session?.accessToken) {
        setLoading(false);
        if(!selectedEvent?.id){
            setError("Please select an event to see the guest list.");
        }
        return;
    }
    try {
      setLoading(true);
      setError(null);

      //to get the detaiils of all the event guest
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/event/${selectedEvent.id}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.accessToken}`,
          },
        }
      );
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: GuestResponse = await response.json();

      const transformedGuests: Guest[] = data.guests.map(guest => ({
        id: guest.id,
        name: `${guest.first_name} ${guest.last_name}`,
        side: guest.side,
        attending: guest.rsvpStatus === "Confirmed",
        rsvpStatus: guest.rsvpStatus
      }));

      setGuests(transformedGuests);
    } catch (err) {
      console.error('Error fetching guests:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch guests');
    } finally {
      setLoading(false);
    }
  }, [selectedEvent?.id, session?.accessToken]); 

  useEffect(() => {
    fetchGuests();
  }, [fetchGuests]);


  // --- NEW FUNCTION: Handle API Update ---
  const updateGuestStatus = async (guestId: string, newStatus: "Confirmed" | "Declined" | "Pending") => {
    // 1. Snapshot previous state for rollback in case of error
    const previousGuests = [...guests];

    // 2. Optimistically update the UI immediately
    setGuests((prevGuests) => 
      prevGuests.map((g) => 
        g.id === guestId 
          ? { ...g, rsvpStatus: newStatus, attending: newStatus === "Confirmed" } 
          : g
      )
    );

    try {
      // 3. Make the API call
      // NOTE: Verify this endpoint matches your backend route for updating a single guest
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/update/${guestId}`, {
        method: 'PUT', // or 'PATCH' depending on your backend definition
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session?.accessToken}`,
        },
        body: JSON.stringify({ rsvpStatus: newStatus }),
      });

      if (!response.ok) {
        throw new Error("Failed to update status");
      }

      // Optional: If backend returns the updated object, you could sync state here
      // const updatedGuest = await response.json();

    } catch (error) {
      console.error("Error updating RSVP status:", error);
      
      // 4. Revert UI on failure
      setGuests(previousGuests);
      alert("Failed to update status. Please try again."); // Or use a toast notification
    }
  };
  // ---------------------------------------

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

  //filters guest
 const filteredGuests = guests.filter(guest => {
     
    const matchesSearch = guest.name.toLowerCase().includes(searchQuery.toLowerCase());

    // 2. RSVP Status Logic (FIXED)
    // We compare the guest's specific rsvpStatus directly against the selected filter
    const matchesAttending = filterAttending === null || guest.rsvpStatus === filterAttending;

    // 3. Side/All Logic (FIXED)
    // We use strict equality (===) to ensure "Bride's side" matches exactly.
    // Note: Ensure your backend 'side' data exactly matches the dropdown values ("Bride's side" / "Groom's side")
    const matchesAll = filterAll === null || guest.side === filterAll;

    return matchesSearch && matchesAttending && matchesAll;
  });
if (loading) {
    return <GuestListSkeleton />;
  }
  return (
    <div style={{ marginLeft: 'var(--drawer-width, 240px)' }}>
      <div className="p-6 bg-[#F4F6F8] min-h-screen relative">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Guests</h1>

          <div className='flex flex-col space-y-2'>
          <button
            className="inline-flex items-center gap-2 bg-[#2D3748] hover:bg-[#1A202C] text-white px-4 py-2 rounded-md"
            type="button"
            onClick={() => router.push('/guest/single')}
            >
            <AddIcon sx={{ fontSize: 18 }} />
            <span className="leading-none">Add Guest</span>

          </button>

            <button
            className="inline-flex items-center gap-2 bg-[#2D3748] hover:bg-[#1A202C] text-white px-4 py-2 rounded-md"
            type="button"
            onClick={() => router.push('/guest/bulk-upload')}

            >
            <AddIcon sx={{ fontSize: 18 }} />
            <span className="leading-none">Bulk Upload Guest</span>
          </button>

            </div>

        </div>

        <div className="p-4 bg-white rounded-lg flex items-center gap-4 mb-8 shadow-[0_4px_6px_rgba(0,0,0,0.05)]">
          <div className="flex items-center gap-2 flex-1 bg-[#F4F6F8] rounded-md px-3 py-2">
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
              <span className="leading-none">{filterAttending || 'RSVP'}</span>
              <ExpandMoreIcon sx={{ fontSize: 16 }} />
            </button>
            {isAttendingOpen && (
              <div
                className="absolute right-0 mt-2 w-44 bg-white border border-[#E2E8F0] rounded-md shadow-lg z-10"
                role="menu"
              >
                <button
                  className="w-full text-left px-4 py-2 hover:bg-gray-50"
                  onClick={() => handleAttendingFilterClose('Confirmed')}
                >
                  Confirmed
                </button>
                <button
                  className="w-full text-left px-4 py-2 hover:bg-gray-50"
                  onClick={() => handleAttendingFilterClose('Pending')}
                >
                  Pending
                </button>
                <button
                  className="w-full text-left px-4 py-2 hover:bg-gray-50"
                  onClick={() => handleAttendingFilterClose('Declined')}
                >
                  Declined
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
              <span className="leading-none">{filterAll || 'Side'}</span>
              <ExpandMoreIcon sx={{ fontSize: 16 }} />
            </button>
            {isAllOpen && (
              <div
                className="absolute right-0 mt-2 w-44 bg-white border border-[#E2E8F0] rounded-md shadow-lg z-10"
                role="menu"
              >
                <button
                  className="w-full text-left px-4 py-2 hover:bg-gray-50"
                  onClick={() => handleAllFilterClose("Bride")}
                >
                  Bride
                </button>
                <button
                  className="w-full text-left px-4 py-2 hover:bg-gray-50"
                  onClick={() => handleAllFilterClose("Groom")}
                >
                  Groom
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
            <div className="flex justify-between items-center bg-[#F7FAFC] py-4 px-6 border-b border-[#E2E8F0]">
              <span className="font-bold text-[#4A5568]" style={{ flex: 1.5 }}>Name</span>
              <span className="font-bold text-[#4A5568]" style={{ flex: 1 }}>Side</span>
              <span className="font-bold text-[#4A5568]" style={{ flex: 0.5 }}>RSVP Status</span>
            </div>
          </div>

         <div className="flex-1 overflow-y-auto">
          
  {loading ? (
  < GuestListSkeleton />
  ) : error ? (
    <p className="text-red-600 text-center py-8">{error}</p>
  ) : guests.length === 0 ? (
    /* --- SCENARIO 1: NO GUESTS EXIST AT ALL --- */
    <div className="flex flex-col items-center justify-center py-12 text-gray-500">
      <p className="text-lg font-medium mb-4">No guests found for this event.</p>
      <button
        className="inline-flex items-center gap-2 bg-[#2D3748] hover:bg-[#1A202C] text-white px-6 py-2.5 rounded-md transition-colors shadow-sm"
        type="button"
        onClick={() => router.push('/guest/single')}
      >
        <AddIcon sx={{ fontSize: 20 }} />
        <span>Add Your First Guest</span>
      </button>
    </div>
  ) : filteredGuests.length === 0 ? (
    /* --- SCENARIO 2: SEARCH/FILTER HID EVERYONE --- */
    <div className="text-center py-12 text-gray-500">
      <p>No guests match your current search or filters.</p>
    </div>
  ) : (
    /* --- SCENARIO 3: SHOW LIST --- */
    <ul className="m-0 p-0 list-none">
      {filteredGuests.map((guest) => (
        <li
          key={guest.id}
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
              <select
                value={guest.rsvpStatus}
                onChange={(e) => {
                  const newStatus = e.target.value as "Confirmed" | "Declined" | "Pending";
                  updateGuestStatus(guest.id, newStatus);
                }}
                className={`
                    text-sm rounded-md px-3 py-1.5 border outline-none cursor-pointer font-medium transition-colors
                    ${
                      guest.rsvpStatus === 'Confirmed'
                        ? 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100'
                        : guest.rsvpStatus === 'Declined'
                        ? 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100'
                        : 'bg-yellow-50 text-yellow-700 border-yellow-200 hover:bg-yellow-100'
                    }
                `}
              >
                <option value="Confirmed">Confirmed</option>
                <option value="Pending">Pending</option>
                <option value="Declined">Declined</option>
              </select>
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

export default withAuth(GuestPage);