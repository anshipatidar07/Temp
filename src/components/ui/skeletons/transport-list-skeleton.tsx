import { Skeleton } from "@/components/ui/skeleton";
import {
  Bus,
  MapPin,
  Clock,
  Users,
  ChevronRight,
  Search,
  Filter,
  Calendar,
} from "lucide-react";

export function TransportListSkeleton() {
  return (
    <div
      className="min-h-screen bg-gray-50 transition-all duration-300"
      style={{ marginLeft: "var(--drawer-width, 240px)" }}
    >
      {/* ================= HEADER (Static) ================= */}
      <div className="bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-8">
            {/* Action Buttons - Static but Disabled */}
            <div className="flex items-center gap-x-4">
              <button
                disabled
                className="bg-pink-500 opacity-70 cursor-not-allowed text-white px-6 py-3 rounded-lg font-medium flex items-center space-x-2"
              >
                <span>New Transport</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                disabled
                className="bg-pink-500 opacity-70 cursor-not-allowed text-white px-6 py-3 rounded-lg font-medium flex items-center space-x-2"
              >
                <span>Edit Bulk Transport</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Search and Filter - Static but Disabled */}
            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  disabled
                  placeholder="Search transports..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg bg-gray-50 cursor-not-allowed"
                />
              </div>
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <div className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg bg-white min-w-[160px] opacity-70 flex items-center">
                   <span className="text-gray-500">All Modes</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= SUMMARY STATS (Static Frame / Dynamic Numbers) ================= */}
      <div className="mt-0.5 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-3 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Card 1 */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Transport Groups</p>
              <Skeleton className="h-8 w-12 mt-1" />
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Bus className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Transports</p>
              <Skeleton className="h-8 w-12 mt-1" />
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <MapPin className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Drafts</p>
              <Skeleton className="h-8 w-12 mt-1" />
            </div>
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Members</p>
              <Skeleton className="h-8 w-12 mt-1" />
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* ================= CONTENT LIST (Skeletons) ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-4">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  
                  {/* Title Row */}
                  <div className="flex items-center gap-3 mb-4">
                    <Skeleton className="h-7 w-48 rounded-md" /> {/* Title */}
                    <Skeleton className="h-6 w-24 rounded-full" /> {/* Badge */}
                  </div>

                  {/* Grid Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                    
                    {/* Col 1: Transport Modes */}
                    <div className="flex items-center space-x-3">
                      <div className="flex space-x-1">
                        <Skeleton className="w-9 h-9 rounded-lg" />
                        <Skeleton className="w-9 h-9 rounded-lg" />
                      </div>
                      <div className="space-y-1">
                         <Skeleton className="h-3 w-20" />
                         <Skeleton className="h-4 w-24" />
                      </div>
                    </div>

                    {/* Col 2: Date Range */}
                    <div className="flex items-center space-x-3">
                      <div className="p-3 rounded-lg bg-gray-100">
                        <Calendar className="w-5 h-5 text-gray-300" />
                      </div>
                      <div className="space-y-1">
                         <Skeleton className="h-3 w-16" />
                         <Skeleton className="h-4 w-32" />
                      </div>
                    </div>

                    {/* Col 3: Total Transports */}
                    <div className="flex items-center space-x-3">
                      <div className="p-3 rounded-lg bg-gray-100">
                         <Bus className="w-5 h-5 text-gray-300" />
                      </div>
                      <div className="space-y-1">
                         <Skeleton className="h-3 w-24" />
                         <Skeleton className="h-4 w-8" />
                      </div>
                    </div>

                    {/* Col 4: Members */}
                    <div className="flex items-center space-x-3">
                      <div className="p-3 rounded-lg bg-gray-100">
                         <Users className="w-5 h-5 text-gray-300" />
                      </div>
                      <div className="space-y-1">
                         <Skeleton className="h-3 w-20" />
                         <div className="flex -space-x-1 pt-1">
                            <Skeleton className="w-6 h-6 rounded-full border-2 border-white" />
                            <Skeleton className="w-6 h-6 rounded-full border-2 border-white" />
                            <Skeleton className="w-6 h-6 rounded-full border-2 border-white" />
                         </div>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Right Action Chevron */}
                <div className="flex items-center space-x-2 ml-4">
                   <Skeleton className="w-8 h-8 rounded-lg" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}