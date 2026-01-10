import { Skeleton } from "@/components/ui/skeleton";

export function TransportDetailsSkeleton() {
  return (
    <div className="min-h-screen bg-gray-50 py-10 font-sans">
      {/* Match the max-w-[900px] container */}
      <div className="max-w-[900px] mx-auto px-4">
        
        {/* Main Card matched to MUI styling */}
        <div className="bg-white border border-[#e0e0e0] rounded-[16px] shadow-[0_8px_30px_rgba(0,0,0,0.05)] overflow-hidden relative">
          
          {/* Action Buttons Placeholders (Top Right) */}
          <div className="absolute top-6 right-6 flex items-center space-x-2">
            <Skeleton className="w-8 h-8 rounded-md" /> {/* Edit Icon */}
            <Skeleton className="w-8 h-8 rounded-md" /> {/* Delete Icon */}
          </div>

          {/* Header Section: Icon + Title/Subtitle */}
          <div className="p-8 pb-2">
            <div className="flex items-center gap-4">
              {/* Transport Mode Icon Box */}
              <Skeleton className="w-16 h-16 rounded-2xl" />
              
              <div className="space-y-2">
                {/* Title */}
                <Skeleton className="h-8 w-48 md:w-64" />
                {/* Subtitle (Mode and ID) */}
                <div className="flex items-center gap-3">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-4 w-24" />
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              
              {/* Left Column: Date, Time, Route */}
              <div className="space-y-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center space-x-4">
                    <Skeleton className="w-12 h-12 rounded-xl" /> {/* Icon Box */}
                    <div className="space-y-2">
                      <Skeleton className="h-3 w-16" /> {/* Label */}
                      <Skeleton className="h-5 w-32 md:w-40" /> {/* Value */}
                    </div>
                  </div>
                ))}
              </div>

              {/* Right Column: Guests Count */}
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <Skeleton className="w-12 h-12 rounded-xl" />
                  <div className="space-y-2">
                    <Skeleton className="h-3 w-16" />
                    <Skeleton className="h-8 w-24" />
                  </div>
                </div>
              </div>
            </div>

            {/* Notes Section Placeholder */}
            <div className="mt-8 pt-8 border-t border-gray-100">
              <Skeleton className="h-4 w-24 mb-3" /> {/* "Notes" Title */}
              <Skeleton className="h-24 w-full rounded-xl" /> {/* Note Box */}
            </div>

            {/* Passenger List Grid Placeholder */}
            <div className="mt-8">
              <Skeleton className="h-4 w-32 mb-4" /> {/* "Passenger List" Title */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Skeleton key={i} className="h-10 w-full rounded-lg" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}