import { Skeleton } from "@/components/ui/skeleton";
import {
  Settings,
  Plus,
  Car,
  Eye,
  Bell,
  Send,
  FileText,
  BedDouble,
  CalendarCheck,
  SquareMousePointer,
  BadgePlus,
} from "lucide-react";
import { People } from "@mui/icons-material"; // Assuming you have this set up

// We replicate the static list here so it paints immediately
const quickActionButtons = [
  { icon: BadgePlus, label: "Create new event" },
  { icon: SquareMousePointer, label: "Event Selection" },
  { icon: CalendarCheck, label: "Sub Events Schedule" },
  { icon: People, label: "Manage Guests" }, // Note: People is MUI, others Lucide
  { icon: Car, label: "Arrange Transportation" },
  { icon: BedDouble, label: "Resorts" },
  { icon: FileText, label: "Reports" },
  { icon: Send, label: "Send Invitation" },
];

export function DashboardSkeleton() {
  return (
    <div>
      {/* ================== DESKTOP SKELETON ================== */}
      <div
        className="hidden md:block p-6 bg-gray-50 min-h-svh"
        style={{ marginLeft: "var(--drawer-width, 240px)" }}
      >
        {/* Header - STATIC */}
        <div className="flex justify-between items-center mb-8">
          <div>
            {/* Static Title */}
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Dashboard</h1>
            {/* Dynamic Date - Keep Skeleton */}
            <Skeleton className="h-4 w-64" />
          </div>
          
          {/* Static Buttons (Disabled state) */}
          <div className="flex items-center gap-3">
            <button disabled className="bg-pink-500 opacity-70 text-white px-6 py-2 rounded-full flex items-center gap-2 cursor-not-allowed">
              <Plus size={16} /> Add Guest
            </button>
            <button disabled className="border border-gray-300 text-gray-600 px-6 py-2 rounded-full bg-gray-50 opacity-70 cursor-not-allowed">
              Allocate Room
            </button>
            <button disabled className="p-2 text-gray-400 cursor-not-allowed">
              <Settings size={20} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-3">
            
            {/* Key Metrics - STATIC FRAME / DYNAMIC NUMBERS */}
            <h2 className="text-xl font-bold text-gray-800 mb-4">Key Metrics</h2>
            <div className="grid grid-cols-3 gap-4 mb-8">
              {/* Card 1 */}
              <div className="bg-white rounded-lg shadow-sm p-6 text-center">
                <p className="text-gray-500 text-sm mb-2">Total Guests</p>
                <div className="flex justify-center">
                   <Skeleton className="h-10 w-16" />
                </div>
              </div>
              {/* Card 2 */}
              <div className="bg-white rounded-lg shadow-sm p-6 text-center">
                <p className="text-gray-500 text-sm mb-2">Rooms Allocated</p>
                <div className="flex justify-center">
                   <Skeleton className="h-10 w-16" />
                </div>
              </div>
              {/* Card 3 */}
              <div className="bg-white rounded-lg shadow-sm p-6 text-center">
                <p className="text-gray-500 text-sm mb-2">Transport</p>
                <div className="flex justify-center">
                   <Skeleton className="h-10 w-16" />
                </div>
              </div>
            </div>

            {/* Quick Actions - FULLY STATIC */}
            {/* We render the actual icons because they don't change based on API data */}
            <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-4 gap-4">
              {quickActionButtons.map((action, i) => (
                <div
                  key={i}
                  className="bg-white rounded-lg shadow-sm p-6 text-center border border-gray-100 opacity-60 cursor-not-allowed"
                >
                  <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center mx-auto mb-3">
                    <action.icon className="text-white" size={24} />
                  </div>
                  <p className="text-gray-800 font-medium text-sm">{action.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column (Pending Tasks) */}
          {/* We don't know if tasks exist yet, so we keep this as Skeletons */}
          <div className="lg:col-span-1">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Pending Tasks</h2>
            <div className="bg-white rounded-lg shadow-sm p-4 h-[300px] border border-gray-100">
               <div className="mb-6 p-3 border rounded-lg">
                  <div className="flex items-start">
                      <Skeleton className="w-8 h-8 rounded-full mr-3" />
                      <div className="space-y-2 flex-1">
                         <Skeleton className="h-4 w-3/4" />
                         <Skeleton className="h-3 w-1/2" />
                      </div>
                  </div>
               </div>
               <div className="mb-6 p-3 border rounded-lg">
                  <div className="flex items-start">
                      <Skeleton className="w-8 h-8 rounded-full mr-3" />
                      <div className="space-y-2 flex-1">
                         <Skeleton className="h-4 w-3/4" />
                         <Skeleton className="h-3 w-1/2" />
                      </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================== MOBILE SKELETON ================== */}
      <div className="block md:hidden max-w-md mx-auto bg-white min-h-screen">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <div>
            {/* Event Name is dynamic, so we keep a skeleton here */}
            <Skeleton className="h-6 w-32 mb-2" />
            <Skeleton className="h-3 w-24" />
          </div>
          <Settings className="text-gray-300 w-6 h-6" />
        </div>

        {/* Buttons - STATIC */}
        <div className="flex gap-3 p-4">
          <button disabled className="flex-1 bg-pink-500 opacity-70 text-white py-3 px-4 rounded-lg font-medium">
            Add Guest
          </button>
          <button disabled className="flex-1 border border-gray-200 bg-gray-50 text-gray-400 py-3 px-4 rounded-lg font-medium">
            Add Room
          </button>
        </div>

        {/* Metrics - STATIC LABELS / DYNAMIC NUMBERS */}
        <div className="p-4">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Key Metrics</h2>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Total Guests</p>
              <Skeleton className="h-8 w-12" />
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Rooms Allocated</p>
              <Skeleton className="h-8 w-12" />
            </div>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Transport Arranged</p>
            <Skeleton className="h-8 w-12" />
          </div>
        </div>

        {/* Pending Tasks - SKELETON (Dynamic) */}
        <div className="p-4">
           <h2 className="text-lg font-semibold text-gray-900 mb-4">Pending Tasks</h2>
           <div className="flex gap-4 overflow-hidden">
              <Skeleton className="h-24 w-[250px] rounded-lg flex-shrink-0" />
              <Skeleton className="h-24 w-[250px] rounded-lg flex-shrink-0" />
           </div>
        </div>

        {/* Quick Actions Mobile - STATIC */}
        <div className="p-4">
           <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
           <div className="grid grid-cols-2 gap-3">
             {quickActionButtons.map((action, i) => (
                <div key={i} className="flex flex-col items-center p-4 bg-gray-50 rounded-lg opacity-60">
                   <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center mb-2">
                     <action.icon className="text-white" size={20} />
                   </div>
                   <span className="text-sm font-medium text-gray-900 text-center">
                     {action.label}
                   </span>
                </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
}