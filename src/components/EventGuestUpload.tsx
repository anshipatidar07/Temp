// "use client"
// import React, { useState } from 'react';
// import ExcelJS from "exceljs";
// import { 
//   ChevronLeft, 
//   ChevronRight, 
//   Upload, 
//   CheckCircle, 
//   AlertCircle, 
//   FileText,
//   Download,
//   Users,
//   Mail,
//   Phone,
//   Calendar,
//   X,
//   Search,
//   Filter
// } from 'lucide-react';

// import UploadStep from './UploadStep';
// import ValidationStep from './ValidationStep';
// import GuestListStep from './GuestListStep';

//   interface ValidationError {
//   type: 'error' | 'warning';
//   title: string;
//   message: string;
//   field?: string;
//   count?: number;
//   }

//       interface GuestData {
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

 

// const EventGuestUpload: React.FC = () => {
//   const [currentStep, setCurrentStep] = useState(0);
//   const [data, setData] = useState<GuestData[] | null>(null);
//   const [loading, setLoading] = useState<boolean>(false);
//   const [validationErrors, setValidationErrors] = useState<ValidationError[]>([]);
//   const [uploadSuccess, setUploadSuccess] = useState<boolean>(false);
//   const [fileName, setFileName] = useState<string>('');
//   const [currentPage, setCurrentPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);

//   const steps = [
//     { title: 'Upload File', icon: Upload },
//     { title: 'Validate Data', icon: AlertCircle },
//     { title: 'Review Guests', icon: Users }
//   ];

//   // Enhanced validation function
//   const validateData = (sheetData: any[]): ValidationError[] => {
//     const errors: ValidationError[] = [];

//     // Required fields that cause errors if missing
//     const requiredFields = [
//       { key: 'familyHeadName', label: 'Family Head Name' },
//       { key: 'firstName', label: 'First Name' },
//       { key: 'lastName', label: 'Last Name' },
//       { key: 'gender', label: 'Gender' },
//       { key: 'side', label: 'Side' },
//       { key: 'phoneNumber', label: 'Phone Number' },
//       { key: 'whatsappNumber', label: 'WhatsApp Number' },
//       { key: 'isFamilyHead', label: 'Is Family Head' },
//       { key: 'guestCategory', label: 'Guest Category' }
//     ];

//     // Check for missing required fields
//     requiredFields.forEach(field => {
//       const missingCount = sheetData.filter(row => !row[field.key] || row[field.key].toString().trim() === '').length;
//       if (missingCount > 0) {
//         errors.push({
//           type: 'error',
//           title: `Missing ${field.label}`,
//           message: `${missingCount} row(s) have missing ${field.label.toLowerCase()} values`,
//           field: field.key,
//           count: missingCount
//         });
//       }
//     });

//     // Warning fields (will have default values)
//     const warningFields = [
//       { key: 'numberOfKids', label: 'Number of Kids', defaultValue: '0' },
//       { key: 'rsvpStatus', label: 'RSVP Status', defaultValue: 'Pending' },
//       { key: 'accommodationStatus', label: 'Accommodation Status', defaultValue: 'Not Required' }
//     ];

//     warningFields.forEach(field => {
//       const missingCount = sheetData.filter(row => !row[field.key] || row[field.key].toString().trim() === '').length;
//       if (missingCount > 0) {
//         errors.push({
//           type: 'warning',
//           title: `Missing ${field.label}`,
//           message: `${missingCount} row(s) have missing ${field.label.toLowerCase()} values. Default value "${field.defaultValue}" will be applied.`,
//           field: field.key,
//           count: missingCount
//         });
//       }
//     });

//     // Check for duplicates (warning)
//     const phoneNumbers = sheetData.map(row => row.phoneNumber).filter(Boolean);
//     const duplicatePhones = phoneNumbers.filter((phone, index) => phoneNumbers.indexOf(phone) !== index);
//     if (duplicatePhones.length > 0) {
//       const uniqueDuplicates = [...new Set(duplicatePhones)];
//       errors.push({
//         type: 'warning',
//         title: 'Duplicate Phone Numbers',
//         message: `${uniqueDuplicates.length} duplicate phone number(s) found. Review and resolve conflicts if necessary.`,
//         count: uniqueDuplicates.length
//       });
//     }

//     return errors;
//   };

 
// //uploading fle function
// const handleFileUpload = (file: File) => {
//   if (!file) return;

//   setFileName(file.name);
//   const reader = new FileReader();

//   reader.onload = async (e) => {
//     try {
//       const buffer = e.target?.result;
//       if (!buffer) return;

//       const workbook = new ExcelJS.Workbook();
//       await workbook.xlsx.load(buffer as ArrayBuffer);
//       const worksheet = workbook.worksheets[0]; // first sheet

//       // Read header row
//       const headers: string[] = [];
//       worksheet.getRow(1).eachCell((cell) => {
//         headers.push(String(cell.value || "").trim());
//       });

//       // Expected headers (must match the Excel template exactly)
//       const expectedHeaders = [
//         "Family Head Name",
//         "First Name",
//         "Last Name",
//         "Gender",
//         "Side",
//         "Phone Number",
//         "WhatsApp Number",
//         "Is Family Head",
//         "Number of Kids",
//         "RSVP Status",
//         "Guest Category",
//         "Accommodation Status",
//       ];

//       // Validate headers
//       const missingHeaders = expectedHeaders.filter(
//         (h) => !headers.includes(h)
//       );
//       if (missingHeaders.length > 0) {
//         console.error("Missing headers:", missingHeaders);
//         return;
//       }

//       // Map Excel headers to JS keys
//       const headerKeyMap: Record<string, string> = {
//         "Family Head Name": "familyHeadName",
//         "First Name": "firstName",
//         "Last Name": "lastName",
//         "Gender": "gender",
//         "Side": "side",
//         "Phone Number": "phoneNumber",
//         "WhatsApp Number": "whatsappNumber",
//         "Is Family Head": "isFamilyHead",
//         "Number of Kids": "numberOfKids",
//         "RSVP Status": "rsvpStatus",
//         "Guest Category": "guestCategory",
//         "Accommodation Status": "accommodationStatus",
//       };

//       // Convert rows to objects
//       const guests: any[] = [];
//       worksheet.eachRow((row, rowNumber) => {
//         if (rowNumber === 1) return; // Skip header row

//         const rowData: any = {};
//         headers.forEach((header, index) => {
//           rowData[headerKeyMap[header]] = String(
//             row.getCell(index + 1).value || ""
//           ).trim();
//         });

//         guests.push(rowData);
//       });

//       console.log("Parsed guests:", guests);
//       const errors = validateData(guests);
//        setValidationErrors(errors);
//       console.log("errors are: ",errors);
//       setData(guests); 
//       setCurrentStep(1)

//     } catch (error) {
//       console.error("Error reading Excel file:", error);
//     }
//   };

//   reader.readAsArrayBuffer(file);
// };

// //download template 
//   const downloadTemplate = async () => {
//     const workbook = new ExcelJS.Workbook();
//     const sheet = workbook.addWorksheet("GuestTemplate");

//     const headers = [
//       "Family Head Name",
//       "First Name", 
//       "Last Name",
//       "Gender",
//       "Side",
//       "Phone Number",
//       "WhatsApp Number",
//       "Is Family Head",
//       "Number of Kids",
//       "RSVP Status",
//       "Guest Category",
//       "Accommodation Status",
//     ];
    
//     sheet.addRow(headers);
//     sheet.addRow([
//       "John Doe",
//       "John",
//       "Doe", 
//       "Male",
//       "Bride",
//       "9876543210",
//       "9876543210",
//       "Yes",
//       2,
//       "Confirmed",
//       "Family",
//       "Required",
//     ]);

//     const colIndex = {
//       gender: 4,
//       side: 5,
//       phone: 6,
//       whatsapp: 7,
//       isFamilyHead: 8,
//       rsvpStatus: 10,
//       guestCategory: 11,
//       accommodationStatus: 12,
//     };

//     // for (let i = 2; i <= 1000; i++) {
//     //   sheet.getCell(i, colIndex.gender).dataValidation = {
//     //     type: "list",
//     //     allowBlank: false,
//     //     formulae: ['"Male,Female,Other"'],
//     //   };

//     //   sheet.getCell(i, colIndex.side).dataValidation = {
//     //     type: "list",
//     //     allowBlank: false,
//     //     formulae: ['"Bride,Groom"'],
//     //   };

//     //   sheet.getCell(i, colIndex.phone).dataValidation = {
//     //     type: "custom",
//     //     allowBlank: false,
//     //     formulae: ['AND(ISNUMBER(A1*1),LEN(A1)=10)'],
//     //     showErrorMessage: true,
//     //     errorTitle: "Invalid Number",
//     //     error: "Phone number must be exactly 10 digits.",
//     //   };

//     //   sheet.getCell(i, colIndex.whatsapp).dataValidation = {
//     //     type: "custom",
//     //     allowBlank: false,
//     //     formulae: ['AND(ISNUMBER(A1*1),LEN(A1)=10)'],
//     //     showErrorMessage: true,
//     //     errorTitle: "Invalid Number",
//     //     error: "WhatsApp number must be exactly 10 digits.",
//     //   };

//     //   sheet.getCell(i, colIndex.isFamilyHead).dataValidation = {
//     //     type: "list",
//     //     allowBlank: false,
//     //     formulae: ['"Yes,No"'],
//     //   };

//     //   sheet.getCell(i, colIndex.rsvpStatus).dataValidation = {
//     //     type: "list",
//     //     allowBlank: false,
//     //     formulae: ['"Confirmed,Declined,Pending"'],
//     //   };

//     //   sheet.getCell(i, colIndex.guestCategory).dataValidation = {
//     //     type: "list", 
//     //     allowBlank: false,
//     //     formulae: ['"Family,Friends,Colleagues,Relatives"'],
//     //   };

//     //   sheet.getCell(i, colIndex.accommodationStatus).dataValidation = {
//     //     type: "list",
//     //     allowBlank: false,
//     //     formulae: ['"Required,Pending,Not Required"'],
//     //   };
//     // }

//     const getColumnLetter = (colNumber) => {
//   let letter = '';
//   while (colNumber > 0) {
//     let remainder = (colNumber - 1) % 26;
//     letter = String.fromCharCode(65 + remainder) + letter;
//     colNumber = Math.floor((colNumber - 1) / 26);
//   }
//   return letter;
// };

// for (let i = 2; i <= 1000; i++) {
//   // Gender
//   sheet.getCell(i, colIndex.gender).dataValidation = {
//     type: "list",
//     allowBlank: false,
//     formulae: ['"Male,Female,Other"'],
//   };

//   // Side
//   sheet.getCell(i, colIndex.side).dataValidation = {
//     type: "list",
//     allowBlank: false,
//     formulae: ['"Bride,Groom"'],
//   };

//   // Phone
//   const phoneColLetter = getColumnLetter(colIndex.phone);
//   sheet.getCell(i, colIndex.phone).dataValidation = {
//     type: "custom",
//     allowBlank: false,
//     formulae: [`AND(ISNUMBER(${phoneColLetter}${i}),LEN(${phoneColLetter}${i})=10)`],
//     showErrorMessage: true,
//     errorTitle: "Invalid Number",
//     error: "Phone number must be exactly 10 digits.",
//   };

//   // WhatsApp
//   const whatsappColLetter = getColumnLetter(colIndex.whatsapp);
//   sheet.getCell(i, colIndex.whatsapp).dataValidation = {
//     type: "custom",
//     allowBlank: false,
//     formulae: [`AND(ISNUMBER(${whatsappColLetter}${i}),LEN(${whatsappColLetter}${i})=10)`],
//     showErrorMessage: true,
//     errorTitle: "Invalid Number",
//     error: "WhatsApp number must be exactly 10 digits.",
//   };

//   // Is Family Head
//   sheet.getCell(i, colIndex.isFamilyHead).dataValidation = {
//     type: "list",
//     allowBlank: false,
//     formulae: ['"Yes,No"'],
//   };

//   // RSVP Status
//   sheet.getCell(i, colIndex.rsvpStatus).dataValidation = {
//     type: "list",
//     allowBlank: false,
//     formulae: ['"Confirmed,Declined,Pending"'],
//   };

//   // Guest Category
//   sheet.getCell(i, colIndex.guestCategory).dataValidation = {
//     type: "list",
//     allowBlank: false,
//     formulae: ['"Family,Friends,Colleagues,Relatives"'],
//   };

//   // Accommodation Status
//   sheet.getCell(i, colIndex.accommodationStatus).dataValidation = {
//     type: "list",
//     allowBlank: false,
//     formulae: ['"Required,Pending,Not Required"'],
//   };
// }


//     sheet.getRow(1).eachCell(cell => {
//       cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
//       cell.fill = {
//         type: "pattern",
//         pattern: "solid",
//         fgColor: { argb: "FF4F81BD" },
//       };
//       cell.alignment = { vertical: "middle", horizontal: "center" };
//       cell.border = {
//         top: { style: "thin" },
//         left: { style: "thin" },
//         bottom: { style: "thin" },
//         right: { style: "thin" },
//       };
//     });

//     sheet.columns.forEach(col => {
//       let maxLength = 0;
//       col.eachCell({ includeEmpty: true }, cell => {
//         const value = cell.value ? cell.value.toString() : "";
//         maxLength = Math.max(maxLength, value.length);
//       });
//       col.width = maxLength < 15 ? 15 : maxLength;
//     });

//     const buffer = await workbook.xlsx.writeBuffer();
//     const blob = new Blob([buffer], {
//       type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
//     });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = "event_guest_template.xlsx";
//     a.click();
//   };

//   const handleConfirmImport = async () => {
//   if (!data) return;

//   try {
//     setLoading(true);

//     const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/upload-guests`, {
//       method: "POST",
//       headers: {"Content-Type": "application/json",},
//       body: JSON.stringify(data),
//     });

//     if (!response.ok) {
//       throw new Error(`Upload failed: ${response.statusText}`);
//     }

//     const result = await response.json();
//     console.log("Upload success:", result);

//     setUploadSuccess(true);
//     setCurrentStep(2); // Move to "Review Guests"
//   } catch (error) {
//     console.error("Upload failed:", error);
//     alert("Failed to upload guests. Please try again.");
//   } finally {
//     setLoading(false);
//   }
// };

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
//           <GuestListStep
//             data={data}
//             currentPage={currentPage}
//             rowsPerPage={rowsPerPage}
//             onPageChange={setCurrentPage}
//             onRowsPerPageChange={setRowsPerPage}
//             onReset={resetProcess}
//           />
//         );
//       default:
//         return null;
//     }
//   };


//   return (
//     <div className="min-h-screen bg-gray-50 p-4">
//       <div className="max-w-6xl mx-auto">
//         {/* Header */}
//         <div className="mb-8">
//           <div className="flex items-center gap-3 mb-4">
//             <ChevronLeft className="h-6 w-6 text-gray-600 cursor-pointer hover:text-gray-800" />
//             <h1 className="text-3xl font-bold text-gray-900">Upload Guest List</h1>
//           </div>
          
//           {/* Step Progress */}
//           <div className="flex items-center justify-between bg-white rounded-lg p-4 shadow-sm">
//             {steps.map((step, index) => {
//               const StepIcon = step.icon;
//               const isActive = index === currentStep;
//               const isCompleted = index < currentStep;
              
//               return (
//                 <div key={index} className="flex items-center">
//                   <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors ${
//                     isCompleted ? 'bg-green-500 border-green-500 text-white' :
//                     isActive ? 'bg-blue-500 border-blue-500 text-white' :
//                     'bg-gray-100 border-gray-300 text-gray-400'
//                   }`}>
//                     {isCompleted ? <CheckCircle className="h-5 w-5" /> : <StepIcon className="h-5 w-5" />}
//                   </div>
//                   <span className={`ml-3 font-medium ${
//                     isActive ? 'text-blue-600' : 
//                     isCompleted ? 'text-green-600' : 'text-gray-500'
//                   }`}>
//                     {step.title}
//                   </span>
//                   {index < steps.length - 1 && (
//                     <div className={`w-16 h-0.5 mx-4 ${
//                       isCompleted ? 'bg-green-500' : 'bg-gray-200'
//                     }`} />
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         {/* Step Content */}
//         <div className="bg-white rounded-lg shadow-sm">
//           {renderStepContent()}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EventGuestUpload;

"use client"
import React, { useState } from 'react';
import ExcelJS from "exceljs";
import { 
  ChevronLeft, 
  ChevronRight, 
  Upload, 
  CheckCircle, 
  AlertCircle, 
  Users
} from 'lucide-react';

import UploadStep from './UploadStep';
import ValidationStep from './ValidationStep';
import GuestListStep from './GuestListStep';

interface ValidationError {
  type: 'error' | 'warning';
  title: string;
  message: string;
  field?: string;
  count?: number;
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

const EventGuestUpload: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [data, setData] = useState<GuestData[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [validationErrors, setValidationErrors] = useState<ValidationError[]>([]);
  const [fileName, setFileName] = useState<string>('');
  const [currentPage, setCurrentPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const steps = [
    { title: 'Upload File', icon: Upload },
    { title: 'Validate Data', icon: AlertCircle },
    { title: 'Review Guests', icon: Users }
  ];

  // Enhanced validation function
  const validateData = (sheetData: GuestData[]): ValidationError[] => {
    const errors: ValidationError[] = [];

    const requiredFields: { key: keyof GuestData; label: string }[] = [
      { key: 'familyHeadName', label: 'Family Head Name' },
      { key: 'firstName', label: 'First Name' },
      { key: 'lastName', label: 'Last Name' },
      { key: 'gender', label: 'Gender' },
      { key: 'side', label: 'Side' },
      { key: 'phoneNumber', label: 'Phone Number' },
      { key: 'whatsappNumber', label: 'WhatsApp Number' },
      { key: 'isFamilyHead', label: 'Is Family Head' },
      { key: 'guestCategory', label: 'Guest Category' }
    ];

    requiredFields.forEach(field => {
      const missingCount = sheetData.filter(row => !row[field.key] || String(row[field.key]).trim() === '').length;
      if (missingCount > 0) {
        errors.push({
          type: 'error',
          title: `Missing ${field.label}`,
          message: `${missingCount} row(s) have missing ${field.label.toLowerCase()} values`,
          field: field.key,
          count: missingCount
        });
      }
    });

    const warningFields: { key: keyof GuestData; label: string; defaultValue: string }[] = [
      { key: 'numberOfKids', label: 'Number of Kids', defaultValue: '0' },
      { key: 'rsvpStatus', label: 'RSVP Status', defaultValue: 'Pending' },
      { key: 'accommodationStatus', label: 'Accommodation Status', defaultValue: 'Not Required' }
    ];

    warningFields.forEach(field => {
      const missingCount = sheetData.filter(row => !row[field.key] || String(row[field.key]).trim() === '').length;
      if (missingCount > 0) {
        errors.push({
          type: 'warning',
          title: `Missing ${field.label}`,
          message: `${missingCount} row(s) missing. Default "${field.defaultValue}" will be applied.`,
          field: field.key,
          count: missingCount
        });
      }
    });

    // Check duplicates
    const phoneNumbers = sheetData.map(row => row.phoneNumber).filter(Boolean);
    const duplicatePhones = phoneNumbers.filter((phone, index) => phoneNumbers.indexOf(phone) !== index);
    if (duplicatePhones.length > 0) {
      const uniqueDuplicates = [...new Set(duplicatePhones)];
      errors.push({
        type: 'warning',
        title: 'Duplicate Phone Numbers',
        message: `${uniqueDuplicates.length} duplicate phone number(s) found.`,
        count: uniqueDuplicates.length
      });
    }

    return errors;
  };

  // Upload file
  const handleFileUpload = (file: File) => {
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

        const headerKeyMap: Record<string, keyof GuestData> = {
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

        const guests: GuestData[] = [];
        worksheet.eachRow((row, rowNumber) => {
          if (rowNumber === 1) return;

          const rowData = {} as GuestData;
          headers.forEach((header, index) => {
            const key = headerKeyMap[header];
            rowData[key] = row.getCell(index + 1).value?.toString().trim() || "";
          });

          guests.push(rowData);
        });

        setValidationErrors(validateData(guests));
        setData(guests);
        setCurrentStep(1);

      } catch (error) {
        console.error("Error reading Excel file:", error);
      }
    };

    reader.readAsArrayBuffer(file);
  };

  const getColumnLetter = (colNumber: number): string => {
    let letter = '';
    while (colNumber > 0) {
      const remainder = (colNumber - 1) % 26;
      letter = String.fromCharCode(65 + remainder) + letter;
      colNumber = Math.floor((colNumber - 1) / 26);
    }
    return letter;
  };

  // rest of your component (downloadTemplate, handleConfirmImport, resetProcess, renderStepContent) stays the same
  // remove `uploadSuccess` usage if not required to avoid ESLint warnings

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header & Step Content */}
      </div>
    </div>
  );
};

export default EventGuestUpload;
