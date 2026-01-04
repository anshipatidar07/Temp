import { Skeleton } from "@/components/ui/skeleton";

export function RoomAllocationSkeleton() {
  return (
    <div 
      className="bg-gray-50 min-h-screen" 
      style={{ marginLeft: "var(--drawer-width, 240px)" }}
    >
      {/* Desktop View */}
      <div className="hidden md:flex h-screen flex-row">
        
        {/* ================= MAIN CONTENT ================= */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Header */}
          <div className="flex items-center justify-between p-6 bg-white border-b flex-shrink-0">
            <Skeleton className="h-8 w-48" /> {/* Title */}
            <Skeleton className="h-10 w-40 rounded-xl" /> {/* Resort Selector */}
          </div>

          {/* Rooms Grid */}
          <div className="flex-1 overflow-y-auto px-6 pt-4 pb-2">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="relative bg-white rounded-xl border border-gray-200 overflow-hidden"
                >
                  {/* Room Image Skeleton */}
                  <div className="aspect-video relative">
                    <Skeleton className="w-full h-full rounded-t-xl" />
                    {/* Room Type Badge */}
                    <div className="absolute top-2 left-2">
                      <Skeleton className="h-6 w-16 rounded-md" />
                    </div>
                  </div>

                  {/* Room Content */}
                  <div className="p-4">
                    {/* Header with Room Number and Occupancy */}
                    <div className="flex items-center justify-between mb-2">
                      <Skeleton className="h-5 w-24" /> {/* Room Number */}
                      <Skeleton className="h-6 w-12 rounded-full" /> {/* Occupancy Badge */}
                    </div>

                    {/* Occupants List */}
                    <div className="space-y-2 mt-3">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-3/4" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Skeleton */}
            <div className="flex justify-center items-center py-4 border-t mt-4 gap-1">
              <Skeleton className="h-8 w-16 rounded-md" /> {/* Prev */}
              <Skeleton className="h-4 w-24" /> {/* Page info */}
              <Skeleton className="h-8 w-16 rounded-md" /> {/* Next */}
            </div>
          </div>
        </div>

        {/* ================= UNALLOCATED GUESTS SIDEBAR ================= */}
        <div 
          className="w-80 bg-white border-l border-gray-200 p-6 flex flex-col"
          style={{ height: "calc(100vh - 3rem)", maxHeight: "calc(100vh - 3rem)" }}
        >
          {/* Sidebar Header */}
          <div className="flex items-center justify-between mb-4 flex-shrink-0">
            <Skeleton className="h-6 w-48" /> {/* "Unallocated Guests" title */}
          </div>

          {/* Search and Filters */}
          <div className="space-y-3 mb-4 flex-shrink-0">
            {/* Search Input */}
            <div className="relative">
              <Skeleton className="h-10 w-full rounded-lg" />
            </div>

            {/* Filter Dropdowns */}
            <div className="flex space-x-2">
              <Skeleton className="h-10 flex-1 rounded-lg" /> {/* RSVP Filter */}
              <Skeleton className="h-10 flex-1 rounded-lg" /> {/* Side Filter */}
            </div>
          </div>

          {/* Scrollable Guests List */}
          <div className="flex-1 overflow-y-auto space-y-2 pr-2 min-h-0">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 rounded-xl border border-gray-200 bg-gray-50"
              >
                <div className="flex-1">
                  <Skeleton className="h-4 w-32 mb-2" /> {/* Guest Name */}
                  <Skeleton className="h-3 w-24" /> {/* RSVP • Side */}
                </div>
                <Skeleton className="h-3 w-12" /> {/* "Drag →" text */}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile View */}
      <div className="block md:hidden min-h-screen flex flex-col" style={{ marginLeft: "0" }}>
        {/* Main Content */}
        <div className="w-full pb-96 flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 bg-white border-b flex-shrink-0">
            <Skeleton className="h-6 w-48" /> {/* Title */}
            <Skeleton className="h-9 w-40 rounded-xl" /> {/* Resort Selector */}
          </div>

          {/* Rooms Grid */}
          <div className="flex-1 overflow-y-auto px-4 pt-4 pb-2">
            <div className="grid grid-cols-1 gap-4">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="relative bg-white rounded-xl border border-gray-200 overflow-hidden"
                >
                  {/* Room Image Skeleton */}
                  <div className="aspect-video relative">
                    <Skeleton className="w-full h-full rounded-t-xl" />
                    {/* Room Type Badge */}
                    <div className="absolute top-2 left-2">
                      <Skeleton className="h-6 w-16 rounded-md" />
                    </div>
                  </div>

                  {/* Room Content */}
                  <div className="p-3">
                    {/* Header with Room Number and Occupancy */}
                    <div className="flex items-center justify-between mb-2">
                      <Skeleton className="h-5 w-24" /> {/* Room Number */}
                      <Skeleton className="h-6 w-12 rounded-full" /> {/* Occupancy Badge */}
                    </div>

                    {/* Occupants List */}
                    <div className="space-y-2 mt-3">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-3/4" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Skeleton */}
            <div className="flex justify-center items-center py-4 border-t mt-4 gap-1">
              <Skeleton className="h-8 w-16 rounded-md" /> {/* Prev */}
              <Skeleton className="h-4 w-24" /> {/* Page info */}
              <Skeleton className="h-8 w-16 rounded-md" /> {/* Next */}
            </div>
          </div>
        </div>

        {/* Mobile Sidebar - Fixed at Bottom */}
        <div 
          className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 flex flex-col"
          style={{ maxHeight: '384px', height: '384px' }}
        >
          {/* Sidebar Header */}
          <div className="flex items-center justify-between mb-4 flex-shrink-0">
            <Skeleton className="h-5 w-48" /> {/* "Unallocated Guests" title */}
          </div>

          {/* Search and Filters */}
          <div className="space-y-3 mb-4 flex-shrink-0">
            {/* Search Input */}
            <div className="relative">
              <Skeleton className="h-9 w-full rounded-lg" />
            </div>

            {/* Filter Dropdowns */}
            <div className="flex space-x-2">
              <Skeleton className="h-9 flex-1 rounded-lg" /> {/* RSVP Filter */}
              <Skeleton className="h-9 flex-1 rounded-lg" /> {/* Side Filter */}
            </div>
          </div>

          {/* Scrollable Guests List */}
          <div className="flex-1 overflow-y-auto space-y-2 pr-2 min-h-0">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 rounded-xl border border-gray-200 bg-gray-50"
              >
                <div className="flex-1">
                  <Skeleton className="h-3.5 w-32 mb-2" /> {/* Guest Name */}
                  <Skeleton className="h-2.5 w-24" /> {/* RSVP • Side */}
                </div>
                <Skeleton className="h-2.5 w-12" /> {/* "Tap →" text */}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

