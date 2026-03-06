import { Skeleton } from "@/components/ui/skeleton";

const GuestCardSkeleton = () => (
  <div className="flex items-start p-4 rounded-xl border border-gray-100 bg-gray-50">
    <Skeleton className="w-10 h-10 rounded-full mr-4 shrink-0" />
    <div className="flex-1 space-y-2">
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-3 w-1/2" />
      <Skeleton className="h-3 w-1/3" />
    </div>
  </div>
);

export function PickupDropViewSkeleton() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* ================== DESKTOP ================== */}
      <div
        className="hidden md:block"
        style={{ marginLeft: "var(--drawer-width, 240px)", padding: "40px" }}
      >
        <div className="max-w-4xl mx-auto">

          {/* Navigation */}
          <div className="flex items-center justify-between mb-6">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-9 w-28 rounded-lg" />
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">

            {/* Header Banner */}
            <div className="bg-gradient-to-r from-pink-500 to-pink-600 px-8 py-6">
              <div className="flex md:items-center justify-between gap-4">
                <div className="space-y-2">
                  <Skeleton className="h-5 w-16 bg-white/30 rounded" />
                  <Skeleton className="h-8 w-48 bg-white/30 rounded" />
                  <Skeleton className="h-4 w-56 bg-white/30 rounded" />
                </div>
                <div className="text-right space-y-2">
                  <Skeleton className="h-5 w-20 bg-white/30 rounded ml-auto" />
                  <Skeleton className="h-4 w-36 bg-white/30 rounded ml-auto" />
                </div>
              </div>
            </div>

            {/* Driver & Linked Transport */}
            <div className="px-8 pt-6 pb-2 grid grid-cols-2 gap-4">

              {/* Driver Card */}
              <div className="bg-gray-50 rounded-xl border border-gray-100 p-4">
                <Skeleton className="h-3 w-24 mb-3" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-40" />
                  <Skeleton className="h-4 w-32" />
                </div>
              </div>

              {/* Linked Transport Card */}
              <div className="bg-gray-50 rounded-xl border border-gray-100 p-4">
                <Skeleton className="h-3 w-32 mb-3" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-36" />
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-4 w-28" />
                </div>
              </div>

            </div>

            {/* Passenger Section */}
            <div className="p-8">
              <div className="flex items-center justify-between mb-4">
                <Skeleton className="h-6 w-48" />
              </div>

              {/* Search */}
              <Skeleton className="h-10 w-full rounded-lg mb-4" />

              {/* Guest Cards */}
              <div className="grid grid-cols-2 gap-4">
                <GuestCardSkeleton />
                <GuestCardSkeleton />
                <GuestCardSkeleton />
                <GuestCardSkeleton />
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ================== MOBILE ================== */}
      <div className="block md:hidden" style={{ padding: "16px" }}>
        <div className="max-w-4xl mx-auto">

          {/* Navigation */}
          <div className="flex items-center justify-between mb-6">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-9 w-28 rounded-lg" />
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">

            {/* Header Banner */}
            <div className="bg-gradient-to-r from-pink-500 to-pink-600 px-6 py-5">
              <div className="space-y-2">
                <Skeleton className="h-5 w-16 bg-white/30 rounded" />
                <Skeleton className="h-7 w-40 bg-white/30 rounded" />
                <Skeleton className="h-4 w-48 bg-white/30 rounded" />
                <Skeleton className="h-4 w-32 bg-white/30 rounded" />
              </div>
            </div>

            {/* Driver & Linked Transport */}
            <div className="px-4 pt-4 pb-2 grid grid-cols-1 gap-4">
              <div className="bg-gray-50 rounded-xl border border-gray-100 p-4">
                <Skeleton className="h-3 w-24 mb-3" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-40" />
                  <Skeleton className="h-4 w-32" />
                </div>
              </div>
              <div className="bg-gray-50 rounded-xl border border-gray-100 p-4">
                <Skeleton className="h-3 w-32 mb-3" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-36" />
                  <Skeleton className="h-4 w-20" />
                </div>
              </div>
            </div>

            {/* Passenger Section */}
            <div className="p-4">
              <Skeleton className="h-6 w-48 mb-4" />
              <Skeleton className="h-10 w-full rounded-lg mb-4" />
              <div className="grid grid-cols-1 gap-4">
                <GuestCardSkeleton />
                <GuestCardSkeleton />
                <GuestCardSkeleton />
              </div>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}