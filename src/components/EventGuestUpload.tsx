// "use client"
// import React, { useState,useEffect } from 'react';
// import ExcelJS from "exceljs";
// import { 
//   ChevronLeft, 
//   Upload, 
//   CheckCircle, 
//   AlertCircle, 
//   Users,
// } from 'lucide-react';
// import { useRouter } from 'next/navigation'; // ✅ Import useRouter

// import UploadStep from './UploadStep';
// import ValidationStep from './ValidationStep';
// import GuestListStep from './GuestListStep';
// import { useSession } from 'next-auth/react'; 
// import { useSelector } from 'react-redux';
// import { RootState } from '../lib/store';
// import CustomSnackbar from '../components/CustomSnackbar'; // ✅ Import CustomSnackbar

// // Add this interface to match your Backend response
// interface BackendGuest {
//   phoneNo: string;
//   whatsappNo: string;
// }

// interface ValidationError {
//   type: 'error' | 'warning';
//   title: string;
//   message: string;
//   field?: string;
//   count?: number;
//   rows?: number[];
// }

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

// const useMediaQuery = (query: string) => {
//   const [matches, setMatches] = useState(false);

//   useEffect(() => {
//     const media = window.matchMedia(query);
//     if (media.matches !== matches) {
//       setMatches(media.matches);
//     }
//     const listener = () => setMatches(media.matches);
//     media.addEventListener("change", listener);
//     return () => media.removeEventListener("change", listener);
//   }, [matches, query]);

//   return matches;
// };

// const EventGuestUpload: React.FC = () => {
//   const [currentStep, setCurrentStep] = useState(0);
//   const [data, setData] = useState<Partial<GuestData>[] | null>(null);
//   const [loading, setLoading] = useState<boolean>(false);
//   const [validationErrors, setValidationErrors] = useState<ValidationError[]>([]);
//   const [uploadSuccess, setUploadSuccess] = useState<boolean>(false);
//   const [fileName, setFileName] = useState<string>('');
//   const [currentPage, setCurrentPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [existingPhoneNumbers, setExistingPhoneNumbers] = useState<Set<string>>(new Set());
//   // ✅ Snackbar State
//   const [snackbar, setSnackbar] = useState<{
//     open: boolean;
//     message: string;
//     severity: "success" | "error" | "warning";
//   }>({
//     open: false,
//     message: "",
//     severity: "success",
//   });

  
//   const { data: session } = useSession(); 
//   const selectedEvent = useSelector((state: RootState) => state.event.selectedEvent);
//   const router = useRouter(); // ✅ Initialize router

//   const steps = [
//     { title: 'Upload File', icon: Upload },
//     { title: 'Validate Data', icon: AlertCircle },
//     { title: 'Review Guests', icon: Users }
//   ];

//   // 2. Responsive State Management
//   const [isMounted, setIsMounted] = useState(false);
//   const isMobile = useMediaQuery("(max-width: 767px)");
//   const isTablet = useMediaQuery("(min-width: 768px) and (max-width: 1024px)"); 
//   // Desktop is implied if neither mobile nor tablet

//   useEffect(() => {
//     setIsMounted(true);
//   }, []);

//   //fetched the guestlist initial walla and puts in a set
//   useEffect(() => {
//     const fetchExistingGuests = async () => {
//       if (!selectedEvent?.id || !session?.accessToken) return;

//       try {
//         const response = await fetch(
//           `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/event/${selectedEvent.id}`,
//           {
//             method: 'GET',
//             headers: {
//               'Content-Type': 'application/json',
//               'Authorization': `Bearer ${session.accessToken}`,
//             },
//           }
//         );

//         if (response.ok) {
//           const data = await response.json();
//           const guests: BackendGuest[] = data.guests || [];
          
//           // Create a Set of all existing phone numbers and whatsapp numbers for fast lookup
//           const phoneSet = new Set<string>();
//           guests.forEach(g => {
//             if (g.phoneNo) phoneSet.add(g.phoneNo.trim());
//             if (g.whatsappNo) phoneSet.add(g.whatsappNo.trim());
//           });
          
//           setExistingPhoneNumbers(phoneSet);
//         }
//       } catch (error) {
//         console.error("Failed to fetch existing guests for validation", error);
//       }
//     };

//     fetchExistingGuests();
//   }, [selectedEvent?.id, session?.accessToken]);

//   // Enhanced validation function
//  // Enhanced validation function with Row Tracking
//   const validateData = (sheetData: Partial<GuestData>[]): ValidationError[] => {
//     const errors: ValidationError[] = [];

//     // Arrays to store the specific row numbers for each error type
//     // Note: Excel Data starts at Row 2 (Row 1 is header)
//     const missingHeadPhoneRows: number[] = [];
//     const dbConflictRows: number[] = [];
    
//     // Map to track internal duplicates: Phone Number -> Array of Row Numbers
//     const phoneToRowsMap = new Map<string, number[]>();

//     sheetData.forEach((row, index) => {
//       const excelRowNumber = index + 2; // +2 because index is 0-based and Row 1 is header
      
//       const isFamilyHead = row.isFamilyHead?.trim() === "Yes";
//       const hasPhone = row.phoneNumber && row.phoneNumber.toString().trim() !== "";
//       const phone = hasPhone ? row.phoneNumber!.toString().trim() : null;

//       // ---------------------------------------------------------------
//       // SCENARIO 2: Is Family Head AND No Phone No -> ERROR
//       // ---------------------------------------------------------------
//       if (isFamilyHead && !hasPhone) {
//         missingHeadPhoneRows.push(excelRowNumber);
//       }

//       if (hasPhone && phone) {
//         // -------------------------------------------------------------
//         // SCENARIO 1 & 4: Database Conflict Check
//         // -------------------------------------------------------------
//         if (existingPhoneNumbers.has(phone)) {
//           dbConflictRows.push(excelRowNumber);
//         }

//         // -------------------------------------------------------------
//         // Internal Duplicate Tracking (Build Map first, check later)
//         // -------------------------------------------------------------
//         if (!phoneToRowsMap.has(phone)) {
//           phoneToRowsMap.set(phone, []);
//         }
//         phoneToRowsMap.get(phone)!.push(excelRowNumber);
//       }
//     });

//     // ---------------------------------------------------------------
//     // PROCESS INTERNAL DUPLICATES (Excel vs Excel)
//     // ---------------------------------------------------------------
//     const internalDuplicateRows: number[] = [];
//     phoneToRowsMap.forEach((rows) => {
//       if (rows.length > 1) {
//         // If a number appears more than once, ALL those rows are errors
//         internalDuplicateRows.push(...rows);
//       }
//     });
//     // Sort rows for cleaner display (e.g., "Rows: 2, 5, 8")
//     internalDuplicateRows.sort((a, b) => a - b);


//     // --- CONSTRUCT ERROR OBJECTS ---

//     // 1. Missing Phone for Family Head
//     if (missingHeadPhoneRows.length > 0) {
//       errors.push({
//         type: 'error',
//         title: 'Missing Phone for Family Head',
//         message: `Family Heads must have a contact number.`,
//         field: 'phoneNumber',
//         count: missingHeadPhoneRows.length,
//         rows: missingHeadPhoneRows // ✅ Pass affected rows
//       });
//     }

//     // 2. Database Conflicts
//     if (dbConflictRows.length > 0) {
//       errors.push({
//         type: 'error',
//         title: 'Phone Number Already Registered',
//         message: `These phone numbers already exist in the database for this event.`,
//         field: 'phoneNumber',
//         count: dbConflictRows.length,
//         rows: dbConflictRows // ✅ Pass affected rows
//       });
//     }

//     // 3. Internal Duplicates (Now an ERROR)
//     if (internalDuplicateRows.length > 0) {
//       errors.push({
//         type: 'error', // ✅ Changed from 'warning' to 'error'
//         title: 'Duplicate Phones in File',
//         message: `The same phone number appears in multiple rows.`,
//         field: 'phoneNumber',
//         count: internalDuplicateRows.length,
//         rows: internalDuplicateRows // ✅ Pass affected rows
//       });
//     }

//     // 4. Standard Required Fields Check
//     const requiredFields: { key: keyof GuestData; label: string }[] = [
//       { key: 'firstName', label: 'First Name' },
//       { key: 'lastName', label: 'Last Name' },
//       { key: 'gender', label: 'Gender' },
//       { key: 'side', label: 'Side' },
//       { key: 'isFamilyHead', label: 'Is Family Head' },
//       { key: 'guestCategory', label: 'Guest Category' }
//     ];

//     requiredFields.forEach(field => {
//       const missingRows: number[] = [];
      
//       sheetData.forEach((row, index) => {
//         if (!row[field.key] || row[field.key]!.toString().trim() === '') {
//           missingRows.push(index + 2);
//         }
//       });

//       if (missingRows.length > 0) {
//         errors.push({
//           type: 'error',
//           title: `Missing ${field.label}`,
//           message: `Values are missing for ${field.label}.`,
//           field: field.key,
//           count: missingRows.length,
//           rows: missingRows // ✅ Pass affected rows
//         });
//       }
//     });

//     return errors;
//   };

//   const handleFileUpload = (file: File) => {
//     if (!file) return;

//     setFileName(file.name);
//     const reader = new FileReader();

//     reader.onload = async (e) => {
//       try {
//         const buffer = e.target?.result;
//         if (!buffer) return;

//         const workbook = new ExcelJS.Workbook();
//         await workbook.xlsx.load(buffer as ArrayBuffer);
//         const worksheet = workbook.worksheets[0]; 

//         const headers: string[] = [];
//         worksheet.getRow(1).eachCell((cell) => {
//           headers.push(String(cell.value || "").trim());
//         });

//         const expectedHeaders = [
//           "Family Head Name", "First Name", "Last Name", "Gender", "Side",
//           "Phone Number", "WhatsApp Number", "Is Family Head", "Number of Kids",
//           "RSVP Status", "Guest Category", "Accommodation Status",
//         ];

//         const missingHeaders = expectedHeaders.filter(
//           (h) => !headers.includes(h)
//         );
//         if (missingHeaders.length > 0) {
//           console.error("Missing headers:", missingHeaders);
//           setSnackbar({
//              open: true,
//              message: `Invalid File. Missing headers: ${missingHeaders.join(", ")}`,
//              severity: "error"
//           });
//           return;
//         }

//         const headerKeyMap: Record<string, string> = {
//           "Family Head Name": "familyHeadName",
//           "First Name": "firstName",
//           "Last Name": "lastName",
//           "Gender": "gender",
//           "Side": "side",
//           "Phone Number": "phoneNumber",
//           "WhatsApp Number": "whatsappNumber",
//           "Is Family Head": "isFamilyHead",
//           "Number of Kids": "numberOfKids",
//           "RSVP Status": "rsvpStatus",
//           "Guest Category": "guestCategory",
//           "Accommodation Status": "accommodationStatus",
//         };

//         const guests: Partial<GuestData>[] = [];

//         worksheet.eachRow((row, rowNumber) => {
//           if (rowNumber === 1) return; 

//           const rowData: Partial<GuestData> = {};
//           headers.forEach((header, index) => {
//             const key = headerKeyMap[header] as keyof GuestData;
//             const cellValue = row.getCell(index + 1).value;

//             if (key === "numberOfKids") {
//               rowData[key] = Number(cellValue) || 0; 
//             } else {
//               rowData[key] = String(cellValue || "").trim() as GuestData[typeof key]; 
//             }
//           });
//           guests.push(rowData);
//         });

//         const errors = validateData(guests);
//         setValidationErrors(errors);
//         setData(guests); 
//         setCurrentStep(1)

//       } catch (error) {
//         console.error("Error reading Excel file:", error);
//         setSnackbar({
//              open: true,
//              message: "Failed to read file. Please check format.",
//              severity: "error"
//         });
//       }
//     };

//     reader.readAsArrayBuffer(file);
//   };

//  const downloadTemplate = async () => {
//     const workbook = new ExcelJS.Workbook();
//     const sheet = workbook.addWorksheet("GuestTemplate");

//     // 1. Define Columns
//     sheet.columns = [
//       { header: "Family Head Name", key: "familyHeadName" },
//       { header: "First Name", key: "firstName" },
//       { header: "Last Name", key: "lastName" },
//       { header: "Gender", key: "gender" },
//       { header: "Side", key: "side" },
//       { header: "Phone Number", key: "phoneNumber" },
//       { header: "WhatsApp Number", key: "whatsappNumber" },
//       { header: "Is Family Head", key: "isFamilyHead" },
//       { header: "Number of Kids", key: "numberOfKids" },
//       { header: "RSVP Status", key: "rsvpStatus" },
//       { header: "Guest Category", key: "guestCategory" },
//       { header: "Accommodation Status", key: "accommodationStatus" },
//     ];

//     // 2. Add Sample Data
//     sheet.addRow({
//       familyHeadName: "John Doe",
//       firstName: "John",
//       lastName: "Doe",
//       gender: "Male",
//       side: "Bride",
//       phoneNumber: "9876543210",
//       whatsappNumber: "9876543210",
//       isFamilyHead: "Yes",
//       numberOfKids: 2,
//       rsvpStatus: "Confirmed",
//       guestCategory: "Family",
//       accommodationStatus: "Required",
//     });

//     // 3. Dropdown Options
//     const dropdowns = {
//       isFamilyHead: '"Yes,No"',
//       rsvpStatus: '"Confirmed,Declined,Pending"',
//       accommodationStatus: '"Required,Pending,NotRequired,Arranged"',
//       guestCategory: '"Friends,Relatives,Family,Colleagues"',
//       gender:'"Male,Female,Other"',
//       side:'"Bride,Groom"'
//     };

//     // 4. Set Widths and Apply Dropdowns
//     sheet.columns.forEach((column) => {
//       const headerLength = column.header ? column.header.length : 10;
//       column.width = headerLength < 12 ? 15 : headerLength + 5;

//       if (column.key && column.key in dropdowns) {
//         const colLetter = column.letter;
//         const options = dropdowns[column.key as keyof typeof dropdowns];

//         // Apply to rows 2 through 1000
//         for (let i = 2; i <= 1000; i++) {
//           sheet.getCell(`${colLetter}${i}`).dataValidation = {
//             type: "list",
//             allowBlank: true,
//             formulae: [options],
//             showErrorMessage: true,
//             errorStyle: "error",
//             error: "Please select a value from the list.",
//           };
//         }
//       }
//     });

//     // ---------------------------------------------------------
//     // 5. NEW: Conditional Formatting for "Mandatory" Fields
//     // ---------------------------------------------------------
    
//     // Get column letters dynamically so code doesn't break if you reorder columns
//    const phoneCol = sheet.getColumn("phoneNumber").letter;       // e.g., 'F'
//     const whatsAppCol = sheet.getColumn("whatsappNumber").letter; // e.g., 'G'
//     const familyHeadCol = sheet.getColumn("isFamilyHead").letter; // e.g., 'H'

//     // Define the Red Error Style
//     // casting to 'any' creates a workaround for strict style typing in some versions
//     const errorStyle = {
//       fill: {
//         type: "pattern",
//         pattern: "solid",
//         bgColor: { argb: "FFFFC7CE" }, // Light Red background
//       },
//       font: {
//         color: { argb: "FF9C0006" }, // Dark Red text
//       }
//     } as any; 

//     // Rule 1: Phone Number check
//     sheet.addConditionalFormatting({
//       ref: `${phoneCol}2:${phoneCol}1000`,
//       rules: [
//         {
//           type: "expression",
//           formulae: [`AND($${familyHeadCol}2="Yes", ISBLANK(${phoneCol}2))`],
//           style: errorStyle,
//           priority: 1, // ✅ FIXED: Added priority
//         },
//       ],
//     });

//     // Rule 2: WhatsApp Number check
//     sheet.addConditionalFormatting({
//       ref: `${whatsAppCol}2:${whatsAppCol}1000`,
//       rules: [
//         {
//           type: "expression",
//           formulae: [`AND($${familyHeadCol}2="Yes", ISBLANK(${whatsAppCol}2))`],
//           style: errorStyle,
//           priority: 2, // ✅ FIXED: Added priority
//         },
//       ],
//     });

//     // ---------------------------------------------------------

//     // 6. Styling Header
//     sheet.getRow(1).eachCell((cell) => {
//       cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
//       cell.fill = {
//         type: "pattern",
//         pattern: "solid",
//         fgColor: { argb: "FF4F81BD" },
//       };
//       cell.alignment = { vertical: "middle", horizontal: "center" };
//     });

//     // 7. Write and Download
//     const buffer = await workbook.xlsx.writeBuffer();
//     const blob = new Blob([buffer], {
//       type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
//     });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = "event_guest_template.xlsx";
//     a.click();
//     URL.revokeObjectURL(url);
//   };

//   const handleConfirmImport = async () => {
//     if (!data) return;

//     try {
//       setLoading(true);

//       const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/upload-guests/${selectedEvent?.id}`, {
//         method: "POST",
//         headers: {
//             'Content-Type': 'application/json',
//              'Authorization': `Bearer ${session?.accessToken}`, 
//           },
//         body: JSON.stringify(data),
//       });

//       if (!response.ok) {
//         throw new Error(`Upload failed: ${response.statusText}`);
//       }

//       const result = await response.json();
//       console.log("Upload success:", result);

//       setUploadSuccess(true);
//       setCurrentStep(2); 

//       // ✅ Trigger Success Snackbar
//       setSnackbar({
//         open: true,
//         message: "Guests uploaded successfully!",
//         severity: "success"
//       });

//     } catch (error) {
//       console.error("Upload failed:", error);
//       // ✅ Trigger Error Snackbar
//       setSnackbar({
//         open: true,
//         message: "Failed to upload guests. Please try again.",
//         severity: "error"
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const resetProcess = () => {
//     setCurrentStep(0);
//     setData(null);
//     setValidationErrors([]);
//     setUploadSuccess(false);
//     setFileName('');
//     setCurrentPage(0);
//   };

//   const renderStepContent = () => {
//     switch (currentStep) {
//       case 0:
//         return <UploadStep onFileUpload={handleFileUpload} onDownloadTemplate={downloadTemplate} fileName={fileName} />;
//       case 1:
//         return (
//           <ValidationStep 
//             validationErrors={validationErrors}
//             data={data}
//             loading={loading}
//             onConfirm={handleConfirmImport}
//             onBack={() => setCurrentStep(0)}
//           />
//         );
//       case 2:
//         return (
//           <div className="flex flex-col gap-4">
//              {/* ✅ Added Go to Guest List Button */}
//              <div className="flex justify-between items-center bg-green-50 p-4 rounded-lg border border-green-200">
//                 <div className="flex items-center gap-2">
//                     <CheckCircle className="text-green-600 h-5 w-5" />
//                     <span className="text-green-800 font-medium">Upload Complete!</span>
//                 </div>
//                 <button
//                     onClick={() => router.push('/guest')}
//                     className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm font-medium"
//                 >
//                     Go to Guest List
//                 </button>
//              </div>

//             <GuestListStep
//               data={data}
//               currentPage={currentPage}
//               rowsPerPage={rowsPerPage}
//               onPageChange={setCurrentPage}
//               onRowsPerPageChange={setRowsPerPage}
//               onReset={resetProcess}
//             />
//           </div>
//         );
//       default:
//         return null;
//     }
//   };


//    // Prevent hydration errors by returning null until mounted on client
//   if (!isMounted) return null;

//   // =========================================================
//   // RETURN 1: MOBILE INTERFACE (Phones < 768px)
//   // =========================================================
//   if (isMobile) {
//     return (
//       <div className=" pb-20"> {/* Extra padding bottom for mobile scrolling */}
//         <div className="min-h-screen bg-gray-50 p-2">
//           {/* Mobile Header */}
//           <div className="flex items-center justify-between mb-4 bg-white p-3 rounded-lg shadow-sm">
//              <div className="flex items-center gap-2">
//                 <ChevronLeft className="h-5 w-5 text-gray-600" onClick={() => router.back()} />
//                 <h1 className="text-lg font-bold text-gray-900">Import Guests</h1>
//              </div>
//              <span className="text-xs font-semibold bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
//                Step {currentStep + 1}/3
//              </span>
//           </div>

//           {/* Mobile Stepper (Compact) */}
//           <div className="flex justify-between mb-4 px-2">
//             {steps.map((step, index) => {
//               const isActive = index === currentStep;
//               const isCompleted = index < currentStep;
//               return (
//                 <div key={index} className="flex flex-col items-center">
//                   <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs ${
//                     isCompleted ? 'bg-green-500 text-white' : isActive ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
//                   }`}>
//                     {isCompleted ? <CheckCircle className="w-4 h-4" /> : index + 1}
//                   </div>
//                   <span className={`text-[10px] mt-1 ${isActive ? 'font-bold text-blue-600' : 'text-gray-500'}`}>
//                     {step.title}
//                   </span>
//                 </div>
//               )
//             })}
//           </div>

//           {/* Mobile Content Area */}
//           <div className="bg-white rounded-lg shadow-sm p-2">
//              {/* We pass a prop or use CSS to make inner tables scrollable on mobile */}
//              <div className="overflow-x-auto">
//                {renderStepContent()}
//              </div>
//           </div>
          
//           {/* Mobile Snackbar */}
//           <CustomSnackbar
//             open={snackbar.open}
//             message={snackbar.message}
//             severity={snackbar.severity}
//             onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
//           />
//         </div>
//       </div>
//     );
//   }

//   // =========================================================
//   // RETURN 2: IPAD AIR / TABLET INTERFACE (768px - 1024px)
//   // =========================================================
//   if (isTablet) {
//     return ( 
//        <div className="content-container">  
//         <div className="min-h-screen bg-gray-50 p-6"> {/* More padding than mobile, less than desktop */}
//           <div className="max-w-3xl mx-auto"> {/* Constrain width for tablet reading */}
            
//             {/* Tablet Header */}
//             <div className="flex items-center justify-between mb-6">
//               <div className="flex items-center gap-3">
//                 <ChevronLeft className="h-6 w-6 text-gray-600 cursor-pointer" onClick={() => router.back()} />
//                 <h1 className="text-2xl font-bold text-gray-900">Upload Guest List</h1>
//               </div>
//             </div>
            
//             {/* Tablet Stepper */}
//             <div className="flex items-center justify-between bg-white rounded-lg p-4 shadow-sm mb-6">
//               {steps.map((step, index) => {
//                 const StepIcon = step.icon;
//                 const isActive = index === currentStep;
//                 const isCompleted = index < currentStep;
                
//                 return (
//                   <div key={index} className="flex items-center">
//                     <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors ${
//                       isCompleted ? 'bg-green-500 border-green-500 text-white' :
//                       isActive ? 'bg-blue-500 border-blue-500 text-white' :
//                       'bg-gray-100 border-gray-300 text-gray-400'
//                     }`}>
//                       {isCompleted ? <CheckCircle className="h-5 w-5" /> : <StepIcon className="h-5 w-5" />}
//                     </div>
//                     {/* Hide text on smaller tablets if crowded, or keep it */}
//                     <span className={`ml-2 font-medium text-sm ${
//                       isActive ? 'text-blue-600' : isCompleted ? 'text-green-600' : 'text-gray-500'
//                     }`}>
//                       {step.title}
//                     </span>
//                     {index < steps.length - 1 && (
//                       <div className={`w-8 h-0.5 mx-2 ${isCompleted ? 'bg-green-500' : 'bg-gray-200'}`} />
//                     )}
//                   </div>
//                 );
//               })}
//             </div>

//             {/* Tablet Content */}
//             <div className="bg-white rounded-lg shadow-sm p-4 min-h-[500px]">
//               {renderStepContent()}
//             </div>
//           </div>

//           <CustomSnackbar
//             open={snackbar.open}
//             message={snackbar.message}
//             severity={snackbar.severity}
//             onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
//           />
//         </div>
//         </div>
      
//     );
//   }

//   // =========================================================
//   // RETURN 3: DESKTOP INTERFACE (> 1024px)
//   // =========================================================
//   return (
//     <div className="content-container"> 
//       <div className="min-h-screen bg-gray-50 p-4">
//         <div className="max-w-6xl mx-auto">
//           {/* Desktop Header */}
//           <div className="mb-8">
//             <div className="flex items-center gap-3 mb-4">
//               <ChevronLeft className="h-6 w-6 text-gray-600 cursor-pointer hover:text-gray-800" onClick={() => router.back()} />
//               <h1 className="text-3xl font-bold text-gray-900">Upload Guest List</h1>
//             </div>
            
//             {/* Desktop Stepper */}
//             <div className="flex items-center justify-between bg-white rounded-lg p-4 shadow-sm">
//               {steps.map((step, index) => {
//                 const StepIcon = step.icon;
//                 const isActive = index === currentStep;
//                 const isCompleted = index < currentStep;
                
//                 return (
//                   <div key={index} className="flex items-center">
//                     <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors ${
//                       isCompleted ? 'bg-green-500 border-green-500 text-white' :
//                       isActive ? 'bg-blue-500 border-blue-500 text-white' :
//                       'bg-gray-100 border-gray-300 text-gray-400'
//                     }`}>
//                       {isCompleted ? <CheckCircle className="h-5 w-5" /> : <StepIcon className="h-5 w-5" />}
//                     </div>
//                     <span className={`ml-3 font-medium ${
//                       isActive ? 'text-blue-600' : 
//                       isCompleted ? 'text-green-600' : 'text-gray-500'
//                     }`}>
//                       {step.title}
//                     </span>
//                     {index < steps.length - 1 && (
//                       <div className={`w-16 h-0.5 mx-4 ${
//                         isCompleted ? 'bg-green-500' : 'bg-gray-200'
//                       }`} />
//                     )}
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Desktop Content */}
//           <div className="bg-white rounded-lg shadow-sm">
//             {renderStepContent()}
//           </div>
//         </div>

//         <CustomSnackbar
//           open={snackbar.open}
//           message={snackbar.message}
//           severity={snackbar.severity}
//           onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
//         />
//       </div>
//     </div>
//   );
// };

// export default EventGuestUpload;

"use client"
import React, { useState, useEffect } from 'react';
import ExcelJS from "exceljs";
import { 
  ChevronLeft, 
  Upload, 
  CheckCircle, 
  AlertCircle, 
  Users,
} from 'lucide-react';
import { useRouter } from 'next/navigation';

import UploadStep from './UploadStep';
import ValidationStep from './ValidationStep';
import GuestListStep from './GuestListStep';
import { useSession } from 'next-auth/react'; 
import { useSelector } from 'react-redux';
import { RootState } from '../lib/store';
import CustomSnackbar from '../components/CustomSnackbar';
import { useAccess } from '../hooks/useAccess'; // ✅ Import RBAC Hook
import { Alert } from '@mui/material'; // ✅ Import Alert

// Add this interface to match your Backend response
interface BackendGuest {
  phoneNo: string;
  whatsappNo: string;
}

interface ValidationError {
  type: 'error' | 'warning';
  title: string;
  message: string;
  field?: string;
  count?: number;
  rows?: number[];
}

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

const useMediaQuery = (query: string) => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }
    const listener = () => setMatches(media.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [matches, query]);

  return matches;
};

const EventGuestUpload: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [data, setData] = useState<Partial<GuestData>[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [validationErrors, setValidationErrors] = useState<ValidationError[]>([]);
  const [uploadSuccess, setUploadSuccess] = useState<boolean>(false);
  const [fileName, setFileName] = useState<string>('');
  const [currentPage, setCurrentPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [existingPhoneNumbers, setExistingPhoneNumbers] = useState<Set<string>>(new Set());
  
  // ✅ Snackbar State
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error" | "warning";
  }>({
    open: false,
    message: "",
    severity: "success",
  });

  const { data: session } = useSession(); 
  const selectedEvent = useSelector((state: RootState) => state.event.selectedEvent);
  const router = useRouter();

  // ✅ RBAC Logic
  const { role } = useAccess();
  const isReadOnly = role === "READ";

  const steps = [
    { title: 'Upload File', icon: Upload },
    { title: 'Validate Data', icon: AlertCircle },
    { title: 'Review Guests', icon: Users }
  ];

  const [isMounted, setIsMounted] = useState(false);
  const isMobile = useMediaQuery("(max-width: 767px)");
  const isTablet = useMediaQuery("(min-width: 768px) and (max-width: 1024px)"); 

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const fetchExistingGuests = async () => {
      if (!selectedEvent?.id || !session?.accessToken) return;

      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/event/${selectedEvent.id}`,
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${session.accessToken}`,
            },
          }
        );

        if (response.ok) {
          const data = await response.json();
          const guests: BackendGuest[] = data.guests || [];
          
          const phoneSet = new Set<string>();
          guests.forEach(g => {
            if (g.phoneNo) phoneSet.add(g.phoneNo.trim());
            if (g.whatsappNo) phoneSet.add(g.whatsappNo.trim());
          });
          
          setExistingPhoneNumbers(phoneSet);
        }
      } catch (error) {
        console.error("Failed to fetch existing guests for validation", error);
      }
    };

    fetchExistingGuests();
  }, [selectedEvent?.id, session?.accessToken]);

  const validateData = (sheetData: Partial<GuestData>[]): ValidationError[] => {
    const errors: ValidationError[] = [];
    const missingHeadPhoneRows: number[] = [];
    const dbConflictRows: number[] = [];
    const phoneToRowsMap = new Map<string, number[]>();

    sheetData.forEach((row, index) => {
      const excelRowNumber = index + 2; 
      
      const isFamilyHead = row.isFamilyHead?.trim() === "Yes";
      const hasPhone = row.phoneNumber && row.phoneNumber.toString().trim() !== "";
      const phone = hasPhone ? row.phoneNumber!.toString().trim() : null;

      if (isFamilyHead && !hasPhone) {
        missingHeadPhoneRows.push(excelRowNumber);
      }

      if (hasPhone && phone) {
        if (existingPhoneNumbers.has(phone)) {
          dbConflictRows.push(excelRowNumber);
        }

        if (!phoneToRowsMap.has(phone)) {
          phoneToRowsMap.set(phone, []);
        }
        phoneToRowsMap.get(phone)!.push(excelRowNumber);
      }
    });

    const internalDuplicateRows: number[] = [];
    phoneToRowsMap.forEach((rows) => {
      if (rows.length > 1) {
        internalDuplicateRows.push(...rows);
      }
    });
    internalDuplicateRows.sort((a, b) => a - b);

    if (missingHeadPhoneRows.length > 0) {
      errors.push({
        type: 'error',
        title: 'Missing Phone for Family Head',
        message: `Family Heads must have a contact number.`,
        field: 'phoneNumber',
        count: missingHeadPhoneRows.length,
        rows: missingHeadPhoneRows
      });
    }

    if (dbConflictRows.length > 0) {
      errors.push({
        type: 'error',
        title: 'Phone Number Already Registered',
        message: `These phone numbers already exist in the database for this event.`,
        field: 'phoneNumber',
        count: dbConflictRows.length,
        rows: dbConflictRows
      });
    }

    if (internalDuplicateRows.length > 0) {
      errors.push({
        type: 'error',
        title: 'Duplicate Phones in File',
        message: `The same phone number appears in multiple rows.`,
        field: 'phoneNumber',
        count: internalDuplicateRows.length,
        rows: internalDuplicateRows
      });
    }

    const requiredFields: { key: keyof GuestData; label: string }[] = [
      { key: 'firstName', label: 'First Name' },
      { key: 'lastName', label: 'Last Name' },
      { key: 'gender', label: 'Gender' },
      { key: 'side', label: 'Side' },
      { key: 'isFamilyHead', label: 'Is Family Head' },
      { key: 'guestCategory', label: 'Guest Category' }
    ];

    requiredFields.forEach(field => {
      const missingRows: number[] = [];
      
      sheetData.forEach((row, index) => {
        if (!row[field.key] || row[field.key]!.toString().trim() === '') {
          missingRows.push(index + 2);
        }
      });

      if (missingRows.length > 0) {
        errors.push({
          type: 'error',
          title: `Missing ${field.label}`,
          message: `Values are missing for ${field.label}.`,
          field: field.key,
          count: missingRows.length,
          rows: missingRows
        });
      }
    });

    return errors;
  };

  const handleFileUpload = (file: File) => {
    // ✅ RBAC Protection
    if (isReadOnly) {
        setSnackbar({
            open: true,
            message: "Read Only Access: Cannot upload files.",
            severity: "warning"
        });
        return;
    }

    if (!file) return;

    setFileName(file.name);
    const reader = new FileReader();

    reader.onload = async (e) => {
      try {
        const buffer = e.target?.result;
        if (!buffer) return;

        const workbook = new ExcelJS.Workbook();
        await workbook.xlsx.load(buffer as ArrayBuffer);
        const worksheet = workbook.worksheets[0]; 

        const headers: string[] = [];
        worksheet.getRow(1).eachCell((cell) => {
          headers.push(String(cell.value || "").trim());
        });

        const expectedHeaders = [
          "Family Head Name", "First Name", "Last Name", "Gender", "Side",
          "Phone Number", "WhatsApp Number", "Is Family Head", "Number of Kids",
          "RSVP Status", "Guest Category", "Accommodation Status",
        ];

        const missingHeaders = expectedHeaders.filter(
          (h) => !headers.includes(h)
        );
        if (missingHeaders.length > 0) {
          console.error("Missing headers:", missingHeaders);
          setSnackbar({
             open: true,
             message: `Invalid File. Missing headers: ${missingHeaders.join(", ")}`,
             severity: "error"
          });
          return;
        }

        const headerKeyMap: Record<string, string> = {
          "Family Head Name": "familyHeadName",
          "First Name": "firstName",
          "Last Name": "lastName",
          "Gender": "gender",
          "Side": "side",
          "Phone Number": "phoneNumber",
          "WhatsApp Number": "whatsappNumber",
          "Is Family Head": "isFamilyHead",
          "Number of Kids": "numberOfKids",
          "RSVP Status": "rsvpStatus",
          "Guest Category": "guestCategory",
          "Accommodation Status": "accommodationStatus",
        };

        const guests: Partial<GuestData>[] = [];

        worksheet.eachRow((row, rowNumber) => {
          if (rowNumber === 1) return; 

          const rowData: Partial<GuestData> = {};
          headers.forEach((header, index) => {
            const key = headerKeyMap[header] as keyof GuestData;
            const cellValue = row.getCell(index + 1).value;

            if (key === "numberOfKids") {
              rowData[key] = Number(cellValue) || 0; 
            } else {
              rowData[key] = String(cellValue || "").trim() as GuestData[typeof key]; 
            }
          });
          guests.push(rowData);
        });

        const errors = validateData(guests);
        setValidationErrors(errors);
        setData(guests); 
        setCurrentStep(1)

      } catch (error) {
        console.error("Error reading Excel file:", error);
        setSnackbar({
             open: true,
             message: "Failed to read file. Please check format.",
             severity: "error"
        });
      }
    };

    reader.readAsArrayBuffer(file);
  };

  const downloadTemplate = async () => {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("GuestTemplate");

    // 1. Define Columns
    sheet.columns = [
      { header: "Family Head Name", key: "familyHeadName" },
      { header: "First Name", key: "firstName" },
      { header: "Last Name", key: "lastName" },
      { header: "Gender", key: "gender" },
      { header: "Side", key: "side" },
      { header: "Phone Number", key: "phoneNumber" },
      { header: "WhatsApp Number", key: "whatsappNumber" },
      { header: "Is Family Head", key: "isFamilyHead" },
      { header: "Number of Kids", key: "numberOfKids" },
      { header: "RSVP Status", key: "rsvpStatus" },
      { header: "Guest Category", key: "guestCategory" },
      { header: "Accommodation Status", key: "accommodationStatus" },
    ];

    // 2. Add Sample Data
    sheet.addRow({
      familyHeadName: "John Doe",
      firstName: "John",
      lastName: "Doe",
      gender: "Male",
      side: "Bride",
      phoneNumber: "9876543210",
      whatsappNumber: "9876543210",
      isFamilyHead: "Yes",
      numberOfKids: 2,
      rsvpStatus: "Confirmed",
      guestCategory: "Family",
      accommodationStatus: "Required",
    });

    const dropdowns = {
      isFamilyHead: '"Yes,No"',
      rsvpStatus: '"Confirmed,Declined,Pending"',
      accommodationStatus: '"Required,Pending,NotRequired,Arranged"',
      guestCategory: '"Friends,Relatives,Family,Colleagues"',
      gender:'"Male,Female,Other"',
      side:'"Bride,Groom"'
    };

    sheet.columns.forEach((column) => {
      const headerLength = column.header ? column.header.length : 10;
      column.width = headerLength < 12 ? 15 : headerLength + 5;

      if (column.key && column.key in dropdowns) {
        const colLetter = column.letter;
        const options = dropdowns[column.key as keyof typeof dropdowns];

        for (let i = 2; i <= 1000; i++) {
          sheet.getCell(`${colLetter}${i}`).dataValidation = {
            type: "list",
            allowBlank: true,
            formulae: [options],
            showErrorMessage: true,
            errorStyle: "error",
            error: "Please select a value from the list.",
          };
        }
      }
    });

    const phoneCol = sheet.getColumn("phoneNumber").letter;       
    const whatsAppCol = sheet.getColumn("whatsappNumber").letter; 
    const familyHeadCol = sheet.getColumn("isFamilyHead").letter; 

    const errorStyle = {
      fill: {
        type: "pattern",
        pattern: "solid",
        bgColor: { argb: "FFFFC7CE" }, 
      },
      font: {
        color: { argb: "FF9C0006" }, 
      }
    } as any; 

    sheet.addConditionalFormatting({
      ref: `${phoneCol}2:${phoneCol}1000`,
      rules: [
        {
          type: "expression",
          formulae: [`AND($${familyHeadCol}2="Yes", ISBLANK(${phoneCol}2))`],
          style: errorStyle,
          priority: 1, 
        },
      ],
    });

    sheet.addConditionalFormatting({
      ref: `${whatsAppCol}2:${whatsAppCol}1000`,
      rules: [
        {
          type: "expression",
          formulae: [`AND($${familyHeadCol}2="Yes", ISBLANK(${whatsAppCol}2))`],
          style: errorStyle,
          priority: 2, 
        },
      ],
    });

    sheet.getRow(1).eachCell((cell) => {
      cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FF4F81BD" },
      };
      cell.alignment = { vertical: "middle", horizontal: "center" };
    });

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "event_guest_template.xlsx";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleConfirmImport = async () => {
    // ✅ RBAC Protection
    if (isReadOnly) return;

    if (!data) return;

    try {
      setLoading(true);

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/upload-guests/${selectedEvent?.id}`, {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
             'Authorization': `Bearer ${session?.accessToken}`, 
          },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`Upload failed: ${response.statusText}`);
      }

      const result = await response.json();
      console.log("Upload success:", result);

      setUploadSuccess(true);
      setCurrentStep(2); 

      setSnackbar({
        open: true,
        message: "Guests uploaded successfully!",
        severity: "success"
      });

    } catch (error) {
      console.error("Upload failed:", error);
      setSnackbar({
        open: true,
        message: "Failed to upload guests. Please try again.",
        severity: "error"
      });
    } finally {
      setLoading(false);
    }
  };

  const resetProcess = () => {
    setCurrentStep(0);
    setData(null);
    setValidationErrors([]);
    setUploadSuccess(false);
    setFileName('');
    setCurrentPage(0);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
            <div className="flex flex-col gap-4">
                {/* ✅ Alert for Read Only */}
                {isReadOnly && (
                    <Alert severity="warning">
                        <strong>Read Only Access:</strong> You cannot upload new guest lists.
                    </Alert>
                )}
                <UploadStep 
                    onFileUpload={handleFileUpload} 
                    onDownloadTemplate={downloadTemplate} 
                    fileName={fileName} 
                    // ✅ Pass disabled prop (Requires UploadStep to support it, but logic is handled in handlers regardless)
                    disabled={isReadOnly} 
                />
            </div>
        );
      case 1:
        return (
          <ValidationStep 
            validationErrors={validationErrors}
            data={data}
            loading={loading}
            onConfirm={handleConfirmImport}
            onBack={() => setCurrentStep(0)}
          />
        );
      case 2:
        return (
          <div className="flex flex-col gap-4">
             <div className="flex justify-between items-center bg-green-50 p-4 rounded-lg border border-green-200">
                <div className="flex items-center gap-2">
                    <CheckCircle className="text-green-600 h-5 w-5" />
                    <span className="text-green-800 font-medium">Upload Complete!</span>
                </div>
                <button
                    onClick={() => router.push('/guest')}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm font-medium"
                >
                    Go to Guest List
                </button>
             </div>

            <GuestListStep
              data={data}
              currentPage={currentPage}
              rowsPerPage={rowsPerPage}
              onPageChange={setCurrentPage}
              onRowsPerPageChange={setRowsPerPage}
              onReset={resetProcess}
            />
          </div>
        );
      default:
        return null;
    }
  };

  if (!isMounted) return null;

  // =========================================================
  // RETURN 1: MOBILE INTERFACE (Phones < 768px)
  // =========================================================
  if (isMobile) {
    return (
      <div className=" pb-20"> 
        <div className="min-h-screen bg-gray-50 p-2">
          {/* Mobile Header */}
          <div className="flex items-center justify-between mb-4 bg-white p-3 rounded-lg shadow-sm">
             <div className="flex items-center gap-2">
                <ChevronLeft className="h-5 w-5 text-gray-600" onClick={() => router.back()} />
                <h1 className="text-lg font-bold text-gray-900">Import Guests</h1>
             </div>
             <span className="text-xs font-semibold bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
               Step {currentStep + 1}/3
             </span>
          </div>

          {/* Mobile Stepper */}
          <div className="flex justify-between mb-4 px-2">
            {steps.map((step, index) => {
              const isActive = index === currentStep;
              const isCompleted = index < currentStep;
              return (
                <div key={index} className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs ${
                    isCompleted ? 'bg-green-500 text-white' : isActive ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
                  }`}>
                    {isCompleted ? <CheckCircle className="w-4 h-4" /> : index + 1}
                  </div>
                  <span className={`text-[10px] mt-1 ${isActive ? 'font-bold text-blue-600' : 'text-gray-500'}`}>
                    {step.title}
                  </span>
                </div>
              )
            })}
          </div>

          {/* Mobile Content Area */}
          <div className="bg-white rounded-lg shadow-sm p-2">
             <div className="overflow-x-auto">
               {renderStepContent()}
             </div>
          </div>
          
          <CustomSnackbar
            open={snackbar.open}
            message={snackbar.message}
            severity={snackbar.severity}
            onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
          />
        </div>
      </div>
    );
  }

  // =========================================================
  // RETURN 2: IPAD AIR / TABLET INTERFACE (768px - 1024px)
  // =========================================================
  if (isTablet) {
    return ( 
       <div className="content-container">  
        <div className="min-h-screen bg-gray-50 p-6"> 
          <div className="max-w-3xl mx-auto"> 
            
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <ChevronLeft className="h-6 w-6 text-gray-600 cursor-pointer" onClick={() => router.back()} />
                <h1 className="text-2xl font-bold text-gray-900">Upload Guest List</h1>
              </div>
            </div>
            
            {/* Tablet Stepper */}
            <div className="flex items-center justify-between bg-white rounded-lg p-4 shadow-sm mb-6">
              {steps.map((step, index) => {
                const StepIcon = step.icon;
                const isActive = index === currentStep;
                const isCompleted = index < currentStep;
                
                return (
                  <div key={index} className="flex items-center">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors ${
                      isCompleted ? 'bg-green-500 border-green-500 text-white' :
                      isActive ? 'bg-blue-500 border-blue-500 text-white' :
                      'bg-gray-100 border-gray-300 text-gray-400'
                    }`}>
                      {isCompleted ? <CheckCircle className="h-5 w-5" /> : <StepIcon className="h-5 w-5" />}
                    </div>
                    <span className={`ml-2 font-medium text-sm ${
                      isActive ? 'text-blue-600' : isCompleted ? 'text-green-600' : 'text-gray-500'
                    }`}>
                      {step.title}
                    </span>
                    {index < steps.length - 1 && (
                      <div className={`w-8 h-0.5 mx-2 ${isCompleted ? 'bg-green-500' : 'bg-gray-200'}`} />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Tablet Content */}
            <div className="bg-white rounded-lg shadow-sm p-4 min-h-[500px]">
              {renderStepContent()}
            </div>
          </div>

          <CustomSnackbar
            open={snackbar.open}
            message={snackbar.message}
            severity={snackbar.severity}
            onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
          />
        </div>
        </div>
      
    );
  }

  // =========================================================
  // RETURN 3: DESKTOP INTERFACE (> 1024px)
  // =========================================================
  return (
    <div className="content-container"> 
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-6xl mx-auto">
          {/* Desktop Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <ChevronLeft className="h-6 w-6 text-gray-600 cursor-pointer hover:text-gray-800" onClick={() => router.back()} />
              <h1 className="text-3xl font-bold text-gray-900">Upload Guest List</h1>
            </div>
            
            {/* Desktop Stepper */}
            <div className="flex items-center justify-between bg-white rounded-lg p-4 shadow-sm">
              {steps.map((step, index) => {
                const StepIcon = step.icon;
                const isActive = index === currentStep;
                const isCompleted = index < currentStep;
                
                return (
                  <div key={index} className="flex items-center">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors ${
                      isCompleted ? 'bg-green-500 border-green-500 text-white' :
                      isActive ? 'bg-blue-500 border-blue-500 text-white' :
                      'bg-gray-100 border-gray-300 text-gray-400'
                    }`}>
                      {isCompleted ? <CheckCircle className="h-5 w-5" /> : <StepIcon className="h-5 w-5" />}
                    </div>
                    <span className={`ml-3 font-medium ${
                      isActive ? 'text-blue-600' : 
                      isCompleted ? 'text-green-600' : 'text-gray-500'
                    }`}>
                      {step.title}
                    </span>
                    {index < steps.length - 1 && (
                      <div className={`w-16 h-0.5 mx-4 ${
                        isCompleted ? 'bg-green-500' : 'bg-gray-200'
                      }`} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Desktop Content */}
          <div className="bg-white rounded-lg shadow-sm">
            {renderStepContent()}
          </div>
        </div>

        <CustomSnackbar
          open={snackbar.open}
          message={snackbar.message}
          severity={snackbar.severity}
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        />
      </div>
    </div>
  );
};

export default EventGuestUpload;