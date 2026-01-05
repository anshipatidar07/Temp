import { Skeleton } from "@/components/ui/skeleton";

export function EventDetailsSkeleton() {
  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-5xl mx-auto bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">

        {/* ================= HEADER ================= */}
        <div className="p-6 border-b border-gray-200 flex justify-between items-center bg-gray-50/50">
          <Skeleton className="h-8 w-64" /> {/* Event Name */}
          <Skeleton className="h-10 w-36 rounded-lg" /> {/* Edit Button */}
        </div>

        <div className="p-6 space-y-8">

          {/* ================= CONTACT INFO ================= */}
          <section className="border rounded-lg p-6 bg-white">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-6">
              Contact Information
            </h3>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Contact Person */}
              <div>
                <p className="text-sm text-gray-500 mb-2">Contact Person</p>
                <Skeleton className="h-6 w-48" />
              </div>

              {/* Phone Number */}
              <div>
                <p className="text-sm text-gray-500 mb-2">Phone Number</p>
                <Skeleton className="h-6 w-56" />
              </div>
            </div>
          </section>

          {/* ================= SCHEDULE ================= */}
          <section className="border rounded-lg p-6 bg-white">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-6">
              Schedule & Timing
            </h3>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Start Date */}
              <div>
                <p className="text-sm text-gray-500 mb-2">Start Date</p>
                <Skeleton className="h-6 w-32" />
              </div>

              {/* End Date */}
              <div>
                <p className="text-sm text-gray-500 mb-2">End Date</p>
                <Skeleton className="h-6 w-32" />
              </div>

              {/* Duration */}
              <div>
                <p className="text-sm text-gray-500 mb-2">Duration</p>
                <Skeleton className="h-7 w-28 rounded-md" />
              </div>
            </div>

            {/* Time Section */}
            <div className="grid md:grid-cols-2 gap-8 mt-8 border-t pt-8">
              <div>
                <p className="text-sm text-gray-500 mb-2">Check-in Time</p>
                <Skeleton className="h-6 w-24" />
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-2">Check-out Time</p>
                <Skeleton className="h-6 w-24" />
              </div>
            </div>
          </section>

          {/* ================= DESCRIPTION ================= */}
          <section className="border rounded-lg p-6 bg-white">
            <div className="flex items-center gap-2 mb-4">
              <h3 className="font-bold text-gray-800">Event Description</h3>
            </div>

            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
