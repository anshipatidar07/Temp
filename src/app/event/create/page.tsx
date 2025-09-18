// // "use client"
// // import React, { useState, useEffect } from 'react';
// // import {
// //   Box,
// //   Card,
// //   CardContent,
// //   TextField,
// //   Button,
// //   Typography,
// //   IconButton,
// //   Stepper,
// //   Step,
// //   StepButton,
// //   Container,
// //   Grid,
// //   InputAdornment,
// //   CircularProgress, // NEW
// //   Snackbar,         // NEW
// //   Alert,            // NEW
// // } from '@mui/material';
// // import { DatePicker } from '@mui/x-date-pickers/DatePicker';
// // import { TimePicker } from '@mui/x-date-pickers/TimePicker';
// // import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
// // import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
// // import { 
// //   Close as CloseIcon, 
// //   ArrowBack as ArrowBackIcon,
// //   AccessTime as TimeIcon 
// // } from '@mui/icons-material';
// // import { format, differenceInDays, addDays } from 'date-fns';
// // import { useRouter } from 'next/navigation'; // NEW

// // interface WeddingFormData {
// //   weddingName: string;
// //   primaryContact: string;
// //   contactDetails: string;
// //   startDate: Date | null;
// //   endDate: Date | null;
// //   ceremonyTime: string;
// //   receptionTime: string;
// //   eventDuration: string;
// //   checkInTime: string;
// //   checkOutTime: string;
// //   specialRequirements: string;
// // }

// // interface CreateWeddingProps {
// //   onClose?: () => void;
// //   onSave?: (data: WeddingFormData, isDraft: boolean) => void;
// // }

// // const CreateWedding: React.FC<CreateWeddingProps> = ({ onClose, onSave }) => {
// //   const router = useRouter(); // NEW

// //   const [currentPage, setCurrentPage] = useState<1 | 2>(1);
// //   const [formData, setFormData] = useState<WeddingFormData>({
// //     weddingName: '',
// //     primaryContact: '',
// //     contactDetails: '',
// //     startDate: new Date(),
// //     endDate: addDays(new Date(), 1),
// //     ceremonyTime: '',
// //     receptionTime: '',
// //     eventDuration: '2 days',
// //     checkInTime: '',
// //     checkOutTime: '',
// //     specialRequirements: '',
// //   });

// //   const [errors, setErrors] = useState<Partial<WeddingFormData>>({});
// //   const [submitting, setSubmitting] = useState(false); // NEW
// //   const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({ open: false, message: '', severity: 'success' }); // NEW

// //   const steps = ['', ''];
// //   const activeStep = currentPage - 1;

// //   useEffect(() => {
// //     if (formData.startDate && formData.endDate) {
// //       const days = differenceInDays(formData.endDate, formData.startDate) + 1;
// //       let duration = '';
// //       if (days === 1) {
// //         duration = '1 day';
// //       } else if (days <= 7) {
// //         duration = `${days} days`;
// //       } else {
// //         const weeks = Math.floor(days / 7);
// //         const remainingDays = days % 7;
// //         if (remainingDays === 0) {
// //           duration = weeks === 1 ? '1 week' : `${weeks} weeks`;
// //         } else {
// //           duration = `${weeks} week${weeks > 1 ? 's' : ''} ${remainingDays} day${remainingDays > 1 ? 's' : ''}`;
// //         }
// //       }
// //       setFormData(prev => ({ ...prev, eventDuration: duration }));
// //     }
// //   }, [formData.startDate, formData.endDate]);

// //   const handleDateChange = (field: 'startDate' | 'endDate') => (date: Date | null) => {
// //     setFormData(prev => {
// //       const newData: WeddingFormData = { ...prev, [field]: date } as WeddingFormData;
// //       if (field === 'startDate' && date && prev.endDate && date > prev.endDate) {
// //         newData.endDate = addDays(date, 1);
// //       }
// //       if (field === 'endDate' && date && prev.startDate && date < prev.startDate) {
// //         newData.startDate = addDays(date, -1);
// //       }
// //       return newData;
// //     });
// //     if (errors[field]) {
// //       setErrors(prev => ({ ...prev, [field]: '' }));
// //     }
// //   };

// //   const handleInputChange = (field: keyof WeddingFormData) => (
// //     event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | { target: { value: string } }
// //   ) => {
// //     const value = event.target.value;
// //     setFormData(prev => ({ ...prev, [field]: value }));
// //     if (errors[field]) {
// //       setErrors(prev => ({ ...prev, [field]: '' }));
// //     }
// //   };

// //   const validatePage1 = (): boolean => {
// //     const newErrors: Partial<WeddingFormData> = {};
// //     if (!formData.weddingName.trim()) newErrors.weddingName = 'Wedding name is required';
// //     if (!formData.primaryContact.trim()) newErrors.primaryContact = 'Primary contact person is required';
// //     if (!formData.contactDetails.trim()) {
// //       newErrors.contactDetails = 'Phone number is required';
// //     } else {
// //       const phoneRegex = /^\+?\d{10,15}$/;
// //       if (!phoneRegex.test(formData.contactDetails.trim())) {
// //         newErrors.contactDetails = 'Please enter a valid phone number';
// //       }
// //     }
// //     setErrors(newErrors);
// //     return Object.keys(newErrors).length === 0;
// //   };

// //   const validatePage2 = (): boolean => {
// //     const newErrors: Partial<WeddingFormData> = {};
// //     if (!formData.startDate) newErrors.startDate = 'Start date is required';
// //     if (!formData.endDate) newErrors.endDate = 'End date is required';
// //     if (formData.startDate && formData.endDate && formData.startDate > formData.endDate) {
// //       newErrors.endDate = 'End date must be after start date';
// //     }
// //     setErrors(newErrors);
// //     return Object.keys(newErrors).length === 0;
// //   };

// //   // NEW: Prepare payload and POST to API
// //   const submitToApi = async (data: WeddingFormData, isDraft: boolean) => {
// //     try {
// //       setSubmitting(true);

// //       const payload = {
// //         name: data.weddingName,
// //         primaryContact: data.primaryContact,
// //         contactDetails: data.contactDetails,
// //         // Serialize dates to ISO strings (or null if missing)
// //        startDate: data.startDate ? data.startDate.toISOString() : null,
// //         endDate: data.endDate ? data.endDate.toISOString() : null,
// //         ceremonyTime: data.ceremonyTime || null,
// //         receptionTime: data.receptionTime || null,
// //         eventDuration: data.eventDuration,
// //         checkInTime: data.checkInTime || null,
// //         checkOutTime: data.checkOutTime || null,
// //         description: data.specialRequirements || '',
// //         isDraft,
// //       };

// //     const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/events/create`, {
// //         method: 'POST',
// //         headers: { 'Content-Type': 'application/json' },
// //         body: JSON.stringify(payload),
// //       });

// //       if (!res.ok) {
// //         const errText = await res.text().catch(() => '');
// //         console.log("error saving the data ")
// //         throw new Error(errText || `Request failed with status ${res.status}`);
// //       }

// //       // Optional: parse response if needed
// //       // const result = await res.json();

// //       if (onSave) onSave(data, isDraft);

// //       setSnackbar({ open: true, message: isDraft ? 'Draft saved.' : 'Event created successfully.', severity: 'success' });

// //       // Navigate to /resort only after a successful creation (non-draft)
// //       if (!isDraft) {
// //         router.push('/resort');
// //       }
// //     } catch (e: unknown) {
// //   const err = e as Error;
// //   setSnackbar({
// //     open: true,
// //     message: err.message || 'Something went wrong.',
// //     severity: 'error',
// //   });
// // }
// //   };

// //   const handleNext = async () => {
// //     if (currentPage === 1) {
// //       if (validatePage1()) setCurrentPage(2);
// //     } else {
// //       if (validatePage2()) {
// //         // Final submit to API as a non-draft
// //         await submitToApi(formData, false);
// //       }
// //     }
// //   };

// //   const handleBack = () => {
// //     if (currentPage === 2) setCurrentPage(1);
// //   };

// //   const handleSaveAsDraft = async () => {
// //     // Can save draft from any page; optional: validate minimal fields or none
// //     await submitToApi(formData, true);
// //   };

// //   const renderPage1 = () => (
// //     <>
// //       <Typography variant="h6" fontWeight="500" sx={{ mb: 3, color: 'text.primary' }}>
// //         Wedding Details
// //       </Typography>
// //       <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
// //         <Box>
// //           <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
// //             Wedding Name
// //           </Typography>
// //           <TextField
// //             fullWidth
// //             placeholder="e.g. Sarah & David"
// //             value={formData.weddingName}
// //             onChange={handleInputChange('weddingName')}
// //             error={!!errors.weddingName}
// //             helperText={errors.weddingName}
// //             variant="outlined"
// //             sx={{
// //               '& .MuiOutlinedInput-root': {
// //                 backgroundColor: '#f5f5f5',
// //                 '& fieldset': { borderColor: '#e0e0e0' },
// //                 '&:hover fieldset': { borderColor: '#bdbdbd' },
// //                 '&.Mui-focused fieldset': { borderColor: '#e91e63' },
// //               },
// //             }}
// //           />
// //         </Box>
// //         <Box>
// //           <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
// //             Primary Contact Person
// //           </Typography>
// //           <TextField
// //             fullWidth
// //             placeholder="e.g. Emily Carter"
// //             value={formData.primaryContact}
// //             onChange={handleInputChange('primaryContact')}
// //             error={!!errors.primaryContact}
// //             helperText={errors.primaryContact}
// //             variant="outlined"
// //             sx={{
// //               '& .MuiOutlinedInput-root': {
// //                 backgroundColor: '#f5f5f5',
// //                 '& fieldset': { borderColor: '#e0e0e0' },
// //                 '&:hover fieldset': { borderColor: '#bdbdbd' },
// //                 '&.Mui-focused fieldset': { borderColor: '#e91e63' },
// //               },
// //             }}
// //           />
// //         </Box>
// //         <Box>
// //           <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
// //             Phone Number
// //           </Typography>
// //           <TextField
// //             fullWidth
// //             placeholder="e.g. +91 9876543210"
// //             value={formData.contactDetails}
// //             onChange={handleInputChange('contactDetails')}
// //             error={!!errors.contactDetails}
// //             helperText={errors.contactDetails}
// //             variant="outlined"
// //             sx={{
// //               '& .MuiOutlinedInput-root': {
// //                 backgroundColor: '#f5f5f5',
// //                 '& fieldset': { borderColor: '#e0e0e0' },
// //                 '&:hover fieldset': { borderColor: '#bdbdbd' },
// //                 '&.Mui-focused fieldset': { borderColor: '#e91e63' },
// //               },
// //             }}
// //           />
// //         </Box>
// //       </Box>
// //     </>
// //   );

// //   const renderPage2 = () => (
// //     <>
// //       <Typography variant="h6" fontWeight="500" sx={{ mb: 3, color: 'text.primary' }}>
// //         Event Timeline
// //       </Typography>
// //       <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
// //         <Box>
// //           <Typography variant="body1" fontWeight="500" sx={{ mb: 2, color: 'text.primary' }}>
// //             Date & Time
// //           </Typography>
// //           <LocalizationProvider dateAdapter={AdapterDateFns}>
// //             <Grid container spacing={2}>
// //               <Grid item xs={6}>
// //                 <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
// //                   Start Date
// //                 </Typography>
// //                 <DatePicker
// //                   value={formData.startDate}
// //                   onChange={handleDateChange('startDate')}
// //                   slotProps={{
// //                     textField: {
// //                       fullWidth: true,
// //                       error: !!errors.startDate,
// //                       helperText: errors.startDate,
// //                       sx: {
// //                         '& .MuiOutlinedInput-root': {
// //                           backgroundColor: '#f5f5f5',
// //                           '& fieldset': { borderColor: '#e0e0e0' },
// //                           '&:hover fieldset': { borderColor: '#bdbdbd' },
// //                           '&.Mui-focused fieldset': { borderColor: '#e91e63' },
// //                         },
// //                       }
// //                     }
// //                   }}
// //                 />
// //               </Grid>
// //               <Grid item xs={6}>
// //                 <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
// //                   End Date
// //                 </Typography>
// //                 <DatePicker
// //                   value={formData.endDate}
// //                   onChange={handleDateChange('endDate')}
// //                   minDate={formData.startDate || undefined}
// //                   slotProps={{
// //                     textField: {
// //                       fullWidth: true,
// //                       error: !!errors.endDate,
// //                       helperText: errors.endDate,
// //                       sx: {
// //                         '& .MuiOutlinedInput-root': {
// //                           backgroundColor: '#f5f5f5',
// //                           '& fieldset': { borderColor: '#e0e0e0' },
// //                           '&:hover fieldset': { borderColor: '#bdbdbd' },
// //                           '&.Mui-focused fieldset': { borderColor: '#e91e63' },
// //                         },
// //                       }
// //                     }
// //                   }}
// //                 />
// //               </Grid>
// //             </Grid>
// //           </LocalizationProvider>
// //         </Box>

// //         <Box>
// //           <Box>
// //             <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
// //               Event Duration
// //             </Typography>
// //             <TextField
// //               fullWidth
// //               value={formData.eventDuration}
// //               InputProps={{
// //                 readOnly: true,
// //                 endAdornment: (
// //                   <InputAdornment position="end">
// //                     <TimeIcon sx={{ color: 'text.secondary' }} />
// //                   </InputAdornment>
// //                 ),
// //               }}
// //               sx={{
// //                 backgroundColor: '#f9f9f9',
// //                 '& .MuiOutlinedInput-root': {
// //                   backgroundColor: '#f9f9f9',
// //                   '& fieldset': { borderColor: '#e0e0e0' },
// //                   '&:hover fieldset': { borderColor: '#e0e0e0' },
// //                   '&.Mui-focused fieldset': { borderColor: '#e0e0e0' },
// //                 },
// //                 '& .MuiInputBase-input': {
// //                   color: 'text.secondary',
// //                   cursor: 'default',
// //                 },
// //               }}
// //             />
// //             <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
// //               Duration is automatically calculated based on selected dates
// //             </Typography>
// //           </Box>
// //         </Box>

// //         <Box>
// //           <Typography variant="body1" fontWeight="500" sx={{ mb: 2, color: 'text.primary' }}>
// //             Additional Settings (Optional)
// //           </Typography>
// //           <LocalizationProvider dateAdapter={AdapterDateFns}>
// //             <Grid container spacing={2}>
// //               <Grid item xs={6}>
// //                 <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
// //                   Check-in Time
// //                 </Typography>
// //                 <TimePicker
// //                   value={formData.checkInTime ? new Date(`1970-01-01T${formData.checkInTime}`) : null}
// //                   onChange={(time) => {
// //                     setFormData(prev => ({
// //                       ...prev,
// //                       checkInTime: time ? format(time, 'HH:mm') : ''
// //                     }));
// //                   }}
// //                   slotProps={{
// //                     textField: {
// //                       fullWidth: true,
// //                       placeholder: "Select Time",
// //                       sx: {
// //                         '& .MuiOutlinedInput-root': {
// //                           backgroundColor: '#f5f5f5',
// //                           '& fieldset': { borderColor: '#e0e0e0' },
// //                           '&:hover fieldset': { borderColor: '#bdbdbd' },
// //                           '&.Mui-focused fieldset': { borderColor: '#e91e63' },
// //                         },
// //                       }
// //                     }
// //                   }}
// //                 />
// //               </Grid>
// //               <Grid item xs={6}>
// //                 <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
// //                   Check-out Time
// //                 </Typography>
// //                 <TimePicker
// //                   value={formData.checkOutTime ? new Date(`1970-01-01T${formData.checkOutTime}`) : null}
// //                   onChange={(time) => {
// //                     setFormData(prev => ({
// //                       ...prev,
// //                       checkOutTime: time ? format(time, 'HH:mm') : ''
// //                     }));
// //                   }}
// //                   slotProps={{
// //                     textField: {
// //                       fullWidth: true,
// //                       placeholder: "Select Time",
// //                       sx: {
// //                         '& .MuiOutlinedInput-root': {
// //                           backgroundColor: '#f5f5f5',
// //                           '& fieldset': { borderColor: '#e0e0e0' },
// //                           '&:hover fieldset': { borderColor: '#bdbdbd' },
// //                           '&.Mui-focused fieldset': { borderColor: '#e91e63' },
// //                         },
// //                       }
// //                     }
// //                   }}
// //                 />
// //               </Grid>
// //             </Grid>
// //           </LocalizationProvider>
// //         </Box>

// //         <Box>
// //           <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
// //             Description
// //           </Typography>
// //           <TextField
// //             fullWidth
// //             multiline
// //             rows={4}
// //             placeholder="Enter any description..."
// //             value={formData.specialRequirements}
// //             onChange={handleInputChange('specialRequirements')}
// //             sx={{
// //               '& .MuiOutlinedInput-root': {
// //                 backgroundColor: '#f5f5f5',
// //                 '& fieldset': { borderColor: '#e0e0e0' },
// //                 '&:hover fieldset': { borderColor: '#bdbdbd' },
// //                 '&.Mui-focused fieldset': { borderColor: '#e91e63' },
// //               },
// //             }}
// //           />
// //         </Box>
// //       </Box>
// //     </>
// //   );

// //   return (
// //     <Container maxWidth="md" sx={{ py: 4 }}>
// //       <Card elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: 2 }}>
// //         <Box sx={{ p: 3, pb: 1 }}>
// //           <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
// //             <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
// //               {currentPage === 2 && (
// //                 <IconButton onClick={handleBack} size="small" disabled={submitting}>
// //                   <ArrowBackIcon />
// //                 </IconButton>
// //               )}
// //               <Typography variant="h5" fontWeight="600" color="text.primary">
// //                 Create Wedding
// //               </Typography>
// //             </Box>
// //             <IconButton onClick={onClose} size="small" disabled={submitting}>
// //               <CloseIcon />
// //             </IconButton>
// //           </Box>

// //           <Box sx={{ mb: 4 }}>
// //             <Stepper activeStep={activeStep} alternativeLabel>
// //               {steps.map((_, index) => (
// //                 <Step key={index}>
// //                   <StepButton
// //                     disabled={submitting}
// //                     sx={{
// //                       '& .MuiStepIcon-root': {
// //                         width: 12,
// //                         height: 12,
// //                         '&.Mui-active': { color: '#e91e63' },
// //                         '&.Mui-completed': { color: '#e0e0e0' },
// //                       },
// //                     }}
// //                   />
// //                 </Step>
// //               ))}
// //             </Stepper>
// //           </Box>
// //         </Box>

// //         <CardContent sx={{ pt: 0 }}>
// //           {currentPage === 1 ? renderPage1() : renderPage2()}

// //           <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
// //             <Box>
// //               {currentPage === 2 && (
// //                 <Button
// //                   variant="outlined"
// //                   onClick={handleBack}
// //                   disabled={submitting}
// //                   sx={{
// //                     color: 'text.secondary',
// //                     borderColor: '#e0e0e0',
// //                     textTransform: 'none',
// //                     px: 3,
// //                     py: 1,
// //                     '&:hover': { borderColor: '#bdbdbd', backgroundColor: 'transparent' },
// //                   }}
// //                 >
// //                   Back
// //                 </Button>
// //               )}
// //             </Box>

// //             <Box sx={{ display: 'flex', gap: 2 }}>
// //               <Button
// //                 variant="outlined"
// //                 onClick={handleSaveAsDraft}
// //                 disabled={submitting}
// //                 sx={{
// //                   color: 'text.secondary',
// //                   borderColor: '#e0e0e0',
// //                   textTransform: 'none',
// //                   px: 3,
// //                   py: 1,
// //                   '&:hover': { borderColor: '#bdbdbd', backgroundColor: 'transparent' },
// //                 }}
// //               >
// //                 {submitting ? (
// //                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
// //                     <CircularProgress size={16} />
// //                     Saving...
// //                   </Box>
// //                 ) : (
// //                   'Save as Draft'
// //                 )}
// //               </Button>

// //               <Button
// //                 variant="contained"
// //                 onClick={handleNext}
// //                 disabled={submitting}
// //                 sx={{
// //                   backgroundColor: '#e91e63',
// //                   textTransform: 'none',
// //                   px: 4,
// //                   py: 1,
// //                   '&:hover': { backgroundColor: '#d81b60' },
// //                 }}
// //               >
// //                 {submitting ? (
// //                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
// //                     <CircularProgress size={16} sx={{ color: 'white' }} />
// //                     {currentPage === 1 ? 'Next' : 'Creating...'}
// //                   </Box>
// //                 ) : currentPage === 1 ? 'Next' : 'Create'}
// //               </Button>
// //             </Box>
// //           </Box>
// //         </CardContent>
// //       </Card>

// //       <Snackbar
// //         open={snackbar.open}
// //         autoHideDuration={3000}
// //         onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
// //         anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
// //       >
// //         <Alert severity={snackbar.severity} onClose={() => setSnackbar(prev => ({ ...prev, open: false }))} variant="filled">
// //           {snackbar.message}
// //         </Alert>
// //       </Snackbar>
// //     </Container>
// //   );
// // };

// // export default CreateWedding;


// "use client"
// import React, { useState, useEffect } from 'react';
// import {
//   Box,
//   Card,
//   CardContent,
//   TextField,
//   Button,
//   Typography,
//   IconButton,
//   Stepper,
//   Step,
//   StepButton,
//   Container,
//   Grid,
//   InputAdornment,
//   CircularProgress,
//   Snackbar,
//   Alert,
// } from '@mui/material';
// import { DatePicker } from '@mui/x-date-pickers/DatePicker';
// import { TimePicker } from '@mui/x-date-pickers/TimePicker';
// import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
// import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
// import {
//   Close as CloseIcon,
//   ArrowBack as ArrowBackIcon,
//   AccessTime as TimeIcon
// } from '@mui/icons-material';
// import { format, differenceInDays, addDays } from 'date-fns';
// import { useRouter } from 'next/navigation';

// interface WeddingFormData {
//   weddingName: string;
//   primaryContact: string;
//   contactDetails: string;
//   startDate: Date | null;
//   endDate: Date | null;
//   ceremonyTime: string;
//   receptionTime: string;
//   eventDuration: string;
//   checkInTime: string;
//   checkOutTime: string;
//   specialRequirements: string;
// }

// export default function Page() {
//   const router = useRouter();

//   const [currentPage, setCurrentPage] = useState<1 | 2>(1);
//   const [formData, setFormData] = useState<WeddingFormData>({
//     weddingName: '',
//     primaryContact: '',
//     contactDetails: '',
//     // normalize to start-of-day to reduce timezone surprises
//     startDate: new Date(new Date().setHours(0, 0, 0, 0)),
//     endDate: addDays(new Date(new Date().setHours(0, 0, 0, 0)), 1),
//     ceremonyTime: '',
//     receptionTime: '',
//     eventDuration: '2 days',
//     checkInTime: '',
//     checkOutTime: '',
//     specialRequirements: '',
//   });

//   const [errors, setErrors] = useState<Partial<WeddingFormData>>({});
//   const [submitting, setSubmitting] = useState(false);
//   const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({ open: false, message: '', severity: 'success' });

//   const steps = ['', ''];
//   const activeStep = currentPage - 1;

//   useEffect(() => {
//     if (formData.startDate && formData.endDate) {
//       const days = differenceInDays(formData.endDate, formData.startDate) + 1;
//       let duration = '';
//       if (days === 1) {
//         duration = '1 day';
//       } else if (days <= 7) {
//         duration = `${days} days`;
//       } else {
//         const weeks = Math.floor(days / 7);
//         const remainingDays = days % 7;
//         if (remainingDays === 0) {
//           duration = weeks === 1 ? '1 week' : `${weeks} weeks`;
//         } else {
//           duration = `${weeks} week${weeks > 1 ? 's' : ''} ${remainingDays} day${remainingDays > 1 ? 's' : ''}`;
//         }
//       }
//       setFormData(prev => ({ ...prev, eventDuration: duration }));
//     }
//   }, [formData.startDate, formData.endDate]);

//   const handleDateChange = (field: 'startDate' | 'endDate') => (date: Date | null) => {
//     setFormData(prev => {
//       // Handle the two special cases where the other date needs adjusting
//       if (field === 'startDate' && date) {
//         if (prev.endDate && date > prev.endDate) {
//           return { ...prev, startDate: date, endDate: addDays(date, 1) };
//         }
//         return { ...prev, startDate: date };
//       }

//       if (field === 'endDate' && date) {
//         if (prev.startDate && date < prev.startDate) {
//           return { ...prev, endDate: date, startDate: addDays(date, -1) };
//         }
//         return { ...prev, endDate: date };
//       }

//       // default fallback
//       return { ...prev, [field]: date } as WeddingFormData;
//     });

//     if (errors[field]) {
//       setErrors(prev => ({ ...prev, [field]: '' }));
//     }
//   };

//   const handleInputChange = (field: keyof WeddingFormData) => (
//     event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | { target: { value: string } }
//   ) => {
//     const value = event.target.value;
//     setFormData(prev => ({ ...prev, [field]: value } as WeddingFormData));
//     if (errors[field]) {
//       setErrors(prev => ({ ...prev, [field]: '' }));
//     }
//   };

//   const validatePage1 = (): boolean => {
//     const newErrors: Partial<WeddingFormData> = {};
//     if (!formData.weddingName.trim()) newErrors.weddingName = 'Wedding name is required';
//     if (!formData.primaryContact.trim()) newErrors.primaryContact = 'Primary contact person is required';
//     if (!formData.contactDetails.trim()) {
//       newErrors.contactDetails = 'Phone number is required';
//     } else {
//       const phoneRegex = /^\+?\d{10,15}$/;
//       if (!phoneRegex.test(formData.contactDetails.trim())) {
//         newErrors.contactDetails = 'Please enter a valid phone number';
//       }
//     }
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const validatePage2 = (): boolean => {
//     const newErrors: Partial<WeddingFormData> = {};
//     if (!formData.startDate) newErrors.startDate = 'Start date is required';
//     if (!formData.endDate) newErrors.endDate = 'End date is required';
//     if (formData.startDate && formData.endDate && formData.startDate > formData.endDate) {
//       newErrors.endDate = 'End date must be after start date';
//     }
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const submitToApi = async (data: WeddingFormData, isDraft: boolean) => {
//     try {
//       setSubmitting(true);

//       const payload = {
//         name: data.weddingName,
//         primaryContact: data.primaryContact,
//         contactDetails: data.contactDetails,
//         startDate: data.startDate ? data.startDate.toISOString() : null,
//         endDate: data.endDate ? data.endDate.toISOString() : null,
//         ceremonyTime: data.ceremonyTime || null,
//         receptionTime: data.receptionTime || null,
//         eventDuration: data.eventDuration,
//         checkInTime: data.checkInTime || null,
//         checkOutTime: data.checkOutTime || null,
//         description: data.specialRequirements || '',
//         isDraft,
//       };

//       // fallback if env missing (prevents "undefined/..." fetch)
//       const apiBase = process.env.NEXT_PUBLIC_API_URL ?? '';
//       const res = await fetch(`${apiBase}/api/events/create`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(payload),
//       });

//       if (!res.ok) {
//         const errText = await res.text().catch(() => '');
//         throw new Error(errText || `Request failed with status ${res.status}`);
//       }

//       setSnackbar({ open: true, message: isDraft ? 'Draft saved.' : 'Event created successfully.', severity: 'success' });

//       if (!isDraft) {
//         router.push('/resort');
//       }
//     } catch (e: unknown) {
//       const err = e instanceof Error ? e : new Error('Something went wrong.');
//       setSnackbar({
//         open: true,
//         message: err.message || 'Something went wrong.',
//         severity: 'error',
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleNext = async () => {
//     if (currentPage === 1) {
//       if (validatePage1()) setCurrentPage(2);
//     } else {
//       if (validatePage2()) {
//         await submitToApi(formData, false);
//       }
//     }
//   };

//   const handleBack = () => {
//     if (currentPage === 2) setCurrentPage(1);
//   };

//   const handleSaveAsDraft = async () => {
//     await submitToApi(formData, true);
//   };

//   const renderPage1 = () => (
//     <>
//       <Typography variant="h6" fontWeight="500" sx={{ mb: 3, color: 'text.primary' }}>
//         Wedding Details
//       </Typography>
//       <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
//         <Box>
//           <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
//             Wedding Name
//           </Typography>
//           <TextField
//             fullWidth
//             placeholder="e.g. Sarah & David"
//             value={formData.weddingName}
//             onChange={handleInputChange('weddingName')}
//             error={!!errors.weddingName}
//             helperText={errors.weddingName}
//             variant="outlined"
//             sx={{
//               '& .MuiOutlinedInput-root': {
//                 backgroundColor: '#f5f5f5',
//                 '& fieldset': { borderColor: '#e0e0e0' },
//                 '&:hover fieldset': { borderColor: '#bdbdbd' },
//                 '&.Mui-focused fieldset': { borderColor: '#e91e63' },
//               },
//             }}
//           />
//         </Box>
//         <Box>
//           <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
//             Primary Contact Person
//           </Typography>
//           <TextField
//             fullWidth
//             placeholder="e.g. Emily Carter"
//             value={formData.primaryContact}
//             onChange={handleInputChange('primaryContact')}
//             error={!!errors.primaryContact}
//             helperText={errors.primaryContact}
//             variant="outlined"
//             sx={{
//               '& .MuiOutlinedInput-root': {
//                 backgroundColor: '#f5f5f5',
//                 '& fieldset': { borderColor: '#e0e0e0' },
//                 '&:hover fieldset': { borderColor: '#bdbdbd' },
//                 '&.Mui-focused fieldset': { borderColor: '#e91e63' },
//               },
//             }}
//           />
//         </Box>
//         <Box>
//           <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
//             Phone Number
//           </Typography>
//           <TextField
//             fullWidth
//             placeholder="e.g. +91 9876543210"
//             value={formData.contactDetails}
//             onChange={handleInputChange('contactDetails')}
//             error={!!errors.contactDetails}
//             helperText={errors.contactDetails}
//             variant="outlined"
//             sx={{
//               '& .MuiOutlinedInput-root': {
//                 backgroundColor: '#f5f5f5',
//                 '& fieldset': { borderColor: '#e0e0e0' },
//                 '&:hover fieldset': { borderColor: '#bdbdbd' },
//                 '&.Mui-focused fieldset': { borderColor: '#e91e63' },
//               },
//             }}
//           />
//         </Box>
//       </Box>
//     </>
//   );

//   const renderPage2 = () => (
//     <>
//       <Typography variant="h6" fontWeight="500" sx={{ mb: 3, color: 'text.primary' }}>
//         Event Timeline
//       </Typography>
//       <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
//         <Box>
//           <Typography variant="body1" fontWeight="500" sx={{ mb: 2, color: 'text.primary' }}>
//             Date & Time
//           </Typography>
//           <LocalizationProvider dateAdapter={AdapterDateFns}>
//             <Grid container spacing={2}>
//               <Grid item xs={6}>
//                 <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
//                   Start Date
//                 </Typography>
//                 <DatePicker
//                   value={formData.startDate}
//                   onChange={handleDateChange('startDate')}
//                   slotProps={{
//                     textField: {
//                       fullWidth: true,
//                       error: !!errors.startDate,
//                       helperText: errors.startDate,
//                       sx: {
//                         '& .MuiOutlinedInput-root': {
//                           backgroundColor: '#f5f5f5',
//                           '& fieldset': { borderColor: '#e0e0e0' },
//                           '&:hover fieldset': { borderColor: '#bdbdbd' },
//                           '&.Mui-focused fieldset': { borderColor: '#e91e63' },
//                         },
//                       }
//                     }
//                   }}
//                 />
//               </Grid>
//               <Grid item xs={6}>
//                 <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
//                   End Date
//                 </Typography>
//                 <DatePicker
//                   value={formData.endDate}
//                   onChange={handleDateChange('endDate')}
//                   minDate={formData.startDate || undefined}
//                   slotProps={{
//                     textField: {
//                       fullWidth: true,
//                       error: !!errors.endDate,
//                       helperText: errors.endDate,
//                       sx: {
//                         '& .MuiOutlinedInput-root': {
//                           backgroundColor: '#f5f5f5',
//                           '& fieldset': { borderColor: '#e0e0e0' },
//                           '&:hover fieldset': { borderColor: '#bdbdbd' },
//                           '&.Mui-focused fieldset': { borderColor: '#e91e63' },
//                         },
//                       }
//                     }
//                   }}
//                 />
//               </Grid>
//             </Grid>
//           </LocalizationProvider>
//         </Box>

//         <Box>
//           <Box>
//             <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
//               Event Duration
//             </Typography>
//             <TextField
//               fullWidth
//               value={formData.eventDuration}
//               InputProps={{
//                 readOnly: true,
//                 endAdornment: (
//                   <InputAdornment position="end">
//                     <TimeIcon sx={{ color: 'text.secondary' }} />
//                   </InputAdornment>
//                 ),
//               }}
//               sx={{
//                 backgroundColor: '#f9f9f9',
//                 '& .MuiOutlinedInput-root': {
//                   backgroundColor: '#f9f9f9',
//                   '& fieldset': { borderColor: '#e0e0e0' },
//                   '&:hover fieldset': { borderColor: '#e0e0e0' },
//                   '&.Mui-focused fieldset': { borderColor: '#e0e0e0' },
//                 },
//                 '& .MuiInputBase-input': {
//                   color: 'text.secondary',
//                   cursor: 'default',
//                 },
//               }}
//             />
//             <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
//               Duration is automatically calculated based on selected dates
//             </Typography>
//           </Box>
//         </Box>

//         <Box>
//           <Typography variant="body1" fontWeight="500" sx={{ mb: 2, color: 'text.primary' }}>
//             Additional Settings (Optional)
//           </Typography>
//           <LocalizationProvider dateAdapter={AdapterDateFns}>
//             <Grid container spacing={2}>
//               <Grid item xs={6}>
//                 <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
//                   Check-in Time
//                 </Typography>
//                 <TimePicker
//                   value={formData.checkInTime ? new Date(`1970-01-01T${formData.checkInTime}`) : null}
//                   onChange={(time) => {
//                     setFormData(prev => ({
//                       ...prev,
//                       checkInTime: time ? format(time, 'HH:mm') : ''
//                     }));
//                   }}
//                   slotProps={{
//                     textField: {
//                       fullWidth: true,
//                       placeholder: "Select Time",
//                       sx: {
//                         '& .MuiOutlinedInput-root': {
//                           backgroundColor: '#f5f5f5',
//                           '& fieldset': { borderColor: '#e0e0e0' },
//                           '&:hover fieldset': { borderColor: '#bdbdbd' },
//                           '&.Mui-focused fieldset': { borderColor: '#e91e63' },
//                         },
//                       }
//                     }
//                   }}
//                 />
//               </Grid>
//               <Grid item xs={6}>
//                 <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
//                   Check-out Time
//                 </Typography>
//                 <TimePicker
//                   value={formData.checkOutTime ? new Date(`1970-01-01T${formData.checkOutTime}`) : null}
//                   onChange={(time) => {
//                     setFormData(prev => ({
//                       ...prev,
//                       checkOutTime: time ? format(time, 'HH:mm') : ''
//                     }));
//                   }}
//                   slotProps={{
//                     textField: {
//                       fullWidth: true,
//                       placeholder: "Select Time",
//                       sx: {
//                         '& .MuiOutlinedInput-root': {
//                           backgroundColor: '#f5f5f5',
//                           '& fieldset': { borderColor: '#e0e0e0' },
//                           '&:hover fieldset': { borderColor: '#bdbdbd' },
//                           '&.Mui-focused fieldset': { borderColor: '#e91e63' },
//                         },
//                       }
//                     }
//                   }}
//                 />
//               </Grid>
//             </Grid>
//           </LocalizationProvider>
//         </Box>

//         <Box>
//           <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
//             Description
//           </Typography>
//           <TextField
//             fullWidth
//             multiline
//             rows={4}
//             placeholder="Enter any description..."
//             value={formData.specialRequirements}
//             onChange={handleInputChange('specialRequirements')}
//             sx={{
//               '& .MuiOutlinedInput-root': {
//                 backgroundColor: '#f5f5f5',
//                 '& fieldset': { borderColor: '#e0e0e0' },
//                 '&:hover fieldset': { borderColor: '#bdbdbd' },
//                 '&.Mui-focused fieldset': { borderColor: '#e91e63' },
//               },
//             }}
//           />
//         </Box>
//       </Box>
//     </>
//   );

//   return (
//     <Container maxWidth="md" sx={{ py: 4 }}>
//       <Card elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: 2 }}>
//         <Box sx={{ p: 3, pb: 1 }}>
//           <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
//             <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//               {currentPage === 2 && (
//                 <IconButton onClick={handleBack} size="small" disabled={submitting}>
//                   <ArrowBackIcon />
//                 </IconButton>
//               )}
//               <Typography variant="h5" fontWeight="600" color="text.primary">
//                 Create Wedding
//               </Typography>
//             </Box>
//             <IconButton onClick={() => router.back()} size="small" disabled={submitting}>
//               <CloseIcon />
//             </IconButton>
//           </Box>

//           <Box sx={{ mb: 4 }}>
//             <Stepper activeStep={activeStep} alternativeLabel>
//               {steps.map((_, index) => (
//                 <Step key={index}>
//                   <StepButton
//                     disabled={submitting}
//                     sx={{
//                       '& .MuiStepIcon-root': {
//                         width: 12,
//                         height: 12,
//                         '&.Mui-active': { color: '#e91e63' },
//                         '&.Mui-completed': { color: '#e0e0e0' },
//                       },
//                     }}
//                   />
//                 </Step>
//               ))}
//             </Stepper>
//           </Box>
//         </Box>

//         <CardContent sx={{ pt: 0 }}>
//           {currentPage === 1 ? renderPage1() : renderPage2()}

//           <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
//             <Box>
//               {currentPage === 2 && (
//                 <Button
//                   variant="outlined"
//                   onClick={handleBack}
//                   disabled={submitting}
//                   sx={{
//                     color: 'text.secondary',
//                     borderColor: '#e0e0e0',
//                     textTransform: 'none',
//                     px: 3,
//                     py: 1,
//                     '&:hover': { borderColor: '#bdbdbd', backgroundColor: 'transparent' },
//                   }}
//                 >
//                   Back
//                 </Button>
//               )}
//             </Box>

//             <Box sx={{ display: 'flex', gap: 2 }}>
//               <Button
//                 variant="outlined"
//                 onClick={handleSaveAsDraft}
//                 disabled={submitting}
//                 sx={{
//                   color: 'text.secondary',
//                   borderColor: '#e0e0e0',
//                   textTransform: 'none',
//                   px: 3,
//                   py: 1,
//                   '&:hover': { borderColor: '#bdbdbd', backgroundColor: 'transparent' },
//                 }}
//               >
//                 {submitting ? (
//                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                     <CircularProgress size={16} />
//                     Saving...
//                   </Box>
//                 ) : (
//                   'Save as Draft'
//                 )}
//               </Button>

//               <Button
//                 variant="contained"
//                 onClick={handleNext}
//                 disabled={submitting}
//                 sx={{
//                   backgroundColor: '#e91e63',
//                   textTransform: 'none',
//                   px: 4,
//                   py: 1,
//                   '&:hover': { backgroundColor: '#d81b60' },
//                 }}
//               >
//                 {submitting ? (
//                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                     <CircularProgress size={16} sx={{ color: 'white' }} />
//                     {currentPage === 1 ? 'Next' : 'Creating...'}
//                   </Box>
//                 ) : currentPage === 1 ? 'Next' : 'Create'}
//               </Button>
//             </Box>
//           </Box>
//         </CardContent>
//       </Card>

//       <Snackbar
//         open={snackbar.open}
//         autoHideDuration={3000}
//         onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
//         anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
//       >
//         <Alert severity={snackbar.severity} onClose={() => setSnackbar(prev => ({ ...prev, open: false }))} variant="filled">
//           {snackbar.message}
//         </Alert>
//       </Snackbar>
//     </Container>
//   );
// }

// src/app/event/create/page.tsx
export default function CreateEventPage() {
  return <div>Create Event Page (Work in Progress)</div>;
}
