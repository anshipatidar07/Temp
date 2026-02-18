// // "use client";
// // import React from "react";
// // import {
// //   ChevronLeft,
// //   CheckCircle,
// //   AlertCircle,
// //   Users
// // } from "lucide-react";

// // // Define interfaces outside the component
// // interface GuestData {
// //   familyHeadName: string;
// //   firstName: string;
// //   lastName: string;
// //   gender: string;
// //   side: string;
// //   phoneNumber: string;
// //   whatsappNumber: string;
// //   isFamilyHead: string;
// //   numberOfKids: number;
// //   rsvpStatus: string;
// //   guestCategory: string;
// //   accommodationStatus: string;
// // }

// // interface ValidationError {
// //   type: "error" | "warning";
// //   title: string;
// //   message: string;
// //   field?: string;
// //   count?: number;
// // }

// // interface ValidationStepProps {
// //   validationErrors: ValidationError[];
// //   data: Partial<GuestData>[] | null;
// //   loading: boolean;
// //   onConfirm: () => void;
// //   onBack: () => void;
// // }

// // const ValidationStep: React.FC<ValidationStepProps> = ({
// //   validationErrors,
// //   data,
// //   loading,
// //   onConfirm,
// //   onBack
// // }) => {
// //   const hasErrors = validationErrors.some((error) => error.type === "error");
// //   console.log("Errors present are: ",hasErrors);
// //   const hasWarnings = validationErrors.some((error) => error.type === "warning");
// //   const errorCount = validationErrors.filter((e) => e.type === "error").length;
// //   const warningCount = validationErrors.filter((e) => e.type === "warning").length;

// //   console.log("has errors: ",hasErrors," is loading: ",loading," array something: ", !Array.isArray(data));
// //   console.log("Data value:", data);
// // console.log("Data typeof:", typeof data);
// // console.log("Is array:", Array.isArray(data));

// //   return (
// //     <div className="p-8">
// //       <div className="flex items-center justify-between mb-6">
// //         <h2 className="text-2xl font-semibold text-gray-900">Validation Results</h2>
// //         <button
// //           onClick={onBack}
// //           className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
// //         >
// //           <ChevronLeft className="h-4 w-4" />
// //           Back
// //         </button>
// //       </div>

// //       {/* Validation Summary */}
// //       <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
// //         <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
// //           <div className="flex items-center gap-2">
// //             <Users className="h-5 w-5 text-blue-600" />
// //             <span className="font-medium text-blue-900">Total Records</span>
// //           </div>
// //           <p className="text-2xl font-bold text-blue-700 mt-1">{data?.length || 0}</p>
// //         </div>

// //         <div
// //           className={`border rounded-lg p-4 ${
// //             hasErrors ? "bg-red-50 border-red-200" : "bg-green-50 border-green-200"
// //           }`}
// //         >
// //           <div className="flex items-center gap-2">
// //             <AlertCircle
// //               className={`h-5 w-5 ${
// //                 hasErrors ? "text-red-600" : "text-green-600"
// //               }`}
// //             />
// //             <span
// //               className={`font-medium ${
// //                 hasErrors ? "text-red-900" : "text-green-900"
// //               }`}
// //             >
// //               Errors
// //             </span>
// //           </div>
// //           <p
// //             className={`text-2xl font-bold mt-1 ${
// //               hasErrors ? "text-red-700" : "text-green-700"
// //             }`}
// //           >
// //             {errorCount}
// //           </p>
// //         </div>

// //         <div
// //           className={`border rounded-lg p-4 ${
// //             hasWarnings
// //               ? "bg-yellow-50 border-yellow-200"
// //               : "bg-green-50 border-green-200"
// //           }`}
// //         >
// //           <div className="flex items-center gap-2">
// //             <AlertCircle
// //               className={`h-5 w-5 ${
// //                 hasWarnings ? "text-yellow-600" : "text-green-600"
// //               }`}
// //             />
// //             <span
// //               className={`font-medium ${
// //                 hasWarnings ? "text-yellow-900" : "text-green-900"
// //               }`}
// //             >
// //               Warnings
// //             </span>
// //           </div>
// //           <p
// //             className={`text-2xl font-bold mt-1 ${
// //               hasWarnings ? "text-yellow-700" : "text-green-700"
// //             }`}
// //           >
// //             {warningCount}
// //           </p>
// //         </div>
// //       </div>

// //       {/* Error and Warning Details */}
// //       {validationErrors.length > 0 && (
// //         <div className="mb-6">
// //           <h3 className="text-lg font-medium text-gray-900 mb-4">
// //             Validation Issues
// //           </h3>

// //           {/* Errors Section */}
// //           {hasErrors && (
// //             <div className="mb-6">
// //               <h4 className="text-md font-medium text-red-900 mb-3 flex items-center gap-2">
// //                 <AlertCircle className="h-4 w-4" />
// //                 Errors ({errorCount}) - Must be fixed to proceed
// //               </h4>
// //               <div className="space-y-3">
// //                 {validationErrors
// //                   .filter((error) => error.type === "error")
// //                   .map((error, index) => (
// //                     <div
// //                       key={index}
// //                       className="bg-red-50 border border-red-200 rounded-lg p-4"
// //                     >
// //                       <div className="flex items-start gap-3">
// //                         <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
// //                         <div className="flex-1">
// //                           <h5 className="font-medium text-red-900">
// //                             {error.title}
// //                           </h5>
// //                           <p className="text-sm text-red-700 mt-1">
// //                             {error.message}
// //                           </p>
// //                           {error.count && (
// //                             <p className="text-xs text-red-600 mt-1">
// //                               Affected rows: {error.count}
                              
// //                             </p>
// //                           )}
// //                         </div>
// //                       </div>
// //                     </div>
// //                   ))}
// //               </div>
// //             </div>
// //           )}

// //           {/* Warnings Section */}
// //           {hasWarnings && (
// //             <div className="mb-6">
// //               <h4 className="text-md font-medium text-yellow-900 mb-3 flex items-center gap-2">
// //                 <AlertCircle className="h-4 w-4" />
// //                 Warnings ({warningCount}) - Default values will be applied
// //               </h4>
// //               <div className="space-y-3">
// //                 {validationErrors
// //                   .filter((error) => error.type === "warning")
// //                   .map((error, index) => (
// //                     <div
// //                       key={index}
// //                       className="bg-yellow-50 border border-yellow-200 rounded-lg p-4"
// //                     >
// //                       <div className="flex items-start gap-3">
// //                         <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
// //                         <div className="flex-1">
// //                           <h5 className="font-medium text-yellow-900">
// //                             {error.title}
// //                           </h5>
// //                           <p className="text-sm text-yellow-700 mt-1">
// //                             {error.message}
// //                           </p>
// //                           {error.count && (
// //                             <p className="text-xs text-yellow-600 mt-1">
// //                               Affected rows: {error.count}
// //                             </p>
// //                           )}
// //                         </div>
// //                       </div>
// //                     </div>
// //                   ))}
// //               </div>
// //             </div>
// //           )}
// //         </div>
// //       )}

// //       {/* Success Message */}
// //       {!hasErrors && !hasWarnings && (
// //         <div className="mb-6">
// //           <div className="bg-green-50 border border-green-200 rounded-lg p-4">
// //             <div className="flex items-center gap-3">
// //               <CheckCircle className="h-5 w-5 text-green-600" />
// //               <div>
// //                 <h4 className="font-medium text-green-900">
// //                   All validations passed!
// //                 </h4>
// //                 <p className="text-sm text-green-700 mt-1">
// //                   Your data is ready for import.
// //                 </p>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       )}

// //       {/* Action Buttons */}
// //       <div className="flex justify-between">
// //         <button
// //           onClick={onBack}
// //           className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
// //         >
// //           Back to Upload
// //         </button>
        
// //         <button
// //           onClick={onConfirm}
// //           disabled={hasErrors || loading || !Array.isArray(data) || data.length === 0}
// //           className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
// //         >
// //           {loading ? (
// //             <>
// //               <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
// //               Processing...
// //             </>
// //           ) : (
// //             "Proceed to Review"
// //           )}
// //         </button>
// //       </div>
// //     </div>
// //   );
// // };

// // export default ValidationStep;
// "use client";
// import React from "react";
// import {
//   ChevronLeft,
//   CheckCircle,
//   AlertCircle,
//   Users
// } from "lucide-react";

// interface GuestData {
//   familyHeadName: string;
//   firstName: string;
//   lastName: string;
//   gender: string;
//   side: string;
//   phoneNumber: string;
//   whatsappNumber: string;
//   isFamilyHead: string;
//   numberOfKids: number;
//   rsvpStatus: string;
//   guestCategory: string;
//   accommodationStatus: string;
// }

// // ✅ 1. Updated Interface to include 'rows'
// interface ValidationError {
//   type: "error" | "warning";
//   title: string;
//   message: string;
//   field?: string;
//   count?: number;
//   rows?: number[]; // Added this property
// }

// interface ValidationStepProps {
//   validationErrors: ValidationError[];
//   data: Partial<GuestData>[] | null;
//   loading: boolean;
//   onConfirm: () => void;
//   onBack: () => void;
// }

// const ValidationStep: React.FC<ValidationStepProps> = ({
//   validationErrors,
//   data,
//   loading,
//   onConfirm,
//   onBack
// }) => {
//   const hasErrors = validationErrors.some((error) => error.type === "error");
//   const hasWarnings = validationErrors.some((error) => error.type === "warning");
//   const errorCount = validationErrors.filter((e) => e.type === "error").length;
//   const warningCount = validationErrors.filter((e) => e.type === "warning").length;

//   // Helper to format rows so it doesn't clutter UI if there are 1000 errors
//   const formatRows = (rows?: number[]) => {
//     if (!rows || rows.length === 0) return null;
//     if (rows.length <= 20) return rows.join(", ");
//     return `${rows.slice(0, 20).join(", ")} ...and ${rows.length - 20} more`;
//   };

//   return (
//     <div className="p-8">
//       <div className="flex items-center justify-between mb-6">
//         <h2 className="text-2xl font-semibold text-gray-900">Validation Results</h2>
//         <button
//           onClick={onBack}
//           className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
//         >
//           <ChevronLeft className="h-4 w-4" />
//           Back
//         </button>
//       </div>

//       {/* Validation Summary Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
//         <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
//           <div className="flex items-center gap-2">
//             <Users className="h-5 w-5 text-blue-600" />
//             <span className="font-medium text-blue-900">Total Records</span>
//           </div>
//           <p className="text-2xl font-bold text-blue-700 mt-1">{data?.length || 0}</p>
//         </div>

//         <div className={`border rounded-lg p-4 ${hasErrors ? "bg-red-50 border-red-200" : "bg-green-50 border-green-200"}`}>
//           <div className="flex items-center gap-2">
//             <AlertCircle className={`h-5 w-5 ${hasErrors ? "text-red-600" : "text-green-600"}`} />
//             <span className={`font-medium ${hasErrors ? "text-red-900" : "text-green-900"}`}>Errors</span>
//           </div>
//           <p className={`text-2xl font-bold mt-1 ${hasErrors ? "text-red-700" : "text-green-700"}`}>{errorCount}</p>
//         </div>

//         <div className={`border rounded-lg p-4 ${hasWarnings ? "bg-yellow-50 border-yellow-200" : "bg-green-50 border-green-200"}`}>
//           <div className="flex items-center gap-2">
//             <AlertCircle className={`h-5 w-5 ${hasWarnings ? "text-yellow-600" : "text-green-600"}`} />
//             <span className={`font-medium ${hasWarnings ? "text-yellow-900" : "text-green-900"}`}>Warnings</span>
//           </div>
//           <p className={`text-2xl font-bold mt-1 ${hasWarnings ? "text-yellow-700" : "text-green-700"}`}>{warningCount}</p>
//         </div>
//       </div>

//       {/* Error and Warning Details */}
//       {validationErrors.length > 0 && (
//         <div className="mb-6">
//           <h3 className="text-lg font-medium text-gray-900 mb-4">Validation Issues</h3>

//           {/* Errors Section */}
//           {hasErrors && (
//             <div className="mb-6">
//               <h4 className="text-md font-medium text-red-900 mb-3 flex items-center gap-2">
//                 <AlertCircle className="h-4 w-4" />
//                 Errors ({errorCount}) - Must be fixed to proceed
//               </h4>
//               <div className="space-y-3">
//                 {validationErrors
//                   .filter((error) => error.type === "error")
//                   .map((error, index) => (
//                     <div key={index} className="bg-red-50 border border-red-200 rounded-lg p-4">
//                       <div className="flex items-start gap-3">
//                         <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
//                         <div className="flex-1">
//                           <h5 className="font-medium text-red-900">{error.title}</h5>
//                           <p className="text-sm text-red-700 mt-1">{error.message}</p>
                          
//                           {/* ✅ 2. Updated Error Row Display */}
//                           {error.count && (
//                             <div className="mt-2 bg-red-100/50 p-2 rounded text-xs text-red-800">
//                               <span className="font-bold">Affected Rows ({error.count}): </span>
//                               <span className="font-mono text-red-700">
//                                 {formatRows(error.rows)}
//                               </span>
//                             </div>
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//               </div>
//             </div>
//           )}

//           {/* Warnings Section */}
//           {hasWarnings && (
//             <div className="mb-6">
//               <h4 className="text-md font-medium text-yellow-900 mb-3 flex items-center gap-2">
//                 <AlertCircle className="h-4 w-4" />
//                 Warnings ({warningCount}) - Default values will be applied
//               </h4>
//               <div className="space-y-3">
//                 {validationErrors
//                   .filter((error) => error.type === "warning")
//                   .map((error, index) => (
//                     <div key={index} className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
//                       <div className="flex items-start gap-3">
//                         <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
//                         <div className="flex-1">
//                           <h5 className="font-medium text-yellow-900">{error.title}</h5>
//                           <p className="text-sm text-yellow-700 mt-1">{error.message}</p>
                          
//                           {/* ✅ 3. Updated Warning Row Display */}
//                           {error.count && (
//                             <div className="mt-2 bg-yellow-100/50 p-2 rounded text-xs text-yellow-800">
//                               <span className="font-bold">Affected Rows ({error.count}): </span>
//                               <span className="font-mono text-yellow-700">
//                                 {formatRows(error.rows)}
//                               </span>
//                             </div>
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//               </div>
//             </div>
//           )}
//         </div>
//       )}

//       {/* Success Message */}
//       {!hasErrors && !hasWarnings && (
//         <div className="mb-6">
//           <div className="bg-green-50 border border-green-200 rounded-lg p-4">
//             <div className="flex items-center gap-3">
//               <CheckCircle className="h-5 w-5 text-green-600" />
//               <div>
//                 <h4 className="font-medium text-green-900">All validations passed!</h4>
//                 <p className="text-sm text-green-700 mt-1">Your data is ready for import.</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Action Buttons */}
//       <div className="flex justify-between">
//         <button
//           onClick={onBack}
//           className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
//         >
//           Back to Upload
//         </button>
        
//         <button
//           onClick={onConfirm}
//           disabled={hasErrors || loading || !Array.isArray(data) || data.length === 0}
//           className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
//         >
//           {loading ? (
//             <>
//               <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
//               Processing...
//             </>
//           ) : (
//             "Proceed to Review"
//           )}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default ValidationStep;
"use client";
import React, { useState } from "react";
import {
  ChevronLeft,
  CheckCircle,
  AlertCircle,
  Users
} from "lucide-react";

// Assuming CustomSnackbar is in the same folder or update the path
import CustomSnackbar from "./CustomSnackbar"; 

interface GuestData {
  familyHeadName: string;
  firstName: string;
  lastName: string;
  gender: string;
  side: string;
  phoneNumber: string;
  whatsappNumber: string;
  isFamilyHead: string;
  numberOfKids: number;
  rsvpStatus: string;
  guestCategory: string;
  accommodationStatus: string;
}

interface ValidationError {
  type: "error" | "warning";
  title: string;
  message: string;
  field?: string;
  count?: number;
  rows?: number[];
}

interface ValidationStepProps {
  validationErrors: ValidationError[];
  data: Partial<GuestData>[] | null;
  loading: boolean;
  onConfirm: () => void;
  onBack: () => void;
}

const ValidationStep: React.FC<ValidationStepProps> = ({
  validationErrors,
  data,
  loading,
  onConfirm,
  onBack
}) => {
  const hasErrors = validationErrors.some((error) => error.type === "error");
  const hasWarnings = validationErrors.some((error) => error.type === "warning");
  const errorCount = validationErrors.filter((e) => e.type === "error").length;
  const warningCount = validationErrors.filter((e) => e.type === "warning").length;

  // Local state for Snackbar
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  // Helper to format rows
  const formatRows = (rows?: number[]) => {
    if (!rows || rows.length === 0) return null;
    if (rows.length <= 20) return rows.join(", ");
    return `${rows.slice(0, 20).join(", ")} ...and ${rows.length - 20} more`;
  };

  // Handler for the Confirm button
  const handleConfirmClick = () => {
    // 1. Show the "Hold on" message
    setSnackbarOpen(true);
    
    // 2. Trigger the actual upload function
    onConfirm();
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-gray-900">Validation Results</h2>
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </button>
      </div>

      {/* Validation Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-600" />
            <span className="font-medium text-blue-900">Total Records</span>
          </div>
          <p className="text-2xl font-bold text-blue-700 mt-1">{data?.length || 0}</p>
        </div>

        <div className={`border rounded-lg p-4 ${hasErrors ? "bg-red-50 border-red-200" : "bg-green-50 border-green-200"}`}>
          <div className="flex items-center gap-2">
            <AlertCircle className={`h-5 w-5 ${hasErrors ? "text-red-600" : "text-green-600"}`} />
            <span className={`font-medium ${hasErrors ? "text-red-900" : "text-green-900"}`}>Errors</span>
          </div>
          <p className={`text-2xl font-bold mt-1 ${hasErrors ? "text-red-700" : "text-green-700"}`}>{errorCount}</p>
        </div>

        <div className={`border rounded-lg p-4 ${hasWarnings ? "bg-yellow-50 border-yellow-200" : "bg-green-50 border-green-200"}`}>
          <div className="flex items-center gap-2">
            <AlertCircle className={`h-5 w-5 ${hasWarnings ? "text-yellow-600" : "text-green-600"}`} />
            <span className={`font-medium ${hasWarnings ? "text-yellow-900" : "text-green-900"}`}>Warnings</span>
          </div>
          <p className={`text-2xl font-bold mt-1 ${hasWarnings ? "text-yellow-700" : "text-green-700"}`}>{warningCount}</p>
        </div>
      </div>

      {/* Error and Warning Details */}
      {validationErrors.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Validation Issues</h3>

          {/* Errors Section */}
          {hasErrors && (
            <div className="mb-6">
              <h4 className="text-md font-medium text-red-900 mb-3 flex items-center gap-2">
                <AlertCircle className="h-4 w-4" />
                Errors ({errorCount}) - Must be fixed to proceed
              </h4>
              <div className="space-y-3">
                {validationErrors
                  .filter((error) => error.type === "error")
                  .map((error, index) => (
                    <div key={index} className="bg-red-50 border border-red-200 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
                        <div className="flex-1">
                          <h5 className="font-medium text-red-900">{error.title}</h5>
                          <p className="text-sm text-red-700 mt-1">{error.message}</p>
                          {error.count && (
                            <div className="mt-2 bg-red-100/50 p-2 rounded text-xs text-red-800">
                              <span className="font-bold">Affected Rows ({error.count}): </span>
                              <span className="font-mono text-red-700">
                                {formatRows(error.rows)}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* Warnings Section */}
          {hasWarnings && (
            <div className="mb-6">
              <h4 className="text-md font-medium text-yellow-900 mb-3 flex items-center gap-2">
                <AlertCircle className="h-4 w-4" />
                Warnings ({warningCount}) - Default values will be applied
              </h4>
              <div className="space-y-3">
                {validationErrors
                  .filter((error) => error.type === "warning")
                  .map((error, index) => (
                    <div key={index} className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                        <div className="flex-1">
                          <h5 className="font-medium text-yellow-900">{error.title}</h5>
                          <p className="text-sm text-yellow-700 mt-1">{error.message}</p>
                          {error.count && (
                            <div className="mt-2 bg-yellow-100/50 p-2 rounded text-xs text-yellow-800">
                              <span className="font-bold">Affected Rows ({error.count}): </span>
                              <span className="font-mono text-yellow-700">
                                {formatRows(error.rows)}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Success Message */}
      {!hasErrors && !hasWarnings && (
        <div className="mb-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div>
                <h4 className="font-medium text-green-900">All validations passed!</h4>
                <p className="text-sm text-green-700 mt-1">Your data is ready for import.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
        >
          Back
        </button>
        
        <button
          // Updated to use the new handleConfirmClick
          onClick={handleConfirmClick}
          disabled={hasErrors || loading || !Array.isArray(data) || data.length === 0}
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              Processing...
            </>
          ) : (
            "Confirm Upload"
          )}
        </button>
      </div>

      {/* Integrated Snackbar */}
      <CustomSnackbar
        open={loading} 
        autoHideDuration={null} 
        severity="info"
        message="Bulk upload in progress. Please hold on..." 
        // Even if you don't want it to close, you must pass a function 
        // because the prop is required in your Interface.
        onClose={() => setSnackbarOpen(false)} 
      />
    </div>
  );
};

export default ValidationStep;