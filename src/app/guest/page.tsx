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

  const [isAttendingOpen, setIsAttendingOpen] = useState(false);
  const [isAllOpen, setIsAllOpen] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const guestsPerPage = 5;

  const fetchGuests = useCallback(async () => {
    if (!selectedEvent?.id || !session?.accessToken) {
      setLoading(false);
      if (!selectedEvent?.id) {
        setError("Please select an event to see the guest list.");
      }
      return;
    }

    try {
      setLoading(true);
      setError(null);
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
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const data: GuestResponse = await response.json();
      const transformedGuests: Guest[] = data.guests.map(guest => ({
        id: guest.id,
        name: `${guest.first_name} ${guest.last_name}`,
        side: guest.side,
        attending: guest.rsvpStatus === "Confirmed",
        rsvpStatus: guest.rsvpStatus
      }));
      setGuests(transformedGuests);
      setCurrentPage(1);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch guests');
    } finally { setLoading(false); }
  }, [selectedEvent?.id, session?.accessToken]);

  useEffect(() => { fetchGuests(); }, [fetchGuests]);

  const updateGuestStatus = async (guestId: string, newStatus: "Confirmed" | "Declined" | "Pending") => {
    const previousGuests = [...guests];
    setGuests(prev =>
      prev.map(g =>
        g.id === guestId ? { ...g, rsvpStatus: newStatus, attending: newStatus === "Confirmed" } : g
      )
    );

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/update/${guestId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session?.accessToken}`,
        },
        body: JSON.stringify({ rsvpStatus: newStatus }),
      });

      if (!response.ok) throw new Error("Failed to update");
    } catch (error) {
      console.error(error);
      setGuests(previousGuests);
      alert("Failed to update status");
    }
  };

  const deleteGuest = async (guestId: string) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this guest?");
    if (!confirmDelete) return;

    const previousGuests = [...guests];
    setGuests(prev => prev.filter(g => g.id !== guestId));

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/delete/${guestId}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${session?.accessToken}` },
      });

      if (!response.ok) throw new Error("Failed to delete");
    } catch (error) {
      console.error(error);
      setGuests(previousGuests);
      alert("Failed to delete guest. Try again.");
    }
  };

  const filteredGuests = guests.filter(guest =>
    guest.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
    (filterAttending === null || guest.rsvpStatus === filterAttending) &&
    (filterAll === null || guest.side === filterAll)
  );

  const indexOfLastGuest = currentPage * guestsPerPage;
  const indexOfFirstGuest = indexOfLastGuest - guestsPerPage;
  const currentGuests = filteredGuests.slice(indexOfFirstGuest, indexOfLastGuest);

  const totalPages = Math.ceil(filteredGuests.length / guestsPerPage);

  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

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
              onClick={() => router.push('/guest/single')}
            >
              <AddIcon sx={{ fontSize: 18 }} /> Add Guest
            </button>

            <button
              className="inline-flex items-center gap-2 bg-[#2D3748] hover:bg-[#1A202C] text-white px-4 py-2 rounded-md"
              onClick={() => router.push('/guest/bulk-upload')}
            >
              <AddIcon sx={{ fontSize: 18 }} /> Bulk Upload Guest
            </button>
          </div>
        </div>

        {/* Search + Filters */}
        <div className="p-4 bg-white rounded-lg flex items-center gap-4 mb-8 shadow">
          <div className="flex items-center gap-2 flex-1 bg-[#F4F6F8] rounded-md px-3 py-2">
            <SearchIcon sx={{ fontSize: 18 }} />
            <input className="w-full bg-transparent outline-none"
              placeholder="Search guests"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* RSVP Filter */}
          <div className="relative">
            <button
              className="inline-flex items-center gap-2 border rounded-md px-4 py-2"
              onClick={() => setIsAttendingOpen(v => !v)}
            >
              {filterAttending || "RSVP"}
              <ExpandMoreIcon sx={{ fontSize: 16 }} />
            </button>

            {isAttendingOpen && (
              <div className="absolute right-0 mt-2 bg-white border rounded-md shadow-md w-32">
                {["Confirmed", "Pending", "Declined"].map(status => (
                  <button key={status}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-50"
                    onClick={() => { setFilterAttending(status); setIsAttendingOpen(false); }}
                  >
                    {status}
                  </button>
                ))}
                <button className="block w-full px-4 py-2 hover:bg-gray-50"
                  onClick={() => { setFilterAttending(null); setIsAttendingOpen(false); }}>
                  All
                </button>
              </div>
            )}
          </div>

          {/* Side Filter */}
          <div className="relative">
            <button
              className="inline-flex items-center gap-2 border rounded-md px-4 py-2"
              onClick={() => setIsAllOpen(v => !v)}
            >
              {filterAll || "Side"}
              <ExpandMoreIcon sx={{ fontSize: 16 }} />
            </button>

            {isAllOpen && (
              <div className="absolute right-0 mt-2 bg-white border rounded-md shadow-md w-32">
                {["Bride","Groom"].map(side => (
                  <button key={side}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-50"
                    onClick={() => { setFilterAll(side); setIsAllOpen(false); }}>
                    {side}
                  </button>
                ))}
                <button className="block w-full px-4 py-2 hover:bg-gray-50"
                  onClick={() => { setFilterAll(null); setIsAllOpen(false); }}>
                  All
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Guest List */}
        <div className="bg-white rounded-lg shadow min-h-[400px]">
          <div className="flex justify-between items-center bg-gray-50 py-4 px-6 border-b">
            <span className="font-bold" style={{ flex: 1.5 }}>Name</span>
            <span className="font-bold" style={{ flex: 1 }}>Side</span>
            <span className="font-bold" style={{ flex: 0.7 }}>RSVP</span>
            <span className="font-bold" style={{ flex: 0.6, textAlign: 'right' }}>Actions</span>
          </div>

          <div className="flex-1 overflow-y-auto">
            {error ? (
              <p className="text-red-600 text-center py-8">{error}</p>
            ) : guests.length === 0 ? (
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
              <div className="text-center py-12 text-gray-500">
                <p>No guests match your current search or filters.</p>
              </div>
            ) : (
              <ul className="m-0 p-0 list-none">
                {currentGuests.map((guest) => (
                  <li
                    key={guest.id}
                    className="flex justify-between items-center p-4 border-b border-[#E2E8F0] last:border-b-0"
                  >
                    <span style={{ flex: 1.5 }} className="text-[16px]">{guest.name}</span>
                    <span style={{ flex: 1 }} className="text-gray-500">{guest.side}</span>

                    <div style={{ flex: 0.7 }}>
                      <select
                        value={guest.rsvpStatus}
                        onChange={(e) => updateGuestStatus(guest.id, e.target.value as any)}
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

                    {/* ACTION BUTTONS */}
                    <div style={{ flex: 0.6 }} className="flex justify-end gap-4 text-lg">
                      {/* View */}
                      <button
                        className="text-gray-600 hover:text-gray-800"
                        onClick={() => router.push(`/guest/single?id=${guest.id}&view=true`)}
                      >
                        👁️
                      </button>

                      {/* Edit */}
                      <button
                        className="text-blue-600 hover:text-blue-800"
                        onClick={() => router.push(`/guest/single?id=${guest.id}`)}
                      >
                        ✏️
                      </button>

                      {/* Delete */}
                      <button
                        className="text-red-600 hover:text-red-800"
                        onClick={() => deleteGuest(guest.id)}
                      >
                        🗑️
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Pagination Controls */}
          {filteredGuests.length > guestsPerPage && (
            <div className="flex justify-center items-center py-4 border-t mt-4">
              <button
                onClick={() => paginate(currentPage - 1)}
                disabled={currentPage === 1}
                className="mx-1 px-3 py-1 border rounded-md disabled:opacity-50"
              >
                Previous
              </button>

              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i + 1}
                  onClick={() => paginate(i + 1)}
                  className={`mx-1 px-3 py-1 border rounded-md ${
                    currentPage === i + 1 ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'
                  }`}
                >
                  {i + 1}
                </button>
              ))}

              <button
                onClick={() => paginate(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="mx-1 px-3 py-1 border rounded-md disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default withAuth(GuestPage);
