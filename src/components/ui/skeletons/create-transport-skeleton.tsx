import { Skeleton } from "@/components/ui/skeleton";

export function CreateTransportSkeleton() {
  return (
    <div className="max-w-4xl mx-auto py-8 px-4 font-sans">
      {/* Main Card Shell */}
      <div className="border border-gray-200 rounded-xl bg-white shadow-sm overflow-hidden">
        
        {/* Card Header - STATIC TEXT VISIBLE */}
        <div className="p-6 pb-2">
          <h2 className="text-2xl font-semibold text-gray-900">
            New Transport
          </h2>
        </div>

        <div className="p-6 space-y-8">
          
          {/* Title Field */}
          <div>
            {/* STATIC LABEL */}
            <p className="text-sm text-gray-500 mb-1">Title</p>
            {/* DYNAMIC INPUT */}
            <Skeleton className="h-14 w-full rounded-md" /> 
          </div>

          {/* Members Field */}
          <div>
            {/* STATIC LABEL */}
            <p className="text-sm text-gray-500 mb-1">Members</p>
            {/* DYNAMIC INPUT */}
            <Skeleton className="h-14 w-full rounded-md" /> 
          </div>

          {/* Transport Requirement Block */}
          <div className="border border-gray-200 rounded-lg p-4 space-y-4 bg-gray-50/50">
            
            {/* Block Header - STATIC TEXT VISIBLE */}
            <div className="flex justify-between items-center mb-2">
              <h6 className="text-lg font-medium text-gray-900">
                Transport Requirement 1
              </h6>
              {/* Delete button placeholder */}
              <Skeleton className="h-9 w-24 rounded-md" /> 
            </div>

            {/* Mode of Transport (Select) */}
            <Skeleton className="h-14 w-full rounded-md" />

            {/* Pickup Point */}
            <Skeleton className="h-14 w-full rounded-md" />

            {/* Drop Point */}
            <Skeleton className="h-14 w-full rounded-md" />

            {/* Transport Name */}
            <Skeleton className="h-14 w-full rounded-md" />

            {/* Date Picker */}
            <Skeleton className="h-14 w-full rounded-md" />

            {/* Time Pickers (Split Row) */}
            <div className="flex gap-4">
              <div className="flex-1">
                <Skeleton className="h-14 w-full rounded-md" />
              </div>
              <div className="flex-1">
                <Skeleton className="h-14 w-full rounded-md" />
              </div>
            </div>

            {/* Notes (Multiline) */}
            <Skeleton className="h-24 w-full rounded-md" />
          </div>

          {/* "Add Another" Button Placeholder */}
          <div>
             {/* We use a skeleton here because the button is interactive, 
                 but you could also render a disabled gray button if you prefer */}
            <Skeleton className="h-10 w-72 rounded-md" />
          </div>

          {/* Create Action Button (Right Aligned) */}
          <div className="flex justify-end mt-8 pt-4 border-t border-gray-100">
             <Skeleton className="h-12 w-40 rounded-md bg-pink-200" /> {/* Slight pink tint to hint action */}
          </div>

        </div>
      </div>
    </div>
  );
}