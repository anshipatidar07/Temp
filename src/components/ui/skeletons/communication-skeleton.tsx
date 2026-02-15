import { Skeleton } from "@/components/ui/skeleton";

export function CommunicationSkeleton() {
  return (
    <div className="bg-gray-50 min-h-screen">
      
      {/* ================= DESKTOP & TABLET ================= */}
      <div
        className="hidden md:block p-6 lg:p-8"
        style={{ marginLeft: "var(--drawer-width, 240px)" }}
      >
        {/* Page Title */}
        <Skeleton className="h-10 w-64 mb-8" />

        {/* Main Card */}
        <div className="bg-white rounded-lg shadow-sm p-6 lg:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* ========== LEFT COLUMN (Recipients) ========== */}
            <div>
              <Skeleton className="h-6 w-32 mb-4" />
              <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="p-4 border border-gray-200 rounded-lg"
                  >
                    <Skeleton className="h-4 w-24 mb-2" />
                    <Skeleton className="h-3 w-20" />
                  </div>
                ))}
              </div>
            </div>

            {/* ========== RIGHT COLUMN (Message & Options) ========== */}
            <div className="space-y-6 flex flex-col">
              
              {/* Test Button */}
              <Skeleton className="h-10 w-full rounded-lg" />

              {/* Message Section */}
              <div>
                <Skeleton className="h-5 w-24 mb-2" />
                <Skeleton className="h-28 w-full rounded-md" />
                <Skeleton className="h-10 w-full mt-3 rounded-md" />
              </div>

              {/* Invitation Type */}
              <div>
                <Skeleton className="h-5 w-36 mb-3" />
                <div className="space-y-3">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-4 w-40" />
                </div>
              </div>

              {/* Send Option */}
              <div>
                <Skeleton className="h-5 w-20 mb-3" />
                <div className="space-y-3">
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-4 w-28" />
                </div>
              </div>

              {/* Channels */}
              <div>
                <Skeleton className="h-5 w-24 mb-3" />
                <div className="space-y-3">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-4 w-24" />
                </div>
              </div>

              {/* Send Button */}
              <div className="mt-auto">
                <Skeleton className="h-12 w-full rounded-lg" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= MOBILE VIEW ================= */}
      <div className="block md:hidden bg-white min-h-screen">
        
        {/* Mobile Header */}
        <div className="p-4 border-b border-gray-200">
          <Skeleton className="h-6 w-40" />
        </div>

        <div className="p-4 space-y-6">
          
          {/* Recipients */}
          <div>
            <Skeleton className="h-5 w-28 mb-3" />
            <div className="space-y-3">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="p-3 border border-gray-200 rounded-lg"
                >
                  <Skeleton className="h-4 w-20 mb-2" />
                  <Skeleton className="h-3 w-16" />
                </div>
              ))}
            </div>
          </div>

          {/* Message */}
          <div>
            <Skeleton className="h-5 w-24 mb-2" />
            <Skeleton className="h-24 w-full rounded-md" />
            <Skeleton className="h-10 w-full mt-3 rounded-md" />
          </div>

          {/* Invitation Type */}
          <div>
            <Skeleton className="h-5 w-32 mb-3" />
            <Skeleton className="h-4 w-28 mb-2" />
            <Skeleton className="h-4 w-36" />
          </div>

          {/* Send Option */}
          <div>
            <Skeleton className="h-5 w-20 mb-3" />
            <Skeleton className="h-4 w-24 mb-2" />
            <Skeleton className="h-4 w-24" />
          </div>

          {/* Channels */}
          <div>
            <Skeleton className="h-5 w-24 mb-3" />
            <Skeleton className="h-4 w-28 mb-2" />
            <Skeleton className="h-4 w-20" />
          </div>

          {/* Send Button */}
          <Skeleton className="h-12 w-full rounded-lg" />
        </div>
      </div>
    </div>
  );
}