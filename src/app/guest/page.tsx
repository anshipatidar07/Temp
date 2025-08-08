 
// // export default Page
// "use client"
// import React, { useState } from 'react';
// import {
//   Box,
//   Button,
//   Card,
//   CardContent,
//   Typography,
//   Alert,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   LinearProgress,
//   Chip,
//   List,
//   ListItem,
//   ListItemIcon,
//   ListItemText,
//   Divider,
//   Container,
//   Grid,
//   IconButton,
// } from '@mui/material';
// import {
//   CloudUpload,
//   CheckCircle,
//   Error,
//   Warning,
//   People,
//   FileDownload,
//   ArrowBack,
// } from '@mui/icons-material';
// import * as XLSX from 'xlsx';

// // Define types for better TypeScript support
// interface GuestData {
//   name: string;
//   email: string;
//   phoneNo: string;
//   rsvpStatus: string;
//   events: string;
// }

// interface ValidationError {
//   type: 'error' | 'warning';
//   title: string;
//   message: string;
//   field?: string;
// }

// const EventGuestUpload: React.FC = () => {
//   const [data, setData] = useState<GuestData[] | null>(null);
//   const [message, setMessage] = useState<string>('');
//   const [loading, setLoading] = useState<boolean>(false);
//   const [validationErrors, setValidationErrors] = useState<ValidationError[]>([]);
//   const [uploadSuccess, setUploadSuccess] = useState<boolean>(false);

//   // Validation function
//   const validateData = (sheetData: any[]): ValidationError[] => {
//     const errors: ValidationError[] = [];

//     // Check for null values in required fields
//     const nameNull = sheetData.some(row => !row.name);
//     if (nameNull) {
//       errors.push({
//         type: 'error',
//         title: 'Missing Names',
//         message: 'One or more rows have missing name values',
//         field: 'name'
//       });
//     }

//     const emailNull = sheetData.some(row => !row.email);
//     if (emailNull) {
//       errors.push({
//         type: 'error',
//         title: 'Missing Emails',
//         message: 'One or more rows have missing email values',
//         field: 'email'
//       });
//     }

//     const phoneNull = sheetData.some(row => !row.phoneNo);
//     if (phoneNull) {
//       errors.push({
//         type: 'error',
//         title: 'Missing Phone Numbers',
//         message: 'One or more rows have missing phone number values',
//         field: 'phoneNo'
//       });
//     }

//     const rsvpNull = sheetData.some(row => !row.rsvpStatus);
//     if (rsvpNull) {
//       errors.push({
//         type: 'error',
//         title: 'Missing RSVP Status',
//         message: 'One or more rows have missing RSVP status values',
//         field: 'rsvpStatus'
//       });
//     }

//     // Check for duplicate entries (warning)
//     const emails = sheetData.map(row => row.email).filter(Boolean);
//     const duplicateEmails = emails.filter((email, index) => emails.indexOf(email) !== index);
//     if (duplicateEmails.length > 0) {
//       errors.push({
//         type: 'warning',
//         title: 'Duplicate Detection',
//         message: `${duplicateEmails.length} duplicate email(s) found. Review and resolve conflicts if necessary.`
//       });
//     }

//     return errors;
//   };

//   const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const file = event.target.files?.[0];
//     if (!file) return;

//     const reader = new FileReader();

//     reader.onload = async (e) => {
//       try {
//         const workbook = XLSX.read(e.target?.result, { type: 'binary' });
//         const sheetName = workbook.SheetNames[0];
//         const sheet = workbook.Sheets[sheetName];
//         const sheetData = XLSX.utils.sheet_to_json(sheet, { defval: null });
        
//         console.log('Raw Sheet Data:', sheetData);

//         // Validate data
//         const errors = validateData(sheetData);
//         setValidationErrors(errors);

//         // If there are errors, don't proceed
//         const hasErrors = errors.some(error => error.type === 'error');
//         if (hasErrors) {
//           setMessage('❌ File contains validation errors. Please fix and re-upload.');
//           setUploadSuccess(false);
//           return;
//         }

//         const DEFAULT_EVENT_ID = '689209935870161c79';

//         // Clean and process data
//         const cleanedData: GuestData[] = sheetData.map((row: any) => ({
//           name: row.name?.toString().trim(),
//           email: row.email?.toString().trim(),
//           phoneNo: row.phoneNo?.toString().trim(),
//           rsvpStatus: row.rsvpStatus?.toString().trim(),
//           events: row.events?.toString().trim() || DEFAULT_EVENT_ID
//         }));

//         // Final validation check
//         const invalidRows = cleanedData.filter(row =>
//           !row.name || !row.email || !row.phoneNo || !row.rsvpStatus
//         );

//         if (invalidRows.length > 0) {
//           console.warn('Invalid rows:', invalidRows);
//           setMessage('❌ Missing values found. Check console for details.');
//           return;
//         }

//         // Save locally
//         setData(cleanedData);
//         setMessage('✅ File parsed successfully!');

//         // Send to backend
//         try {
//           setLoading(true);
//           console.log("✅ Cleaned Upload Data:", cleanedData);

//           const res = await fetch('http://localhost:5000/api/eventguest/upload-guests', {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify(cleanedData)
//           });

//           const result = await res.json();

//           if (!res.ok) {
//             setMessage(`❌ Upload failed: ${result.error || 'Unknown error'}`);
//             setUploadSuccess(false);
//           } else {
//             setMessage('✅ Guests uploaded successfully.');
//             setUploadSuccess(true);
//           }
//         } catch (err) {
//           console.error(err);
//           setMessage('❌ Server error. Please try again later.');
//           setUploadSuccess(false);
//         } finally {
//           setLoading(false);
//         }
//       } catch (error) {
//         console.error('Error processing file:', error);
//         setMessage('❌ Error processing file. Please check the file format.');
//         setUploadSuccess(false);
//       }
//     };

//     reader.readAsBinaryString(file);
//   };

//   const downloadTemplate = () => {
//     // Create sample data for template
//     const templateData = [
//       {
//         name: 'John Doe',
//         email: 'john@example.com',
//         phoneNo: '1234567890',
//         rsvpStatus: 'confirmed',
//         events: '689209935870161c79'
//       }
//     ];

//     const ws = XLSX.utils.json_to_sheet(templateData);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, 'Guest Template');
//     XLSX.writeFile(wb, 'guest_template.xlsx');
//   };

//   return (
//     <Container maxWidth="lg" sx={{ py: 4 }}>
//       <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
//         <IconButton>
//           <ArrowBack />
//         </IconButton>
//         <Typography variant="h4" component="h1" fontWeight="bold">
//           Upload Guest List
//         </Typography>
//       </Box>

//       <Grid container spacing={3}>
//         {/* Left Column - Upload Section */}
//         <Grid item xs={12} md={6}>
//           <Card sx={{ height: 'fit-content' }}>
//             <CardContent sx={{ p: 4 }}>
//               <Typography variant="h6" gutterBottom>
//                 Drag and drop your Excel file here
//               </Typography>
//               <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
//                 or click to browse
//               </Typography>

//               <Box
//                 sx={{
//                   border: '2px dashed #e0e0e0',
//                   borderRadius: 2,
//                   p: 4,
//                   textAlign: 'center',
//                   cursor: 'pointer',
//                   '&:hover': {
//                     borderColor: '#1976d2',
//                     backgroundColor: '#f5f5f5'
//                   }
//                 }}
//               >
//                 <input
//                   type="file"
//                   accept=".xlsx,.xls"
//                   onChange={handleFileUpload}
//                   style={{ display: 'none' }}
//                   id="file-upload"
//                 />
//                 <label htmlFor="file-upload" style={{ cursor: 'pointer', width: '100%', display: 'block' }}>
//                   <CloudUpload sx={{ fontSize: 48, color: '#1976d2', mb: 2 }} />
//                   <Typography variant="body1" sx={{ mb: 1 }}>
//                     Drop files here
//                   </Typography>
//                   <Typography variant="body2" color="text.secondary">
//                     Select File
//                   </Typography>
//                 </label>
//               </Box>

//               <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
//                 Supported formats: .xlsx, .xls
//               </Typography>

//               <Button
//                 variant="outlined"
//                 startIcon={<FileDownload />}
//                 onClick={downloadTemplate}
//                 sx={{ mt: 2 }}
//                 fullWidth
//               >
//                 Download Template
//               </Button>

//               {loading && (
//                 <Box sx={{ mt: 2 }}>
//                   <Typography variant="body2" color="text.secondary" gutterBottom>
//                     Uploading...
//                   </Typography>
//                   <LinearProgress />
//                 </Box>
//               )}
//             </CardContent>
//           </Card>
//         </Grid>

//         {/* Right Column - Validation Results */}
//         <Grid item xs={12} md={6}>
//           <Card>
//             <CardContent sx={{ p: 3 }}>
//               <Typography variant="h6" gutterBottom>
//                 Validation Results
//               </Typography>

//               {/* Success/Error Messages */}
//               {uploadSuccess && (
//                 <Alert severity="success" sx={{ mb: 2 }}>
//                   <Typography variant="body2">
//                     All guests imported successfully!
//                   </Typography>
//                 </Alert>
//               )}

//               {validationErrors.length > 0 && (
//                 <Box sx={{ mb: 2 }}>
//                   {validationErrors.filter(error => error.type === 'error').length > 0 && (
//                     <Alert severity="error" sx={{ mb: 1 }}>
//                       <Typography variant="body2" fontWeight="bold">
//                         Errors
//                       </Typography>
//                       <Typography variant="body2">
//                         {validationErrors.filter(error => error.type === 'error').length} error(s) found
//                       </Typography>
//                     </Alert>
//                   )}
//                 </Box>
//               )}

//               <Divider sx={{ my: 2 }} />

//               {/* Error Details */}
//               {validationErrors.length > 0 && (
//                 <Box>
//                   <Typography variant="subtitle2" gutterBottom>
//                     Error Details
//                   </Typography>
//                   <List dense>
//                     {validationErrors.map((error, index) => (
//                       <ListItem key={index} sx={{ px: 0 }}>
//                         <ListItemIcon>
//                           {error.type === 'error' ? 
//                             <Error color="error" /> : 
//                             <Warning color="warning" />
//                           }
//                         </ListItemIcon>
//                         <ListItemText
//                           primary={error.title}
//                           secondary={error.message}
//                           primaryTypographyProps={{ 
//                             variant: 'body2', 
//                             fontWeight: 'medium' 
//                           }}
//                           secondaryTypographyProps={{ variant: 'caption' }}
//                         />
//                       </ListItem>
//                     ))}
//                   </List>
//                 </Box>
//               )}

//               <Divider sx={{ my: 2 }} />

//               {/* Import Confirmation */}
//               <Box>
//                 <Typography variant="subtitle2" gutterBottom>
//                   Import Confirmation
//                 </Typography>
//                 <Typography variant="body2" color="text.secondary" gutterBottom>
//                   Preview of imported data. Review and confirm to proceed.
//                 </Typography>

//                 {data && (
//                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 2 }}>
//                     <People />
//                     <Typography variant="body2">
//                       Total Guests: {data.length}
//                     </Typography>
//                   </Box>
//                 )}

//                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
//                   <CheckCircle color={uploadSuccess ? 'success' : 'disabled'} />
//                   <Typography variant="body2" color={uploadSuccess ? 'success.main' : 'text.disabled'}>
//                     Conflict Resolution
//                   </Typography>
//                 </Box>
//                 <Typography variant="caption" color="text.secondary">
//                   Merge duplicates
//                 </Typography>
//               </Box>

//               {data && !loading && validationErrors.filter(e => e.type === 'error').length === 0 && (
//                 <Button
//                   variant="contained"
//                   fullWidth
//                   sx={{ 
//                     mt: 3, 
//                     backgroundColor: '#e91e63', 
//                     '&:hover': { backgroundColor: '#c2185b' } 
//                   }}
//                   disabled={uploadSuccess}
//                 >
//                   Confirm Import
//                 </Button>
//               )}
//             </CardContent>
//           </Card>
//         </Grid>
//       </Grid>

//       {/* Data Table */}
//       {data && data.length > 0 && (
//         <Card sx={{ mt: 3 }}>
//           <CardContent>
//             <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//               <CheckCircle color="success" />
//               Parsed Guest Entries
//             </Typography>
//             <TableContainer component={Paper} sx={{ mt: 2, maxHeight: 400 }}>
//               <Table stickyHeader>
//                 <TableHead>
//                   <TableRow>
//                     <TableCell>Name</TableCell>
//                     <TableCell>Email</TableCell>
//                     <TableCell>Phone</TableCell>
//                     <TableCell>RSVP Status</TableCell>
//                     <TableCell>Events</TableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {data.map((row, index) => (
//                     <TableRow key={index} hover>
//                       <TableCell>{row.name}</TableCell>
//                       <TableCell>{row.email}</TableCell>
//                       <TableCell>{row.phoneNo}</TableCell>
//                       <TableCell>
//                         <Chip
//                           label={row.rsvpStatus}
//                           color={row.rsvpStatus === 'confirmed' ? 'success' : 'default'}
//                           size="small"
//                         />
//                       </TableCell>
//                       <TableCell>
//                         <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
//                           {row.events}
//                         </Typography>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </TableContainer>
//           </CardContent>
//         </Card>
//       )}

//       {/* Status Message */}
//       {message && (
//         <Alert 
//           severity={message.includes('✅') ? 'success' : 'error'} 
//           sx={{ mt: 2 }}
//         >
//           {message}
//         </Alert>
//       )}
//     </Container>
//   );
// };

// export default EventGuestUpload;

"use client"
import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Upload, 
  CheckCircle, 
  AlertCircle, 
  FileText,
  Download,
  Users,
  Mail,
  Phone,
  Calendar,
  X
} from 'lucide-react';

// Types
interface GuestData {
  name: string;
  email: string;
  phoneNo: string;
  rsvpStatus: string;
  events: string;
}

interface ValidationError {
  type: 'error' | 'warning';
  title: string;
  message: string;
  field?: string;
}

const EventGuestUpload: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [data, setData] = useState<GuestData[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [validationErrors, setValidationErrors] = useState<ValidationError[]>([]);
  const [uploadSuccess, setUploadSuccess] = useState<boolean>(false);
  const [fileName, setFileName] = useState<string>('');

  const steps = [
    { title: 'Upload File', icon: Upload },
    { title: 'Validate Data', icon: AlertCircle },
    { title: 'Confirm Import', icon: CheckCircle }
  ];

  // Validation function
  const validateData = (sheetData: any[]): ValidationError[] => {
    const errors: ValidationError[] = [];

    const nameNull = sheetData.some(row => !row.name);
    if (nameNull) {
      errors.push({
        type: 'error',
        title: 'Missing Names',
        message: 'One or more rows have missing name values',
        field: 'name'
      });
    }

    const emailNull = sheetData.some(row => !row.email);
    if (emailNull) {
      errors.push({
        type: 'error',
        title: 'Missing Emails',
        message: 'One or more rows have missing email values',
        field: 'email'
      });
    }

    const phoneNull = sheetData.some(row => !row.phoneNo);
    if (phoneNull) {
      errors.push({
        type: 'error',
        title: 'Missing Phone Numbers',
        message: 'One or more rows have missing phone number values',
        field: 'phoneNo'
      });
    }

    const rsvpNull = sheetData.some(row => !row.rsvpStatus);
    if (rsvpNull) {
      errors.push({
        type: 'error',
        title: 'Missing RSVP Status',
        message: 'One or more rows have missing RSVP status values',
        field: 'rsvpStatus'
      });
    }

    // Check for duplicates
    const emails = sheetData.map(row => row.email).filter(Boolean);
    const duplicateEmails = emails.filter((email, index) => emails.indexOf(email) !== index);
    if (duplicateEmails.length > 0) {
      errors.push({
        type: 'warning',
        title: 'Duplicate Detection',
        message: `${duplicateEmails.length} duplicate email(s) found. Review and resolve conflicts if necessary.`
      });
    }

    return errors;
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    const reader = new FileReader();

    reader.onload = async (e) => {
      try {
        // Simulate XLSX parsing (you'll need to import XLSX in your actual implementation)
        const mockData = [
          { name: 'John Doe', email: 'john@example.com', phoneNo: '1234567890', rsvpStatus: 'confirmed', events: '689209935870161c79' },
          { name: 'Jane Smith', email: 'jane@example.com', phoneNo: '0987654321', rsvpStatus: 'pending', events: '689209935870161c79' },
          { name: 'Bob Johnson', email: 'bob@example.com', phoneNo: '5555555555', rsvpStatus: 'confirmed', events: '689209935870161c79' }
        ];

        const errors = validateData(mockData);
        setValidationErrors(errors);

        const DEFAULT_EVENT_ID = '689209935870161c79';
        const cleanedData: GuestData[] = mockData.map((row: any) => ({
          name: row.name?.toString().trim(),
          email: row.email?.toString().trim(),
          phoneNo: row.phoneNo?.toString().trim(),
          rsvpStatus: row.rsvpStatus?.toString().trim(),
          events: row.events?.toString().trim() || DEFAULT_EVENT_ID
        }));

        setData(cleanedData);
        setCurrentStep(1); // Move to validation step
      } catch (error) {
        console.error('Error processing file:', error);
      }
    };

    reader.readAsBinaryString(file);
  };

  const downloadTemplate = () => {
    // Create and download template
    const template = `name,email,phoneNo,rsvpStatus,events
John Doe,john@example.com,1234567890,confirmed,689209935870161c79`;
    
    const blob = new Blob([template], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'guest_template.csv';
    a.click();
  };

  const handleConfirmImport = async () => {
    if (!data) return;

    try {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      setUploadSuccess(true);
      setCurrentStep(2);
    } catch (error) {
      console.error('Upload failed:', error);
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
        return <ConfirmationStep data={data} onReset={resetProcess} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <ChevronLeft className="h-6 w-6 text-gray-600 cursor-pointer hover:text-gray-800" />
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
    </div>
  );
};

// Step Components
const UploadStep: React.FC<{
  onFileUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onDownloadTemplate: () => void;
  fileName: string;
}> = ({ onFileUpload, onDownloadTemplate, fileName }) => (
  <div className="p-8">
    <div className="text-center mb-8">
      <h2 className="text-2xl font-semibold text-gray-900 mb-2">Upload Your Guest List</h2>
      <p className="text-gray-600">Upload an Excel file containing your guest information</p>
    </div>

    <div className="max-w-md mx-auto">
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer bg-gray-50">
        <input
          type="file"
          accept=".xlsx,.xls,.csv"
          onChange={onFileUpload}
          className="hidden"
          id="file-upload"
        />
        <label htmlFor="file-upload" className="cursor-pointer block">
          <Upload className="h-12 w-12 text-blue-500 mx-auto mb-4" />
          <p className="text-lg font-medium text-gray-900 mb-2">Drop your file here</p>
          <p className="text-sm text-gray-600 mb-4">or click to browse</p>
          {fileName && (
            <div className="flex items-center justify-center gap-2 text-sm text-green-600 bg-green-50 rounded px-3 py-1">
              <FileText className="h-4 w-4" />
              {fileName}
            </div>
          )}
        </label>
      </div>

      <p className="text-xs text-gray-500 text-center mt-2">
        Supported formats: .xlsx, .xls, .csv
      </p>

      <button
        onClick={onDownloadTemplate}
        className="w-full mt-6 flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
      >
        <Download className="h-4 w-4" />
        Download Template
      </button>
    </div>
  </div>
);

const ValidationStep: React.FC<{
  validationErrors: ValidationError[];
  data: GuestData[] | null;
  loading: boolean;
  onConfirm: () => void;
  onBack: () => void;
}> = ({ validationErrors, data, loading, onConfirm, onBack }) => {
  const hasErrors = validationErrors.some(error => error.type === 'error');
  const hasWarnings = validationErrors.some(error => error.type === 'warning');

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

      {/* Validation Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-600" />
            <span className="font-medium text-blue-900">Total Records</span>
          </div>
          <p className="text-2xl font-bold text-blue-700 mt-1">{data?.length || 0}</p>
        </div>

        <div className={`border rounded-lg p-4 ${hasErrors ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'}`}>
          <div className="flex items-center gap-2">
            <AlertCircle className={`h-5 w-5 ${hasErrors ? 'text-red-600' : 'text-green-600'}`} />
            <span className={`font-medium ${hasErrors ? 'text-red-900' : 'text-green-900'}`}>Errors</span>
          </div>
          <p className={`text-2xl font-bold mt-1 ${hasErrors ? 'text-red-700' : 'text-green-700'}`}>
            {validationErrors.filter(e => e.type === 'error').length}
          </p>
        </div>

        <div className={`border rounded-lg p-4 ${hasWarnings ? 'bg-yellow-50 border-yellow-200' : 'bg-green-50 border-green-200'}`}>
          <div className="flex items-center gap-2">
            <AlertCircle className={`h-5 w-5 ${hasWarnings ? 'text-yellow-600' : 'text-green-600'}`} />
            <span className={`font-medium ${hasWarnings ? 'text-yellow-900' : 'text-green-900'}`}>Warnings</span>
          </div>
          <p className={`text-2xl font-bold mt-1 ${hasWarnings ? 'text-yellow-700' : 'text-green-700'}`}>
            {validationErrors.filter(e => e.type === 'warning').length}
          </p>
        </div>
      </div>

      {/* Error Details */}
      {validationErrors.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-900 mb-3">Issues Found</h3>
          <div className="space-y-3">
            {validationErrors.map((error, index) => (
              <div key={index} className={`border rounded-lg p-4 ${
                error.type === 'error' ? 'bg-red-50 border-red-200' : 'bg-yellow-50 border-yellow-200'
              }`}>
                <div className="flex items-start gap-3">
                  <AlertCircle className={`h-5 w-5 mt-0.5 ${
                    error.type === 'error' ? 'text-red-600' : 'text-yellow-600'
                  }`} />
                  <div>
                    <h4 className={`font-medium ${
                      error.type === 'error' ? 'text-red-900' : 'text-yellow-900'
                    }`}>
                      {error.title}
                    </h4>
                    <p className={`text-sm mt-1 ${
                      error.type === 'error' ? 'text-red-700' : 'text-yellow-700'
                    }`}>
                      {error.message}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Data Preview */}
      {data && data.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-900 mb-3">Data Preview</h3>
          <div className="overflow-x-auto border rounded-lg">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">RSVP</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {data.slice(0, 5).map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">{row.name}</td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">{row.email}</td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">{row.phoneNo}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        row.rsvpStatus === 'confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {row.rsvpStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {data.length > 5 && (
              <div className="bg-gray-50 px-4 py-3 text-sm text-gray-600 text-center">
                ... and {data.length - 5} more records
              </div>
            )}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
        >
          Back to Upload
        </button>
        <button
          onClick={onConfirm}
          disabled={hasErrors || loading || !data}
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? 'Processing...' : 'Proceed to Import'}
        </button>
      </div>
    </div>
  );
};

const ConfirmationStep: React.FC<{
  data: GuestData[] | null;
  onReset: () => void;
}> = ({ data, onReset }) => (
  <div className="p-8 text-center">
    <div className="mb-6">
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <CheckCircle className="h-8 w-8 text-green-600" />
      </div>
      <h2 className="text-2xl font-semibold text-gray-900 mb-2">Import Successful!</h2>
      <p className="text-gray-600">Your guest list has been successfully imported</p>
    </div>

    <div className="bg-gray-50 rounded-lg p-6 mb-6">
      <div className="grid grid-cols-2 gap-4 text-center">
        <div>
          <p className="text-3xl font-bold text-green-600">{data?.length || 0}</p>
          <p className="text-sm text-gray-600">Guests Imported</p>
        </div>
        <div>
          <p className="text-3xl font-bold text-blue-600">{data?.filter(g => g.rsvpStatus === 'confirmed').length || 0}</p>
          <p className="text-sm text-gray-600">Confirmed RSVPs</p>
        </div>
      </div>
    </div>

    <div className="flex gap-4 justify-center">
      <button
        onClick={onReset}
        className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
      >
        Import Another List
      </button>
      <button className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
        View Guest List
      </button>
    </div>
  </div>
);

export default EventGuestUpload;