"use client";

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Box, useMediaQuery, useTheme } from '@mui/material';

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

interface Guest {
  _id: string; 
  name: string;
  side: string;
  rsvpStatus: "Confirmed" | "Declined" | "Pending";
}

const GuestPage = () => {
  const searchParams = useSearchParams();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  const [guests, setGuests] = useState<Guest[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState<string>(
    searchParams?.get('search') ?? ''
  );
  
  const [statusFilter, setStatusFilter] = useState<string | null>(
    searchParams?.get('status') ?? null
  );
  
  const [sideFilter, setSideFilter] = useState<string | null>(
    searchParams?.get('side') ?? null
  );

  const [openDropdown, setOpenDropdown] = useState<{
    type: 'status' | 'attending' | 'side' | null;
    id?: string;
  }>({ type: null });

  const fetchGuests = async (eventId: string) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/by-event?eventId=${eventId}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: GuestResponse = await response.json();
      
      const transformedGuests: Guest[] = data.guests.map(guest => ({
        _id: guest._id,
        name: `${guest.first_name} ${guest.last_name}`,
        side: guest.side,
        rsvpStatus: guest.rsvpStatus
      }));
      
      setGuests(transformedGuests);
    } catch (err) {
      console.error('Error fetching guests:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch guests');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const eventId = "439b828d-cf3d-4b13-a19f-015fe3fbbb68";
    fetchGuests(eventId);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('[data-dropdown]')) {
        setOpenDropdown({ type: null });
      }
    };

    if (openDropdown.type) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [openDropdown]);

  useEffect(() => {
    const params = new URLSearchParams();
    if (searchQuery) params.set('search', searchQuery);
    if (statusFilter) params.set('status', statusFilter);
    if (sideFilter) params.set('side', sideFilter);
    
    const newUrl = params.toString() ? `?${params.toString()}` : '';
    window.history.replaceState(null, '', `/guest${newUrl}`);
  }, [searchQuery, statusFilter, sideFilter]);
  
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const handleStatusFilterClick = () => {
    setOpenDropdown(openDropdown.type === 'attending' ? { type: null } : { type: 'attending' });
  };

  const handleSideFilterClick = () => {
    setOpenDropdown(openDropdown.type === 'side' ? { type: null } : { type: 'side' });
  };

  const handleStatusFilterClose = (filter: string | null) => {
    setStatusFilter(filter);
    setOpenDropdown({ type: null });
  };

  const handleSideFilterClose = (filter: string | null) => {
    setSideFilter(filter);
    setOpenDropdown({ type: null });
  };

  const handleStatusDropdownClick = (guestId: string) => {
    setOpenDropdown(
      openDropdown.type === 'status' && openDropdown.id === guestId 
        ? { type: null } 
        : { type: 'status', id: guestId }
    );
  };

  const handleStatusChange = (guestId: string, newStatus: "Confirmed" | "Declined" | "Pending") => {
    setGuests(guests.map(guest => 
      guest._id === guestId 
        ? { ...guest, rsvpStatus: newStatus }
        : guest
    ));
    setOpenDropdown({ type: null });
  };

  const filteredGuests = guests.filter(guest => {
    const matchesSearch = guest.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    let matchesStatus = true;
    if (statusFilter !== null) {
      if (statusFilter === 'Confirmed') {
        matchesStatus = guest.rsvpStatus === 'Confirmed';
      } else if (statusFilter === 'Declined') {
        matchesStatus = guest.rsvpStatus === 'Declined';
      } else if (statusFilter === 'Pending') {
        matchesStatus = guest.rsvpStatus === 'Pending';
      }
    }
    
    let matchesSide = true;
    if (sideFilter !== null) {
      if (sideFilter === "Bride's side") {
        matchesSide = guest.side.toLowerCase().includes('bride');
      } else if (sideFilter === "Groom's side") {
        matchesSide = guest.side.toLowerCase().includes('groom');
      }
    }
    
    return matchesSearch && matchesStatus && matchesSide;
  });

  const sharedProps = {
    filteredGuests,
    loading,
    error,
    searchQuery,
    statusFilter,
    sideFilter,
    openDropdown,
    handleSearchChange,
    handleStatusFilterClick,
    handleSideFilterClick,
    handleStatusFilterClose,
    handleSideFilterClose,
    handleStatusDropdownClick,
    handleStatusChange
  };

  if (isMobile) {
    return <MobileGuestView {...sharedProps} />;
  } else {
    return <DesktopGuestView {...sharedProps} />;
  }
};

type DesktopGuestViewProps = {
  filteredGuests: Guest[];
  loading: boolean;
  error: string | null;
  searchQuery: string;
  statusFilter: string | null;
  sideFilter: string | null;
  openDropdown: { type: 'status' | 'attending' | 'side' | null; id?: string };
  handleSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleStatusFilterClick: () => void;
  handleSideFilterClick: () => void;
  handleStatusFilterClose: (v: string | null) => void;
  handleSideFilterClose: (v: string | null) => void;
  handleStatusDropdownClick: (id: string) => void;
  handleStatusChange: (id: string, v: "Confirmed" | "Declined" | "Pending") => void;
};

const DesktopGuestView = ({ 
  filteredGuests, loading, error, searchQuery, statusFilter, sideFilter,
  openDropdown, handleSearchChange, handleStatusFilterClick, handleSideFilterClick,
  handleStatusFilterClose, handleSideFilterClose,
  handleStatusDropdownClick, handleStatusChange
}: DesktopGuestViewProps) => {
  return (
    <div style={{ marginLeft: 'var(--drawer-width, 240px)' }}>
      <div className="p-6 bg-[#F4F6F8] min-h-screen relative">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Guests</h1>
          <button
            className="inline-flex items-center gap-2 text-white px-4 py-2 rounded-md hover:opacity-90 transition-opacity"
            style={{ backgroundColor: 'var(--custom-pink)' }}
            type="button"
          >
            <AddIcon sx={{ fontSize: 18 }} />
            <span className="leading-none">Add Guest</span>
          </button>
        </div>

        <div className="p-4 bg-white rounded-lg mb-8 shadow-[0_4px_6px_rgba(0,0,0,0.05)]">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4 lg:gap-6">
            <div className="flex items-center gap-2 flex-1 rounded-md px-3 h-10" style={{ backgroundColor: 'var(--custom-grey)' }}>
              <SearchIcon sx={{ fontSize: 18, color: '#6B7280' }} />
              <input
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search guests"
                className="w-full bg-transparent outline-none text-[16px]"
              />
            </div>
            <div className="flex items-center gap-6 flex-wrap w-full sm:w-auto">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <button
                    onClick={handleStatusFilterClick}
                    type="button"
                    className="inline-flex items-center gap-2 text-[#4A5568] border border-[#E2E8F0] rounded-md px-4 h-10 min-w-[140px]"
                  >
                    <span className="leading-none">RSVP Status: {statusFilter || 'All'}</span>
                    <ExpandMoreIcon sx={{ fontSize: 16 }} />
                  </button>
                  {openDropdown.type === 'attending' && (
                    <div
                      className="absolute right-0 mt-2 w-44 bg-white border border-[#E2E8F0] rounded-md shadow-lg z-10"
                      role="menu"
                      data-dropdown
                    >
                      <button className="w-full text-left px-4 py-2 hover:bg-gray-50" onClick={() => handleStatusFilterClose('Confirmed')}>Confirmed</button>
                      <button className="w-full text-left px-4 py-2 hover:bg-gray-50" onClick={() => handleStatusFilterClose('Declined')}>Declined</button>
                      <button className="w-full text-left px-4 py-2 hover:bg-gray-50" onClick={() => handleStatusFilterClose('Pending')}>Pending</button>
                      <button className="w-full text-left px-4 py-2 hover:bg-gray-50" onClick={() => handleStatusFilterClose(null)}>All</button>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="relative">
                  <button
                    onClick={handleSideFilterClick}
                    type="button"
                    className="inline-flex items-center gap-2 text-[#4A5568] border border-[#E2E8F0] rounded-md px-4 h-10 min-w-[140px]"
                  >
                    <span className="leading-none">Guest Side: {sideFilter === "Bride's side" ? 'Bride' : 
                       sideFilter === "Groom's side" ? 'Groom' : 'All'}</span>
                    <ExpandMoreIcon sx={{ fontSize: 16 }} />
                  </button>
                  {openDropdown.type === 'side' && (
                    <div
                      className="absolute right-0 mt-2 w-32 bg-white border border-[#E2E8F0] rounded-md shadow-lg z-10"
                      role="menu"
                      data-dropdown
                    >
                      <button className="w-full text-left px-4 py-2 hover:bg-gray-50" onClick={() => handleSideFilterClose("Bride's side")}>Bride</button>
                      <button className="w-full text-left px-4 py-2 hover:bg-gray-50" onClick={() => handleSideFilterClose("Groom's side")}>Groom</button>
                      <button className="w-full text-left px-4 py-2 hover:bg-gray-50" onClick={() => handleSideFilterClose(null)}>All</button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
  </div>
  <div className="bg-white rounded-lg shadow-[0_4px_6px_rgba(0,0,0,0.05)]">
          <div>
            <div className="flex justify-between items-center py-4 px-6 border-b border-[#E2E8F0]" style={{ backgroundColor: 'var(--custom-grey)' }}>
              <span className="font-bold text-[#4A5568]" style={{ flex: 1.5 }}>Name</span>
              <span className="font-bold text-[#4A5568]" style={{ flex: 1 }}>Side</span>
              <span className="font-bold text-[#4A5568]" style={{ flex: 0.5 }}>Status</span>
            </div>
          </div>

          <Box
            sx={{
              height: '400px',
              overflow: 'auto',
              '&::-webkit-scrollbar': {
                width: '8px',
              },
              '&::-webkit-scrollbar-track': {
                backgroundColor: '#f1f1f1',
                borderRadius: '10px',
              },
              '&::-webkit-scrollbar-thumb': {
                backgroundColor: '#c1c1c1',
                borderRadius: '10px',
                '&:hover': {
                  backgroundColor: '#a1a1a1',
                },
              },
            }}
          >
            {loading ? (
              <div className="flex justify-center py-8">
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-gray-300 border-t-gray-500" />
              </div>
            ) : error ? (
              <p className="text-red-600 text-center py-8">{error}</p>
            ) : (
              <ul className="m-0 p-0 list-none">
                {filteredGuests.map((guest: Guest) => (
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
                        <div style={{ position: "relative", display: "inline-block" }} data-dropdown>
                          <button
                            onClick={() => handleStatusDropdownClick(guest._id)}
                            className="inline-flex items-center justify-between gap-2 text-sm font-medium cursor-pointer border border-gray-300 rounded-md px-3 py-1.5 hover:bg-gray-50 transition-colors"
                            style={{ 
                              width: "110px",
                              color: guest.rsvpStatus === 'Confirmed' ? '#065f46' : 
                                     guest.rsvpStatus === 'Declined' ? '#991b1b' : '#92400e',
                              backgroundColor: guest.rsvpStatus === 'Confirmed' ? '#ecfdf5' : 
                                              guest.rsvpStatus === 'Declined' ? '#fef2f2' : '#fefbeb',
                              borderColor: guest.rsvpStatus === 'Confirmed' ? '#10b981' : 
                                          guest.rsvpStatus === 'Declined' ? '#ef4444' : '#f59e0b'
                            }}
                          >
                            <span>{guest.rsvpStatus}</span>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </button>
                          {openDropdown.type === 'status' && openDropdown.id === guest._id && (
                            <div style={{
                              position: "absolute",
                              top: "100%",
                              left: "0",
                              backgroundColor: "white",
                              border: "1px solid #E2E8F0",
                              borderRadius: "8px",
                              zIndex: 1000,
                              minWidth: "120px",
                              boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                              marginTop: "4px"
                            }}>
                              {["Confirmed", "Declined", "Pending"].map((status) => (
                                <button
                                  key={status}
                                  onClick={() => handleStatusChange(guest._id, status as "Confirmed" | "Declined" | "Pending")}
                                  className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                                  style={{
                                    border: "none",
                                    backgroundColor: "transparent",
                                    textAlign: "left",
                                    cursor: "pointer",
                                    borderRadius: status === "Confirmed" ? "8px 8px 0 0" : 
                                                status === "Pending" ? "0 0 8px 8px" : "0"
                                  }}
                                >
                                  <div 
                                    className="w-3 h-3 rounded-full mr-3"
                                    style={{ 
                                      backgroundColor: status === 'Confirmed' ? '#10b981' : 
                                                      status === 'Declined' ? '#ef4444' : '#f59e0b'
                                    }}
                                  />
                                  {status}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Box>
        </div>
      </div>
    </div>
  );
};

type MobileGuestViewProps = {
  filteredGuests: Guest[];
  loading: boolean;
  error: string | null;
  searchQuery: string;
  statusFilter: string | null;
  sideFilter: string | null;
  openDropdown: { type: 'status' | 'attending' | 'side' | null; id?: string };
  handleSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleStatusFilterClick: () => void;
  handleSideFilterClick: () => void;
  handleStatusFilterClose: (v: string | null) => void;
  handleSideFilterClose: (v: string | null) => void;
  handleStatusDropdownClick: (id: string) => void;
  handleStatusChange: (id: string, v: "Confirmed" | "Declined" | "Pending") => void;
};

const MobileGuestView = ({ 
  filteredGuests, loading, error, searchQuery, statusFilter, sideFilter,
  openDropdown, handleSearchChange, handleStatusFilterClick, handleSideFilterClick,
  handleStatusFilterClose, handleSideFilterClose,
  handleStatusDropdownClick, handleStatusChange
}: MobileGuestViewProps) => {
  return (
    <div style={{ marginLeft: '0' }}>
      <div className="p-4 sm:p-6 bg-[#F4F6F8] min-h-screen relative">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold">Guests</h1>
          <button
            className="inline-flex items-center gap-2 text-white px-3 sm:px-4 py-2 rounded-md hover:opacity-90 transition-opacity text-sm"
            style={{ backgroundColor: 'var(--custom-pink)' }}
            type="button"
          >
            <AddIcon sx={{ fontSize: 16 }} />
            <span className="leading-none">Add Guest</span>
          </button>
        </div>

        <div className="p-3 sm:p-4 bg-white rounded-lg mb-3 sm:mb-4 shadow-[0_4px_6px_rgba(0,0,0,0.05)]">
          <div className="flex items-center gap-2 rounded-md px-3 py-2.5" style={{ backgroundColor: 'var(--custom-grey)' }}>
            <SearchIcon sx={{ fontSize: 18, color: '#6B7280' }} />
            <input
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search guests"
              className="w-full bg-transparent outline-none text-[16px]"
            />
          </div>
        </div>

        <div className="p-3 sm:p-4 bg-white rounded-lg mb-6 sm:mb-8 shadow-[0_4px_6px_rgba(0,0,0,0.05)]">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="relative flex-1">
              <button
                onClick={handleStatusFilterClick}
                type="button"
                className="inline-flex items-center justify-between w-full gap-2 text-[#4A5568] border border-[#E2E8F0] rounded-md px-3 sm:px-4 py-2.5"
              >
                <span className="leading-none text-sm sm:hidden">RSVP: {statusFilter || 'All'}</span>
                <span className="leading-none text-sm hidden sm:inline">RSVP Status: {statusFilter || 'All'}</span>
                <ExpandMoreIcon sx={{ fontSize: 18 }} />
              </button>
              {openDropdown.type === 'attending' && (
                <div
                  className="absolute left-0 right-0 mt-2 bg-white border border-[#E2E8F0] rounded-md shadow-lg z-10"
                  role="menu"
                  data-dropdown
                >
                  <button
                    className="w-full text-left px-4 py-2 hover:bg-gray-50"
                    onClick={() => handleStatusFilterClose('Confirmed')}
                  >
                    Confirmed
                  </button>
                  <button
                    className="w-full text-left px-4 py-2 hover:bg-gray-50"
                    onClick={() => handleStatusFilterClose('Declined')}
                  >
                    Declined
                  </button>
                  <button
                    className="w-full text-left px-4 py-2 hover:bg-gray-50"
                    onClick={() => handleStatusFilterClose('Pending')}
                  >
                    Pending
                  </button>
                  <button
                    className="w-full text-left px-4 py-2 hover:bg-gray-50"
                    onClick={() => handleStatusFilterClose(null)}
                  >
                    All
                  </button>
                </div>
              )}
            </div>

            <div className="relative flex-1">
          <button
                onClick={handleSideFilterClick}
                type="button"
                className="inline-flex items-center justify-between w-full gap-2 text-[#4A5568] border border-[#E2E8F0] rounded-md px-3 sm:px-4 py-2.5"
              >
           <span className="leading-none text-sm sm:hidden">Side: {sideFilter === "Bride's side" ? 'Bride' : 
             sideFilter === "Groom's side" ? 'Groom' : 'All'}</span>
           <span className="leading-none text-sm hidden sm:inline">Guest Side: {sideFilter === "Bride's side" ? 'Bride' : 
             sideFilter === "Groom's side" ? 'Groom' : 'All'}</span>
                <ExpandMoreIcon sx={{ fontSize: 18 }} />
              </button>
              {openDropdown.type === 'side' && (
                <div
                  className="absolute left-0 right-0 mt-2 bg-white border border-[#E2E8F0] rounded-md shadow-lg z-10"
                  role="menu"
                  data-dropdown
                >
                  <button
                    className="w-full text-left px-4 py-2 hover:bg-gray-50"
                    onClick={() => handleSideFilterClose("Bride's side")}
                  >
                    Bride
                  </button>
                  <button
                    className="w-full text-left px-4 py-2 hover:bg-gray-50"
                    onClick={() => handleSideFilterClose("Groom's side")}
                  >
                    Groom
                  </button>
                  <button
                    className="w-full text-left px-4 py-2 hover:bg-gray-50"
                    onClick={() => handleSideFilterClose(null)}
                  >
                    All
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-[0_4px_6px_rgba(0,0,0,0.05)]">
          <div>
            <div className="flex justify-between items-center py-3 sm:py-4 px-4 sm:px-6 border-b border-[#E2E8F0]" style={{ backgroundColor: 'var(--custom-grey)' }}>
              <span className="font-bold text-[#4A5568] text-sm sm:text-base" style={{ flex: 1 }}>Name</span>
              <span className="font-bold text-[#4A5568] text-sm sm:text-base" style={{ flex: 0.5 }}>Status</span>
            </div>
          </div>

          <Box
            sx={{
              height: { xs: '350px', sm: '400px' },
              overflow: 'auto',
              '&::-webkit-scrollbar': {
                width: '6px',
              },
              '&::-webkit-scrollbar-track': {
                backgroundColor: '#f1f1f1',
                borderRadius: '10px',
              },
              '&::-webkit-scrollbar-thumb': {
                backgroundColor: '#c1c1c1',
                borderRadius: '10px',
                '&:hover': {
                  backgroundColor: '#a1a1a1',
                },
              },
            }}
          >
            {loading ? (
              <div className="flex justify-center py-8">
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-gray-300 border-t-gray-500" />
              </div>
            ) : error ? (
              <p className="text-red-600 text-center py-8">{error}</p>
            ) : (
              <ul className="m-0 p-0 list-none">
                {filteredGuests.map((guest: Guest) => (
                  <li
                    key={guest._id}
                    className="flex justify-between items-center p-3 sm:p-4 border-b border-[#E2E8F0] last:border-b-0"
                  >
                    <div className="flex flex-col pr-2" style={{ flex: 1 }}>
                      <span className="text-sm sm:text-[16px] mb-1 font-medium">{guest.name}</span>
                      <span 
                        className="text-xs px-2 py-0.5 rounded-full inline-block w-fit"
                        style={{ 
                          backgroundColor: guest.side.toLowerCase().includes('bride') ? '#fce7f3' : '#dbeafe',
                          color: guest.side.toLowerCase().includes('bride') ? '#be185d' : '#1e40af'
                        }}
                      >
                        {guest.side.toLowerCase().includes('bride') ? 'Bride' : 'Groom'}
                      </span>
                    </div>
                    <div style={{ flex: 0.5 }}>
                      <div className="flex items-center gap-2 justify-end">
                        <div style={{ position: "relative", display: "inline-block" }} data-dropdown>
                          <button
                            onClick={() => handleStatusDropdownClick(guest._id)}
                            className="inline-flex items-center justify-between gap-1.5 text-sm font-medium cursor-pointer border border-gray-300 rounded-md px-3 py-1.5 hover:bg-gray-50 transition-colors"
                            style={{ 
                              minWidth: "110px",
                              color: guest.rsvpStatus === 'Confirmed' ? '#065f46' : 
                                     guest.rsvpStatus === 'Declined' ? '#991b1b' : '#92400e',
                              backgroundColor: guest.rsvpStatus === 'Confirmed' ? '#ecfdf5' : 
                                              guest.rsvpStatus === 'Declined' ? '#fef2f2' : '#fefbeb',
                              borderColor: guest.rsvpStatus === 'Confirmed' ? '#10b981' : 
                                          guest.rsvpStatus === 'Declined' ? '#ef4444' : '#f59e0b'
                            }}
                          >
                            <span className="truncate">{guest.rsvpStatus}</span>
                            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </button>
                          {openDropdown.type === 'status' && openDropdown.id === guest._id && (
                            <div style={{
                              position: "absolute",
                              top: "100%",
                              right: "0",
                              backgroundColor: "white",
                              border: "1px solid #E2E8F0",
                              borderRadius: "8px",
                              zIndex: 1000,
                              minWidth: "120px",
                              boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                              marginTop: "4px"
                            }}>
                              {["Confirmed", "Declined", "Pending"].map((status) => (
                                <button
                                  key={status}
                                  onClick={() => handleStatusChange(guest._id, status as "Confirmed" | "Declined" | "Pending")}
                                  className="flex items-center w-full px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                                  style={{
                                    border: "none",
                                    backgroundColor: "transparent",
                                    textAlign: "left",
                                    cursor: "pointer",
                                    borderRadius: status === "Confirmed" ? "8px 8px 0 0" : 
                                                status === "Pending" ? "0 0 8px 8px" : "0"
                                  }}
                                >
                                  <div 
                                    className="w-2.5 h-2.5 rounded-full mr-2.5"
                                    style={{ 
                                      backgroundColor: status === 'Confirmed' ? '#10b981' : 
                                                      status === 'Declined' ? '#ef4444' : '#f59e0b'
                                    }}
                                  />
                                  {status}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Box>
        </div>
      </div>
    </div>
  );
};

export default GuestPage;