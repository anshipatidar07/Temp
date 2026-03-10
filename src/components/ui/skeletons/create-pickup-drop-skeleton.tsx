import { Skeleton } from "@/components/ui/skeleton";

export function CreatePickupDropSkeleton() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* ================== DESKTOP ================== */}
      <div
        className="hidden md:block"
        style={{ marginLeft: "var(--drawer-width, 240px)", padding: "32px" }}
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100">

            {/* Header */}
            <div className="px-6 py-4 border-b border-gray-100">
              <Skeleton className="h-7 w-52 mb-2" />
              <Skeleton className="h-4 w-40" />
            </div>

            {/* Form - 2 column grid */}
            <div className="p-6 grid grid-cols-2 gap-6">

              {/* LEFT SIDE */}
              <div className="space-y-4">

                {/* Direction buttons */}
                <div>
                  <Skeleton className="h-4 w-20 mb-2" />
                  <div className="flex gap-2">
                    <Skeleton className="h-9 w-24 rounded-lg" />
                    <Skeleton className="h-9 w-24 rounded-lg" />
                  </div>
                </div>

                {/* Pickup/Drop Point */}
                <div>
                  <Skeleton className="h-4 w-24 mb-2" />
                  <Skeleton className="h-9 w-full rounded-lg" />
                </div>

                {/* Date + Time */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Skeleton className="h-4 w-12 mb-2" />
                    <Skeleton className="h-9 w-full rounded-lg" />
                  </div>
                  <div>
                    <Skeleton className="h-4 w-12 mb-2" />
                    <Skeleton className="h-9 w-full rounded-lg" />
                  </div>
                </div>

                {/* Vehicle Number + Type */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Skeleton className="h-4 w-28 mb-2" />
                    <Skeleton className="h-9 w-full rounded-lg" />
                  </div>
                  <div>
                    <Skeleton className="h-4 w-24 mb-2" />
                    <Skeleton className="h-9 w-full rounded-lg" />
                  </div>
                </div>

                {/* Capacity Type + Capacity */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Skeleton className="h-4 w-28 mb-2" />
                    <Skeleton className="h-9 w-full rounded-lg" />
                  </div>
                  <div>
                    <Skeleton className="h-4 w-20 mb-2" />
                    <Skeleton className="h-9 w-full rounded-lg" />
                  </div>
                </div>

                {/* Driver Name + Phone */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Skeleton className="h-4 w-24 mb-2" />
                    <Skeleton className="h-9 w-full rounded-lg" />
                  </div>
                  <div>
                    <Skeleton className="h-4 w-24 mb-2" />
                    <Skeleton className="h-9 w-full rounded-lg" />
                  </div>
                </div>

                {/* Link to Arrival/Departure */}
                <div>
                  <Skeleton className="h-4 w-48 mb-2" />
                  <Skeleton className="h-9 w-full rounded-lg" />
                </div>

              </div>

              {/* RIGHT SIDE — Guest Panel */}
              <div>
                <Skeleton className="h-4 w-56 mb-2" />

                {/* Search */}
                <Skeleton className="h-9 w-full rounded-lg mb-3" />

                {/* Grouped Guest List */}
                <div className="space-y-3 border border-gray-100 rounded-lg p-2 bg-gray-50 h-[460px]">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-white rounded-lg border border-gray-200 p-3">
                      <Skeleton className="h-4 w-3/4 mb-3" />
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Skeleton className="h-3 w-3 rounded-sm" />
                          <Skeleton className="h-3 w-40" />
                        </div>
                        <div className="flex items-center gap-2">
                          <Skeleton className="h-3 w-3 rounded-sm" />
                          <Skeleton className="h-3 w-32" />
                        </div>
                        <div className="flex items-center gap-2">
                          <Skeleton className="h-3 w-3 rounded-sm" />
                          <Skeleton className="h-3 w-36" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-3 pt-2 mt-3">
                  <Skeleton className="h-9 w-20 rounded-lg" />
                  <Skeleton className="h-9 w-36 rounded-lg" />
                </div>

              </div>

            </div>
          </div>
        </div>
      </div>

      {/* ================== MOBILE ================== */}
      <div className="block md:hidden" style={{ padding: "16px" }}>
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100">

          {/* Header */}
          <div className="px-6 py-4 border-b border-gray-100">
            <Skeleton className="h-7 w-52 mb-2" />
            <Skeleton className="h-4 w-40" />
          </div>

          <div className="p-4 space-y-4">

            {/* Direction buttons */}
            <div>
              <Skeleton className="h-4 w-20 mb-2" />
              <div className="flex gap-2">
                <Skeleton className="h-9 w-24 rounded-lg" />
                <Skeleton className="h-9 w-24 rounded-lg" />
              </div>
            </div>

            {/* Point */}
            <div>
              <Skeleton className="h-4 w-24 mb-2" />
              <Skeleton className="h-9 w-full rounded-lg" />
            </div>

            {/* Date + Time */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Skeleton className="h-4 w-12 mb-2" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </div>
              <div>
                <Skeleton className="h-4 w-12 mb-2" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </div>
            </div>

            {/* Vehicle */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Skeleton className="h-4 w-28 mb-2" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </div>
              <div>
                <Skeleton className="h-4 w-24 mb-2" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </div>
            </div>

            {/* Driver */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Skeleton className="h-4 w-24 mb-2" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </div>
              <div>
                <Skeleton className="h-4 w-24 mb-2" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </div>
            </div>

            {/* Guest Panel */}
            <div>
              <Skeleton className="h-4 w-56 mb-2" />
              <Skeleton className="h-9 w-full rounded-lg mb-3" />
              <div className="space-y-3 border border-gray-100 rounded-lg p-2 bg-gray-50">
                {[1, 2].map((i) => (
                  <div key={i} className="bg-white rounded-lg border border-gray-200 p-3">
                    <Skeleton className="h-4 w-3/4 mb-3" />
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Skeleton className="h-3 w-3 rounded-sm" />
                        <Skeleton className="h-3 w-40" />
                      </div>
                      <div className="flex items-center gap-2">
                        <Skeleton className="h-3 w-3 rounded-sm" />
                        <Skeleton className="h-3 w-32" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-2">
              <Skeleton className="h-9 w-20 rounded-lg" />
              <Skeleton className="h-9 w-36 rounded-lg" />
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}