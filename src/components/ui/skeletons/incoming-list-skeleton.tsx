import { Skeleton } from "@/components/ui/skeleton";

const TransportCardSkeleton = () => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col h-full">

    {/* Card Header */}
    <div className="p-5 border-b border-gray-100">
      <div className="flex justify-between items-start mb-2">
        <Skeleton className="h-6 w-36" />
        <Skeleton className="h-5 w-16 rounded" />
      </div>
      <div className="flex items-center gap-2 mt-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-4 w-20" />
      </div>
    </div>

    {/* Card Body - Passengers */}
    <div className="p-5 flex-grow">
      <Skeleton className="h-3 w-28 mb-3" />
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Skeleton className="w-6 h-6 rounded-full shrink-0" />
          <Skeleton className="h-4 w-32" />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="w-6 h-6 rounded-full shrink-0" />
          <Skeleton className="h-4 w-40" />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="w-6 h-6 rounded-full shrink-0" />
          <Skeleton className="h-4 w-28" />
        </div>
      </div>
    </div>

    {/* Card Footer - Buttons */}
    <div className="p-4 bg-gray-50 border-t border-gray-100 rounded-b-xl grid grid-cols-2 gap-3">
      <Skeleton className="h-9 w-full rounded-lg" />
      <Skeleton className="h-9 w-full rounded-lg" />
    </div>

  </div>
);

export function IncomingListSkeleton() {
  return (
    <div className="min-h-screen bg-[#F4F6F8]">

      {/* ================== DESKTOP ================== */}
      <div
        className="hidden md:block"
        style={{ marginLeft: "var(--drawer-width, 240px)", padding: "32px" }}
      >
        <div className="max-w-5xl mx-auto">

          {/* Page Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Incoming Arrivals</h1>
              <p className="text-gray-500 text-sm mt-1">Manage all airport/station pickups</p>
            </div>
            {/* Static button - always present */}
            <div className="bg-blue-600 opacity-60 text-white px-5 py-2 rounded-lg font-medium cursor-not-allowed select-none">
              + Create New
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <TransportCardSkeleton />
            <TransportCardSkeleton />
            <TransportCardSkeleton />
            <TransportCardSkeleton />
            <TransportCardSkeleton />
            <TransportCardSkeleton />
          </div>

        </div>
      </div>

      {/* ================== MOBILE ================== */}
      <div className="block md:hidden" style={{ padding: "16px" }}>
        <div className="max-w-5xl mx-auto">

          {/* Page Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Incoming Arrivals</h1>
              <p className="text-gray-500 text-sm mt-1">Manage all airport/station pickups</p>
            </div>
            <div className="bg-blue-600 opacity-60 text-white px-5 py-2 rounded-lg font-medium cursor-not-allowed select-none">
              + Create New
            </div>
          </div>

          {/* Cards - single column on mobile */}
          <div className="grid grid-cols-1 gap-6">
            <TransportCardSkeleton />
            <TransportCardSkeleton />
            <TransportCardSkeleton />
          </div>

        </div>
      </div>

    </div>
  );
}