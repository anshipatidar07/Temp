import { Skeleton } from "@/components/ui/skeleton";

export function EditTransportSkeleton() {
  return (
    <div className="min-h-screen bg-gray-50 py-10 font-sans">
      {/* Container - matching maxWidth="md" (approx 900px) */}
      <div className="max-w-[900px] mx-auto px-4">
        
        {/* Main Card */}
        <div className="bg-white border border-[#e0e0e0] rounded-[16px] shadow-[0_8px_30px_rgba(0,0,0,0.05)] overflow-hidden">
          
          <div className="p-8">
            {/* Header: "Edit Transport Details" */}
            <Skeleton className="h-8 w-64 mb-8 rounded-md" />

            {/* Form Field: Title (Read only in real form, but shown here) */}
            <div className="mb-6 space-y-2">
              <Skeleton className="h-4 w-12" /> {/* Label */}
              <Skeleton className="h-14 w-full rounded-md" /> {/* Input */}
            </div>

            {/* Form Field: Members (Autocomplete) */}
            <div className="mb-6 space-y-2">
              <Skeleton className="h-4 w-20" /> {/* Label */}
              <Skeleton className="h-14 w-full rounded-md" /> {/* Input */}
            </div>

            {/* Form Field: Mode of Transport (Select) */}
            <div className="mb-6 space-y-2">
              <Skeleton className="h-4 w-32" /> {/* Label */}
              <Skeleton className="h-14 w-full rounded-md" /> {/* Select Input */}
            </div>

            {/* Form Field: Transport Name */}
            <div className="mb-6 space-y-2">
              <Skeleton className="h-4 w-36" /> {/* Label */}
              <Skeleton className="h-14 w-full rounded-md" /> {/* Input */}
            </div>

            {/* Form Field: Date */}
            <div className="mb-6 space-y-2">
              <Skeleton className="h-4 w-16" /> {/* Label */}
              <Skeleton className="h-14 w-full rounded-md" /> {/* Date Picker */}
            </div>

            {/* Form Field: Departure & Arrival Times (Side by Side) */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              {/* Departure */}
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-24" /> {/* Label */}
                <Skeleton className="h-14 w-full rounded-md" /> {/* Time Picker */}
              </div>
              {/* Arrival */}
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-20" /> {/* Label */}
                <Skeleton className="h-14 w-full rounded-md" /> {/* Time Picker */}
              </div>
            </div>

            {/* Form Field: Notes (Multiline) */}
            <div className="mb-8 space-y-2">
              <Skeleton className="h-4 w-16" /> {/* Label */}
              <Skeleton className="h-32 w-full rounded-md" /> {/* Text Area */}
            </div>

            {/* Action Buttons (Right Aligned) */}
            <div className="flex justify-end gap-3 mt-4 pt-4 border-t border-gray-100">
              <Skeleton className="h-10 w-24 rounded-md" /> {/* Discard Button */}
              <Skeleton className="h-10 w-36 rounded-md" /> {/* Save Button */}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}