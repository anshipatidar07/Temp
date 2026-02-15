import { Skeleton } from "@/components/ui/skeleton";

export function CreateGuestSkeleton() {
  return (
    <div 
      className="bg-gray-50 min-h-screen p-4" 
      style={{ marginLeft: "var(--drawer-width, 240px)" }}
    >
      {/* Mobile Margin Reset */}
      <style jsx global>{`
        @media (max-width: 768px) {
          div[style*="margin-left"] { margin-left: 0 !important; }
        }
      `}</style>

      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
        
        {/* Title Header */}
        <div className="flex items-center gap-3 mb-6">
          <Skeleton className="h-8 w-48" /> {/* "Add New Guest" */}
        </div>

        {/* Form Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* 1. Group Head Name */}
          <div>
            <Skeleton className="h-4 w-32 mb-1" /> {/* Label */}
            <Skeleton className="h-10 w-full rounded-md" /> {/* Input */}
          </div>

          {/* 2. First Name */}
          <div>
            <Skeleton className="h-4 w-24 mb-1" />
            <Skeleton className="h-10 w-full rounded-md" />
          </div>

          {/* 3. Last Name */}
          <div>
            <Skeleton className="h-4 w-24 mb-1" />
            <Skeleton className="h-10 w-full rounded-md" />
          </div>

          {/* Placeholder to keep grid aligned if needed, or next field */}
          <div className="hidden md:block" /> 

          {/* 4. Phone Number (Split Input Imitation) */}
          <div>
            <Skeleton className="h-4 w-32 mb-1" /> {/* Label */}
            <div className="flex gap-1">
              <Skeleton className="h-10 w-[100px] rounded-md" /> {/* Country Code */}
              <Skeleton className="h-10 w-full rounded-md" />    {/* Phone Num */}
            </div>
          </div>

          {/* 5. WhatsApp Number (Split Input Imitation) */}
          <div>
            <Skeleton className="h-4 w-36 mb-1" />
            <div className="flex gap-1">
              <Skeleton className="h-10 w-[100px] rounded-md" />
              <Skeleton className="h-10 w-full rounded-md" />
            </div>
          </div>

          {/* 6. Gender */}
          <div>
            <Skeleton className="h-4 w-16 mb-1" />
            <Skeleton className="h-10 w-full rounded-md" />
          </div>

          {/* 7. Side */}
          <div>
            <Skeleton className="h-4 w-16 mb-1" />
            <Skeleton className="h-10 w-full rounded-md" />
          </div>

          {/* 8. Number of Kids */}
          <div>
            <Skeleton className="h-4 w-32 mb-1" />
            <Skeleton className="h-10 w-full rounded-md" />
          </div>

          {/* 9. RSVP Status */}
          <div>
            <Skeleton className="h-4 w-20 mb-1" />
            <Skeleton className="h-10 w-full rounded-md" />
          </div>

          {/* 10. Guest Category */}
          <div>
            <Skeleton className="h-4 w-32 mb-1" />
            <Skeleton className="h-10 w-full rounded-md" />
          </div>

          {/* 11. Accommodation */}
          <div>
            <Skeleton className="h-4 w-40 mb-1" />
            <Skeleton className="h-10 w-full rounded-md" />
          </div>

          {/* 12. Checkbox Row (Spanning 2 columns if needed) */}
          <div className="col-span-1 md:col-span-2 mt-2 flex items-center gap-2">
            <Skeleton className="h-5 w-5 rounded" /> {/* Checkbox */}
            <Skeleton className="h-4 w-32" />        {/* Label */}
          </div>

          {/* 13. Submit Button */}
          <div className="col-span-1 md:col-span-2 mt-4">
            <Skeleton className="h-10 w-full rounded-md bg-gray-200" />
          </div>

        </div>
      </div>
    </div>
  );
}