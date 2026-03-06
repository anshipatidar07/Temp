import { Skeleton } from "@/components/ui/skeleton";

// Reusable skeleton for a single transport card row item
const TransportItemSkeleton = () => (
  <div className="px-4 py-2">
    <Skeleton className="h-3 w-2/3 mb-2" />
    <Skeleton className="h-3 w-1/2" />
  </div>
);

// Skeleton for a single TransportCard
const TransportCardSkeleton = ({ colorClass }: { colorClass: string }) => (
  <div className="bg-white rounded-xl shadow-md border border-gray-100 h-[320px] flex flex-col">
    {/* Card Header - static color bar, dynamic count */}
    <div className={`${colorClass} px-5 py-3 flex justify-between items-center`}>
      <div className="flex items-center gap-2">
        {/* Title text is static structure, count is dynamic */}
        <Skeleton className="h-4 w-48 bg-white/30" />
      </div>
      {/* Static "View All" button shape */}
      <div className="text-xs text-white bg-white/20 px-3 py-1 rounded opacity-60 cursor-not-allowed select-none">
        View All
      </div>
    </div>

    {/* Card Body - dynamic rows */}
    <div className="flex-1 divide-y overflow-hidden">
      <TransportItemSkeleton />
      <TransportItemSkeleton />
      <TransportItemSkeleton />
    </div>
  </div>
);

export function TransportDashboardSkeleton() {
  return (
    <div className="min-h-screen bg-[#F4F6F8]">

      {/* ================== DESKTOP SKELETON ================== */}
      <div
        className="hidden md:block"
        style={{ marginLeft: "var(--drawer-width, 240px)", padding: "32px" }}
      >
        <div className="max-w-7xl mx-auto">

          {/* Static Title */}
          <h1 className="text-3xl font-bold text-gray-800 mb-8">
            Transport Dashboard
          </h1>

          {/* 2x2 Grid of Transport Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <TransportCardSkeleton colorClass="bg-blue-600" />
            <TransportCardSkeleton colorClass="bg-blue-600" />
            <TransportCardSkeleton colorClass="bg-green-600" />
            <TransportCardSkeleton colorClass="bg-purple-600" />
          </div>

        </div>
      </div>

      {/* ================== MOBILE SKELETON ================== */}
      <div className="block md:hidden" style={{ padding: "16px" }}>
        <div className="max-w-7xl mx-auto">

          {/* Static Title */}
          <h1 className="text-3xl font-bold text-gray-800 mb-8">
            Transport Dashboard
          </h1>

          {/* Stacked Cards on Mobile */}
          <div className="grid grid-cols-1 gap-8">
            <TransportCardSkeleton colorClass="bg-blue-600" />
            <TransportCardSkeleton colorClass="bg-blue-600" />
            <TransportCardSkeleton colorClass="bg-green-600" />
            <TransportCardSkeleton colorClass="bg-purple-600" />
          </div>

        </div>
      </div>

    </div>
  );
}