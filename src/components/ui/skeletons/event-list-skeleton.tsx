import { Skeleton } from "@/components/ui/skeleton";
// import { Button } from "@/components/your-button-path"; <--- Swap this in if you have one

export function EventListSkeleton() {
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header - STATIC */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            My Events
          </h1>
          
          {/* STATIC BUTTON 
              matches the previous skeleton size (h-10 w-40) 
              Disabled so users don't click while loading. 
          */}
          <button 
            disabled
            className="h-10 w-40 rounded-lg bg-pink-500 opacity-70 text-white font-medium flex items-center justify-center opacity-70 cursor-not-allowed"
          >
            Add New Event
          </button>
        </div>

        {/* Search Bar - STATIC */}
        {/* Matches previous skeleton size (h-12) */}
        <div className="mb-8">
          <input 
            type="text"
            disabled
            placeholder="Search events..."
            className="w-full h-12 rounded-lg border border-gray-200 px-4 bg-gray-50 text-gray-400 cursor-not-allowed"
          />
        </div>

        {/* Events Grid - SKELETON (Dynamic Data) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow-md p-4 h-full border border-gray-100"
            >
              <div className="flex items-center gap-4 h-full">
                {/* Image Skeleton */}
                <Skeleton className="w-20 h-20 rounded-lg flex-shrink-0" />

                {/* Text Skeletons */}
                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex justify-between items-start">
                    <Skeleton className="h-5 w-3/4" />
                    <Skeleton className="h-2 w-2 rounded-full" />
                  </div>
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}