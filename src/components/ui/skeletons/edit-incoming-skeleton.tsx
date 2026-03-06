// import { Skeleton } from "@/components/ui/skeleton";

// export function EditIncomingSkeleton() {
//   return (
//     <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
//       <div className="bg-white rounded-xl shadow-lg w-full max-w-lg border border-gray-100">

//         {/* Static Header */}
//         <div className="bg-blue-600 px-6 py-4">
//           <h1 className="text-xl font-bold text-white">✏️ Edit Incoming Arrival</h1>
//         </div>

//         <div className="p-6 space-y-5">

//           {/* Transport Method Select */}
//           <Skeleton className="h-10 w-full rounded-lg" />

//           {/* Point / Location Input */}
//           <Skeleton className="h-10 w-full rounded-lg" />

//           {/* Date + Time Grid */}
//           <div className="grid grid-cols-2 gap-4">
//             <Skeleton className="h-10 w-full rounded-lg" />
//             <Skeleton className="h-10 w-full rounded-lg" />
//           </div>

//           {/* Guest Selector */}
//           <div>
//             <Skeleton className="h-4 w-24 mb-2" />
//             <Skeleton className="h-10 w-full rounded-lg" />
//           </div>

//           {/* Action Buttons */}
//           <div className="pt-4 flex justify-end gap-3">
//             <Skeleton className="h-9 w-20 rounded-lg" />
//             <Skeleton className="h-9 w-36 rounded-lg" />
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }
import { Skeleton } from "@/components/ui/skeleton";

export function EditIncomingSkeleton() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-lg border border-gray-100">

        {/* Header - title skeletonized */}
        <div className="bg-blue-600 px-6 py-4">
          <Skeleton className="h-6 w-48 bg-white/30" />
        </div>

        <div className="p-6 space-y-5">

          {/* Transport Method Select */}
          <Skeleton className="h-10 w-full rounded-lg" />

          {/* Point / Location Input */}
          <Skeleton className="h-10 w-full rounded-lg" />

          {/* Date + Time Grid */}
          <div className="grid grid-cols-2 gap-4">
            <Skeleton className="h-10 w-full rounded-lg" />
            <Skeleton className="h-10 w-full rounded-lg" />
          </div>

          {/* Guest Selector */}
          <div>
            <Skeleton className="h-4 w-24 mb-2" />
            <Skeleton className="h-10 w-full rounded-lg" />
          </div>

          {/* Action Buttons */}
          <div className="pt-4 flex justify-end gap-3">
            <Skeleton className="h-9 w-20 rounded-lg" />
            <Skeleton className="h-9 w-36 rounded-lg" />
          </div>

        </div>
      </div>
    </div>
  );
}