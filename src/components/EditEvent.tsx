
  
  // "use client";

  // import React, { useState, useEffect } from "react";
  // import {
  //   User,
  //   Phone,
  //   Calendar,
  //   Clock,
  //   FileText,
  //   Edit,
  //   Loader,
  //   XCircle,
  //   Save,
  //   X,
  // } from "lucide-react";
  // import { useSession } from "next-auth/react";
  // import { useDispatch, useSelector } from "react-redux";
  // import { RootState, AppDispatch } from "../lib/store";
  // import { updateEvent } from "../lib/features/event/eventSlice";
  // import {EventDetailsSkeleton} from "../components/ui/skeletons/event-details-skeleton";

  // // MUI
  // import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
  // import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
  // import { DatePicker } from "@mui/x-date-pickers/DatePicker";
  // import { MenuItem, Select, FormControl, FormHelperText } from "@mui/material";
  // import { enGB } from "date-fns/locale";

  // /* ===================== CONSTANTS ===================== */
  // const countryCodes = [
  //   { code: "+91", label: "IN +91" },
  //   { code: "+1", label: "US +1" },
  //   { code: "+44", label: "UK +44" },
  //   { code: "+971", label: "UAE +971" },
  //   // ... add others as needed
  // ];

  // /* ===================== TYPES ===================== */
  // interface EventDetails {
  //   id: string;
  //   name: string;
  //   description: string | null;
  //   startDate: string;
  //   endDate: string;
  //   contactPerson: string;
  //   contactNo: string;
  //   checkInTime: string | null;
  //   checkOutTime: string | null;
  // }

  // type FormErrors = Partial<Record<keyof EventDetails, string>>;

  // /* ===================== MAIN COMPONENT ===================== */
  // const EventDetailsView = () => {
  //   const { data: session } = useSession();
  //   const dispatch: AppDispatch = useDispatch();
  //   const { selectedEvent } = useSelector((state: RootState) => state.event);

  //   const [eventData, setEventData] = useState<EventDetails | null>(null);
  //   const [formData, setFormData] = useState<EventDetails | null>(null);
  //   const [countryCode, setCountryCode] = useState("+91");
  //   const [phoneNumber, setPhoneNumber] = useState("");
    
  //   const [isEditing, setIsEditing] = useState(false);
  //   const [loading, setLoading] = useState(true);
  //   const [saving, setSaving] = useState(false);
  //   const [errors, setErrors] = useState<FormErrors>({});
  //   const [error, setError] = useState<string | null>(null);

  //   const EventID = selectedEvent?.id;

  //   /* ===================== HELPERS ===================== */
  //   const formatDate = (date: string | null) =>
  //     date ? new Date(date).toLocaleDateString("en-US", {
  //       month: "short", day: "numeric", year: "numeric",
  //     }) : "N/A";

  //   const calculateDuration = (start: string | null, end: string | null) => {
  //     if (!start || !end) return "N/A";
  //     const diff = new Date(end).getTime() - new Date(start).getTime();
  //     const days = Math.floor(diff / (1000 * 60 * 60 * 24)) + 1;
  //     return days > 0 ? `${days} days` : "Invalid dates";
  //   };

  //   // Helper to split incoming contactNo into Code and Number
  //   const parsePhoneNumber = (fullNumber: string) => {
  //     const foundCode = countryCodes.find(c => fullNumber.startsWith(c.code));
  //     if (foundCode) {
  //       setCountryCode(foundCode.code);
  //       setPhoneNumber(fullNumber.replace(foundCode.code, ""));
  //     } else {
  //       setPhoneNumber(fullNumber);
  //     }
  //   };

  //   /* ===================== FETCH ===================== */
  //   useEffect(() => {
  //     const fetchEvent = async () => {
  //       if (!EventID || !session?.accessToken) {
  //         setLoading(false);
  //         return;
  //       }
  //       try {
  //         const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/events/single/${EventID}`, {
  //           headers: { Authorization: `Bearer ${session.accessToken}` }
  //         });
  //         if (!res.ok) throw new Error("Failed to fetch event");
  //         const data = await res.json();
  //         console.log("Data",data);
  //         setEventData(data);
  //         setFormData(data);
  //         parsePhoneNumber(data.contactNo || "");
  //       } catch (err: any) {
  //         setError(err.message);
  //       } finally {
  //         setLoading(false);
  //       }
  //     };
  //     fetchEvent();
  //   }, [EventID, session?.accessToken]);

  //   /* ===================== VALIDATION ===================== */
  // const validateForm = (): boolean => {
  //   const newErrors: FormErrors = {};
    
  //   // Strict 10-digit validation
  //   const phoneRegex = /^\d{10}$/; 
  //   if (!phoneNumber.trim()) {
  //     newErrors.contactNo = "Phone number is required";
  //   } else if (!phoneRegex.test(phoneNumber.trim())) {
  //     newErrors.contactNo = "Phone number must be exactly 10 digits";
  //   }

  //   // Date validation logic
  //   const today = new Date();
  //   today.setHours(0, 0, 0, 0); // Reset time for accurate comparison

  //   if (!formData?.startDate) {
  //     newErrors.startDate = "Start date is required";
  //   } else if (new Date(formData.startDate) < today) {
  //     newErrors.startDate = "Start date cannot be in the past";
  //   }

  //   if (!formData?.endDate) {
  //     newErrors.endDate = "End date is required";
  //   } else if (formData?.startDate && new Date(formData.endDate) < new Date(formData.startDate)) {
  //     newErrors.endDate = "End date cannot be before start date";
  //   }

  //   setErrors(newErrors);
  //   return Object.keys(newErrors).length === 0;
  // };

  //   /* ===================== HANDLERS ===================== */
  //   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
  //     const { name, value } = e.target;
  //     setFormData(prev => prev ? { ...prev, [name]: value } : null);
  //     if (errors[name as keyof EventDetails]) {
  //       setErrors(prev => ({ ...prev, [name]: undefined }));
  //     }
  //   };

  //   const handleDateChange = (key: "startDate" | "endDate", date: Date | null) => {
  //     if (!date || !formData) return;
  //     const isoDate = date.toISOString();
      
  //     setFormData(prev => {
  //         if(!prev) return null;
  //         let updated = { ...prev, [key]: isoDate };
  //         // Auto-adjust end date if start date moves past it
  //         if(key === "startDate" && prev.endDate && new Date(isoDate) > new Date(prev.endDate)) {
  //             updated.endDate = new Date(new Date(isoDate).getTime() + 86400000).toISOString();
  //         }
  //         return updated;
  //     });
  //     setErrors(prev => ({ ...prev, [key]: undefined }));
  //   };

  //   const handleSave = async () => {
  //     if (!EventID || !formData) return;
  //     if (!validateForm()) return;

  //     try {
  //       setSaving(true);
  //       const payload = {
  //         ...formData,
  //         contactNo: `${countryCode}${phoneNumber}`, // Combine code and number
  //       };

  //       const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/events/single/update/${EventID}`, {
  //         method: "PUT",
  //         headers: {
  //           "Content-Type": "application/json",
  //           Authorization: `Bearer ${session?.accessToken}`,
  //         },
  //         body: JSON.stringify(payload),
  //       });

  //       if (!res.ok) throw new Error("Update failed");

  //       const { updatedEvent } = await res.json();
  //       setEventData(updatedEvent);
  //       setFormData(updatedEvent);
  //       dispatch(updateEvent({
  //         id: updatedEvent.id,
  //         name: updatedEvent.name,
  //         description: updatedEvent.description,
  //       }));
  //       setIsEditing(false);
  //     } catch (err: any) {
  //       setError(err.message);
  //     } finally {
  //       setSaving(false);
  //     }
  //   };

  // if (loading) {
  //   return <EventDetailsSkeleton />;
  // }

  //   return (
  //     <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={enGB}>
  //       <div className="min-h-screen p-6">
  //         <div className="max-w-5xl mx-auto bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
            
  //           {/* HEADER */}
  //           <div className="p-6 border-b border-gray-200 flex justify-between items-center bg-gray-50/50">
  //             {isEditing ? (
  //               <div className="w-full mr-4">
  //                 <input
  //                   name="name"
  //                   value={formData?.name || ""}
  //                   onChange={handleChange}
  //                   className={`text-2xl font-bold border rounded-lg px-3 py-2 w-full outline-none focus:ring-2 focus:ring-pink-500 ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
  //                 />
  //                 {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
  //               </div>
  //             ) : (
  //               <h1 className="text-2xl font-bold text-gray-900">{eventData?.name}</h1>
  //             )}

  //             <div className="flex gap-2">
  //               {isEditing ? (
  //                 <>
  //                   <button onClick={() => { setIsEditing(false); setErrors({}); }} className="px-4 py-2 border rounded-lg hover:bg-gray-100">
  //                     <X size={18} />
  //                   </button>
  //                   <button onClick={handleSave} disabled={saving} className="px-4 py-2 bg-pink-500 text-white rounded-lg flex items-center gap-2 hover:bg-pink-600 disabled:opacity-50">
  //                     {saving ? <Loader className="w-4 h-4 animate-spin" /> : <Save size={18} />}
  //                     Save Changes
  //                   </button>
  //                 </>
  //               ) : (
  //                 <button onClick={() => setIsEditing(true)} className="px-4 py-2 border rounded-lg flex items-center gap-2 hover:bg-gray-50">
  //                   <Edit size={18} /> Edit Details
  //                 </button>
  //               )}
  //             </div>
  //           </div>

  //           <div className="p-6 space-y-8">
  //             {/* CONTACT SECTION */}
  //             <section className="border rounded-lg p-6 bg-white">
  //               <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-6">Contact Information</h3>
  //               <div className="grid md:grid-cols-2 gap-8">
  //                 {/* Contact Person */}
  //                 <div>
  //                   <label className="flex items-center gap-2 text-sm text-gray-500 mb-2">
  //                     <User size={16} /> Contact Person
  //                   </label>
  //                   {isEditing ? (
  //                     <div className="w-full">
  //                       <input
  //                         name="contactPerson"
  //                         value={formData?.contactPerson || ""}
  //                         onChange={handleChange}
  //                         className={`w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-pink-500 ${errors.contactPerson ? 'border-red-500' : 'border-gray-300'}`}
  //                       />
  //                       {errors.contactPerson && <p className="text-red-500 text-xs mt-1">{errors.contactPerson}</p>}
  //                     </div>
  //                   ) : (
  //                     <p className="text-lg font-semibold text-gray-800">{eventData?.contactPerson || "N/A"}</p>
  //                   )}
  //                 </div>

  //                 {/* Phone Number with Country Code */}
  //                 <div>
  //                   <label className="flex items-center gap-2 text-sm text-gray-500 mb-2">
  //                     <Phone size={16} /> Phone Number
  //                   </label>
  //                   {isEditing ? (
  //                     <div className="w-full">
  //                       <div className="flex gap-2">
  //                         <select 
  //                           value={countryCode} 
  //                           onChange={(e) => setCountryCode(e.target.value)}
  //                           className="border border-gray-300 rounded-lg px-2 py-2 bg-gray-50 text-sm outline-none focus:ring-2 focus:ring-pink-500"
  //                         >
  //                           {countryCodes.map(c => <option key={c.code} value={c.code}>{c.label}</option>)}
  //                         </select>
  //                       <input
  //   type="tel"
  //   value={phoneNumber}
  //   onChange={(e) => {
  //     // Only allow digits and limit to 10 characters
  //     const val = e.target.value.replace(/\D/g, "");
  //     if (val.length <= 10) {
  //       setPhoneNumber(val);
  //     }
  //     // Clear error while typing
  //     if (errors.contactNo) setErrors(prev => ({ ...prev, contactNo: undefined }));
  //   }}
  //   className={`flex-1 border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-pink-500 ${
  //     errors.contactNo ? 'border-red-500' : 'border-gray-300'
  //   }`}
  //   placeholder="Enter 10 digit number"
  // />
  //                       </div>
  //                       {errors.contactNo && <p className="text-red-500 text-xs mt-1">{errors.contactNo}</p>}
  //                     </div>
  //                   ) : (
  //                     <p className="text-lg font-semibold text-gray-800">{eventData?.contactNo || "N/A"}</p>
  //                   )}
  //                 </div>
  //               </div>
  //             </section>

  //             {/* SCHEDULE SECTION */}
  //             <section className="border rounded-lg p-6 bg-white">
  //               <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-6">Schedule & Timing</h3>
  //               <div className="grid md:grid-cols-3 gap-8">
  //                 {/* Start Date */}
  //                 <div>
  //                   <label className="flex items-center gap-2 text-sm text-gray-500 mb-2">
  //                     <Calendar size={16} /> Start Date
  //                   </label>
  //                   {isEditing ? (
  // <DatePicker
  //   value={formData ? new Date(formData.startDate) : null}
  //   onChange={(d) => handleDateChange("startDate", d)}
  //   format="dd/MM/yyyy"
  //   disablePast // ✅ Strictly prevents selecting dates before today
  //   slotProps={{
  //     textField: {
  //       size: "small",
  //       fullWidth: true,
  //       error: !!errors.startDate,
  //       helperText: errors.startDate
  //     }
  //   }}
  // />
  //                   ) : (
  //                     <p className="text-lg font-semibold text-gray-800">{formatDate(eventData?.startDate || null)}</p>
  //                   )}
  //                 </div>

  //                 {/* End Date */}
  //                 <div>
  //                   <label className="flex items-center gap-2 text-sm text-gray-500 mb-2">
  //                     <Calendar size={16} /> End Date
  //                   </label>
  //                   {isEditing ? (
  //                   <DatePicker
  //   value={formData ? new Date(formData.endDate) : null}
  //   onChange={(d) => handleDateChange("endDate", d)}
  //   // ✅ Strictly prevents selecting dates before the Start Date
  //   minDate={formData ? new Date(formData.startDate) : new Date()} 
  //   format="dd/MM/yyyy"
  //   slotProps={{
  //     textField: {
  //       size: "small",
  //       fullWidth: true,
  //       error: !!errors.endDate,
  //       helperText: errors.endDate
  //     }
  //   }}
  // />
  //                   ) : (
  //                     <p className="text-lg font-semibold text-gray-800">{formatDate(eventData?.endDate || null)}</p>
  //                   )}
  //                 </div>

  //                 {/* Duration (Read Only) */}
  //                 <div>
  //                   <label className="flex items-center gap-2 text-sm text-gray-500 mb-2">
  //                     <Clock size={16} /> Duration
  //                   </label>
  //                   <p className="text-lg font-semibold text-pink-600 bg-pink-50 px-3 py-1 rounded-md inline-block">
  //                     {calculateDuration(formData?.startDate || null, formData?.endDate || null)}
  //                   </p>
  //                 </div>
  //               </div>

  //               {/* Time Selection */}
  //               <div className="grid md:grid-cols-2 gap-8 mt-8 border-t pt-8">
  //                 <div>
  //                   <label className="flex items-center gap-2 text-sm text-gray-500 mb-2">
  //                     <Clock size={16} /> Check-in Time
  //                   </label>
  //                   {isEditing ? (
  //                     <input
  //                       type="time"
  //                       name="checkInTime"
  //                       value={formData?.checkInTime || ""}
  //                       onChange={handleChange}
  //                       className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-pink-500 bg-gray-50"
  //                     />
  //                   ) : (
  //                     <p className="text-lg font-semibold text-gray-800">{eventData?.checkInTime || "N/A"}</p>
  //                   )}
  //                 </div>

  //                 <div>
  //                   <label className="flex items-center gap-2 text-sm text-gray-500 mb-2">
  //                     <Clock size={16} /> Check-out Time
  //                   </label>
  //                   {isEditing ? (
  //                     <input
  //                       type="time"
  //                       name="checkOutTime"
  //                       value={formData?.checkOutTime || ""}
  //                       onChange={handleChange}
  //                       className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-pink-500 bg-gray-50"
  //                     />
  //                   ) : (
  //                     <p className="text-lg font-semibold text-gray-800">{eventData?.checkOutTime || "N/A"}</p>
  //                   )}
  //                 </div>
  //               </div>
  //             </section>

  //             {/* DESCRIPTION SECTION */}
  //             <section className="border rounded-lg p-6 bg-white">
  //               <div className="flex items-center gap-2 mb-4">
  //                 <FileText size={18} className="text-gray-400" />
  //                 <h3 className="font-bold text-gray-800">Event Description</h3>
  //               </div>
  //               {isEditing ? (
  //                 <textarea
  //                   name="description"
  //                   value={formData?.description || ""}
  //                   onChange={handleChange}
  //                   placeholder="Enter event notes..."
  //                   className="w-full min-h-[120px] border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-pink-500"
  //                 />
  //               ) : (
  //                 <p className="text-gray-700 leading-relaxed">
  //                   {eventData?.description || "No description provided."}
  //                 </p>
  //               )}
  //             </section>
  //           </div>
  //         </div>
  //       </div>
  //     </LocalizationProvider>
  //   );
  // };

  // export default EventDetailsView;

  "use client";

import React, { useState, useEffect } from "react";
import {
  User,
  Phone,
  Calendar,
  Clock,
  FileText,
  Edit,
  Loader,
  XCircle,
  Save,
  X,
} from "lucide-react";
import { useSession } from "next-auth/react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../lib/store";
import { updateEvent } from "../lib/features/event/eventSlice";
import { EventDetailsSkeleton } from "../components/ui/skeletons/event-details-skeleton";
import { useAccess } from "../hooks/useAccess"; // ✅ Import RBAC Hook

// MUI
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { MenuItem, Select, FormControl, FormHelperText, Alert } from "@mui/material"; // ✅ Added Alert
import { enGB } from "date-fns/locale";

/* ===================== CONSTANTS ===================== */
const countryCodes = [
  { code: "+91", label: "IN +91" },
  { code: "+1", label: "US +1" },
  { code: "+44", label: "UK +44" },
  { code: "+971", label: "UAE +971" },
  // ... add others as needed
];

/* ===================== TYPES ===================== */
interface EventDetails {
  id: string;
  name: string;
  description: string | null;
  startDate: string;
  endDate: string;
  contactPerson: string;
  contactNo: string;
  checkInTime: string | null;
  checkOutTime: string | null;
}

type FormErrors = Partial<Record<keyof EventDetails, string>>;

/* ===================== MAIN COMPONENT ===================== */
const EventDetailsView = () => {
  const { data: session } = useSession();
  const dispatch: AppDispatch = useDispatch();
  const { selectedEvent } = useSelector((state: RootState) => state.event);

  // ✅ RBAC Logic
  const { role, canWrite, isFullAccess } = useAccess();
  
  // User can edit if they have Write/Full access OR if they are the Owner
  const canEdit = canWrite || isFullAccess || role === "OWNER";
  const isReadOnly = !canEdit;

  const [eventData, setEventData] = useState<EventDetails | null>(null);
  const [formData, setFormData] = useState<EventDetails | null>(null);
  const [countryCode, setCountryCode] = useState("+91");
  const [phoneNumber, setPhoneNumber] = useState("");
  
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [error, setError] = useState<string | null>(null);

  const EventID = selectedEvent?.id;

  /* ===================== HELPERS ===================== */
  const formatDate = (date: string | null) =>
    date ? new Date(date).toLocaleDateString("en-US", {
      month: "short", day: "numeric", year: "numeric",
    }) : "N/A";

  const calculateDuration = (start: string | null, end: string | null) => {
    if (!start || !end) return "N/A";
    const diff = new Date(end).getTime() - new Date(start).getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24)) + 1;
    return days > 0 ? `${days} days` : "Invalid dates";
  };

  // Helper to split incoming contactNo into Code and Number
  const parsePhoneNumber = (fullNumber: string) => {
    const foundCode = countryCodes.find(c => fullNumber.startsWith(c.code));
    if (foundCode) {
      setCountryCode(foundCode.code);
      setPhoneNumber(fullNumber.replace(foundCode.code, ""));
    } else {
      setPhoneNumber(fullNumber);
    }
  };

  /* ===================== FETCH ===================== */
  useEffect(() => {
    const fetchEvent = async () => {
      if (!EventID || !session?.accessToken) {
        setLoading(false);
        return;
      }
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/events/single/${EventID}`, {
          headers: { Authorization: `Bearer ${session.accessToken}` }
        });
        if (!res.ok) throw new Error("Failed to fetch event");
        const data = await res.json();
        setEventData(data);
        setFormData(data);
        parsePhoneNumber(data.contactNo || "");
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [EventID, session?.accessToken]);

  /* ===================== VALIDATION ===================== */
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    // Strict 10-digit validation
    const phoneRegex = /^\d{10}$/; 
    if (!phoneNumber.trim()) {
      newErrors.contactNo = "Phone number is required";
    } else if (!phoneRegex.test(phoneNumber.trim())) {
      newErrors.contactNo = "Phone number must be exactly 10 digits";
    }

    // Date validation logic
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Reset time for accurate comparison

    if (!formData?.startDate) {
      newErrors.startDate = "Start date is required";
    } else if (new Date(formData.startDate) < today) {
      newErrors.startDate = "Start date cannot be in the past";
    }

    if (!formData?.endDate) {
      newErrors.endDate = "End date is required";
    } else if (formData?.startDate && new Date(formData.endDate) < new Date(formData.startDate)) {
      newErrors.endDate = "End date cannot be before start date";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /* ===================== HANDLERS ===================== */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => prev ? { ...prev, [name]: value } : null);
    if (errors[name as keyof EventDetails]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleDateChange = (key: "startDate" | "endDate", date: Date | null) => {
    if (!date || !formData) return;
    const isoDate = date.toISOString();
    
    setFormData(prev => {
        if(!prev) return null;
        let updated = { ...prev, [key]: isoDate };
        // Auto-adjust end date if start date moves past it
        if(key === "startDate" && prev.endDate && new Date(isoDate) > new Date(prev.endDate)) {
            updated.endDate = new Date(new Date(isoDate).getTime() + 86400000).toISOString();
        }
        return updated;
    });
    setErrors(prev => ({ ...prev, [key]: undefined }));
  };

  const handleSave = async () => {
    if (!EventID || !formData) return;
    if (!canEdit) return; // ✅ Security Check
    if (!validateForm()) return;

    try {
      setSaving(true);
      const payload = {
        ...formData,
        contactNo: `${countryCode}${phoneNumber}`, // Combine code and number
      };

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/events/single/update/${EventID}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session?.accessToken}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Update failed");

      const { updatedEvent } = await res.json();
      setEventData(updatedEvent);
      setFormData(updatedEvent);
      dispatch(updateEvent({
        id: updatedEvent.id,
        name: updatedEvent.name,
        description: updatedEvent.description,
        isWedding: updatedEvent.isWedding
      }));
      setIsEditing(false);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <EventDetailsSkeleton />;
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={enGB}>
      <div className="min-h-screen p-6">
        {/* ✅ RBAC Alert */}
        {isReadOnly && (
          <div className="max-w-5xl mx-auto mb-4">
            <Alert severity="warning">
              Read Only: You do not have permission to edit this event.
            </Alert>
          </div>
        )}

        <div className="max-w-5xl mx-auto bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
          
          {/* HEADER */}
          <div className="p-6 border-b border-gray-200 flex justify-between items-center bg-gray-50/50">
            {isEditing ? (
              <div className="w-full mr-4">
                <input
                  name="name"
                  value={formData?.name || ""}
                  onChange={handleChange}
                  className={`text-2xl font-bold border rounded-lg px-3 py-2 w-full outline-none focus:ring-2 focus:ring-pink-500 ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>
            ) : (
              <h1 className="text-2xl font-bold text-gray-900">{eventData?.name}</h1>
            )}

            <div className="flex gap-2">
              {isEditing ? (
                <>
                  <button onClick={() => { setIsEditing(false); setErrors({}); }} className="px-4 py-2 border rounded-lg hover:bg-gray-100">
                    <X size={18} />
                  </button>
                  <button onClick={handleSave} disabled={saving} className="px-4 py-2 bg-pink-500 text-white rounded-lg flex items-center gap-2 hover:bg-pink-600 disabled:opacity-50">
                    {saving ? <Loader className="w-4 h-4 animate-spin" /> : <Save size={18} />}
                    Save Changes
                  </button>
                </>
              ) : (
                /* ✅ Only show Edit button if user has permission */
                canEdit && (
                  <button onClick={() => setIsEditing(true)} className="px-4 py-2 border rounded-lg flex items-center gap-2 hover:bg-gray-50">
                    <Edit size={18} /> Edit Details
                  </button>
                )
              )}
            </div>
          </div>

          <div className="p-6 space-y-8">
            {/* CONTACT SECTION */}
            <section className="border rounded-lg p-6 bg-white">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-6">Contact Information</h3>
              <div className="grid md:grid-cols-2 gap-8">
                {/* Contact Person */}
                <div>
                  <label className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                    <User size={16} /> Contact Person
                  </label>
                  {isEditing ? (
                    <div className="w-full">
                      <input
                        name="contactPerson"
                        value={formData?.contactPerson || ""}
                        onChange={handleChange}
                        className={`w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-pink-500 ${errors.contactPerson ? 'border-red-500' : 'border-gray-300'}`}
                      />
                      {errors.contactPerson && <p className="text-red-500 text-xs mt-1">{errors.contactPerson}</p>}
                    </div>
                  ) : (
                    <p className="text-lg font-semibold text-gray-800">{eventData?.contactPerson || "N/A"}</p>
                  )}
                </div>

                {/* Phone Number with Country Code */}
                <div>
                  <label className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                    <Phone size={16} /> Phone Number
                  </label>
                  {isEditing ? (
                    <div className="w-full">
                      <div className="flex gap-2">
                        <select 
                          value={countryCode} 
                          onChange={(e) => setCountryCode(e.target.value)}
                          className="border border-gray-300 rounded-lg px-2 py-2 bg-gray-50 text-sm outline-none focus:ring-2 focus:ring-pink-500"
                        >
                          {countryCodes.map(c => <option key={c.code} value={c.code}>{c.label}</option>)}
                        </select>
                        <input
                          type="tel"
                          value={phoneNumber}
                          onChange={(e) => {
                            // Only allow digits and limit to 10 characters
                            const val = e.target.value.replace(/\D/g, "");
                            if (val.length <= 10) {
                              setPhoneNumber(val);
                            }
                            // Clear error while typing
                            if (errors.contactNo) setErrors(prev => ({ ...prev, contactNo: undefined }));
                          }}
                          className={`flex-1 border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-pink-500 ${
                            errors.contactNo ? 'border-red-500' : 'border-gray-300'
                          }`}
                          placeholder="Enter 10 digit number"
                        />
                      </div>
                      {errors.contactNo && <p className="text-red-500 text-xs mt-1">{errors.contactNo}</p>}
                    </div>
                  ) : (
                    <p className="text-lg font-semibold text-gray-800">{eventData?.contactNo || "N/A"}</p>
                  )}
                </div>
              </div>
            </section>

            {/* SCHEDULE SECTION */}
            <section className="border rounded-lg p-6 bg-white">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-6">Schedule & Timing</h3>
              <div className="grid md:grid-cols-3 gap-8">
                {/* Start Date */}
                <div>
                  <label className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                    <Calendar size={16} /> Start Date
                  </label>
                  {isEditing ? (
                    <DatePicker
                      value={formData ? new Date(formData.startDate) : null}
                      onChange={(d) => handleDateChange("startDate", d)}
                      format="dd/MM/yyyy"
                      disablePast
                      slotProps={{
                        textField: {
                          size: "small",
                          fullWidth: true,
                          error: !!errors.startDate,
                          helperText: errors.startDate
                        }
                      }}
                    />
                  ) : (
                    <p className="text-lg font-semibold text-gray-800">{formatDate(eventData?.startDate || null)}</p>
                  )}
                </div>

                {/* End Date */}
                <div>
                  <label className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                    <Calendar size={16} /> End Date
                  </label>
                  {isEditing ? (
                    <DatePicker
                      value={formData ? new Date(formData.endDate) : null}
                      onChange={(d) => handleDateChange("endDate", d)}
                      minDate={formData ? new Date(formData.startDate) : new Date()} 
                      format="dd/MM/yyyy"
                      slotProps={{
                        textField: {
                          size: "small",
                          fullWidth: true,
                          error: !!errors.endDate,
                          helperText: errors.endDate
                        }
                      }}
                    />
                  ) : (
                    <p className="text-lg font-semibold text-gray-800">{formatDate(eventData?.endDate || null)}</p>
                  )}
                </div>

                {/* Duration (Read Only) */}
                <div>
                  <label className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                    <Clock size={16} /> Duration
                  </label>
                  <p className="text-lg font-semibold text-pink-600 bg-pink-50 px-3 py-1 rounded-md inline-block">
                    {calculateDuration(formData?.startDate || null, formData?.endDate || null)}
                  </p>
                </div>
              </div>

              {/* Time Selection */}
              <div className="grid md:grid-cols-2 gap-8 mt-8 border-t pt-8">
                <div>
                  <label className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                    <Clock size={16} /> Check-in Time
                  </label>
                  {isEditing ? (
                    <input
                      type="time"
                      name="checkInTime"
                      value={formData?.checkInTime || ""}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-pink-500 bg-gray-50"
                    />
                  ) : (
                    <p className="text-lg font-semibold text-gray-800">{eventData?.checkInTime || "N/A"}</p>
                  )}
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                    <Clock size={16} /> Check-out Time
                  </label>
                  {isEditing ? (
                    <input
                      type="time"
                      name="checkOutTime"
                      value={formData?.checkOutTime || ""}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-pink-500 bg-gray-50"
                    />
                  ) : (
                    <p className="text-lg font-semibold text-gray-800">{eventData?.checkOutTime || "N/A"}</p>
                  )}
                </div>
              </div>
            </section>

            {/* DESCRIPTION SECTION */}
            <section className="border rounded-lg p-6 bg-white">
              <div className="flex items-center gap-2 mb-4">
                <FileText size={18} className="text-gray-400" />
                <h3 className="font-bold text-gray-800">Event Description</h3>
              </div>
              {isEditing ? (
                <textarea
                  name="description"
                  value={formData?.description || ""}
                  onChange={handleChange}
                  placeholder="Enter event notes..."
                  className="w-full min-h-[120px] border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-pink-500"
                />
              ) : (
                <p className="text-gray-700 leading-relaxed">
                  {eventData?.description || "No description provided."}
                </p>
              )}
            </section>
          </div>
        </div>
      </div>
    </LocalizationProvider>
  );
};

export default EventDetailsView;