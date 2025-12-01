import { Skeleton } from "@/components/ui/skeleton";
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

export function GuestListSkeleton() {
  return (
    <div style={{ marginLeft: 'var(--drawer-width, 240px)' }}>
      <div className="p-6 bg-[#F4F6F8] min-h-screen relative">
        
        {/* ================= HEADER (Static) ================= */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Guests</h1>

          <div className='flex flex-col space-y-2'>
            {/* Static "Add Guest" Button - Disabled */}
            <button
              disabled
              className="inline-flex items-center gap-2 bg-[#2D3748] opacity-70 text-white px-4 py-2 rounded-md cursor-not-allowed"
            >
              <AddIcon sx={{ fontSize: 18 }} />
              <span className="leading-none">Add Guest</span>
            </button>

            {/* Static "Bulk Upload" Button - Disabled */}
            <button
              disabled
              className="inline-flex items-center gap-2 bg-[#2D3748] opacity-70 text-white px-4 py-2 rounded-md cursor-not-allowed"
            >
              <AddIcon sx={{ fontSize: 18 }} />
              <span className="leading-none">Bulk Upload Guest</span>
            </button>
          </div>
        </div>

        {/* ================= SEARCH & FILTERS (Static) ================= */}
        <div className="p-4 bg-white rounded-lg flex items-center gap-4 mb-8 shadow-[0_4px_6px_rgba(0,0,0,0.05)]">
          {/* Static Search Input */}
          <div className="flex items-center gap-2 flex-1 bg-[#F4F6F8] rounded-md px-3 py-2 opacity-70">
            <SearchIcon sx={{ fontSize: 18, color: '#6B7280' }} />
            <input
              disabled
              placeholder="Search guests"
              className="w-full bg-transparent outline-none text-[16px] cursor-not-allowed"
            />
          </div>

          {/* Static Filter Buttons */}
          <button
            disabled
            className="inline-flex items-center gap-2 text-[#4A5568] border border-[#E2E8F0] rounded-md px-4 py-2 bg-gray-50 cursor-not-allowed"
          >
            <span className="leading-none">RSVP</span>
            <ExpandMoreIcon sx={{ fontSize: 16 }} />
          </button>

          <button
            disabled
            className="inline-flex items-center gap-2 text-[#4A5568] border border-[#E2E8F0] rounded-md px-4 py-2 bg-gray-50 cursor-not-allowed"
          >
            <span className="leading-none">Side</span>
            <ExpandMoreIcon sx={{ fontSize: 16 }} />
          </button>
        </div>

        {/* ================= GUEST LIST TABLE ================= */}
        <div className="bg-white rounded-lg shadow-[0_4px_6px_rgba(0,0,0,0.05)] min-h-[400px]">
          
          {/* Table Header (Static) - Paints immediately so columns don't jump */}
          <div>
            <div className="flex justify-between items-center bg-[#F7FAFC] py-4 px-6 border-b border-[#E2E8F0]">
              <span className="font-bold text-[#4A5568]" style={{ flex: 1.5 }}>Name</span>
              <span className="font-bold text-[#4A5568]" style={{ flex: 1 }}>Side</span>
              <span className="font-bold text-[#4A5568]" style={{ flex: 0.5 }}>RSVP Status</span>
            </div>
          </div>

          {/* Table Body (Dynamic - Skeletons) */}
          <div className="flex-1">
            <ul className="m-0 p-0 list-none">
              {[...Array(8)].map((_, i) => (
                <li
                  key={i}
                  className="flex justify-between items-center p-4 border-b border-[#E2E8F0] last:border-b-0"
                >
                  {/* Name Column */}
                  <div className="flex items-center" style={{ flex: 1.5 }}>
                    <Skeleton className="h-5 w-48 rounded-md" />
                  </div>
                  
                  {/* Side Column */}
                  <div style={{ flex: 1 }}>
                    <Skeleton className="h-4 w-24 rounded-md" />
                  </div>

                  {/* RSVP Dropdown Column */}
                  <div style={{ flex: 0.5 }}>
                     {/* Mimic the look of the select box */}
                    <Skeleton className="h-8 w-28 rounded-md" />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}