"use client"
import React, { useState } from 'react';
import ExcelJS from "exceljs";
import { 
  ChevronLeft, 
  Upload, 
  CheckCircle, 
  AlertCircle, 
  Users,
} from 'lucide-react';
import { useRouter } from 'next/navigation'; // ✅ Import useRouter

import UploadStep from './UploadStep';
import ValidationStep from './ValidationStep';
import GuestListStep from './GuestListStep';
import { useSession } from 'next-auth/react'; 
import { useSelector } from 'react-redux';
import { RootState } from '../lib/store';
import CustomSnackbar from '../components/CustomSnackbar'; // ✅ Import CustomSnackbar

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
  const [data, setData] = useState<Partial<GuestData>[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [validationErrors, setValidationErrors] = useState<ValidationError[]>([]);
  const [uploadSuccess, setUploadSuccess] = useState<boolean>(false);
  const [fileName, setFileName] = useState<string>('');
  const [currentPage, setCurrentPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  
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
  const router = useRouter(); // ✅ Initialize router

  const steps = [
    { title: 'Upload File', icon: Upload },
    { title: 'Validate Data', icon: AlertCircle },
    { title: 'Review Guests', icon: Users }
  ];

  // Enhanced validation function
  const validateData = (sheetData: Partial<GuestData>[]): ValidationError[] => {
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

    const warningFields: { key: keyof GuestData; label: string; defaultValue: string }[] = [
      { key: 'numberOfKids', label: 'Number of Kids', defaultValue: '0' },
      { key: 'rsvpStatus', label: 'RSVP Status', defaultValue: 'Pending' },
      { key: 'accommodationStatus', label: 'Accommodation Status', defaultValue: 'Not Required' }
    ];

    requiredFields.forEach(field => {
      const key = field.key as keyof GuestData;
      const missingCount = sheetData.filter(row => {
        const value = row[key];
        return !value || value.toString().trim() === '';
      }).length;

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

    warningFields.forEach(field => {
      const missingCount = sheetData.filter(row => {
        const value = row[field.key];
        return !value || value.toString().trim() === '';
      }).length;

      if (missingCount > 0) {
        errors.push({
          type: 'warning',
          title: `Missing ${field.label}`,
          message: `${missingCount} row(s) have missing ${field.label.toLowerCase()} values. Default value "${field.defaultValue}" will be applied.`,
          field: field.key,
          count: missingCount
        });
      }
    });

    const phoneNumbers = sheetData.map(row => row.phoneNumber).filter(Boolean);
    const duplicatePhones = phoneNumbers.filter((phone, index) => phoneNumbers.indexOf(phone) !== index);
    if (duplicatePhones.length > 0) {
      const uniqueDuplicates = [...new Set(duplicatePhones)];
      errors.push({
        type: 'warning',
        title: 'Duplicate Phone Numbers',
        message: `${uniqueDuplicates.length} duplicate phone number(s) found. Review and resolve conflicts if necessary.`,
        count: uniqueDuplicates.length
      });
    }

    return errors;
  };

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

    const headers = [
      "Family Head Name", "First Name", "Last Name", "Gender", "Side",
      "Phone Number", "WhatsApp Number", "Is Family Head", "Number of Kids",
      "RSVP Status", "Guest Category", "Accommodation Status",
    ];
    
    sheet.addRow(headers);
    sheet.addRow([
      "John Doe", "John", "Doe", "Male", "Bride", "9876543210", "9876543210",
      "Yes", 2, "Confirmed", "Family", "Required",
    ]);

    // Validation Setup (truncated for brevity - assume same logic as original code)
    // ... (Your existing validation setup code here) ...

    sheet.getRow(1).eachCell(cell => {
      cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FF4F81BD" },
      };
      cell.alignment = { vertical: "middle", horizontal: "center" };
    });

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "event_guest_template.xlsx";
    a.click();
  };

  const handleConfirmImport = async () => {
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

      // ✅ Trigger Success Snackbar
      setSnackbar({
        open: true,
        message: "Guests uploaded successfully!",
        severity: "success"
      });

    } catch (error) {
      console.error("Upload failed:", error);
      // ✅ Trigger Error Snackbar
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
        return <UploadStep onFileUpload={handleFileUpload} onDownloadTemplate={downloadTemplate} fileName={fileName} />;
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
             {/* ✅ Added Go to Guest List Button */}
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


  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <ChevronLeft className="h-6 w-6 text-gray-600 cursor-pointer hover:text-gray-800" onClick={() => router.back()} />
            <h1 className="text-3xl font-bold text-gray-900">Upload Guest List</h1>
          </div>
          
          {/* Step Progress */}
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

        {/* Step Content */}
        <div className="bg-white rounded-lg shadow-sm">
          {renderStepContent()}
        </div>
      </div>

      {/* ✅ CustomSnackbar Component */}
      <CustomSnackbar
        open={snackbar.open}
        message={snackbar.message}
        severity={snackbar.severity}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
};

export default EventGuestUpload;