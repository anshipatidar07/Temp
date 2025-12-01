import { Skeleton } from "@/components/ui/skeleton";

export function CreateEventSkeleton() {
  return (
    <div className="min-h-screen bg-white md:bg-transparent font-sans">
      
      {/* ================= DESKTOP VIEW ================= */}
      <div className="hidden md:block content-container py-8">
        <div className="max-w-4xl mx-auto">
          <div className="border border-gray-200 rounded-3xl shadow-sm bg-white p-8">
            
            {/* Header: Title + Close Icon */}
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-4">
                 {/* Back Button Placeholder */}
                 <Skeleton className="w-10 h-10 rounded-full" />
                 {/* Title */}
                 <Skeleton className="h-10 w-64" />
              </div>
              <Skeleton className="w-10 h-10 rounded-full" />
            </div>

            {/* Stepper (Circles and Lines) */}
            <div className="mb-8 px-4">
              <div className="flex items-center justify-center space-x-4">
                <div className="flex flex-col items-center gap-2">
                   <Skeleton className="w-4 h-4 rounded-full" />
                   <Skeleton className="h-3 w-12" />
                </div>
                <Skeleton className="h-[2px] w-24 bg-gray-200" /> {/* Line */}
                <div className="flex flex-col items-center gap-2">
                   <Skeleton className="w-4 h-4 rounded-full" />
                   <Skeleton className="h-3 w-12" />
                </div>
              </div>
            </div>

            {/* Form Content Area */}
            <div className="px-8 pt-2 pb-6 space-y-6">
               {/* Event Name */}
               <div>
                  <Skeleton className="h-4 w-32 mb-2" />
                  <Skeleton className="h-12 w-full rounded-lg" />
               </div>
               {/* Contact Person */}
               <div>
                  <Skeleton className="h-4 w-40 mb-2" />
                  <Skeleton className="h-12 w-full rounded-lg" />
               </div>
               {/* Phone Number (Split Input) */}
               <div>
                  <Skeleton className="h-4 w-32 mb-2" />
                  <div className="flex gap-2">
                     <Skeleton className="h-12 w-24 rounded-lg" /> {/* Country Code */}
                     <Skeleton className="h-12 flex-1 rounded-lg" /> {/* Number */}
                  </div>
               </div>
               {/* Checkbox */}
               <div className="flex items-center gap-2 mt-4">
                  <Skeleton className="w-5 h-5 rounded" />
                  <Skeleton className="h-4 w-48" />
               </div>
            </div>

            {/* Footer / Buttons */}
            <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-100 px-8">
               <Skeleton className="h-10 w-24 rounded-lg" /> {/* Back */}
               <Skeleton className="h-10 w-32 rounded-lg" /> {/* Next */}
            </div>

          </div>
        </div>
      </div>

      {/* ================= MOBILE VIEW ================= */}
      <div className="block md:hidden p-4">
        <div className="border border-gray-200 rounded-2xl p-4 bg-white">
           
           {/* Mobile Header */}
           <div className="flex justify-between items-center mb-6">
              <Skeleton className="w-8 h-8 rounded-full" />
              <Skeleton className="h-6 w-32" />
              <div className="w-8" /> {/* Spacer */}
           </div>

           {/* Mobile Form Inputs */}
           <div className="space-y-5">
              <div>
                  <Skeleton className="h-3 w-24 mb-2" />
                  <Skeleton className="h-10 w-full rounded-lg" />
              </div>
              <div>
                  <Skeleton className="h-3 w-32 mb-2" />
                  <Skeleton className="h-10 w-full rounded-lg" />
              </div>
              <div className="flex gap-2">
                  <Skeleton className="h-10 w-20 rounded-lg" />
                  <Skeleton className="h-10 flex-1 rounded-lg" />
              </div>
           </div>

           {/* Mobile Footer Button */}
           <div className="mt-8">
              <Skeleton className="h-10 w-full rounded-lg" />
           </div>
        </div>
      </div>

    </div>
  );
}