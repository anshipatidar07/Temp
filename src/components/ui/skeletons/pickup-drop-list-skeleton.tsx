import { Skeleton } from "@/components/ui/skeleton";

const PickupDropCardSkeleton = () => (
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

    {/* Card Body */}
    <div className="p-5 flex-grow">

      {/* Vehicle Details */}
      <Skeleton className="h-3 w-28 mb-3" />
      <div className="space-y-2 mb-4">
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-4 w-36" />
      </div>

      {/* Passengers */}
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

    {/* Card Footer */}
    <div className="p-4 bg-gray-50 border-t border-gray-100 rounded-b-xl grid grid-cols-2 gap-3">
      <Skeleton className="h-9 w-full rounded-lg" />
      <Skeleton className="h-9 w-full rounded-lg" />
    </div>

  </div>
);

export function PickupDropListSkeleton() {
  return (
    <div className="min-h-screen bg-[#F4F6F8]">

      {/* ================== DESKTOP ================== */}
      <div
        className="hidden md:block"
        style={{ marginLeft: "var(--drawer-width, 240px)", padding: "32px" }}
      >
        <div className="max-w-6xl mx-auto">

          {/* Page Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <Skeleton className="h-9 w-52 mb-2" />
              <Skeleton className="h-4 w-64" />
            </div>
            {/* Static Create button */}
            <div className="bg-pink-500 opacity-60 text-white px-5 py-2 rounded-lg font-medium cursor-not-allowed select-none">
              + Create New
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <PickupDropCardSkeleton />
            <PickupDropCardSkeleton />
            <PickupDropCardSkeleton />
            <PickupDropCardSkeleton />
            <PickupDropCardSkeleton />
            <PickupDropCardSkeleton />
          </div>

        </div>
      </div>

      {/* ================== MOBILE ================== */}
      <div className="block md:hidden" style={{ padding: "16px" }}>
        <div className="max-w-6xl mx-auto">

          {/* Page Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <Skeleton className="h-8 w-44 mb-2" />
              <Skeleton className="h-4 w-56" />
            </div>
            <div className="bg-pink-500 opacity-60 text-white px-5 py-2 rounded-lg font-medium cursor-not-allowed select-none">
              + Create New
            </div>
          </div>

          {/* Cards - single column on mobile */}
          <div className="grid grid-cols-1 gap-6">
            <PickupDropCardSkeleton />
            <PickupDropCardSkeleton />
            <PickupDropCardSkeleton />
          </div>

        </div>
      </div>

    </div>
  );
}