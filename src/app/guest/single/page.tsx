// "use client";

// import React, { useState, useEffect } from 'react';
// import { useSelector } from 'react-redux';
// import { useRouter, useSearchParams } from 'next/navigation';
// import { ChevronLeft } from 'lucide-react';
// import { RootState } from '../../../lib/store';
// import { useSession } from 'next-auth/react';
// import CustomSnackbar from '../../../components/CustomSnackbar';
// import { 
//   useTheme, 
//   useMediaQuery, 
//   TextField, // Imported TextField
//   MenuItem,  // Imported MenuItem
//   Box        // Imported Box
// } from '@mui/material';

// interface GuestData {
//   familyHeadName: string;
//   firstName: string;
//   lastName: string;
//   gender: string;
//   side: string;
//   phoneNumber: string;
//   phoneCountryCode: string;
//   whatsappNumber: string;
//   whatsappCountryCode: string;
//   isFamilyHead: boolean;
//   numberOfKids: number | string;
//   rsvpStatus: string;
//   guestCategory: string;
//   accommodationStatus: string;
// }

// const countryCodes = [
//   { code: "+91", label: "India (IN) +91" },
//   { code: "+1", label: "United States (US) +1" },
//   { code: "+86", label: "China (CN) +86" },
//   { code: "+62", label: "Indonesia (ID) +62" },
//   { code: "+92", label: "Pakistan (PK) +92" },
//   { code: "+55", label: "Brazil (BR) +55" },
//   { code: "+234", label: "Nigeria (NG) +234" },
//   { code: "+880", label: "Bangladesh (BD) +880" },
//   { code: "+7", label: "Russia (RU) +7" },
//   { code: "+52", label: "Mexico (MX) +52" },
//   { code: "+81", label: "Japan (JP) +81" },
//   { code: "+63", label: "Philippines (PH) +63" },
//   { code: "+20", label: "Egypt (EG) +20" },
//   { code: "+84", label: "Vietnam (VN) +84" },
//   { code: "+90", label: "Turkey (TR) +90" },
//   { code: "+49", label: "Germany (DE) +49" },
//   { code: "+44", label: "United Kingdom (GB) +44" },
//   { code: "+33", label: "France (FR) +33" },
//   { code: "+66", label: "Thailand (TH) +66" },
//   { code: "+27", label: "South Africa (ZA) +27" },
//   { code: "+82", label: "South Korea (KR) +82" },
//   { code: "+34", label: "Spain (ES) +34" },
//   { code: "+254", label: "Kenya (KE) +254" },
//   { code: "+39", label: "Italy (IT) +39" },
//   { code: "+98", label: "Iran (IR) +98" },
//   { code: "+48", label: "Poland (PL) +48" },
//   { code: "+60", label: "Malaysia (MY) +60" },
//   { code: "+61", label: "Australia (AU) +61" },
//   { code: "+966", label: "Saudi Arabia (SA) +966" },
//   { code: "+51", label: "Peru (PE) +51" },
//   { code: "+233", label: "Ghana (GH) +233" },
// ];  

// const CreateSingleGuest: React.FC = () => {
//   const router = useRouter();
//   const searchParams = useSearchParams();
//   const guestId = searchParams?.get("id");
//   const isViewMode = searchParams?.get("view") === "true";

//   const isEditMode = Boolean(guestId) && !isViewMode;

//   const selectedEvent = useSelector((state: RootState) => state.event.selectedEvent);
//   const { data: session } = useSession();

//   const [fetchLoading, setFetchLoading] = useState(false);
//   const [loading, setLoading] = useState<boolean>(false);

//   const [formData, setFormData] = useState<GuestData>({
//     familyHeadName: '',
//     firstName: '',
//     lastName: '',
//     gender: '',
//     side: '',
//     phoneNumber: '',
//     phoneCountryCode: '+91', 
//     whatsappNumber: '',
//     whatsappCountryCode: '+91', 
//     isFamilyHead: false,
//     numberOfKids: 0,
//     rsvpStatus: 'Pending',
//     guestCategory: '',
//     accommodationStatus: 'Pending',
//   });

//   const [snackbar, setSnackbar] = useState({
//     open: false,
//     message: "",
//     severity: "success" as "success" | "error"
//   });

//   const theme = useTheme();
//   const isMobileView = useMediaQuery(theme.breakpoints.down('md'));

//   const splitPhoneNumber = (fullNumber: string | null | undefined) => {
//     if (!fullNumber) return { code: '+91', number: '' }; 
    
//     for (const country of countryCodes) {
//       if (fullNumber.startsWith(country.code)) {
//         return { code: country.code, number: fullNumber.substring(country.code.length) };
//       }
//     }
//     return { code: '+91', number: fullNumber };
//   };

//   useEffect(() => {
//     if ((!isEditMode && !isViewMode) || !guestId || !session?.accessToken) return;

//     const fetchGuest = async () => {
//       setFetchLoading(true);
//       try {
//         const res = await fetch(
//           `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/${guestId}`,
//           { headers: { Authorization: `Bearer ${session.accessToken}` } }
//         );

//         if (!res.ok) throw new Error("Failed to fetch guest data");

//         const data = await res.json();
        
//         const { code: phoneCC, number: phoneNum } = splitPhoneNumber(data.phoneNo);
//         const { code: whatsappCC, number: whatsappNum } = splitPhoneNumber(data.whatsappNo);

//         setFormData({
//           familyHeadName: data.family_head_name,
//           firstName: data.first_name,
//           lastName: data.last_name,
//           gender: data.gender,
//           side: data.side,
//           phoneNumber: phoneNum,
//           phoneCountryCode: phoneCC,
//           whatsappNumber: whatsappNum,
//           whatsappCountryCode: whatsappCC,
//           isFamilyHead: data.is_family_head,
//           numberOfKids: data.number_of_kids,
//           rsvpStatus: data.rsvpStatus,
//           guestCategory: data.guest_category,
//           accommodationStatus: data.accomodation_status,
//         });

//       } catch (err) {
//         console.error(err);
//         setSnackbar({ open: true, message: "Failed to load guest data", severity: "error" });
//       } finally {
//         setFetchLoading(false);
//       }
//     };

//     fetchGuest();
//   }, [guestId, isEditMode, isViewMode, session]);

//   const validateForm = (): boolean => {
//     if (Number(formData.numberOfKids) < 0) {
//       setSnackbar({ open: true, message: "Number of kids cannot be negative", severity: "error" });
//       return false;
//     }

//     if (formData.isFamilyHead) {
//       if (!formData.phoneNumber || formData.phoneNumber.length !== 10) {
//         setSnackbar({ open: true, message: "Group Head requires a valid 10-digit Phone Number", severity: "error" });
//         return false;
//       }
//       if (!formData.whatsappNumber || formData.whatsappNumber.length !== 10) {
//         setSnackbar({ open: true, message: "Group Head requires a valid 10-digit WhatsApp Number", severity: "error" });
//         return false;
//       }
//     } else {
//       if (formData.phoneNumber && formData.phoneNumber.length !== 10) {
//         setSnackbar({ open: true, message: "Phone Number must be 10 digits", severity: "error" });
//         return false;
//       }
//       if (formData.whatsappNumber && formData.whatsappNumber.length !== 10) {
//         setSnackbar({ open: true, message: "WhatsApp Number must be 10 digits", severity: "error" });
//         return false;
//       }
//     }

//     return true;
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (isViewMode) return;
//     if (!validateForm()) return;

//     if (!session?.accessToken) {
//       setSnackbar({ open: true, message: "Authentication error", severity: "error" });
//       return;
//     }

//     if (!isEditMode && !selectedEvent?.id) {
//       setSnackbar({ open: true, message: "Please select an event first", severity: "error" });
//       return;
//     }

//     setLoading(true);

//     const payload: any = {
//       family_head_name: formData.familyHeadName,
//       first_name: formData.firstName,
//       last_name: formData.lastName, // Fixed camelCase to snake_case
//       gender: formData.gender,
//       side: formData.side,
//       phoneNo: formData.phoneCountryCode + formData.phoneNumber,
//       whatsappNo: formData.whatsappCountryCode + formData.whatsappNumber,
//       is_family_head: formData.isFamilyHead,
//       guest_category: formData.guestCategory,
//       number_of_kids: Number(formData.numberOfKids),
//       rsvpStatus: formData.rsvpStatus,
//       accomodation_status: formData.accommodationStatus,
//     };

//     if (!isEditMode) {
//       payload.events = [{ id: selectedEvent?.id }];
//     }

//     try {
//       const url = isEditMode
//         ? `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/update/${guestId}`
//         : `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/create/${selectedEvent?.id}`;

//       const method = isEditMode ? "PUT" : "POST";

//       const res = await fetch(url, {
//         method,
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${session.accessToken}`,
//         },
//         body: JSON.stringify(payload),
//       });

//       if (!res.ok) throw new Error("API error");

//       setSnackbar({
//         open: true,
//         message: isEditMode ? "Guest updated successfully!" : "Guest created successfully!",
//         severity: "success",
//       });

//       setTimeout(() => router.push("/guest"), 900);

//     } catch (err) {
//       console.error(err);
//       setSnackbar({ open: true, message: "Failed to save changes", severity: "error" });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | { target: { name: string; value: any; type?: string } }) => {
//     if (isViewMode) return;

//     const { name, value, type } = e.target;
//     let newValue: any = value;

//     // --- Strict Input Handling ---
//     if (name === 'phoneNumber' || name === 'whatsappNumber') {
//       newValue = value.replace(/\D/g, ''); 
//       if (newValue.length > 10) return; 
//     }

//     if (name === 'numberOfKids') {
//       if (value === '') {
//         newValue = ''; 
//       } else {
//         const num = parseInt(value);
//         if (isNaN(num) || num < 0) return;
//         newValue = num;
//       }
//     }

//     setFormData(prev => ({
//       ...prev,
//       [name]: type === "checkbox" ? (e.target as any).checked : newValue,
//     }));
//   };

//   // Helper to determine if a field is required
//   const isFieldRequired = (name: string) => {
//     if (name === 'phoneNumber' || name === 'whatsappNumber') {
//       return formData.isFamilyHead;
//     }
//     return ['firstName', 'lastName', 'familyHeadName', 'gender', 'side', 'guestCategory'].includes(name);
//   };

//   // Common styling for text fields to match
//   const textFieldStyle = {
//     "& .MuiOutlinedInput-root": {
//       backgroundColor: "#fff", // or #f5f5f5 to match exactly
//       borderRadius: 1.5, // slightly less rounded than 2 to match other inputs better
//       "& fieldset": { borderColor: "#e5e7eb" }, // Tailwind gray-200
//       "&:hover fieldset": { borderColor: "#d1d5db" }, // Tailwind gray-300
//       "&.Mui-focused fieldset": { borderColor: "#db2777" }, // Tailwind pink-600
//     },
//   };

//   return (
//     <div className={`min-h-screen bg-gray-50 p-4 ${!isMobileView ? 'ml-[var(--drawer-width,240px)]' : ''}`}>
//       <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">

//         <div className="flex items-center gap-3 mb-6">
//           {/* <ChevronLeft className="h-6 w-6 cursor-pointer hover:text-gray-700" onClick={() => router.back()} /> */}
//           <h1 className="text-2xl font-semibold text-gray-800">
//             {isViewMode ? "Guest Details" : (isEditMode ? "Edit Guest" : "Add New Guest")}
//           </h1>
//         </div>

//         {fetchLoading ? (
//           <p className="text-gray-500 text-center py-4">Loading guest details...</p>
//         ) : (
//           <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">

//             {/* Form Inputs */}
//             {[
//               ["Group Head Name", "familyHeadName"],
//               ["First Name", "firstName"],
//               ["Last Name", "lastName"],
//             ].map(([label, name]) => (
//               <div key={name}>
//                 <label className="block text-sm font-medium mb-1">
//                   {label} {isFieldRequired(name) && <span className="text-red-500">*</span>}
//                 </label>
//                 <input
//                   type="text"
//                   name={name}
//                   value={(formData as any)[name]}
//                   onChange={handleChange as any}
//                   className="w-full border rounded-md p-2"
//                   required={isFieldRequired(name)}
//                   readOnly={isViewMode}
//                 />
//               </div>
//             ))}

//             {/* --- PHONE NUMBER WITH MUI DROPDOWN --- */}
//             <div>
//               <label className="block text-sm font-medium mb-1">
//                 Phone Number {isFieldRequired('phoneNumber') && <span className="text-red-500">*</span>}
//               </label>
//               <Box sx={{ display: "flex", gap: 1 }}>
//                 {/* Country Code Dropdown */}
//                 <TextField
//                   select
//                   name="phoneCountryCode"
//                   value={formData.phoneCountryCode}
//                   onChange={handleChange as any}
//                   variant="outlined"
//                   size="small"
//                   disabled={isViewMode}
//                   // ✅ FIX: Force the input to display the value (+91) instead of the label
//                   SelectProps={{
//                     renderValue: (value) => value as string,
//                   }}
//                   sx={{
//                     width: "100px",
//                     ...textFieldStyle
//                   }}
//                 >
//                   {countryCodes.map((option) => (
//                     <MenuItem key={option.code} value={option.code}>
//                       {option.label}
//                     </MenuItem>
//                   ))}
//                 </TextField>

//                 {/* Phone Number Input (Using TextField for consistency or keep native input styled similarly) */}
//                 <TextField
//                   fullWidth
//                   name="phoneNumber"
//                   placeholder="10 digits (0-9)"
//                   value={formData.phoneNumber}
//                   onChange={handleChange as any}
//                   error={formData.isFamilyHead && (!formData.phoneNumber || formData.phoneNumber.length !== 10)}
//                   variant="outlined"
//                   size="small"
//                   required={isFieldRequired('phoneNumber')}
//                   disabled={isViewMode}
//                   sx={textFieldStyle}
//                 />
//               </Box>
//             </div>

//             {/* --- WHATSAPP NUMBER WITH MUI DROPDOWN --- */}
//             <div>
//               <label className="block text-sm font-medium mb-1">
//                 Whatsapp Number {isFieldRequired('whatsappNumber') && <span className="text-red-500">*</span>}
//               </label>
//               <Box sx={{ display: "flex", gap: 1 }}>
//                 {/* Country Code Dropdown */}
//                 <TextField
//                   select
//                   name="whatsappCountryCode"
//                   value={formData.whatsappCountryCode}
//                   onChange={handleChange as any}
//                   variant="outlined"
//                   size="small"
//                   disabled={isViewMode}
//                   // ✅ FIX: Force the input to display the value (+91) instead of the label
//                   SelectProps={{
//                     renderValue: (value) => value as string,
//                   }}
//                   sx={{
//                     width: "100px",
//                     ...textFieldStyle
//                   }}
//                 >
//                   {countryCodes.map((option) => (
//                     <MenuItem key={option.code} value={option.code}>
//                       {option.label}
//                     </MenuItem>
//                   ))}
//                 </TextField>

//                 {/* WhatsApp Number Input */}
//                 <TextField
//                   fullWidth
//                   name="whatsappNumber"
//                   placeholder="10 digits (0-9)"
//                   value={formData.whatsappNumber}
//                   onChange={handleChange as any}
//                   error={formData.isFamilyHead && (!formData.whatsappNumber || formData.whatsappNumber.length !== 10)}
//                   variant="outlined"
//                   size="small"
//                   required={isFieldRequired('whatsappNumber')}
//                   disabled={isViewMode}
//                   sx={textFieldStyle}
//                 />
//               </Box>
//             </div>

//             {/* Gender */}
//             <div>
//               <label className="block text-sm font-medium mb-1">Gender <span className="text-red-500">*</span></label>
//               <select name="gender" value={formData.gender} onChange={handleChange as any} required className="w-full border p-2 rounded-md" disabled={isViewMode}>
//                 <option value="">Select</option>
//                 <option value="Male">Male</option><option value="Female">Female</option><option value="Other">Other</option>
//               </select>
//             </div>

//             {/* Side */}
//             <div>
//               <label className="block text-sm font-medium mb-1">Side <span className="text-red-500">*</span></label>
//               <select name="side" value={formData.side} onChange={handleChange as any} required className="w-full border p-2 rounded-md" disabled={isViewMode}>
//                 <option value="">Select</option>
//                 <option value="Bride">Bride</option><option value="Groom">Groom</option>
//               </select>
//             </div>

//             {/* Kids */}
//             <div>
//               <label className="block text-sm font-medium mb-1">Number Of Kids</label>
//               <input 
//                 type="number" 
//                 name="numberOfKids" 
//                 value={formData.numberOfKids} 
//                 onChange={handleChange as any} 
//                 className="w-full border p-2 rounded-md" 
//                 readOnly={isViewMode} 
//                 min="0" 
//                 onKeyDown={(e) => {
//                    if (['e', 'E', '+', '-', '.'].includes(e.key)) {
//                      e.preventDefault();
//                    }
//                 }}
//               />
//             </div>

//             {/* RSVP */}
//             <div>
//               <label className="block text-sm font-medium mb-1">RSVP</label>
//               <select name="rsvpStatus" value={formData.rsvpStatus} onChange={handleChange as any} className="w-full border p-2 rounded-md" disabled={isViewMode}>
//                 <option value="Pending">Pending</option>
//                 <option value="Confirmed">Confirmed</option>
//                 <option value="Declined">Declined</option>
//               </select>
//             </div>

//             {/* Category */}
//             <div>
//               <label className="block text-sm font-medium mb-1">Guest Category <span className="text-red-500">*</span></label>
//               <select name="guestCategory" value={formData.guestCategory} onChange={handleChange as any} required className="w-full border p-2 rounded-md" disabled={isViewMode}>
//                 <option value="">Select</option>
//                 <option value="Family">Family</option>
//                 <option value="Friends">Friends</option>
//                 <option value="Colleagues">Colleagues</option>
//                 <option value="Relatives">Relatives</option>
//               </select>
//             </div>

//             {/* Accommodation */}
//             <div>
//               <label className="block text-sm font-medium mb-1">Accommodation Status</label>
//               <select name="accommodationStatus" value={formData.accommodationStatus} onChange={handleChange as any} className="w-full border p-2 rounded-md" disabled={isViewMode}>
//                 <option value="Pending">Pending</option>
//                 <option value="Required">Required</option>
//                 <option value="NotRequired">NotRequired</option>
//               </select>
//             </div>

//             {/* Family Head Checkbox */}
//             <div className="flex gap-2 items-center col-span-1 md:col-span-2 mt-2">
//               <input type="checkbox" name="isFamilyHead" checked={formData.isFamilyHead} onChange={handleChange as any} disabled={isViewMode} className="w-5 h-5" />
//               <label className="text-sm font-semibold cursor-pointer">Is Group Head</label>
//             </div>
            
//             <div className="col-span-1 md:col-span-2 text-xs text-gray-500">
//                {formData.isFamilyHead && "Note: Phone and WhatsApp numbers are compulsory for Group Heads."}
//             </div>

//             {/* Submit Button */}
//             {!isViewMode && (
//               <div className="col-span-1 md:col-span-2 mt-4">
//                 <button
//                   type="submit"
//                   disabled={loading}
//                   className="w-full py-2 bg-pink-600 text-white rounded-md hover:bg-pink-700 disabled:opacity-50 transition-colors"
//                 >
//                   {loading ? "Saving..." : isEditMode ? "Update Guest" : "Add Guest"}
//                 </button>
//               </div>
//             )}

//           </form>
//         )}

//         <CustomSnackbar
//           open={snackbar.open}
//           message={snackbar.message}
//           severity={snackbar.severity}
//           onClose={() => setSnackbar({ ...snackbar, open: false })}
//         />
//       </div>
//     </div>
//   );
// };

// export default CreateSingleGuest;
"use client";

import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import { RootState } from '../../../lib/store';
import { useSession } from 'next-auth/react';
import CustomSnackbar from '../../../components/CustomSnackbar';
import { useAccess } from '../../../hooks/useAccess'; // ✅ Import RBAC Hook
import { 
  useTheme, 
  useMediaQuery, 
  TextField, 
  MenuItem, 
  Box,
  Alert // ✅ Import Alert
} from '@mui/material';

interface GuestData {
  familyHeadName: string;
  firstName: string;
  lastName: string;
  gender: string;
  side: string;
  phoneNumber: string;
  phoneCountryCode: string;
  whatsappNumber: string;
  whatsappCountryCode: string;
  isFamilyHead: boolean;
  numberOfKids: number | string;
  rsvpStatus: string;
  guestCategory: string;
  accommodationStatus: string;
}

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

const CreateSingleGuest: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const guestId = searchParams?.get("id");
  const isViewMode = searchParams?.get("view") === "true";

  const isEditMode = Boolean(guestId) && !isViewMode;

  const selectedEvent = useSelector((state: RootState) => state.event.selectedEvent);
  const { data: session } = useSession();

  // ✅ RBAC Logic
  const { role } = useAccess();
  const isRBACReadOnly = role === "READ";
  
  // Combine View Mode from URL and Read-Only Role
  // If user is READ role, form is disabled even if URL doesn't say view=true
  const isFormDisabled = isViewMode || isRBACReadOnly;

  const [fetchLoading, setFetchLoading] = useState(false);
  const [loading, setLoading] = useState<boolean>(false);

  const [formData, setFormData] = useState<GuestData>({
    familyHeadName: '',
    firstName: '',
    lastName: '',
    gender: '',
    side: '',
    phoneNumber: '',
    phoneCountryCode: '+91', 
    whatsappNumber: '',
    whatsappCountryCode: '+91', 
    isFamilyHead: false,
    numberOfKids: 0,
    rsvpStatus: 'Pending',
    guestCategory: '',
    accommodationStatus: 'Pending',
  });

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error"
  });

  const theme = useTheme();
  const isMobileView = useMediaQuery(theme.breakpoints.down('md'));

  const splitPhoneNumber = (fullNumber: string | null | undefined) => {
    if (!fullNumber) return { code: '+91', number: '' }; 
    
    for (const country of countryCodes) {
      if (fullNumber.startsWith(country.code)) {
        return { code: country.code, number: fullNumber.substring(country.code.length) };
      }
    }
    return { code: '+91', number: fullNumber };
  };

  useEffect(() => {
    if ((!isEditMode && !isViewMode) || !guestId || !session?.accessToken) return;

    const fetchGuest = async () => {
      setFetchLoading(true);
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/${guestId}`,
          { headers: { Authorization: `Bearer ${session.accessToken}` } }
        );

        if (!res.ok) throw new Error("Failed to fetch guest data");

        const data = await res.json();
        
        const { code: phoneCC, number: phoneNum } = splitPhoneNumber(data.phoneNo);
        const { code: whatsappCC, number: whatsappNum } = splitPhoneNumber(data.whatsappNo);

        setFormData({
          familyHeadName: data.family_head_name,
          firstName: data.first_name,
          lastName: data.last_name,
          gender: data.gender,
          side: data.side,
          phoneNumber: phoneNum,
          phoneCountryCode: phoneCC,
          whatsappNumber: whatsappNum,
          whatsappCountryCode: whatsappCC,
          isFamilyHead: data.is_family_head,
          numberOfKids: data.number_of_kids,
          rsvpStatus: data.rsvpStatus,
          guestCategory: data.guest_category,
          accommodationStatus: data.accomodation_status,
        });

      } catch (err) {
        console.error(err);
        setSnackbar({ open: true, message: "Failed to load guest data", severity: "error" });
      } finally {
        setFetchLoading(false);
      }
    };

    fetchGuest();
  }, [guestId, isEditMode, isViewMode, session]);

  const validateForm = (): boolean => {
    if (Number(formData.numberOfKids) < 0) {
      setSnackbar({ open: true, message: "Number of kids cannot be negative", severity: "error" });
      return false;
    }

    if (formData.isFamilyHead) {
      if (!formData.phoneNumber || formData.phoneNumber.length !== 10) {
        setSnackbar({ open: true, message: "Group Head requires a valid 10-digit Phone Number", severity: "error" });
        return false;
      }
      if (!formData.whatsappNumber || formData.whatsappNumber.length !== 10) {
        setSnackbar({ open: true, message: "Group Head requires a valid 10-digit WhatsApp Number", severity: "error" });
        return false;
      }
    } else {
      if (formData.phoneNumber && formData.phoneNumber.length !== 10) {
        setSnackbar({ open: true, message: "Phone Number must be 10 digits", severity: "error" });
        return false;
      }
      if (formData.whatsappNumber && formData.whatsappNumber.length !== 10) {
        setSnackbar({ open: true, message: "WhatsApp Number must be 10 digits", severity: "error" });
        return false;
      }
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // ✅ RBAC Protection
    if (isFormDisabled) return; 
    
    if (!validateForm()) return;

    if (!session?.accessToken) {
      setSnackbar({ open: true, message: "Authentication error", severity: "error" });
      return;
    }

    if (!isEditMode && !selectedEvent?.id) {
      setSnackbar({ open: true, message: "Please select an event first", severity: "error" });
      return;
    }

    setLoading(true);

    const payload: any = {
      family_head_name: formData.familyHeadName,
      first_name: formData.firstName,
      last_name: formData.lastName,
      gender: formData.gender,
      side: formData.side,
      phoneNo: formData.phoneCountryCode + formData.phoneNumber,
      whatsappNo: formData.whatsappCountryCode + formData.whatsappNumber,
      is_family_head: formData.isFamilyHead,
      guest_category: formData.guestCategory,
      number_of_kids: Number(formData.numberOfKids),
      rsvpStatus: formData.rsvpStatus,
      accomodation_status: formData.accommodationStatus,
    };

    if (!isEditMode) {
      payload.events = [{ id: selectedEvent?.id }];
    }

    try {
      const url = isEditMode
        ? `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/update/${guestId}`
        : `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/create/${selectedEvent?.id}`;

      const method = isEditMode ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.accessToken}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("API error");

      setSnackbar({
        open: true,
        message: isEditMode ? "Guest updated successfully!" : "Guest created successfully!",
        severity: "success",
      });

      setTimeout(() => router.push("/guest"), 900);

    } catch (err) {
      console.error(err);
      setSnackbar({ open: true, message: "Failed to save changes", severity: "error" });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | { target: { name: string; value: any; type?: string } }) => {
    // ✅ Disable change handling if form is disabled
    if (isFormDisabled) return;

    const { name, value, type } = e.target;
    let newValue: any = value;

    // --- Strict Input Handling ---
    if (name === 'phoneNumber' || name === 'whatsappNumber') {
      newValue = value.replace(/\D/g, ''); 
      if (newValue.length > 10) return; 
    }

    if (name === 'numberOfKids') {
      if (value === '') {
        newValue = ''; 
      } else {
        const num = parseInt(value);
        if (isNaN(num) || num < 0) return;
        newValue = num;
      }
    }

    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as any).checked : newValue,
    }));
  };

  // Helper to determine if a field is required
  const isFieldRequired = (name: string) => {
    if (name === 'phoneNumber' || name === 'whatsappNumber') {
      return formData.isFamilyHead;
    }
    return ['firstName', 'lastName', 'familyHeadName', 'gender', 'side', 'guestCategory'].includes(name);
  };

  // Common styling for text fields to match
  const textFieldStyle = {
    "& .MuiOutlinedInput-root": {
      backgroundColor: isFormDisabled ? "#fafafa" : "#fff", // ✅ Visual cue for disabled
      borderRadius: 1.5, 
      "& fieldset": { borderColor: "#e5e7eb" }, 
      "&:hover fieldset": { borderColor: "#d1d5db" }, 
      "&.Mui-focused fieldset": { borderColor: "#db2777" }, 
    },
  };

  return (
    <div className={`min-h-screen bg-gray-50 p-4 ${!isMobileView ? 'ml-[var(--drawer-width,240px)]' : ''}`}>
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">

        {/* ✅ RBAC Alert */}
        {isRBACReadOnly && (
          <Box sx={{ mb: 3 }}>
            <Alert severity="warning">
              Read Only Access: You do not have permission to add or modify guests.
            </Alert>
          </Box>
        )}

        <div className="flex items-center gap-3 mb-6">
          <h1 className="text-2xl font-semibold text-gray-800">
            {isViewMode ? "Guest Details" : (isEditMode ? "Edit Guest" : "Add New Guest")}
          </h1>
        </div>

        {fetchLoading ? (
          <p className="text-gray-500 text-center py-4">Loading guest details...</p>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* Form Inputs */}
            {[
              ["Group Head Name", "familyHeadName"],
              ["First Name", "firstName"],
              ["Last Name", "lastName"],
            ].map(([label, name]) => (
              <div key={name}>
                <label className="block text-sm font-medium mb-1">
                  {label} {isFieldRequired(name) && <span className="text-red-500">*</span>}
                </label>
                <input
                  type="text"
                  name={name}
                  value={(formData as any)[name]}
                  onChange={handleChange as any}
                  className={`w-full border rounded-md p-2 ${isFormDisabled ? 'bg-gray-100' : ''}`}
                  required={isFieldRequired(name)}
                  readOnly={isFormDisabled} // ✅ Apply Logic
                />
              </div>
            ))}

            {/* --- PHONE NUMBER WITH MUI DROPDOWN --- */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Phone Number {isFieldRequired('phoneNumber') && <span className="text-red-500">*</span>}
              </label>
              <Box sx={{ display: "flex", gap: 1 }}>
                {/* Country Code Dropdown */}
                <TextField
                  select
                  name="phoneCountryCode"
                  value={formData.phoneCountryCode}
                  onChange={handleChange as any}
                  variant="outlined"
                  size="small"
                  disabled={isFormDisabled} // ✅ Apply Logic
                  SelectProps={{
                    renderValue: (value) => value as string,
                  }}
                  sx={{
                    width: "100px",
                    ...textFieldStyle
                  }}
                >
                  {countryCodes.map((option) => (
                    <MenuItem key={option.code} value={option.code}>
                      {option.label}
                    </MenuItem>
                  ))}
                </TextField>

                {/* Phone Number Input */}
                <TextField
                  fullWidth
                  name="phoneNumber"
                  placeholder="10 digits (0-9)"
                  value={formData.phoneNumber}
                  onChange={handleChange as any}
                  error={formData.isFamilyHead && (!formData.phoneNumber || formData.phoneNumber.length !== 10)}
                  variant="outlined"
                  size="small"
                  required={isFieldRequired('phoneNumber')}
                  disabled={isFormDisabled} // ✅ Apply Logic
                  sx={textFieldStyle}
                />
              </Box>
            </div>

            {/* --- WHATSAPP NUMBER WITH MUI DROPDOWN --- */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Whatsapp Number {isFieldRequired('whatsappNumber') && <span className="text-red-500">*</span>}
              </label>
              <Box sx={{ display: "flex", gap: 1 }}>
                <TextField
                  select
                  name="whatsappCountryCode"
                  value={formData.whatsappCountryCode}
                  onChange={handleChange as any}
                  variant="outlined"
                  size="small"
                  disabled={isFormDisabled} // ✅ Apply Logic
                  SelectProps={{
                    renderValue: (value) => value as string,
                  }}
                  sx={{
                    width: "100px",
                    ...textFieldStyle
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
                  name="whatsappNumber"
                  placeholder="10 digits (0-9)"
                  value={formData.whatsappNumber}
                  onChange={handleChange as any}
                  error={formData.isFamilyHead && (!formData.whatsappNumber || formData.whatsappNumber.length !== 10)}
                  variant="outlined"
                  size="small"
                  required={isFieldRequired('whatsappNumber')}
                  disabled={isFormDisabled} // ✅ Apply Logic
                  sx={textFieldStyle}
                />
              </Box>
            </div>

            {/* Gender */}
            <div>
              <label className="block text-sm font-medium mb-1">Gender <span className="text-red-500">*</span></label>
              <select 
                name="gender" 
                value={formData.gender} 
                onChange={handleChange as any} 
                required 
                className={`w-full border p-2 rounded-md ${isFormDisabled ? 'bg-gray-100' : ''}`} 
                disabled={isFormDisabled} // ✅ Apply Logic
              >
                <option value="">Select</option>
                <option value="Male">Male</option><option value="Female">Female</option><option value="Other">Other</option>
              </select>
            </div>

            {/* Side */}
            <div>
              <label className="block text-sm font-medium mb-1">Side <span className="text-red-500">*</span></label>
              <select 
                name="side" 
                value={formData.side} 
                onChange={handleChange as any} 
                required 
                className={`w-full border p-2 rounded-md ${isFormDisabled ? 'bg-gray-100' : ''}`} 
                disabled={isFormDisabled} // ✅ Apply Logic
              >
                <option value="">Select</option>
                <option value="Bride">Bride</option><option value="Groom">Groom</option>
              </select>
            </div>

            {/* Kids */}
            <div>
              <label className="block text-sm font-medium mb-1">Number Of Kids</label>
              <input 
                type="number" 
                name="numberOfKids" 
                value={formData.numberOfKids} 
                onChange={handleChange as any} 
                className={`w-full border p-2 rounded-md ${isFormDisabled ? 'bg-gray-100' : ''}`} 
                readOnly={isFormDisabled} // ✅ Apply Logic
                min="0" 
                onKeyDown={(e) => {
                   if (['e', 'E', '+', '-', '.'].includes(e.key)) {
                     e.preventDefault();
                   }
                }}
              />
            </div>

            {/* RSVP */}
            <div>
              <label className="block text-sm font-medium mb-1">RSVP</label>
              <select 
                name="rsvpStatus" 
                value={formData.rsvpStatus} 
                onChange={handleChange as any} 
                className={`w-full border p-2 rounded-md ${isFormDisabled ? 'bg-gray-100' : ''}`} 
                disabled={isFormDisabled} // ✅ Apply Logic
              >
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Declined">Declined</option>
              </select>
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium mb-1">Guest Category <span className="text-red-500">*</span></label>
              <select 
                name="guestCategory" 
                value={formData.guestCategory} 
                onChange={handleChange as any} 
                required 
                className={`w-full border p-2 rounded-md ${isFormDisabled ? 'bg-gray-100' : ''}`} 
                disabled={isFormDisabled} // ✅ Apply Logic
              >
                <option value="">Select</option>
                <option value="Family">Family</option>
                <option value="Friends">Friends</option>
                <option value="Colleagues">Colleagues</option>
                <option value="Relatives">Relatives</option>
              </select>
            </div>

            {/* Accommodation */}
            <div>
              <label className="block text-sm font-medium mb-1">Accommodation Status</label>
              <select 
                name="accommodationStatus" 
                value={formData.accommodationStatus} 
                onChange={handleChange as any} 
                className={`w-full border p-2 rounded-md ${isFormDisabled ? 'bg-gray-100' : ''}`} 
                disabled={isFormDisabled} // ✅ Apply Logic
              >
                <option value="Pending">Pending</option>
                <option value="Required">Required</option>
                <option value="NotRequired">NotRequired</option>
              </select>
            </div>

            {/* Family Head Checkbox */}
            <div className="flex gap-2 items-center col-span-1 md:col-span-2 mt-2">
              <input 
                type="checkbox" 
                name="isFamilyHead" 
                checked={formData.isFamilyHead} 
                onChange={handleChange as any} 
                disabled={isFormDisabled} // ✅ Apply Logic
                className="w-5 h-5" 
              />
              <label className="text-sm font-semibold cursor-pointer">Is Group Head</label>
            </div>
            
            <div className="col-span-1 md:col-span-2 text-xs text-gray-500">
               {formData.isFamilyHead && "Note: Phone and WhatsApp numbers are compulsory for Group Heads."}
            </div>

            {/* Submit Button - Hidden/Disabled if Read Only */}
            {!isFormDisabled && (
              <div className="col-span-1 md:col-span-2 mt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2 bg-pink-600 text-white rounded-md hover:bg-pink-700 disabled:opacity-50 transition-colors"
                >
                  {loading ? "Saving..." : isEditMode ? "Update Guest" : "Add Guest"}
                </button>
              </div>
            )}

          </form>
        )}

        <CustomSnackbar
          open={snackbar.open}
          message={snackbar.message}
          severity={snackbar.severity}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        />
      </div>
    </div>
  );
};

export default CreateSingleGuest;