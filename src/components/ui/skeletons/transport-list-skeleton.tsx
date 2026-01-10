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
    <div className="min-h-screen bg-gray-50">
      
      {/* ================= MOBILE SKELETON (Visible < 640px) ================= */}
      <div className="block sm:hidden px-4 pb-28">
        {/* Mobile Header */}
        <div className="py-4 flex justify-center">
          <Skeleton className="h-7 w-40" />
        </div>

        {/* Mobile Actions */}
        <div className="space-y-3 mb-6">
          <Skeleton className="h-12 w-full rounded-xl" />
          <Skeleton className="h-12 w-full rounded-xl" />
        </div>

        {/* Mobile Search/Filter */}
        <div className="space-y-3 mb-6">
          <Skeleton className="h-12 w-full rounded-xl" />
          <Skeleton className="h-12 w-full rounded-xl" />
        </div>

        {/* Mobile Stats Grid (2x2) */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-xl p-3 flex items-center justify-between">
              <div className="space-y-2">
                <Skeleton className="h-3 w-12" />
                <Skeleton className="h-6 w-8" />
              </div>
              <Skeleton className="h-9 w-9 rounded-lg" />
            </div>
          ))}
        </div>

        {/* Mobile Group Cards */}
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl border border-gray-200 p-4 flex justify-between items-center">
              <div className="space-y-2">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-3 w-24" />
              </div>
              <Skeleton className="h-5 w-5 rounded" />
            </div>
          ))}
        </div>
      </div>


      {/* ================= DESKTOP SKELETON (Visible > 640px) ================= */}
      <div className="hidden sm:block transition-all duration-300 ml-0 lg:ml-[240px]">
        {/* Desktop Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <Skeleton className="h-8 w-48" />
            <div className="flex gap-4">
              <Skeleton className="h-12 w-40 rounded-lg" />
              <Skeleton className="h-12 w-40 rounded-lg" />
            </div>
          </div>

          {/* Desktop Search/Filter */}
          <div className="mt-8 flex gap-4">
            <Skeleton className="h-12 flex-1 rounded-lg" />
            <Skeleton className="h-12 w-44 rounded-lg" />
          </div>
        </div>

        {/* Desktop Stats (1x4) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white p-6 rounded-xl border border-gray-200 flex items-center justify-between">
              <div className="space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-7 w-12" />
              </div>
              <Skeleton className="h-12 w-12 rounded-lg" />
            </div>
          ))}
        </div>

        {/* Desktop Detailed Cards */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  {/* Title & Badges */}
                  <div className="flex items-center gap-3 mb-6">
                    <Skeleton className="h-6 w-48" />
                    <Skeleton className="h-5 w-20 rounded-full" />
                  </div>
                  
                  {/* Info Columns */}
                  <div className="grid grid-cols-4 gap-6">
                    {[...Array(4)].map((_, j) => (
                      <div key={j} className="flex items-center gap-3">
                        <Skeleton className="h-10 w-10 rounded-lg" />
                        <div className="space-y-2">
                          <Skeleton className="h-3 w-12" />
                          <Skeleton className="h-4 w-20" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <Skeleton className="h-8 w-8 rounded-lg ml-4" />
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}