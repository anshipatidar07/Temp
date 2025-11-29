import { Skeleton } from "@/components/ui/skeleton";

export function ScheduleEventsSkeleton() {
  return (
    <div className="min-h-screen bg-gray-50 flex justify-start lg:justify-center items-start p-4 sm:p-6 md:p-8 lg:pl-[calc(var(--drawer-width,0px)+1rem)]">
      {/* STATIC CONTAINER: 
         We render the white box and the actual header text immediately 
         because these do not depend on the API data.
      */}
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
        
        {/* Header Section (Static Text) */}
        <div className="flex flex-col gap-2 mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">
            Sub events Schedule
          </h2>
        </div>

        {/* Dynamic List Section (The Skeleton) */}
        <div className="max-h-[70vh] overflow-hidden pr-1 space-y-4">
          {/* We generate 3 fake cards to mimic the list */}
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="flex flex-col sm:flex-row gap-4 p-5 rounded-2xl border border-gray-100 bg-gray-50"
            >
              {/* Image Placeholder (Left) */}
              <Skeleton className="w-full sm:w-48 h-40 rounded-xl flex-shrink-0 bg-gray-200" />

              {/* Text Content Placeholder (Right) */}
              <div className="flex-1 flex flex-col gap-3">
                <div>
                  {/* Title Line */}
                  <div className="flex items-center gap-3 mb-2">
                    <Skeleton className="h-7 w-1/3 bg-gray-200" />
                  </div>
                  
                  {/* Date & Time Line */}
                  <Skeleton className="h-4 w-1/4 mb-2 bg-gray-200" />
                  
                  {/* Dress Code Line */}
                  <Skeleton className="h-4 w-1/5 bg-gray-200" />
                </div>

                {/* Notes Box Placeholder (Simulating the notes section) */}
                <div className="bg-white rounded-xl p-3 border border-gray-100 mt-auto">
                   <Skeleton className="h-3 w-16 mb-2 bg-gray-200" /> {/* "Notes" label */}
                   <Skeleton className="h-3 w-full bg-gray-200" /> {/* content line 1 */}
                   <Skeleton className="h-3 w-2/3 mt-1 bg-gray-200" /> {/* content line 2 */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}