<<<<<<< HEAD

=======
>>>>>>> 5463430b97a246d1bcb8f114f6953e4d1eb3e333
// "use client"
// import React, { useState } from 'react';
// import { useSelector } from 'react-redux';
// import { RootState } from '../../lib/store';
// import { useSession } from 'next-auth/react';
// import { useRouter } from 'next/navigation';
<<<<<<< HEAD
=======
// //reports page
>>>>>>> 5463430b97a246d1bcb8f114f6953e4d1eb3e333

// interface ReportState {
//   reportType: string;
//   transportationDetail: string;
<<<<<<< HEAD
=======
//   guestSideSelection: 'bride' | 'groom' | 'combined';
>>>>>>> 5463430b97a246d1bcb8f114f6953e4d1eb3e333
//   exportOptions: {
//     pdf: boolean;
//     excel: boolean;
//     printFriendly: boolean;
//     emailDelivery: boolean;
//   };

<<<<<<< HEAD
//    guestListColumns: {
=======
//   guestListColumns: {
>>>>>>> 5463430b97a246d1bcb8f114f6953e4d1eb3e333
//     rsvpStatus: boolean;
//     gender: boolean;
//     guestSide: boolean;
//     transports: boolean;
//   };
// }

// export default function ReportsPage() {
<<<<<<< HEAD
//   const [reportState, setReportState] = useState<ReportState>({
//     reportType: 'guestList',
//     transportationDetail: 'concise',
=======

//   const [reportState, setReportState] = useState<ReportState>({
//     reportType: 'guestList',
//     transportationDetail: 'concise',
//     guestSideSelection: 'combined',
>>>>>>> 5463430b97a246d1bcb8f114f6953e4d1eb3e333
//     exportOptions: {
//       pdf: true,
//       excel: false,
//       printFriendly: false,
//       emailDelivery: false
//     },
<<<<<<< HEAD
//       // Initialize new guest list column options
=======
//     // Initialize new guest list column options
>>>>>>> 5463430b97a246d1bcb8f114f6953e4d1eb3e333
//     guestListColumns: {
//       rsvpStatus: true,
//       gender: true,
//       guestSide: true,
//       transports: true,
//     },
//   });
//   const [isDownloading, setIsDownloading] = useState(false);
//   const [message, setMessage] = useState('');

//   const selectedEvent = useSelector((state: RootState) => state.event.selectedEvent);
//   const { data: session } = useSession();
//   const router = useRouter();

<<<<<<< HEAD
=======
//   // NEW: Handler for the Guest Side Selection (Bride/Groom/Combined)
>>>>>>> 5463430b97a246d1bcb8f114f6953e4d1eb3e333
//   const handleReportTypeChange = (value: string) => {
//     setReportState(prev => ({
//       ...prev,
//       reportType: value
//     }));
//   };

<<<<<<< HEAD
=======
//   const handleGuestSideChange = (value: 'bride' | 'groom' | 'combined') => {
//     setReportState(prev => ({
//       ...prev,
//       guestSideSelection: value
//     }));
//   };

>>>>>>> 5463430b97a246d1bcb8f114f6953e4d1eb3e333
//   const handleTransportationDetailChange = (value: string) => {
//     setReportState(prev => ({
//       ...prev,
//       transportationDetail: value
//     }));
//   };

//   const handleExportOptionChange = (option: keyof ReportState['exportOptions']) => (
//     checked: boolean
//   ) => {
//     setReportState(prev => ({
//       ...prev,
//       exportOptions: {
//         ...prev.exportOptions,
//         [option]: checked
//       }
//     }));
//   };

<<<<<<< HEAD
//    const handleGuestListColumnChange = (column: keyof ReportState['guestListColumns']) => (
=======
//   const handleGuestListColumnChange = (column: keyof ReportState['guestListColumns']) => (
>>>>>>> 5463430b97a246d1bcb8f114f6953e4d1eb3e333
//     checked: boolean
//   ) => {
//     setReportState(prev => ({
//       ...prev,
//       guestListColumns: {
//         ...prev.guestListColumns,
//         [column]: checked
//       }
//     }));
//   };

//   const getFileName = (reportType: string, exportOptions: ReportState['exportOptions']) => {
//     let baseName = reportType.replace(/([A-Z])/g, '-$1').toLowerCase();
<<<<<<< HEAD
=======
//     // Append side selection to filename if it's a guest list
//     if (reportType === 'guestList') {
//         baseName = `${baseName}-${reportState.guestSideSelection}`;
//     }
>>>>>>> 5463430b97a246d1bcb8f114f6953e4d1eb3e333
//     if (exportOptions.pdf) return `${baseName}_report.pdf`;
//     if (exportOptions.excel) return `${baseName}_report.xlsx`;
//     return `${baseName}_report.txt`; // Fallback for print-friendly or email if implemented as text
//   };

//   const handleGenerateReport = async () => {
//     setIsDownloading(true);
//     setMessage('');

//     if (!selectedEvent?.id) {
//       setMessage("Error: No event selected to generate report.");
//       setIsDownloading(false);
//       setTimeout(() => setMessage(''), 5000);
//       return;
//     }

//     if (!session?.accessToken) {
//       setMessage("Error: User not authenticated. Please log in.");
//       setIsDownloading(false);
//       setTimeout(() => setMessage(''), 5000);
//       return;
//     }

//     try {
<<<<<<< HEAD
//       const queryParams = new URLSearchParams({
//         eventId: selectedEvent.id,
//         accessToken: session.accessToken,
//         reportType: reportState.reportType,
//         transportationDetail: reportState.transportationDetail,
//         exportPdf: String(reportState.exportOptions.pdf),
//         exportExcel: String(reportState.exportOptions.excel),
//         exportPrintFriendly: String(reportState.exportOptions.printFriendly),
//         exportEmailDelivery: String(reportState.exportOptions.emailDelivery),
//         // Add new guest list column parameters
//         ...(reportState.reportType === 'guestList' && {
//           showRsvpStatus: String(reportState.guestListColumns.rsvpStatus),
//           showGender: String(reportState.guestListColumns.gender),
//           showGuestSide: String(reportState.guestListColumns.guestSide),
//           showTransports: String(reportState.guestListColumns.transports),
//            }),
//       }).toString();

//       const res = await fetch(`/api/report?${queryParams}`);

//       if (!res.ok) {
//         setMessage(`Error: Failed to generate report (${res.status} ${res.statusText}). Check server logs.`);
//         const errorText = await res.text();
//         console.error("API Error Response:", errorText);
//         return;
//       }

//       const blob = await res.blob();
//       const url = window.URL.createObjectURL(blob);
//       const a = document.createElement("a");

//       a.style.display = 'none';
//       a.href = url;
//       a.download = getFileName(reportState.reportType, reportState.exportOptions);

//       document.body.appendChild(a);
//       a.click();
//       document.body.removeChild(a);

//       window.URL.revokeObjectURL(url);
//       setMessage("Download successful!");

//     } catch (error) {
//       console.error("Download failed:", error);
//       setMessage("An unexpected error occurred during download.");
//     } finally {
//       setIsDownloading(false);
//       setTimeout(() => setMessage(''), 5000); 
=======
//       const { reportType, exportOptions, guestListColumns , guestSideSelection} = reportState;

//       // 1. DEFINE ENDPOINT MAPPING
//       // Map the frontend reportType to your new API routes
//       const apiEndpoints: Record<string, string> = {
//         guestList: '/api/reports/guest-list',
//         transportationSchedules: '/api/reports/transport',
//         roomAllocation: '/api/reports/room-allocation',
//       };

//       const currentEndpoint = apiEndpoints[reportType];

//       if (!currentEndpoint) {
//         throw new Error("Invalid report type selected");
//       }

//       // 2. CONSTRUCT PARAMETERS
//       // We don't need to send 'reportType' anymore because the URL handles that logic
//      const baseParams: any = {
//         eventId: selectedEvent.id,
//         accessToken: session.accessToken,
//         transportationDetail: reportState.transportationDetail,
//       };

//       // Add Guest List specific parameters
//       if (reportType === 'guestList') {
//         baseParams.showRsvpStatus = String(guestListColumns.rsvpStatus);
//         baseParams.showGender = String(guestListColumns.gender);
//         baseParams.showGuestSide = String(guestListColumns.guestSide);
//         baseParams.showTransports = String(guestListColumns.transports);
//         // NEW: Pass the side selection to the backend
//         baseParams.guestSideSelection = guestSideSelection;
//       }

//       // 3. DOWNLOAD FUNCTION
//       const downloadReport = async (exportPdf: boolean, exportExcel: boolean) => {
//         const currentParams = new URLSearchParams({
//           ...baseParams,
//           exportPdf: String(exportPdf),
//           exportExcel: String(exportExcel),
//         }).toString();

//         // Call the specific endpoint determined above
//         const res = await fetch(`${currentEndpoint}?${currentParams}`);

//         if (!res.ok) {
//           const errorText = await res.text();
//           throw new Error(`Failed to generate ${exportPdf ? 'PDF' : 'Excel'} report (${res.status}): ${errorText}`);
//         }

//         const blob = await res.blob();
//         const url = window.URL.createObjectURL(blob);
//         const a = document.createElement("a");

//         a.style.display = 'none';
//         a.href = url;
//         a.download = getFileName(reportType, { ...exportOptions, pdf: exportPdf, excel: exportExcel });

//         document.body.appendChild(a);
//         a.click();
//         document.body.removeChild(a);

//         window.URL.revokeObjectURL(url);
//       };

//       const downloadPromises = [];

//       if (exportOptions.pdf) {
//         downloadPromises.push(downloadReport(true, false));
//       }
//       if (exportOptions.excel) {
//         downloadPromises.push(downloadReport(false, true));
//       }

//       if (downloadPromises.length === 0) {
//         setMessage("Please select at least one export format (PDF or Excel).");
//         return;
//       }

//       await Promise.all(downloadPromises);
//       setMessage("Download successful!");

//     } catch (error: any) {
//       console.error("Download failed:", error);
//       setMessage(`An unexpected error occurred during download: ${error.message || ''}`);
//     } finally {
//       setIsDownloading(false);
//       setTimeout(() => setMessage(''), 5000);
>>>>>>> 5463430b97a246d1bcb8f114f6953e4d1eb3e333
//     }
//   };

//   const goBack = () => {
//     router.back();
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <div className="max-w-4xl mx-auto p-4 sm:p-6">
//         {/* Header */}
//         <div className="flex items-center mb-6 sm:mb-8">
//           <button 
//             onClick={goBack}
//             className="p-1 sm:p-2 mr-2 sm:mr-3 rounded-full hover:bg-gray-100 transition-colors duration-200"
//           >
//             <svg 
//               className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" 
//               fill="none" 
//               stroke="currentColor" 
//               viewBox="0 0 24 24"
//             >
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//             </svg>
//           </button>
//           <h1 className="text-2xl sm:text-3xl font-medium text-gray-900">
//             Reports
//           </h1>
//         </div>

//         {/* Main Content */}
//         <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 lg:p-8">
//           <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            
//             {/* Report Type Section */}
//             <div className="flex-1">
//               <h2 className="text-base sm:text-lg font-medium text-gray-900 mb-4">
//                 Report Type
//               </h2>
              
//               <div className="space-y-3">
//                 {/* Guest List */}
//                 <label className="flex items-center cursor-pointer group">
//                   <input
//                     type="radio"
//                     name="reportType"
//                     value="guestList"
//                     checked={reportState.reportType === 'guestList'}
//                     onChange={(e) => handleReportTypeChange(e.target.value)}
//                     className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
//                   />
//                   <span className="ml-3 text-sm sm:text-base text-gray-700 group-hover:text-gray-900">
//                     Guest List
//                   </span>
//                 </label>

//                 {/* Guest List Column Selection (only if reportType is guestList) */}
//                 {reportState.reportType === 'guestList' && (
<<<<<<< HEAD
//                   <div className="ml-6 border-l-2 border-gray-200 pl-3 space-y-2">
//                     <p className="text-sm font-medium text-gray-700">Include Columns:</p>
//                     <label className="flex items-center cursor-pointer group">
//                       <input
//                         type="checkbox"
//                         checked={reportState.guestListColumns.rsvpStatus}
//                         onChange={(e) => handleGuestListColumnChange('rsvpStatus')(e.target.checked)}
//                         className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
//                       />
//                       <span className="ml-2 text-xs sm:text-sm text-gray-600 group-hover:text-gray-800">
//                         RSVP Status
//                       </span>
//                     </label>
//                     <label className="flex items-center cursor-pointer group">
//                       <input
//                         type="checkbox"
//                         checked={reportState.guestListColumns.gender}
//                         onChange={(e) => handleGuestListColumnChange('gender')(e.target.checked)}
//                         className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
//                       />
//                       <span className="ml-2 text-xs sm:text-sm text-gray-600 group-hover:text-gray-800">
//                         Gender
//                       </span>
//                     </label>
//                     <label className="flex items-center cursor-pointer group">
//                       <input
//                         type="checkbox"
//                         checked={reportState.guestListColumns.guestSide}
//                         onChange={(e) => handleGuestListColumnChange('guestSide')(e.target.checked)}
//                         className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
//                       />
//                       <span className="ml-2 text-xs sm:text-sm text-gray-600 group-hover:text-gray-800">
//                         Guest Side
//                       </span>
//                     </label>
//                     <label className="flex items-center cursor-pointer group">
//                       <input
//                         type="checkbox"
//                         checked={reportState.guestListColumns.transports}
//                         onChange={(e) => handleGuestListColumnChange('transports')(e.target.checked)}
//                         className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
//                       />
//                       <span className="ml-2 text-xs sm:text-sm text-gray-600 group-hover:text-gray-800">
//                         Transports
//                       </span>
//                     </label>
=======
//                   <div className="ml-6 border-l-2 border-gray-200 pl-3 space-y-4">
                    
//                     {/* NEW: Reports For Section */}
//                     <div className="space-y-2">
//                       <p className="text-sm font-medium text-gray-700">Report For:</p>
                      
//                       <label className="flex items-center cursor-pointer group">
//                         <input
//                           type="radio"
//                           name="guestSideSelection"
//                           value="bride"
//                           checked={reportState.guestSideSelection === 'bride'}
//                           onChange={(e) => handleGuestSideChange('bride')}
//                           className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
//                         />
//                         <span className="ml-2 text-xs sm:text-sm text-gray-600 group-hover:text-gray-800">
//                           Bride Report
//                         </span>
//                       </label>

//                       <label className="flex items-center cursor-pointer group">
//                         <input
//                           type="radio"
//                           name="guestSideSelection"
//                           value="groom"
//                           checked={reportState.guestSideSelection === 'groom'}
//                           onChange={(e) => handleGuestSideChange('groom')}
//                           className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
//                         />
//                         <span className="ml-2 text-xs sm:text-sm text-gray-600 group-hover:text-gray-800">
//                           Groom Report
//                         </span>
//                       </label>

//                       <label className="flex items-center cursor-pointer group">
//                         <input
//                           type="radio"
//                           name="guestSideSelection"
//                           value="combined"
//                           checked={reportState.guestSideSelection === 'combined'}
//                           onChange={(e) => handleGuestSideChange('combined')}
//                           className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
//                         />
//                         <span className="ml-2 text-xs sm:text-sm text-gray-600 group-hover:text-gray-800">
//                           Combined Report
//                         </span>
//                       </label>
//                     </div>

//                     {/* Existing: Include Columns Section */}
//                     <div className="space-y-2 pt-2">
//                         <p className="text-sm font-medium text-gray-700">Include Columns:</p>
//                         <label className="flex items-center cursor-pointer group">
//                         <input
//                             type="checkbox"
//                             checked={reportState.guestListColumns.rsvpStatus}
//                             onChange={(e) => handleGuestListColumnChange('rsvpStatus')(e.target.checked)}
//                             className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
//                         />
//                         <span className="ml-2 text-xs sm:text-sm text-gray-600 group-hover:text-gray-800">
//                             RSVP Status
//                         </span>
//                         </label>
//                         <label className="flex items-center cursor-pointer group">
//                         <input
//                             type="checkbox"
//                             checked={reportState.guestListColumns.gender}
//                             onChange={(e) => handleGuestListColumnChange('gender')(e.target.checked)}
//                             className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
//                         />
//                         <span className="ml-2 text-xs sm:text-sm text-gray-600 group-hover:text-gray-800">
//                             Gender
//                         </span>
//                         </label>
                        
//                         <label className="flex items-center cursor-pointer group">
//                         <input
//                             type="checkbox"
//                             checked={reportState.guestListColumns.transports}
//                             onChange={(e) => handleGuestListColumnChange('transports')(e.target.checked)}
//                             className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
//                         />
//                         <span className="ml-2 text-xs sm:text-sm text-gray-600 group-hover:text-gray-800">
//                             Transports
//                         </span>
//                         </label>
//                     </div>
>>>>>>> 5463430b97a246d1bcb8f114f6953e4d1eb3e333
//                   </div>
//                 )}

//                 {/* Room Allocation Summary */}
//                 <label className="flex items-center cursor-pointer group">
//                   <input
//                     type="radio"
//                     name="reportType"
//                     value="roomAllocation"
//                     checked={reportState.reportType === 'roomAllocation'}
//                     onChange={(e) => handleReportTypeChange(e.target.value)}
//                     className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
//                   />
//                   <span className="ml-3 text-sm sm:text-base text-gray-700 group-hover:text-gray-900">
//                     Room Allocation Summary
//                   </span>
//                 </label>

//                 {/* Transportation Schedules */}
//                 <div>
//                   <label className="flex items-center cursor-pointer group">
//                     <input
//                       type="radio"
//                       name="reportType"
//                       value="transportationSchedules"
//                       checked={reportState.reportType === 'transportationSchedules'}
//                       onChange={(e) => handleReportTypeChange(e.target.value)}
//                       className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
//                     />
//                     <span className="ml-3 text-sm sm:text-base text-gray-700 group-hover:text-gray-900">
//                       Transportation Schedules
//                     </span>
//                   </label>
                  
<<<<<<< HEAD
                
//                 </div>

               
=======
//                 </div>

                
>>>>>>> 5463430b97a246d1bcb8f114f6953e4d1eb3e333
//               </div>
//             </div>

//             {/* Divider for mobile */}
//             <div className="lg:hidden border-t border-gray-200"></div>

//             {/* Export Options Section */}
//             <div className="flex-1">
//               <h2 className="text-base sm:text-lg font-medium text-gray-900 mb-4">
//                 Export Options
//               </h2>
              
//               <div className="space-y-3">
//                 {/* PDF */}
//                 <label className="flex items-center cursor-pointer group">
//                   <input
//                     type="checkbox"
//                     checked={reportState.exportOptions.pdf}
//                     onChange={(e) => handleExportOptionChange('pdf')(e.target.checked)}
//                     className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
//                   />
//                   <span className="ml-3 text-sm sm:text-base text-gray-700 group-hover:text-gray-900">
//                     PDF
//                   </span>
//                 </label>

//                 {/* Excel */}
//                 <label className="flex items-center cursor-pointer group">
//                   <input
//                     type="checkbox"
//                     checked={reportState.exportOptions.excel}
//                     onChange={(e) => handleExportOptionChange('excel')(e.target.checked)}
//                     className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
//                   />
//                   <span className="ml-3 text-sm sm:text-base text-gray-700 group-hover:text-gray-900">
//                     Excel
//                   </span>
//                 </label>

//               </div>
//             </div>
//           </div>

//           {/* Generate Report Button */}
//           <div className="flex justify-end mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-200">
//             <button
//               onClick={handleGenerateReport}
//               disabled={isDownloading || !selectedEvent?.id || !session?.accessToken}
//               className="w-full sm:w-auto bg-pink-400 hover:bg-pink-500 text-white font-medium py-3 px-6 sm:px-8 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2 disabled:bg-pink-300 disabled:cursor-not-allowed"
//             >
//               {isDownloading ? (
//                 <span className="flex items-center justify-center">
//                   <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                   </svg>
//                   Generating Report...
//                 </span>
//               ) : (
//                 "Generate Report"
//               )}
//             </button>
//           </div>
//           {message && (
//             <p className={`mt-4 p-3 rounded-lg text-sm text-center font-medium ${
//               message.startsWith('Error') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
//             }`}>
//               {message}
//             </p>
//           )}
//           {message.startsWith('Error') && (
//             <p className="mt-2 text-xs text-gray-500 text-center">
//               If the error persists, check your browser console and server logs.
//             </p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }
<<<<<<< HEAD

=======
>>>>>>> 5463430b97a246d1bcb8f114f6953e4d1eb3e333
"use client"
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../lib/store';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

interface ReportState {
  reportType: string;
  transportationDetail: string;
  guestSideSelection: 'bride' | 'groom' | 'combined';
  exportOptions: {
    pdf: boolean;
    excel: boolean;
    printFriendly: boolean;
    emailDelivery: boolean;
  };

  guestListColumns: {
    rsvpStatus: boolean;
    gender: boolean;
    guestSide: boolean;
    transports: boolean;
  };
}

export default function ReportsPage() {
<<<<<<< HEAD
=======

>>>>>>> 5463430b97a246d1bcb8f114f6953e4d1eb3e333
  const [reportState, setReportState] = useState<ReportState>({
    reportType: 'guestList',
    transportationDetail: 'concise',
    guestSideSelection: 'combined',
    exportOptions: {
      pdf: true,
      excel: false,
      printFriendly: false,
      emailDelivery: false
    },
<<<<<<< HEAD
    // Initialize new guest list column options
=======
>>>>>>> 5463430b97a246d1bcb8f114f6953e4d1eb3e333
    guestListColumns: {
      rsvpStatus: true,
      gender: true,
      guestSide: true,
      transports: true,
    },
  });
  const [isDownloading, setIsDownloading] = useState(false);
  const [message, setMessage] = useState('');

  const selectedEvent = useSelector((state: RootState) => state.event.selectedEvent);
  const { data: session } = useSession();
  const router = useRouter();

  const handleReportTypeChange = (value: string) => {
    setReportState(prev => ({
      ...prev,
      reportType: value
    }));
  };

  const handleGuestSideChange = (value: 'bride' | 'groom' | 'combined') => {
    setReportState(prev => ({
      ...prev,
      guestSideSelection: value
    }));
  };
  
  const handleTransportationDetailChange = (value: string) => {
    setReportState(prev => ({
      ...prev,
      transportationDetail: value
    }));
  };

  const handleExportOptionChange = (option: keyof ReportState['exportOptions']) => (
    checked: boolean
  ) => {
    setReportState(prev => ({
      ...prev,
      exportOptions: {
        ...prev.exportOptions,
        [option]: checked
      }
    }));
  };

  const handleGuestListColumnChange = (column: keyof ReportState['guestListColumns']) => (
    checked: boolean
  ) => {
    setReportState(prev => ({
      ...prev,
      guestListColumns: {
        ...prev.guestListColumns,
        [column]: checked
      }
    }));
  };

  const getFileName = (reportType: string, exportOptions: ReportState['exportOptions']) => {
    let baseName = reportType.replace(/([A-Z])/g, '-$1').toLowerCase();
<<<<<<< HEAD
    if (exportOptions.pdf) return `${baseName}_report.pdf`;
    if (exportOptions.excel) return `${baseName}_report.xlsx`;
    return `${baseName}_report.txt`; // Fallback for print-friendly or email if implemented as text
=======
    // Append side selection to filename
    baseName = `${baseName}-${reportState.guestSideSelection}`;
    
    if (exportOptions.pdf) return `${baseName}_report.pdf`;
    if (exportOptions.excel) return `${baseName}_report.xlsx`;
    return `${baseName}_report.txt`;
>>>>>>> 5463430b97a246d1bcb8f114f6953e4d1eb3e333
  };

  const handleGenerateReport = async () => {
    setIsDownloading(true);
    setMessage('');

    if (!selectedEvent?.id) {
      setMessage("Error: No event selected to generate report.");
      setIsDownloading(false);
      setTimeout(() => setMessage(''), 5000);
      return;
    }

    if (!session?.accessToken) {
      setMessage("Error: User not authenticated. Please log in.");
      setIsDownloading(false);
      setTimeout(() => setMessage(''), 5000);
      return;
    }

    try {
<<<<<<< HEAD
      const { reportType, exportOptions, guestListColumns } = reportState;
      const baseParams = {
        eventId: selectedEvent.id,
        accessToken: session.accessToken,
        reportType: reportType,
        transportationDetail: reportState.transportationDetail,
        ...(reportType === 'guestList' && {
          showRsvpStatus: String(guestListColumns.rsvpStatus),
          showGender: String(guestListColumns.gender),
          showGuestSide: String(guestListColumns.guestSide),
          showTransports: String(guestListColumns.transports),
        }),
      };

=======
      const { reportType, exportOptions, guestListColumns, guestSideSelection } = reportState;

      // 1. DEFINE ENDPOINT MAPPING
      const apiEndpoints: Record<string, string> = {
        guestList: '/api/reports/guest-list',
        transportationSchedules: '/api/reports/transport',
        roomAllocation: '/api/reports/room-allocation',
      };

      const currentEndpoint = apiEndpoints[reportType];

      if (!currentEndpoint) {
        throw new Error("Invalid report type selected");
      }

      // 2. CONSTRUCT PARAMETERS
      // Added guestSideSelection here so it applies to ALL report types
      const baseParams: any = {
        eventId: selectedEvent.id,
        accessToken: session.accessToken,
        transportationDetail: reportState.transportationDetail,
        guestSideSelection: guestSideSelection, // This is now passed for Room and Transport too
      };

      // Add Guest List specific parameters
      if (reportType === 'guestList') {
        baseParams.showRsvpStatus = String(guestListColumns.rsvpStatus);
        baseParams.showGender = String(guestListColumns.gender);
        baseParams.showGuestSide = String(guestListColumns.guestSide);
        baseParams.showTransports = String(guestListColumns.transports);
      }

      // 3. DOWNLOAD FUNCTION
>>>>>>> 5463430b97a246d1bcb8f114f6953e4d1eb3e333
      const downloadReport = async (exportPdf: boolean, exportExcel: boolean) => {
        const currentParams = new URLSearchParams({
          ...baseParams,
          exportPdf: String(exportPdf),
          exportExcel: String(exportExcel),
        }).toString();

<<<<<<< HEAD
        const res = await fetch(`/api/report?${currentParams}`);

        if (!res.ok) {
          const errorText = await res.text();
          throw new Error(`Failed to generate ${exportPdf ? 'PDF' : 'Excel'} report (${res.status} ${res.statusText}): ${errorText}`);
=======
        const res = await fetch(`${currentEndpoint}?${currentParams}`);

        if (!res.ok) {
          const errorText = await res.text();
          throw new Error(`Failed to generate ${exportPdf ? 'PDF' : 'Excel'} report (${res.status}): ${errorText}`);
>>>>>>> 5463430b97a246d1bcb8f114f6953e4d1eb3e333
        }

        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");

        a.style.display = 'none';
        a.href = url;
        a.download = getFileName(reportType, { ...exportOptions, pdf: exportPdf, excel: exportExcel });

        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        window.URL.revokeObjectURL(url);
      };

      const downloadPromises = [];

      if (exportOptions.pdf) {
        downloadPromises.push(downloadReport(true, false));
      }
      if (exportOptions.excel) {
        downloadPromises.push(downloadReport(false, true));
      }

      if (downloadPromises.length === 0) {
        setMessage("Please select at least one export format (PDF or Excel).");
        return;
      }

      await Promise.all(downloadPromises);
<<<<<<< HEAD

=======
>>>>>>> 5463430b97a246d1bcb8f114f6953e4d1eb3e333
      setMessage("Download successful!");

    } catch (error: any) {
      console.error("Download failed:", error);
      setMessage(`An unexpected error occurred during download: ${error.message || ''}`);
    } finally {
      setIsDownloading(false);
<<<<<<< HEAD
      setTimeout(() => setMessage(''), 5000); 
=======
      setTimeout(() => setMessage(''), 5000);
>>>>>>> 5463430b97a246d1bcb8f114f6953e4d1eb3e333
    }
  };

  const goBack = () => {
    router.back();
  };

  // Helper to render the Bride/Groom/Combined radio buttons
  // This avoids code duplication since we use it in 3 places now
  const renderSideSelection = () => (
    <div className="space-y-2 mt-2 mb-2">
      <p className="text-sm font-medium text-gray-700">Report For:</p>
      <div className="space-y-2">
        <label className="flex items-center cursor-pointer group">
          <input
            type="radio"
            name="guestSideSelection"
            value="bride"
            checked={reportState.guestSideSelection === 'bride'}
            onChange={() => handleGuestSideChange('bride')}
            className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
          />
          <span className="ml-2 text-xs sm:text-sm text-gray-600 group-hover:text-gray-800">
            Bride Side
          </span>
        </label>

        <label className="flex items-center cursor-pointer group">
          <input
            type="radio"
            name="guestSideSelection"
            value="groom"
            checked={reportState.guestSideSelection === 'groom'}
            onChange={() => handleGuestSideChange('groom')}
            className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
          />
          <span className="ml-2 text-xs sm:text-sm text-gray-600 group-hover:text-gray-800">
            Groom Side
          </span>
        </label>

        <label className="flex items-center cursor-pointer group">
          <input
            type="radio"
            name="guestSideSelection"
            value="combined"
            checked={reportState.guestSideSelection === 'combined'}
            onChange={() => handleGuestSideChange('combined')}
            className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
          />
          <span className="ml-2 text-xs sm:text-sm text-gray-600 group-hover:text-gray-800">
            Combined
          </span>
        </label>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto p-4 sm:p-6">
        {/* Header */}
        <div className="flex items-center mb-6 sm:mb-8">
          <button 
            onClick={goBack}
            className="p-1 sm:p-2 mr-2 sm:mr-3 rounded-full hover:bg-gray-100 transition-colors duration-200"
          >
            <svg 
              className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-2xl sm:text-3xl font-medium text-gray-900">
            Reports
          </h1>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 lg:p-8">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            
            {/* Report Type Section */}
            <div className="flex-1">
              <h2 className="text-base sm:text-lg font-medium text-gray-900 mb-4">
                Report Type
              </h2>
              
              <div className="space-y-3">
                
                {/* --- GUEST LIST --- */}
                <label className="flex items-center cursor-pointer group">
                  <input
                    type="radio"
                    name="reportType"
                    value="guestList"
                    checked={reportState.reportType === 'guestList'}
                    onChange={(e) => handleReportTypeChange(e.target.value)}
                    className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                  />
                  <span className="ml-3 text-sm sm:text-base text-gray-700 group-hover:text-gray-900">
                    Guest List
                  </span>
                </label>

<<<<<<< HEAD
                {/* Guest List Column Selection (only if reportType is guestList) */}
                {reportState.reportType === 'guestList' && (
                  <div className="ml-6 border-l-2 border-gray-200 pl-3 space-y-2">
                    <p className="text-sm font-medium text-gray-700">Include Columns:</p>
                    <label className="flex items-center cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={reportState.guestListColumns.rsvpStatus}
                        onChange={(e) => handleGuestListColumnChange('rsvpStatus')(e.target.checked)}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="ml-2 text-xs sm:text-sm text-gray-600 group-hover:text-gray-800">
                        RSVP Status
                      </span>
                    </label>
                    <label className="flex items-center cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={reportState.guestListColumns.gender}
                        onChange={(e) => handleGuestListColumnChange('gender')(e.target.checked)}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="ml-2 text-xs sm:text-sm text-gray-600 group-hover:text-gray-800">
                        Gender
                      </span>
                    </label>
                    <label className="flex items-center cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={reportState.guestListColumns.guestSide}
                        onChange={(e) => handleGuestListColumnChange('guestSide')(e.target.checked)}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="ml-2 text-xs sm:text-sm text-gray-600 group-hover:text-gray-800">
                        Guest Side
                      </span>
                    </label>
                    <label className="flex items-center cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={reportState.guestListColumns.transports}
                        onChange={(e) => handleGuestListColumnChange('transports')(e.target.checked)}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="ml-2 text-xs sm:text-sm text-gray-600 group-hover:text-gray-800">
                        Transports
                      </span>
                    </label>
                  </div>
                )}

                {/* Room Allocation Summary */}
=======
                {/* Guest List Specific Options */}
                {reportState.reportType === 'guestList' && (
                  <div className="ml-6 border-l-2 border-gray-200 pl-3 space-y-4">
                    
                    {/* Side Selection */}
                    {renderSideSelection()}

                    {/* Include Columns Section */}
                    <div className="space-y-2 pt-2">
                        <p className="text-sm font-medium text-gray-700">Include Columns:</p>
                        <label className="flex items-center cursor-pointer group">
                        <input
                            type="checkbox"
                            checked={reportState.guestListColumns.rsvpStatus}
                            onChange={(e) => handleGuestListColumnChange('rsvpStatus')(e.target.checked)}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <span className="ml-2 text-xs sm:text-sm text-gray-600 group-hover:text-gray-800">
                            RSVP Status
                        </span>
                        </label>
                        <label className="flex items-center cursor-pointer group">
                        <input
                            type="checkbox"
                            checked={reportState.guestListColumns.gender}
                            onChange={(e) => handleGuestListColumnChange('gender')(e.target.checked)}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <span className="ml-2 text-xs sm:text-sm text-gray-600 group-hover:text-gray-800">
                            Gender
                        </span>
                        </label>
                        
                        <label className="flex items-center cursor-pointer group">
                        <input
                            type="checkbox"
                            checked={reportState.guestListColumns.transports}
                            onChange={(e) => handleGuestListColumnChange('transports')(e.target.checked)}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <span className="ml-2 text-xs sm:text-sm text-gray-600 group-hover:text-gray-800">
                            Transports
                        </span>
                        </label>
                    </div>
                  </div>
                )}

                {/* --- ROOM ALLOCATION --- */}
>>>>>>> 5463430b97a246d1bcb8f114f6953e4d1eb3e333
                <label className="flex items-center cursor-pointer group">
                  <input
                    type="radio"
                    name="reportType"
                    value="roomAllocation"
                    checked={reportState.reportType === 'roomAllocation'}
                    onChange={(e) => handleReportTypeChange(e.target.value)}
                    className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                  />
                  <span className="ml-3 text-sm sm:text-base text-gray-700 group-hover:text-gray-900">
                    Room Allocation Summary
                  </span>
                </label>

                {/* Room Allocation Specific Options */}
                {reportState.reportType === 'roomAllocation' && (
                   <div className="ml-6 border-l-2 border-gray-200 pl-3">
                      {renderSideSelection()}
                   </div>
                )}

                {/* --- TRANSPORTATION --- */}
                <div>
                  <label className="flex items-center cursor-pointer group">
                    <input
                      type="radio"
                      name="reportType"
                      value="transportationSchedules"
                      checked={reportState.reportType === 'transportationSchedules'}
                      onChange={(e) => handleReportTypeChange(e.target.value)}
                      className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <span className="ml-3 text-sm sm:text-base text-gray-700 group-hover:text-gray-900">
                      Transportation Schedules
                    </span>
                  </label>
                  
<<<<<<< HEAD
=======
                  {/* Transportation Specific Options */}
                  {reportState.reportType === 'transportationSchedules' && (
                    <div className="ml-6 border-l-2 border-gray-200 pl-3">
                       {renderSideSelection()}
                    </div>
                  )}
>>>>>>> 5463430b97a246d1bcb8f114f6953e4d1eb3e333
                </div>

                
              </div>
            </div>

            {/* Divider for mobile */}
            <div className="lg:hidden border-t border-gray-200"></div>

            {/* Export Options Section */}
            <div className="flex-1">
              <h2 className="text-base sm:text-lg font-medium text-gray-900 mb-4">
                Export Options
              </h2>
              
              <div className="space-y-3">
                {/* PDF */}
                <label className="flex items-center cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={reportState.exportOptions.pdf}
                    onChange={(e) => handleExportOptionChange('pdf')(e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="ml-3 text-sm sm:text-base text-gray-700 group-hover:text-gray-900">
                    PDF
                  </span>
                </label>

                {/* Excel */}
                <label className="flex items-center cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={reportState.exportOptions.excel}
                    onChange={(e) => handleExportOptionChange('excel')(e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="ml-3 text-sm sm:text-base text-gray-700 group-hover:text-gray-900">
                    Excel
                  </span>
                </label>

              </div>
            </div>
          </div>

          {/* Generate Report Button */}
          <div className="flex justify-end mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-200">
            <button
              onClick={handleGenerateReport}
              disabled={isDownloading || !selectedEvent?.id || !session?.accessToken}
              className="w-full sm:w-auto bg-pink-400 hover:bg-pink-500 text-white font-medium py-3 px-6 sm:px-8 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2 disabled:bg-pink-300 disabled:cursor-not-allowed"
            >
              {isDownloading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating Report...
                </span>
              ) : (
                "Generate Report"
              )}
            </button>
          </div>
          {message && (
            <p className={`mt-4 p-3 rounded-lg text-sm text-center font-medium ${
              message.startsWith('Error') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
            }`}>
              {message}
            </p>
          )}
          {message.startsWith('Error') && (
            <p className="mt-2 text-xs text-gray-500 text-center">
              If the error persists, check your browser console and server logs.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}