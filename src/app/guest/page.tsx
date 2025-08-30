"use client";

import React, { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

// Placeholder data types
interface Guest {
  _id: string; 
  name: string;
  side: string;
  attending: boolean;
}

const GuestPage = () => {
  const router = useRouter();
  // Dummy guest data to match the image
  const [guests,setGuests] = useState<Guest[]>([
    { _id: '1', name: 'Sophia Carter', side: "Bride's side", attending: true },
    { _id: '2', name: 'Ethan Bennett', side: "Groom's side", attending: false },
    { _id: '3', name: 'Olivia Harper', side: "Bride's side", attending: true },
    { _id: '4', name: 'Noah Thompson', side: "Groom's side", attending: true },
    { _id: '5', name: 'Isabella Hayes', side: "Bride's side", attending: false },
    { _id: '6', name: 'Liam Foster', side: "Groom's side", attending: false },
    { _id: '7', name: 'Ava Mitchell', side: "Bride's side", attending: true },
    { _id: '8', name: 'Mason Brooks', side: "Groom's side", attending: true },
    { _id: '9', name: 'Charlotte Reed', side: "Bride's side", attending: false },
    { _id: '10', name: 'James Parker', side: "Groom's side", attending: true },
    { _id: '11', name: 'Amelia Collins', side: "Bride's side", attending: true },
    { _id: '12', name: 'Lucas Rivera', side: "Groom's side", attending: false },
    { _id: '13', name: 'Mia Turner', side: "Bride's side", attending: true },
    { _id: '14', name: 'Elijah Cooper', side: "Groom's side", attending: false },
    { _id: '15', name: 'Harper Phillips', side: "Bride's side", attending: true },
    { _id: '16', name: 'Benjamin Ward', side: "Groom's side", attending: true },
    { _id: '17', name: 'Evelyn Hughes', side: "Bride's side", attending: false },
    { _id: '18', name: 'Alexander Torres', side: "Groom's side", attending: true },
    { _id: '19', name: 'Abigail Peterson', side: "Bride's side", attending: true },
    { _id: '20', name: 'William Gray', side: "Groom's side", attending: false },
    { _id: '21', name: 'Emily Ramirez', side: "Bride's side", attending: false },
    { _id: '22', name: 'Michael James', side: "Groom's side", attending: true },
    { _id: '23', name: 'Elizabeth Cook', side: "Bride's side", attending: true },
    { _id: '24', name: 'Daniel Murphy', side: "Groom's side", attending: false },
    { _id: '25', name: 'Sofia Rogers', side: "Bride's side", attending: true },
    { _id: '26', name: 'Henry Morgan', side: "Groom's side", attending: true },
    { _id: '27', name: 'Avery Bailey', side: "Bride's side", attending: false },
    { _id: '28', name: 'Jackson Kelly', side: "Groom's side", attending: true },
    { _id: '29', name: 'Ella Sanders', side: "Bride's side", attending: true },
    { _id: '30', name: 'Sebastian Price', side: "Groom's side", attending: false },
    { _id: '31', name: 'Scarlett Bennett', side: "Bride's side", attending: true },
    { _id: '32', name: 'Logan Ross', side: "Groom's side", attending: false },
    { _id: '33', name: 'Victoria Diaz', side: "Bride's side", attending: true },
    { _id: '34', name: 'Joseph Jenkins', side: "Groom's side", attending: true },
    { _id: '35', name: 'Grace Perry', side: "Bride's side", attending: false },
    { _id: '36', name: 'David Russell', side: "Groom's side", attending: true },
    { _id: '37', name: 'Aria Howard', side: "Bride's side", attending: true },
    { _id: '38', name: 'Carter Diaz', side: "Groom's side", attending: false },
    { _id: '39', name: 'Luna Bryant', side: "Bride's side", attending: true },
    { _id: '40', name: 'Mateo Griffin', side: "Groom's side", attending: true },
    { _id: '41', name: 'Chloe Simmons', side: "Bride's side", attending: false },
    { _id: '42', name: 'Levi Hayes', side: "Groom's side", attending: true },
    { _id: '43', name: 'Penelope Ward', side: "Bride's side", attending: true },
    { _id: '44', name: 'Wyatt Patterson', side: "Groom's side", attending: false },
    { _id: '45', name: 'Layla Hughes', side: "Bride's side", attending: false },
    { _id: '46', name: 'Jack Flores', side: "Groom's side", attending: true },
    { _id: '47', name: 'Nora Cox', side: "Bride's side", attending: true },
    { _id: '48', name: 'Luke Ramirez', side: "Groom's side", attending: false },
    { _id: '49', name: 'Zoey Alexander', side: "Bride's side", attending: true },
    { _id: '50', name: 'Hudson Bryant', side: "Groom's side", attending: true },
  ]);
  const [loading] = useState<boolean>(false);
  const [error] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterAttending, setFilterAttending] = useState<string | null>(null);
  const [filterAll, setFilterAll] = useState<string | null>(null);

  // State for filter dropdowns
  const [isAttendingOpen, setIsAttendingOpen] = useState(false);
  const [isAllOpen, setIsAllOpen] = useState(false);
  const attendingBtnRef = useRef<HTMLButtonElement | null>(null);
  const allBtnRef = useRef<HTMLButtonElement | null>(null);
  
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
      <div className="p-6 bg-[#F4F6F8] min-h-screen relative">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Guests</h1>
          <button
            className="inline-flex items-center gap-2 bg-[#2D3748] hover:bg-[#1A202C] text-white px-4 py-2 rounded-md"
            type="button"
          >
            <AddIcon sx={{ fontSize: 18 }} />
            <span className="leading-none">Add Guest</span>
          </button>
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
            <div className="flex justify-between items-center bg-[#F7FAFC] py-4 px-6 border-b border-[#E2E8F0]">
              <span className="font-bold text-[#4A5568]" style={{ flex: 1.5 }}>Name</span>
              <span className="font-bold text-[#4A5568]" style={{ flex: 1 }}>Side</span>
              <span className="font-bold text-[#4A5568]" style={{ flex: 0.5 }}>Attending</span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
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
                      <button
                        type="button"
                        onClick={() => {
                          setGuests(guests.map((ele)=>{
                            return ele._id==guest._id ? {...ele,attending:!ele.attending} : ele
                          }))
                        }}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          guest.attending ? 'bg-[#1976d2]' : 'bg-gray-300'
                        }`}
                        aria-pressed={guest.attending}
                      >
                        <span
                          className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                            guest.attending ? 'translate-x-5' : 'translate-x-1'
                          }`}
                        />
                      </button>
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