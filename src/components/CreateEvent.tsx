 

// "use client";
// import React, { useState, useEffect } from "react";

// import { useDispatch, useSelector } from "react-redux";
// import { RootState, AppDispatch } from "../lib/store";
// import {
//   fetchEventsStart,
//   fetchEventsSuccess,
//   fetchEventsFailure,
//   selectEvent,
//   Event,
// } from "../lib/features/event/eventSlice";
// import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
// import { DatePicker } from "@mui/x-date-pickers/DatePicker";
// import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
// import { enGB } from "date-fns/locale"; // DD/MM/YYYY locale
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
//   InputAdornment,
//   CircularProgress,
//   Snackbar,
//   Alert,
//   MenuItem, // ✅ Added MenuItem
// } from "@mui/material";
// import {
//   Close as CloseIcon,
//   ArrowBack as ArrowBackIcon,
//   AccessTime as TimeIcon,
// } from "@mui/icons-material";
// import { format, differenceInDays, addDays } from "date-fns";
// import { useSession } from "next-auth/react";
// import { useRouter } from "next/navigation";
// import CustomSnackbar from "../components/CustomSnackbar"; // adjust path as needed

// const useDispatched = () => (action: { type: string; payload?: unknown }) =>
//   console.log("Dispatching:", action.type);
// const addEvent = (event: unknown) => ({
//   type: "event/addEvent",
//   payload: event,
// });
// const selectedEvent = (event: unknown) => ({
//   type: "event/selectedEvent",
//   payload: event,
// });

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
//   isWedding: boolean;
// }

// type WeddingFormErrors = Partial<Record<keyof WeddingFormData, string>>;

// interface CreateWeddingProps {
//   onClose?: () => void;
//   onSave?: (data: WeddingFormData, isDraft: boolean) => void;
// }

// const CreateWedding: React.FC<CreateWeddingProps> = ({ onClose, onSave }) => {
//   const dispatch: AppDispatch = useDispatch();

//   const router = useRouter();
//   const { data: session } = useSession();
//   const dispatched = useDispatched();

//   // Detect mobile view
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     const checkMobile = () => {
//       setIsMobile(window.innerWidth <= 768); // Mobile breakpoint
//     };

//     checkMobile(); // Run at start
//     window.addEventListener("resize", checkMobile);

//     return () => window.removeEventListener("resize", checkMobile);
//   }, []);

//   // ✅ 1. Added Country Code State
//   const [countryCode, setCountryCode] = useState("+91");
//   // const countryCodes = [
//   //   { value: "+91", label: "IN +91" },
//   //   { value: "+1", label: "US +1" },
//   //   { value: "+44", label: "UK +44" },
//   //   { value: "+971", label: "UAE +971" },
//   // ];

//   const countryCodes = [
//     // India - Your priority
//     { code: "+91", label: "India (IN) +91" },

//     // Major Markets - High Priority
//     { code: "+1", label: "United States (US) +1" },
//     { code: "+86", label: "China (CN) +86" },
//     { code: "+62", label: "Indonesia (ID) +62" },
//     { code: "+92", label: "Pakistan (PK) +92" },
//     { code: "+55", label: "Brazil (BR) +55" },
//     { code: "+234", label: "Nigeria (NG) +234" },
//     { code: "+880", label: "Bangladesh (BD) +880" },
//     { code: "+7", label: "Russia (RU) +7" },
//     { code: "+52", label: "Mexico (MX) +52" },
//     { code: "+81", label: "Japan (JP) +81" },
//     { code: "+63", label: "Philippines (PH) +63" },
//     { code: "+20", label: "Egypt (EG) +20" },
//     { code: "+84", label: "Vietnam (VN) +84" },
//     { code: "+90", label: "Turkey (TR) +90" },
//     { code: "+49", label: "Germany (DE) +49" },
//     { code: "+44", label: "United Kingdom (GB) +44" },
//     { code: "+33", label: "France (FR) +33" },
//     { code: "+66", label: "Thailand (TH) +66" },
//     { code: "+27", label: "South Africa (ZA) +27" },
//     { code: "+82", label: "South Korea (KR) +82" },
//     { code: "+34", label: "Spain (ES) +34" },
//     { code: "+254", label: "Kenya (KE) +254" },
//     { code: "+39", label: "Italy (IT) +39" },
//     { code: "+98", label: "Iran (IR) +98" },
//     { code: "+48", label: "Poland (PL) +48" },
//     { code: "+60", label: "Malaysia (MY) +60" },
//     { code: "+61", label: "Australia (AU) +61" },
//     { code: "+966", label: "Saudi Arabia (SA) +966" },
//     { code: "+51", label: "Peru (PE) +51" },
//     { code: "+233", label: "Ghana (GH) +233" },
//   ];

//   const [currentPage, setCurrentPage] = useState<1 | 2>(1);
//   const [formData, setFormData] = useState<WeddingFormData>({
//     weddingName: "",
//     primaryContact: "",
//     contactDetails: "",
//     startDate: new Date(),
//     endDate: addDays(new Date(), 1),
//     ceremonyTime: "",
//     receptionTime: "",
//     eventDuration: "",
//     checkInTime: "",
//     checkOutTime: "",
//     specialRequirements: "",
//     isWedding: false,
//   });

//   const [errors, setErrors] = useState<WeddingFormErrors>({});
//   const [submitting, setSubmitting] = useState(false);
//   const [snackbar, setSnackbar] = useState<{
//     open: boolean;
//     message: string;
//     severity: "success" | "error";
//   }>({ open: false, message: "", severity: "success" });

//   const steps = ["", ""];
//   const activeStep = currentPage - 1;

//   useEffect(() => {
//     if (formData.startDate && formData.endDate) {
//       const days = differenceInDays(formData.endDate, formData.startDate) + 1;
//       let duration = "";

//       if (days < 1) {
//         duration = "Invalid Dates";
//       } else if (days === 1) {
//         duration = "1 day";
//       } else if (days <= 7) {
//         duration = `${days} days`;
//       } else {
//         const weeks = Math.floor(days / 7);
//         const remainingDays = days % 7;
//         const weekString = weeks === 1 ? "1 week" : `${weeks} weeks`;
//         const dayString =
//           remainingDays === 1 ? "1 day" : `${remainingDays} days`;

//         if (remainingDays === 0) {
//           duration = weekString;
//         } else if (weeks === 0) {
//           duration = dayString;
//         } else {
//           const parts = [];
//           if (weeks > 0) parts.push(weekString);
//           if (remainingDays > 0) parts.push(dayString);
//           duration = parts.join(" ");
//         }
//       }
//       setFormData((prev) => ({ ...prev, eventDuration: duration }));
//     }
//   }, [formData.startDate, formData.endDate]);

//   // Handler for text inputs (string fields)
//   const handleInputChange =
//     (field: keyof WeddingFormData) =>
//     (
//       event:
//         | React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//         | { target: { value: string } }
//     ) => {
//       const value = event.target.value;
//       setFormData((prev) => ({ ...prev, [field]: value }));
//       if (errors[field]) {
//         setErrors((prev) => ({ ...prev, [field]: undefined }));
//       }
//     };

//   const validatePage1 = (): boolean => {
//     const newErrors: WeddingFormErrors = {};
//     if (!formData.weddingName.trim())
//       newErrors.weddingName = "Event Name is required";
//     if (!formData.primaryContact.trim())
//       newErrors.primaryContact = "Primary contact person is required";
//     if (!formData.contactDetails.trim()) {
//       newErrors.contactDetails = "Phone number is required";
//     } else {
//       // Relaxed regex since we are validating just the number part now
//       const phoneRegex = /^\d{10}$/;
//       if (!phoneRegex.test(formData.contactDetails.trim())) {
//         newErrors.contactDetails =
//           "Please enter a valid phone number (digits only)";
//       }
//     }
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const validatePage2 = (): boolean => {
//     const newErrors: WeddingFormErrors = {};
//     if (!formData.startDate) newErrors.startDate = "Start date is required";
//     if (!formData.endDate) newErrors.endDate = "End date is required";

//     if (formData.startDate && formData.endDate) {
//       // 1. Check if dates are in correct order
//       if (formData.startDate > formData.endDate) {
//         newErrors.endDate = "End date must be after start date";
//       } 
      
//       // 2. Logic for same-day check-in/out
//       else if (
//         format(formData.startDate, "yyyy-MM-dd") === format(formData.endDate, "yyyy-MM-dd") &&
//         formData.checkInTime && 
//         formData.checkOutTime
//       ) {
//         // Compare time strings (e.g., "14:00" > "10:00")
//         if (formData.checkInTime >= formData.checkOutTime) {
//           newErrors.checkOutTime = "Check-out must be after check-in time for same-day events";
//         }
//       }
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const submitToApi = async (data: WeddingFormData, isDraft: boolean) => {
//     try {
//       setSubmitting(true);

//       const token = session?.accessToken;
//       if (!token) {
//         setSnackbar({
//           open: true,
//           message: "Authentication token not found. Please log in again.",
//           severity: "error",
//         });
//         setSubmitting(false);
//         return;
//       }

//       // Real API call endpoint
//       const API_ENDPOINT = `${process.env.NEXT_PUBLIC_API_URL}/api/events/create`;

//       const payload = {
//         name: data.weddingName,
//         contactPerson: data.primaryContact,
//         // ✅ 2. Combine Country Code and Number here
//         contactNo: `${countryCode}${data.contactDetails}`,
//         startDate: data.startDate ? data.startDate.toISOString() : null,
//         endDate: data.endDate ? data.endDate.toISOString() : null,
//         ceremonyTime: data.ceremonyTime || null,
//         receptionTime: data.receptionTime || null,
//         eventDuration: data.eventDuration,
//         checkInTime: data.checkInTime?.trim() !== "" ? data.checkInTime : null,
//         checkOutTime:
//           data.checkOutTime?.trim() !== "" ? data.checkOutTime : null,
//         description: data.specialRequirements || "",
//         draft: isDraft,
//         isWedding: data.isWedding,
//         adminId: session?.user?.adminId,
//       };

//       const response = await fetch(API_ENDPOINT, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify(payload),
//       });

//       if (!response.ok) {
//         const errorData = await response.json().catch(() => ({}));
//         throw new Error(
//           errorData.message || `HTTP error! status: ${response.status}`
//         );
//       }

//       const result = await response.json();

//       if (onSave) onSave(data, isDraft);

//       setSnackbar({
//         open: true,
//         message: isDraft
//           ? "Draft saved successfully."
//           : "Event created successfully.",
//         severity: "success",
//       });

//       dispatch(selectEvent(result.event));
//       dispatched(addEvent(result.event || result));
//       dispatched(selectedEvent(result.event || result));
//       router.push("/dashboard");
//     } catch (e: unknown) {
//       let errorMessage = "An unexpected error occurred.";
//       if (e instanceof Error) {
//         errorMessage = e.message;
//       } else if (typeof e === "string") {
//         errorMessage = e;
//       }
//       console.error("Error creating event:", e);
//       setSnackbar({
//             open: true,
//             message: "Sorry, something went wrong. Please try again.",
//             severity: 'error'
//         });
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

//   // ✅ 3. Updated renderPage1 to include Dropdown
//   const renderPage1 = () => (
//     <>
//       <Typography
//         variant="h6"
//         fontWeight="600"
//         sx={{ mb: 3, color: "text.primary" }}
//       >
//         Event Details
//       </Typography>
//       <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
//         <Box>
//           <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
//             Event Name
//           </Typography>
//           <TextField
//             fullWidth
//             placeholder="e.g. Akash & Pooja's Wedding"
//             value={formData.weddingName}
//             onChange={handleInputChange("weddingName")}
//             error={!!errors.weddingName}
//             helperText={errors.weddingName}
//             variant="outlined"
//             size="small"
//             sx={{
//               "& .MuiOutlinedInput-root": {
//                 backgroundColor: "#f5f5f5",
//                 borderRadius: 2,
//                 "& fieldset": { borderColor: "#e0e0e0" },
//                 "&:hover fieldset": { borderColor: "#bdbdbd" },
//                 "&.Mui-focused fieldset": { borderColor: "#e91e63" },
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
//             placeholder="e.g. Akash Gupta"
//             value={formData.primaryContact}
//             onChange={handleInputChange("primaryContact")}
//             error={!!errors.primaryContact}
//             helperText={errors.primaryContact}
//             variant="outlined"
//             size="small"
//             sx={{
//               "& .MuiOutlinedInput-root": {
//                 backgroundColor: "#f5f5f5",
//                 borderRadius: 2,
//                 "& fieldset": { borderColor: "#e0e0e0" },
//                 "&:hover fieldset": { borderColor: "#bdbdbd" },
//                 "&.Mui-focused fieldset": { borderColor: "#e91e63" },
//               },
//             }}
//           />
//         </Box>

//         {/* MODIFIED PHONE NUMBER SECTION */}
//         <Box>
//           <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
//             Phone Number
//           </Typography>
//           <Box sx={{ display: "flex", gap: 1 }}>
//             {/* Country Code Dropdown */}
//             <TextField
//               select
//               value={countryCode}
//               onChange={(e) => setCountryCode(e.target.value)}
//               variant="outlined"
//               size="small"
//               // ✅ THIS IS THE FIX: Force the input to display the value (+91) instead of the label
//               SelectProps={{
//                 renderValue: (value) => value as string,
//               }}
//               sx={{
//                 width: "100px", // Reduced width slightly since we only show numbers now
//                 "& .MuiOutlinedInput-root": {
//                   backgroundColor: "#f5f5f5",
//                   borderRadius: 2,
//                   "& fieldset": { borderColor: "#e0e0e0" },
//                   "&:hover fieldset": { borderColor: "#bdbdbd" },
//                   "&.Mui-focused fieldset": { borderColor: "#e91e63" },
//                 },
//               }}
//             >
//               {countryCodes.map((option) => (
//                 <MenuItem key={option.code} value={option.code}>
//                   {/* This text appears in the opened list */}
//                   {option.label}
//                 </MenuItem>
//               ))}
//             </TextField>

//             {/* Phone Number Input */}
//             <TextField
//               fullWidth
//               placeholder="9876543210"
//               value={formData.contactDetails}
//               onChange={handleInputChange("contactDetails")}
//               error={!!errors.contactDetails}
//               helperText={errors.contactDetails}
//               variant="outlined"
//               size="small"
//               type="tel"
//               sx={{
//                 "& .MuiOutlinedInput-root": {
//                   backgroundColor: "#f5f5f5",
//                   borderRadius: 2,
//                   "& fieldset": { borderColor: "#e0e0e0" },
//                   "&:hover fieldset": { borderColor: "#bdbdbd" },
//                   "&.Mui-focused fieldset": { borderColor: "#e91e63" },
//                 },
//               }}
//             />
//           </Box>
//         </Box>

//         <Box>
//           <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//             <input
//               type="checkbox"
//               checked={formData.isWedding}
//               onChange={(e) =>
//                 setFormData((prev) => ({
//                   ...prev,
//                   isWedding: e.target.checked,
//                 }))
//               }
//               style={{ width: 18, height: 18 }}
//             />
//             <Typography variant="body2" color="text.primary">
//               Yes, this event is a wedding
//             </Typography>
//           </Box>
//         </Box>
//       </Box>
//     </>
//   );

//   const renderPage2 = () => (
//     <>
//       <Typography
//         variant="h6"
//         fontWeight="600"
//         sx={{ mb: 3, color: "text.primary" }}
//       >
//         Event Timeline
//       </Typography>
//       <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
//         <Box>
//           <Typography
//             variant="body1"
//             fontWeight="500"
//             sx={{ mb: 2, color: "text.primary" }}
//           >
           
//           </Typography>
//           <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
//             <Box sx={{ width: { xs: "100%", sm: "calc(50% - 8px)" } }}>
//               <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
//                 Start Date
//               </Typography>
//               <DatePicker
//                 label={null}
//                 value={formData.startDate}
//                 onChange={(newValue) => {
//                   setFormData((prev) => ({
//                     ...prev,
//                     startDate: newValue,
//                     endDate:
//                       prev.endDate && newValue && prev.endDate < newValue
//                         ? addDays(newValue, 1)
//                         : prev.endDate,
//                   }));
//                   if (errors.startDate)
//                     setErrors((prev) => ({ ...prev, startDate: undefined }));
//                 }}
//                 format="dd/MM/yyyy"
//                 minDate={new Date()}
//                 slotProps={{
//                   textField: {
//                     fullWidth: true,
//                     size: "small",
//                     error: !!errors.startDate,
//                     helperText: errors.startDate,
//                     sx: {
//                       "& .MuiOutlinedInput-root": {
//                         backgroundColor: "#f5f5f5",
//                         borderRadius: 2,
//                         "& fieldset": { borderColor: "#e0e0e0" },
//                         "&:hover fieldset": { borderColor: "#bdbdbd" },
//                         "&.Mui-focused fieldset": { borderColor: "#e91e63" },
//                       },
//                     },
//                   },
//                 }}
//               />
//             </Box>
//             <Box sx={{ width: { xs: "100%", sm: "calc(50% - 8px)" } }}>
//               <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
//                 End Date
//               </Typography>
//               <DatePicker
//                 label={null}
//                 value={formData.endDate}
//                 onChange={(newValue) => {
//                   setFormData((prev) => ({
//                     ...prev,
//                     endDate: newValue,
//                   }));
//                   if (errors.endDate)
//                     setErrors((prev) => ({ ...prev, endDate: undefined }));
//                 }}
//                 minDate={formData.startDate || undefined}
//                 format="dd/MM/yyyy"
//                 slotProps={{
//                   textField: {
//                     fullWidth: true,
//                     size: "small",
//                     error: !!errors.endDate,
//                     helperText: errors.endDate,
//                     sx: {
//                       "& .MuiOutlinedInput-root": {
//                         backgroundColor: "#f5f5f5",
//                         borderRadius: 2,
//                         "& fieldset": { borderColor: "#e0e0e0" },
//                         "&:hover fieldset": { borderColor: "#bdbdbd" },
//                         "&.Mui-focused fieldset": { borderColor: "#e91e63" },
//                       },
//                     },
//                   },
//                 }}
//               />
//             </Box>
//           </Box>
//         </Box>

//         <Box>
//           <Box>
//             <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
//               Event Duration
//             </Typography>
//             <TextField
//               fullWidth
//               value={formData.eventDuration}
//               size="small"
//               InputProps={{
//                 readOnly: true,
//                 endAdornment: (
//                   <InputAdornment position="end">
//                     <TimeIcon sx={{ color: "text.secondary" }} />
//                   </InputAdornment>
//                 ),
//               }}
//               sx={{
//                 backgroundColor: "#f9f9f9",
//                 "& .MuiOutlinedInput-root": {
//                   backgroundColor: "#f9f9f9",
//                   borderRadius: 2,
//                   "& fieldset": { borderColor: "#e0e0e0" },
//                   "&:hover fieldset": { borderColor: "#e0e0e0" },
//                   "&.Mui-focused fieldset": { borderColor: "#e0e0e0" },
//                 },
//                 "& .MuiInputBase-input": {
//                   color: "text.secondary",
//                   cursor: "default",
//                 },
//               }}
//             />
//             <Typography
//               variant="caption"
//               color="text.secondary"
//               sx={{ mt: 0.5, display: "block" }}
//             >
//               Duration is automatically calculated based on selected dates.
//             </Typography>
//           </Box>
//         </Box>

//         <Box>
//           <Typography
//             variant="body1"
//             fontWeight="500"
//             sx={{ mb: 2, color: "text.primary" }}
//           >
//             Additional Settings (Optional)
//           </Typography>
//           <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
//             <Box sx={{ width: { xs: "100%", sm: "calc(50% - 8px)" } }}>
//               <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
//                 Check-in Time
//               </Typography>
//               <TextField
//                 fullWidth
//                 type="time"
//                 size="small"
//                 value={formData.checkInTime}
//                 onChange={handleInputChange("checkInTime")}
//                 InputLabelProps={{ shrink: true }}
//                 sx={{
//                   "& .MuiOutlinedInput-root": {
//                     backgroundColor: "#f5f5f5",
//                     borderRadius: 2,
//                     "& fieldset": { borderColor: "#e0e0e0" },
//                     "&:hover fieldset": { borderColor: "#bdbdbd" },
//                     "&.Mui-focused fieldset": { borderColor: "#e91e63" },
//                   },
//                 }}
//               />
//             </Box>
//             <Box sx={{ width: { xs: "100%", sm: "calc(50% - 8px)" } }}>
//               <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
//                 Check-out Time
//               </Typography>
//               <TextField
//                 fullWidth
//                 type="time"
//                 size="small"
//                 value={formData.checkOutTime}
//                 onChange={handleInputChange("checkOutTime")}
//                 error={!!errors.checkOutTime} // Add this
//                 helperText={errors.checkOutTime} // Add this
//                 InputLabelProps={{ shrink: true }}
//                 sx={{
//                   "& .MuiOutlinedInput-root": {
//                     backgroundColor: "#f5f5f5",
//                     borderRadius: 2,
//                     "& fieldset": { borderColor: errors.checkOutTime ? "#d32f2f" : "#e0e0e0" }, // Optional: Red border on error
//                     "&:hover fieldset": { borderColor: "#bdbdbd" },
//                     "&.Mui-focused fieldset": { borderColor: "#e91e63" },
//                   },
//                 }}
//               />
//             </Box>
//           </Box>
//         </Box>

//         <Box>
//           <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
//             Description 
//           </Typography>
//           <TextField
//             fullWidth
//             multiline
//             rows={4}
//             placeholder="Enter any special requirements or notes about the event..."
//             value={formData.specialRequirements}
//             onChange={handleInputChange("specialRequirements")}
//             sx={{
//               "& .MuiOutlinedInput-root": {
//                 backgroundColor: "#f5f5f5",
//                 borderRadius: 2,
//                 "& fieldset": { borderColor: "#e0e0e0" },
//                 "&:hover fieldset": { borderColor: "#bdbdbd" },
//                 "&.Mui-focused fieldset": { borderColor: "#e91e63" },
//               },
//             }}
//           />
//         </Box>
//       </Box>
//     </>
//   );

//   if (isMobile) {
//     return (
//       <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={enGB}>
//         <div className="mobile-container">
//           <Container
//             maxWidth="xs"
//             sx={{
//               py: 2,
//               px: 1,
//               fontFamily: "Inter, sans-serif",
//             }}
//           >
//             <Card
//               elevation={0}
//               sx={{
//                 borderRadius: 3,
//                 border: "1px solid #e0e0e0",
//                 padding: 2,
//               }}
//             >
//               <Box
//                 sx={{
//                   display: "flex",
//                   alignItems: "center",
//                   mb: 2,
//                   justifyContent: "space-between",
//                 }}
//               >
                 

//                 <Typography variant="h6" fontWeight="700">
//                   Create Event
//                 </Typography>

//                 <IconButton onClick={onClose} size="small">
//                   {/* close icon optional */}
//                 </IconButton>
//               </Box>

//               <Box sx={{ px: 1, pt: 1 }}>
//                 {currentPage === 1 ? renderPage1() : renderPage2()}
//               </Box>

//               <Box
//                 sx={{
//                   display: "flex",
//                   flexDirection: "column",
//                   gap: 1.5,
//                   mt: 3,
//                 }}
//               >
//                 <Button
//                   fullWidth
//                   variant="contained"
//                   onClick={handleNext}
//                   disabled={submitting}
//                   sx={{ backgroundColor: "#e91e63" }}
//                 >
//                   {currentPage === 1 ? "Next" : "Create Event"}
//                 </Button>
//               </Box>
//             </Card>
//           </Container>
//         </div>
//       </LocalizationProvider>
//     );
//   }

//   return (
//     <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={enGB}>
//       <div className="content-container">
//         <Container
//           maxWidth="md"
//           sx={{ py: 4, fontFamily: "Inter, sans-serif" }}
//         >
//           <Card
//             elevation={0}
//             sx={{
//               border: "1px solid #e0e0e0",
//               borderRadius: 4,
//               boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
//             }}
//           >
//             <Box sx={{ p: 4, pb: 1 }}>
//               <Box
//                 sx={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                   mb: 3,
//                 }}
//               >
//                 <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                   
//                   <Typography
//                     variant="h4"
//                     fontWeight="700"
//                     color="text.primary"
//                   >
//                     Create Event
//                   </Typography>
//                 </Box>
//                 <IconButton
//                   onClick={onClose}
//                   size="medium"
//                   disabled={submitting}
//                   sx={{
//                     color: "text.secondary",
//                     "&:hover": { color: "#e91e63" },
//                   }}
//                 >
//                   {/* <CloseIcon /> */}
//                 </IconButton>
//               </Box>

//               <Box sx={{ mb: 4, px: currentPage === 1 ? 4 : 0 }}>
//                 <Stepper
//                   activeStep={activeStep}
//                   alternativeLabel
//                   sx={{
//                     "& .MuiStepConnector-line": {
//                       borderColor: "#e0e0e0",
//                       borderTopStyle: "dashed",
//                     },
//                   }}
//                 >
//                   {steps.map((_, index) => (
//                     <Step key={index}>
//                       <StepButton
//                         disabled={submitting}
//                         sx={{
//                           "& .MuiStepIcon-root": {
//                             width: 14,
//                             height: 14,
//                             borderRadius: "50%",
//                             color: "#f5f5f5",
//                             border: "2px solid #e0e0e0",
//                             "& text": { fill: "transparent" },
//                             "&.Mui-active": {
//                               color: "#e91e63",
//                               borderColor: "#e91e63",
//                               backgroundColor: "#e91e63",
//                             },
//                             "&.Mui-completed": {
//                               color: "#e0e0e0",
//                               borderColor: "#e0e0e0",
//                               backgroundColor: "#e0e0e0",
//                             },
//                           },
//                           "& .MuiStepLabel-label": {
//                             marginTop: 1,
//                             fontSize: "0.875rem",
//                             fontWeight: 500,
//                             color:
//                               activeStep === index
//                                 ? "#e91e63"
//                                 : "text.secondary",
//                           },
//                         }}
//                       >
//                         {index === 0 ? "Details" : "Timeline"}
//                       </StepButton>
//                     </Step>
//                   ))}
//                 </Stepper>
//               </Box>
//             </Box>

//             <CardContent sx={{ pt: 0, px: 4, pb: 4 }}>
//               {currentPage === 1 ? renderPage1() : renderPage2()}

//               <Box
//                 sx={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                   mt: 4,
//                   pt: 2,
//                   borderTop: "1px solid #f0f0f0",
//                 }}
//               >
//                 <Box>
//                   {currentPage === 2 && (
//                     <Button
//                       variant="outlined"
//                       onClick={handleBack}
//                       disabled={submitting}
//                       startIcon={<ArrowBackIcon />}
//                       sx={{
//                         color: "text.secondary",
//                         borderColor: "#e0e0e0",
//                         textTransform: "none",
//                         borderRadius: 2,
//                         px: 3,
//                         py: 1,
//                         "&:hover": {
//                           borderColor: "#bdbdbd",
//                           backgroundColor: "#f9f9f9",
//                         },
//                       }}
//                     >
//                       Back
//                     </Button>
//                   )}
//                 </Box>

//                 <Box sx={{ display: "flex", gap: 2 }}>
//                   <Button
//                     variant="contained"
//                     onClick={handleNext}
//                     disabled={submitting}
//                     sx={{
//                       backgroundColor: "#e91e63",
//                       textTransform: "none",
//                       borderRadius: 2,
//                       px: 4,
//                       py: 1,
//                       boxShadow: "0 4px 15px rgba(233, 30, 99, 0.3)",
//                       "&:hover": {
//                         backgroundColor: "#d81b60",
//                         boxShadow: "0 6px 20px rgba(233, 30, 99, 0.4)",
//                       },
//                     }}
//                   >
//                     {submitting ? (
//                       <Box
//                         sx={{ display: "flex", alignItems: "center", gap: 1 }}
//                       >
//                         <CircularProgress size={16} sx={{ color: "white" }} />
//                         {currentPage === 1 ? "Next" : "Creating..."}
//                       </Box>
//                     ) : currentPage === 1 ? (
//                       "Next"
//                     ) : (
//                       "Create Event"
//                     )}
//                   </Button>
//                 </Box>
//               </Box>
//             </CardContent>
//           </Card>

//        <CustomSnackbar
//   open={snackbar.open}
//   message={snackbar.message}
//   severity={snackbar.severity}
//   onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
// />
//         </Container>
//       </div>
//     </LocalizationProvider>
//   );
// };

// export default CreateWedding;

"use client";
import React, { useState, useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../lib/store";
import {
  fetchEventsStart,
  fetchEventsSuccess,
  fetchEventsFailure,
  selectEvent,
  Event,
} from "../lib/features/event/eventSlice";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { enGB } from "date-fns/locale"; // DD/MM/YYYY locale
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  IconButton,
  Stepper,
  Step,
  StepButton,
  Container,
  InputAdornment,
  CircularProgress,
  Snackbar,
  Alert,
  MenuItem,
} from "@mui/material";
import {
  Close as CloseIcon,
  ArrowBack as ArrowBackIcon,
  AccessTime as TimeIcon,
} from "@mui/icons-material";
import { format, differenceInDays, addDays } from "date-fns";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import CustomSnackbar from "../components/CustomSnackbar";
import { useAccess } from "../hooks/useAccess"; // ✅ Import RBAC Hook

const useDispatched = () => (action: { type: string; payload?: unknown }) =>
  console.log("Dispatching:", action.type);
const addEvent = (event: unknown) => ({
  type: "event/addEvent",
  payload: event,
});
const selectedEvent = (event: unknown) => ({
  type: "event/selectedEvent",
  payload: event,
});

interface WeddingFormData {
  weddingName: string;
  primaryContact: string;
  contactDetails: string;
  startDate: Date | null;
  endDate: Date | null;
  ceremonyTime: string;
  receptionTime: string;
  eventDuration: string;
  checkInTime: string;
  checkOutTime: string;
  specialRequirements: string;
  isWedding: boolean;
}

type WeddingFormErrors = Partial<Record<keyof WeddingFormData, string>>;

interface CreateWeddingProps {
  onClose?: () => void;
  onSave?: (data: WeddingFormData, isDraft: boolean) => void;
}

const CreateWedding: React.FC<CreateWeddingProps> = ({ onClose, onSave }) => {
  const dispatch: AppDispatch = useDispatch();

  const router = useRouter();
  const { data: session } = useSession();
  const dispatched = useDispatched();

  // ✅ RBAC Logic
  const { role } = useAccess();
  // If the user has 'READ' access (and isn't the owner creating a new event from scratch), 
  // we treat them as read-only. 
  const isReadOnly = role === "READ";

  // Detect mobile view
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768); // Mobile breakpoint
    };

    checkMobile(); // Run at start
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const [countryCode, setCountryCode] = useState("+91");

  const countryCodes = [
    { code: "+91", label: "India (IN) +91" },
    { code: "+1", label: "United States (US) +1" },
    { code: "+86", label: "China (CN) +86" },
    { code: "+62", label: "Indonesia (ID) +62" },
    { code: "+92", label: "Pakistan (PK) +92" },
    { code: "+55", label: "Brazil (BR) +55" },
    { code: "+234", label: "Nigeria (NG) +234" },
    { code: "+880", label: "Bangladesh (BD) +880" },
    { code: "+7", label: "Russia (RU) +7" },
    { code: "+52", label: "Mexico (MX) +52" },
    { code: "+81", label: "Japan (JP) +81" },
    { code: "+63", label: "Philippines (PH) +63" },
    { code: "+20", label: "Egypt (EG) +20" },
    { code: "+84", label: "Vietnam (VN) +84" },
    { code: "+90", label: "Turkey (TR) +90" },
    { code: "+49", label: "Germany (DE) +49" },
    { code: "+44", label: "United Kingdom (GB) +44" },
    { code: "+33", label: "France (FR) +33" },
    { code: "+66", label: "Thailand (TH) +66" },
    { code: "+27", label: "South Africa (ZA) +27" },
    { code: "+82", label: "South Korea (KR) +82" },
    { code: "+34", label: "Spain (ES) +34" },
    { code: "+254", label: "Kenya (KE) +254" },
    { code: "+39", label: "Italy (IT) +39" },
    { code: "+98", label: "Iran (IR) +98" },
    { code: "+48", label: "Poland (PL) +48" },
    { code: "+60", label: "Malaysia (MY) +60" },
    { code: "+61", label: "Australia (AU) +61" },
    { code: "+966", label: "Saudi Arabia (SA) +966" },
    { code: "+51", label: "Peru (PE) +51" },
    { code: "+233", label: "Ghana (GH) +233" },
  ];

  const [currentPage, setCurrentPage] = useState<1 | 2>(1);
  const [formData, setFormData] = useState<WeddingFormData>({
    weddingName: "",
    primaryContact: "",
    contactDetails: "",
    startDate: new Date(),
    endDate: addDays(new Date(), 1),
    ceremonyTime: "",
    receptionTime: "",
    eventDuration: "",
    checkInTime: "",
    checkOutTime: "",
    specialRequirements: "",
    isWedding: false,
  });

  const [errors, setErrors] = useState<WeddingFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error";
  }>({ open: false, message: "", severity: "success" });

  const steps = ["", ""];
  const activeStep = currentPage - 1;

  useEffect(() => {
    if (formData.startDate && formData.endDate) {
      const days = differenceInDays(formData.endDate, formData.startDate) + 1;
      let duration = "";

      if (days < 1) {
        duration = "Invalid Dates";
      } else if (days === 1) {
        duration = "1 day";
      } else if (days <= 7) {
        duration = `${days} days`;
      } else {
        const weeks = Math.floor(days / 7);
        const remainingDays = days % 7;
        const weekString = weeks === 1 ? "1 week" : `${weeks} weeks`;
        const dayString =
          remainingDays === 1 ? "1 day" : `${remainingDays} days`;

        if (remainingDays === 0) {
          duration = weekString;
        } else if (weeks === 0) {
          duration = dayString;
        } else {
          const parts = [];
          if (weeks > 0) parts.push(weekString);
          if (remainingDays > 0) parts.push(dayString);
          duration = parts.join(" ");
        }
      }
      setFormData((prev) => ({ ...prev, eventDuration: duration }));
    }
  }, [formData.startDate, formData.endDate]);

  // Handler for text inputs (string fields)
  const handleInputChange =
    (field: keyof WeddingFormData) =>
    (
      event:
        | React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
        | { target: { value: string } }
    ) => {
      const value = event.target.value;
      setFormData((prev) => ({ ...prev, [field]: value }));
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    };

  const validatePage1 = (): boolean => {
    const newErrors: WeddingFormErrors = {};
    if (!formData.weddingName.trim())
      newErrors.weddingName = "Event Name is required";
    if (!formData.primaryContact.trim())
      newErrors.primaryContact = "Primary contact person is required";
    if (!formData.contactDetails.trim()) {
      newErrors.contactDetails = "Phone number is required";
    } else {
      const phoneRegex = /^\d{10}$/;
      if (!phoneRegex.test(formData.contactDetails.trim())) {
        newErrors.contactDetails =
          "Please enter a valid phone number (digits only)";
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePage2 = (): boolean => {
    const newErrors: WeddingFormErrors = {};
    if (!formData.startDate) newErrors.startDate = "Start date is required";
    if (!formData.endDate) newErrors.endDate = "End date is required";

    if (formData.startDate && formData.endDate) {
      if (formData.startDate > formData.endDate) {
        newErrors.endDate = "End date must be after start date";
      } else if (
        format(formData.startDate, "yyyy-MM-dd") ===
          format(formData.endDate, "yyyy-MM-dd") &&
        formData.checkInTime &&
        formData.checkOutTime
      ) {
        if (formData.checkInTime >= formData.checkOutTime) {
          newErrors.checkOutTime =
            "Check-out must be after check-in time for same-day events";
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submitToApi = async (data: WeddingFormData, isDraft: boolean) => {
    // ✅ RBAC Protection
    if (isReadOnly) return;

    try {
      setSubmitting(true);

      const token = session?.accessToken;
      if (!token) {
        setSnackbar({
          open: true,
          message: "Authentication token not found. Please log in again.",
          severity: "error",
        });
        setSubmitting(false);
        return;
      }

      const API_ENDPOINT = `${process.env.NEXT_PUBLIC_API_URL}/api/events/create`;

      const payload = {
        name: data.weddingName,
        contactPerson: data.primaryContact,
        contactNo: `${countryCode}${data.contactDetails}`,
        startDate: data.startDate ? data.startDate.toISOString() : null,
        endDate: data.endDate ? data.endDate.toISOString() : null,
        ceremonyTime: data.ceremonyTime || null,
        receptionTime: data.receptionTime || null,
        eventDuration: data.eventDuration,
        checkInTime: data.checkInTime?.trim() !== "" ? data.checkInTime : null,
        checkOutTime:
          data.checkOutTime?.trim() !== "" ? data.checkOutTime : null,
        description: data.specialRequirements || "",
        draft: isDraft,
        isWedding: data.isWedding,
        adminId: session?.user?.adminId,
      };

      const response = await fetch(API_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.message || `HTTP error! status: ${response.status}`
        );
      }

      const result = await response.json();

      if (onSave) onSave(data, isDraft);

      setSnackbar({
        open: true,
        message: isDraft
          ? "Draft saved successfully."
          : "Event created successfully.",
        severity: "success",
      });

      dispatch(selectEvent(result.event));
      dispatched(addEvent(result.event || result));
      dispatched(selectedEvent(result.event || result));
      router.push("/dashboard");
    } catch (e: unknown) {
      let errorMessage = "An unexpected error occurred.";
      if (e instanceof Error) {
        errorMessage = e.message;
      } else if (typeof e === "string") {
        errorMessage = e;
      }
      console.error("Error creating event:", e);
      setSnackbar({
        open: true,
        message: "Sorry, something went wrong. Please try again.",
        severity: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleNext = async () => {
    if (currentPage === 1) {
      if (validatePage1()) setCurrentPage(2);
    } else {
      if (validatePage2()) {
        await submitToApi(formData, false);
      }
    }
  };

  const handleBack = () => {
    if (currentPage === 2) setCurrentPage(1);
  };

  const renderPage1 = () => (
    <>
      <Typography
        variant="h6"
        fontWeight="600"
        sx={{ mb: 3, color: "text.primary" }}
      >
        Event Details
      </Typography>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        <Box>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Event Name
          </Typography>
          <TextField
            fullWidth
            placeholder="e.g. Akash & Pooja's Wedding"
            value={formData.weddingName}
            onChange={handleInputChange("weddingName")}
            error={!!errors.weddingName}
            helperText={errors.weddingName}
            variant="outlined"
            size="small"
            disabled={isReadOnly} // ✅ RBAC
            sx={{
              "& .MuiOutlinedInput-root": {
                backgroundColor: isReadOnly ? "#fafafa" : "#f5f5f5",
                borderRadius: 2,
                "& fieldset": { borderColor: "#e0e0e0" },
                "&.Mui-focused fieldset": { borderColor: "#e91e63" },
              },
            }}
          />
        </Box>
        <Box>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Primary Contact Person
          </Typography>
          <TextField
            fullWidth
            placeholder="e.g. Akash Gupta"
            value={formData.primaryContact}
            onChange={handleInputChange("primaryContact")}
            error={!!errors.primaryContact}
            helperText={errors.primaryContact}
            variant="outlined"
            size="small"
            disabled={isReadOnly} // ✅ RBAC
            sx={{
              "& .MuiOutlinedInput-root": {
                backgroundColor: isReadOnly ? "#fafafa" : "#f5f5f5",
                borderRadius: 2,
                "& fieldset": { borderColor: "#e0e0e0" },
                "&.Mui-focused fieldset": { borderColor: "#e91e63" },
              },
            }}
          />
        </Box>

        <Box>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Phone Number
          </Typography>
          <Box sx={{ display: "flex", gap: 1 }}>
            <TextField
              select
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
              variant="outlined"
              size="small"
              disabled={isReadOnly} // ✅ RBAC
              SelectProps={{
                renderValue: (value) => value as string,
              }}
              sx={{
                width: "100px",
                "& .MuiOutlinedInput-root": {
                  backgroundColor: isReadOnly ? "#fafafa" : "#f5f5f5",
                  borderRadius: 2,
                  "& fieldset": { borderColor: "#e0e0e0" },
                  "&.Mui-focused fieldset": { borderColor: "#e91e63" },
                },
              }}
            >
              {countryCodes.map((option) => (
                <MenuItem key={option.code} value={option.code}>
                  {option.label}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              fullWidth
              placeholder="9876543210"
              value={formData.contactDetails}
              onChange={handleInputChange("contactDetails")}
              error={!!errors.contactDetails}
              helperText={errors.contactDetails}
              variant="outlined"
              size="small"
              type="tel"
              disabled={isReadOnly} // ✅ RBAC
              sx={{
                "& .MuiOutlinedInput-root": {
                  backgroundColor: isReadOnly ? "#fafafa" : "#f5f5f5",
                  borderRadius: 2,
                  "& fieldset": { borderColor: "#e0e0e0" },
                  "&.Mui-focused fieldset": { borderColor: "#e91e63" },
                },
              }}
            />
          </Box>
        </Box>

        <Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <input
              type="checkbox"
              checked={formData.isWedding}
              disabled={isReadOnly} // ✅ RBAC
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  isWedding: e.target.checked,
                }))
              }
              style={{ width: 18, height: 18, cursor: isReadOnly ? "not-allowed" : "pointer" }}
            />
            <Typography variant="body2" color="text.primary">
              Yes, this event is a wedding
            </Typography>
          </Box>
        </Box>
      </Box>
    </>
  );

  const renderPage2 = () => (
    <>
      <Typography
        variant="h6"
        fontWeight="600"
        sx={{ mb: 3, color: "text.primary" }}
      >
        Event Timeline
      </Typography>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <Box>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
            <Box sx={{ width: { xs: "100%", sm: "calc(50% - 8px)" } }}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Start Date
              </Typography>
              <DatePicker
                label={null}
                value={formData.startDate}
                disabled={isReadOnly} // ✅ RBAC
                onChange={(newValue) => {
                  setFormData((prev) => ({
                    ...prev,
                    startDate: newValue,
                    endDate:
                      prev.endDate && newValue && prev.endDate < newValue
                        ? addDays(newValue, 1)
                        : prev.endDate,
                  }));
                  if (errors.startDate)
                    setErrors((prev) => ({ ...prev, startDate: undefined }));
                }}
                format="dd/MM/yyyy"
                minDate={new Date()}
                slotProps={{
                  textField: {
                    fullWidth: true,
                    size: "small",
                    error: !!errors.startDate,
                    helperText: errors.startDate,
                    sx: {
                      "& .MuiOutlinedInput-root": {
                        backgroundColor: isReadOnly ? "#fafafa" : "#f5f5f5",
                        borderRadius: 2,
                        "& fieldset": { borderColor: "#e0e0e0" },
                        "&.Mui-focused fieldset": { borderColor: "#e91e63" },
                      },
                    },
                  },
                }}
              />
            </Box>
            <Box sx={{ width: { xs: "100%", sm: "calc(50% - 8px)" } }}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                End Date
              </Typography>
              <DatePicker
                label={null}
                value={formData.endDate}
                disabled={isReadOnly} // ✅ RBAC
                onChange={(newValue) => {
                  setFormData((prev) => ({
                    ...prev,
                    endDate: newValue,
                  }));
                  if (errors.endDate)
                    setErrors((prev) => ({ ...prev, endDate: undefined }));
                }}
                minDate={formData.startDate || undefined}
                format="dd/MM/yyyy"
                slotProps={{
                  textField: {
                    fullWidth: true,
                    size: "small",
                    error: !!errors.endDate,
                    helperText: errors.endDate,
                    sx: {
                      "& .MuiOutlinedInput-root": {
                        backgroundColor: isReadOnly ? "#fafafa" : "#f5f5f5",
                        borderRadius: 2,
                        "& fieldset": { borderColor: "#e0e0e0" },
                        "&.Mui-focused fieldset": { borderColor: "#e91e63" },
                      },
                    },
                  },
                }}
              />
            </Box>
          </Box>
        </Box>

        <Box>
          <Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              Event Duration
            </Typography>
            <TextField
              fullWidth
              value={formData.eventDuration}
              size="small"
              disabled // Duration is always read-only/calculated
              InputProps={{
                readOnly: true,
                endAdornment: (
                  <InputAdornment position="end">
                    <TimeIcon sx={{ color: "text.secondary" }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                backgroundColor: "#f9f9f9",
                "& .MuiOutlinedInput-root": {
                  backgroundColor: "#f9f9f9",
                  borderRadius: 2,
                  "& fieldset": { borderColor: "#e0e0e0" },
                },
                "& .MuiInputBase-input": {
                  color: "text.secondary",
                  cursor: "default",
                },
              }}
            />
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ mt: 0.5, display: "block" }}
            >
              Duration is automatically calculated based on selected dates.
            </Typography>
          </Box>
        </Box>

        <Box>
          <Typography
            variant="body1"
            fontWeight="500"
            sx={{ mb: 2, color: "text.primary" }}
          >
            Additional Settings (Optional)
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
            <Box sx={{ width: { xs: "100%", sm: "calc(50% - 8px)" } }}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Check-in Time
              </Typography>
              <TextField
                fullWidth
                type="time"
                size="small"
                value={formData.checkInTime}
                onChange={handleInputChange("checkInTime")}
                disabled={isReadOnly} // ✅ RBAC
                InputLabelProps={{ shrink: true }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    backgroundColor: isReadOnly ? "#fafafa" : "#f5f5f5",
                    borderRadius: 2,
                    "& fieldset": { borderColor: "#e0e0e0" },
                    "&.Mui-focused fieldset": { borderColor: "#e91e63" },
                  },
                }}
              />
            </Box>
            <Box sx={{ width: { xs: "100%", sm: "calc(50% - 8px)" } }}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Check-out Time
              </Typography>
              <TextField
                fullWidth
                type="time"
                size="small"
                value={formData.checkOutTime}
                onChange={handleInputChange("checkOutTime")}
                error={!!errors.checkOutTime}
                helperText={errors.checkOutTime}
                disabled={isReadOnly} // ✅ RBAC
                InputLabelProps={{ shrink: true }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    backgroundColor: isReadOnly ? "#fafafa" : "#f5f5f5",
                    borderRadius: 2,
                    "& fieldset": {
                      borderColor: errors.checkOutTime ? "#d32f2f" : "#e0e0e0",
                    },
                    "&.Mui-focused fieldset": { borderColor: "#e91e63" },
                  },
                }}
              />
            </Box>
          </Box>
        </Box>

        <Box>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Description
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={4}
            placeholder="Enter any special requirements or notes about the event..."
            value={formData.specialRequirements}
            onChange={handleInputChange("specialRequirements")}
            disabled={isReadOnly} // ✅ RBAC
            sx={{
              "& .MuiOutlinedInput-root": {
                backgroundColor: isReadOnly ? "#fafafa" : "#f5f5f5",
                borderRadius: 2,
                "& fieldset": { borderColor: "#e0e0e0" },
                "&.Mui-focused fieldset": { borderColor: "#e91e63" },
              },
            }}
          />
        </Box>
      </Box>
    </>
  );

  if (isMobile) {
    return (
      <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={enGB}>
        <div className="mobile-container">
          <Container
            maxWidth="xs"
            sx={{
              py: 2,
              px: 1,
              fontFamily: "Inter, sans-serif",
            }}
          >
            <Card
              elevation={0}
              sx={{
                borderRadius: 3,
                border: "1px solid #e0e0e0",
                padding: 2,
              }}
            >
              {/* ✅ RBAC Alert - Mobile */}
              {isReadOnly && (
                <Box sx={{ mb: 2 }}>
                  <Alert severity="warning">
                    Read Only: You do not have permission to create events.
                  </Alert>
                </Box>
              )}

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  mb: 2,
                  justifyContent: "space-between",
                }}
              >
                <Typography variant="h6" fontWeight="700">
                  Create Event
                </Typography>

                <IconButton onClick={onClose} size="small">
                  {/* close icon optional */}
                </IconButton>
              </Box>

              <Box sx={{ px: 1, pt: 1 }}>
                {currentPage === 1 ? renderPage1() : renderPage2()}
              </Box>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 1.5,
                  mt: 3,
                }}
              >
                <Button
                  fullWidth
                  variant="contained"
                  onClick={handleNext}
                  disabled={submitting || isReadOnly} // ✅ RBAC
                  sx={{ backgroundColor: "#e91e63" }}
                >
                  {currentPage === 1 ? "Next" : "Create Event"}
                </Button>
              </Box>
            </Card>
          </Container>
        </div>
      </LocalizationProvider>
    );
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={enGB}>
      <div className="content-container">
        <Container
          maxWidth="md"
          sx={{ py: 4, fontFamily: "Inter, sans-serif" }}
        >
          {/* ✅ RBAC Alert - Desktop */}
          {isReadOnly && (
            <Box sx={{ mb: 3 }}>
              <Alert severity="warning" sx={{ borderRadius: 2 }}>
                <strong>Read Only Access:</strong> You do not have permission to create new events.
              </Alert>
            </Box>
          )}

          <Card
            elevation={0}
            sx={{
              border: "1px solid #e0e0e0",
              borderRadius: 4,
              boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
            }}
          >
            <Box sx={{ p: 4, pb: 1 }}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 3,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Typography
                    variant="h4"
                    fontWeight="700"
                    color="text.primary"
                  >
                    Create Event
                  </Typography>
                </Box>
                <IconButton
                  onClick={onClose}
                  size="medium"
                  disabled={submitting}
                  sx={{
                    color: "text.secondary",
                    "&:hover": { color: "#e91e63" },
                  }}
                >
                  {/* <CloseIcon /> */}
                </IconButton>
              </Box>

              <Box sx={{ mb: 4, px: currentPage === 1 ? 4 : 0 }}>
                <Stepper
                  activeStep={activeStep}
                  alternativeLabel
                  sx={{
                    "& .MuiStepConnector-line": {
                      borderColor: "#e0e0e0",
                      borderTopStyle: "dashed",
                    },
                  }}
                >
                  {steps.map((_, index) => (
                    <Step key={index}>
                      <StepButton
                        disabled={submitting || isReadOnly} // ✅ RBAC (Disabled stepping if read only)
                        sx={{
                          "& .MuiStepIcon-root": {
                            width: 14,
                            height: 14,
                            borderRadius: "50%",
                            color: "#f5f5f5",
                            border: "2px solid #e0e0e0",
                            "& text": { fill: "transparent" },
                            "&.Mui-active": {
                              color: "#e91e63",
                              borderColor: "#e91e63",
                              backgroundColor: "#e91e63",
                            },
                            "&.Mui-completed": {
                              color: "#e0e0e0",
                              borderColor: "#e0e0e0",
                              backgroundColor: "#e0e0e0",
                            },
                          },
                          "& .MuiStepLabel-label": {
                            marginTop: 1,
                            fontSize: "0.875rem",
                            fontWeight: 500,
                            color:
                              activeStep === index
                                ? "#e91e63"
                                : "text.secondary",
                          },
                        }}
                      >
                        {index === 0 ? "Details" : "Timeline"}
                      </StepButton>
                    </Step>
                  ))}
                </Stepper>
              </Box>
            </Box>

            <CardContent sx={{ pt: 0, px: 4, pb: 4 }}>
              {currentPage === 1 ? renderPage1() : renderPage2()}

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mt: 4,
                  pt: 2,
                  borderTop: "1px solid #f0f0f0",
                }}
              >
                <Box>
                  {currentPage === 2 && (
                    <Button
                      variant="outlined"
                      onClick={handleBack}
                      disabled={submitting}
                      startIcon={<ArrowBackIcon />}
                      sx={{
                        color: "text.secondary",
                        borderColor: "#e0e0e0",
                        textTransform: "none",
                        borderRadius: 2,
                        px: 3,
                        py: 1,
                        "&:hover": {
                          borderColor: "#bdbdbd",
                          backgroundColor: "#f9f9f9",
                        },
                      }}
                    >
                      Back
                    </Button>
                  )}
                </Box>

                <Box sx={{ display: "flex", gap: 2 }}>
                  <Button
                    variant="contained"
                    onClick={handleNext}
                    disabled={submitting || isReadOnly} // ✅ RBAC
                    sx={{
                      backgroundColor: "#e91e63",
                      textTransform: "none",
                      borderRadius: 2,
                      px: 4,
                      py: 1,
                      boxShadow: "0 4px 15px rgba(233, 30, 99, 0.3)",
                      "&:hover": {
                        backgroundColor: "#d81b60",
                        boxShadow: "0 6px 20px rgba(233, 30, 99, 0.4)",
                      },
                    }}
                  >
                    {submitting ? (
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                        }}
                      >
                        <CircularProgress
                          size={16}
                          sx={{ color: "white" }}
                        />
                        {currentPage === 1 ? "Next" : "Creating..."}
                      </Box>
                    ) : currentPage === 1 ? (
                      "Next"
                    ) : (
                      "Create Event"
                    )}
                  </Button>
                </Box>
              </Box>
            </CardContent>
          </Card>

          <CustomSnackbar
            open={snackbar.open}
            message={snackbar.message}
            severity={snackbar.severity}
            onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
          />
        </Container>
      </div>
    </LocalizationProvider>
  );
};

export default CreateWedding;