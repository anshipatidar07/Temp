// // "use client";

// // import React, { useState, ChangeEvent } from "react";
// // import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
// // import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
// // import { useRouter } from "next/navigation";
// // import { useSession } from "next-auth/react";
// // import {
// //   Snackbar,
// //   Alert,
// //   CircularProgress,
// //   Autocomplete,
// //   TextField,
// //   Chip,
// //   IconButton,
// //   Button, // Added for file input
// //   Box,
// //   Typography,
// // } from "@mui/material";
// // import {
// //   Delete as DeleteIcon,
// //   Add as AddIcon,
// //   CloudUpload as CloudUploadIcon, // Added icon
// //   CheckCircle as CheckCircleIcon, // Added icon
// // } from "@mui/icons-material";

// // // --- Helper Functions & Interfaces ---

// // // Interface for the dynamic event space form
// // interface EventSpace {
// //   space_name: string;
// //   capacity: string; // Use string for form, parse to number on submit
// //   indoor_outdoor: "Indoor" | "Outdoor" | "Both" | "";
// // }

// // // Helper function to create the standard input class
// // const inputClass = `
// //   w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563]
// //   placeholder-gray-500 focus:outline-none focus:ring-2
// //   focus:ring-pink-500 focus:bg-white sm:text-base text-sm h-10
// // `;

// // // Helper function to create the standard select class
// // const selectClass = `
// //   ${inputClass} appearance-none
// // `;

// // // Helper function to create the standard textarea class
// // const textareaClass = `
// //   w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563]
// //   placeholder-gray-500 focus:outline-none focus:ring-2
// //   focus:ring-pink-500 focus:bg-white resize-none sm:text-base text-sm
// // `;

// // // This is the sx prop to make Autocomplete's TextField match the inputs
// // const muiInputSx = {
// //   "& .MuiInput-root": {
// //     borderRadius: "0.375rem",
// //     backgroundColor: "#f3f4f6",
// //     "&:before, &:after": { display: "none" },
// //     "&:hover:before, &:hover:after": { display: "none" },
// //     "&.Mui-focused": {
// //       backgroundColor: "white",
// //       outline: "2px solid #ec4899",
// //       outlineOffset: "-2px",
// //     },
// //   },
// //   "& .MuiInputBase-input": {
// //     padding: "0 !important",
// //     height: "100%",
// //     display: "flex",
// //     alignItems: "center",
// //     fontSize: "1rem",
// //     color: "#4B5563",
// //     paddingLeft: "12px !important",
// //   },
// //   "& .MuiInputBase-root": {
// //     backgroundColor: "#f3f4f6",
// //     height: "42px",
// //     px: "12px",
// //     width: "100%",
// //     fontSize: "1rem",
// //     borderRadius: "0.375rem",
// //     color: "#4B5563",
// //     "& .MuiAutocomplete-input": {
// //       padding: "0 !important",
// //       height: "100%",
// //     },
// //   },
// // };

// // // --- Component ---

// // const CreateResortPage: React.FC = () => {
// //   const router = useRouter();
// //   const { data: session } = useSession();

// //   // --- Form States ---
// //   const [resortId, setResortId] = useState<string>("");
// //   const [resortName, setResortName] = useState<string>("");
// //   const [resortDescription, setResortDescription] = useState<string>("");

// //   const [location, setLocation] = useState({
// //     address: "", city: "", state: "", country: "", zipcode: "",
// //   });

// //   const [contact, setContact] = useState({
// //     phone: "", email: "", website: "",
// //   });

// //   // NEW: State for image files
// //   const [mainImageFile, setMainImageFile] = useState<File | null>(null);
// //   const [galleryImageFiles, setGalleryImageFiles] = useState<FileList | null>(
// //     null
// //   );

// //   const [amenities, setAmenities] = useState<string[]>([]);

// //   const [capacity, setCapacity] = useState({
// //     total_occupancy: "",
// //   });

// //   const [policies, setPolicies] = useState({
// //     check_in_time: "",
// //     check_out_time: "",
// //     cancellation_policy: "",
// //     pet_policy: "",
// //     smoking_policy: "",
// //     guest_policy: "",
// //   });

// //   const [eventSpaces, setEventSpaces] = useState<EventSpace[]>([]);

// //   // --- UI States ---
// //   const [submitting, setSubmitting] = useState(false);
// //   const [submitStatus, setSubmitStatus] = useState("Create Resort"); // For button text
// //   const [snackbar, setSnackbar] = useState<{
// //     open: boolean;
// //     message: string;
// //     severity: "success" | "error";
// //   }>({ open: false, message: "", severity: "success" });

// //   // --- Input Handlers ---
// //   const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// //     setLocation({ ...location, [e.target.name]: e.target.value });
// //   };
// //   const handleContactChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// //     setContact({ ...contact, [e.target.name]: e.target.value });
// //   };
// //   const handleCapacityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// //     setCapacity({ ...capacity, [e.target.name]: e.target.value });
// //   };
// //   const handlePolicyChange = (
// //     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
// //   ) => {
// //     setPolicies({ ...policies, [e.target.name]: e.target.value });
// //   };

// //   // --- Image File Handlers ---
// //   const handleMainFileChange = (e: ChangeEvent<HTMLInputElement>) => {
// //     if (e.target.files && e.target.files.length > 0) {
// //       setMainImageFile(e.target.files[0]);
// //     }
// //   };

// //   const handleGalleryFilesChange = (e: ChangeEvent<HTMLInputElement>) => {
// //     if (e.target.files) {
// //       setGalleryImageFiles(e.target.files);
// //     }
// //   };

// //   // --- Event Space Handlers ---
// //   const addEventSpace = () => {
// //     setEventSpaces([
// //       ...eventSpaces,
// //       { space_name: "", capacity: "", indoor_outdoor: "" },
// //     ]);
// //   };

// //   const removeEventSpace = (index: number) => {
// //     setEventSpaces(eventSpaces.filter((_, i) => i !== index));
// //   };

// //   const handleEventSpaceChange = (
// //     index: number,
// //     field: keyof EventSpace,
// //     value: string
// //   ) => {
// //     const updatedSpaces = [...eventSpaces];
// //     updatedSpaces[index] = { ...updatedSpaces[index], [field]: value };
// //     setEventSpaces(updatedSpaces);
// //   };

// //   /**
// //    * ====================================================================
// //    * ⚠️ PLACEHOLDER UPLOAD FUNCTION ⚠️
// //    * ====================================================================
// //    * This function simulates file uploads.
// //    * You MUST replace this with your actual file upload logic
// //    * (e.g., upload to Supabase Storage, S3, Cloudinary)
// //    * and return the real URLs.
// //    */
// //   const uploadFiles = async (): Promise<{
// //     main_image: string | null;
// //     gallery_images: string[];
// //   }> => {
// //     // Simulate a network delay
// //     await new Promise((resolve) => setTimeout(resolve, 1500));

// //     let mainImageUrl: string | null = null;
// //     if (mainImageFile) {
// //       // SIMULATION: In a real app, you would upload `mainImageFile`
// //       // and get a URL like: `https://your-storage.com/images/main.jpg`
// //       mainImageUrl = `https://example.com/uploads/${mainImageFile.name}`;
// //       console.log("Simulating main image upload:", mainImageFile.name);
// //     }

// //     let galleryImageUrls: string[] = [];
// //     if (galleryImageFiles) {
// //       // SIMULATION: Loop and upload each file
// //       for (let i = 0; i < galleryImageFiles.length; i++) {
// //         const file = galleryImageFiles[i];
// //         // In a real app, you would upload `file` and get a URL
// //         galleryImageUrls.push(`https://example.com/uploads/gallery/${file.name}`);
// //         console.log("Simulating gallery image upload:", file.name);
// //       }
// //     }

// //     return {
// //       main_image: mainImageUrl,
// //       gallery_images: galleryImageUrls,
// //     };
// //   };
// //   // ====================================================================
// //   // End of placeholder function
// //   // ====================================================================

// //   // --- Form Submission ---
// //   const handleSubmit = async (e: React.FormEvent) => {
// //     e.preventDefault();
// //     if (!resortId || !resortName) {
// //       setSnackbar({
// //         open: true,
// //         message: "Please fill in Resort Name and Resort ID.",
// //         severity: "error",
// //       });
// //       return;
// //     }
// //     setSubmitting(true);
// //     setSubmitStatus("Uploading images...");

// //     const token = session?.accessToken;
// //     if (!token) {
// //       setSnackbar({
// //         open: true,
// //         message: "Authentication error. Please log in again.",
// //         severity: "error",
// //       });
// //       setSubmitting(false);
// //       setSubmitStatus("Create Resort");
// //       return;
// //     }

// //     try {
// //       // --- Step 1: Upload Files ---
// //       // This will call the *placeholder* function above.
// //       // Replace it with your real upload logic.
// //       const uploadedImageUrls = await uploadFiles();

// //       // --- Step 2: Assemble JSON data with the new URLs ---
// //       setSubmitStatus("Saving resort data...");
// //       const newResortData = {
// //         resort_id: resortId,
// //         resort_name: resortName,
// //         resort_description: resortDescription || null,
// //         location: {
// //           address: location.address,
// //           city: location.city,
// //           state: location.state,
// //           country: location.country,
// //           zipcode: location.zipcode,
// //         },
// //         contact_details: {
// //           phone: contact.phone,
// //           email: contact.email,
// //           website: contact.website,
// //         },
// //         images: uploadedImageUrls, // Use the returned URLs
// //         amenities: amenities,
// //         capacity_info: {
// //           total_occupancy: parseInt(capacity.total_occupancy, 10) || null,
// //         },
// //         policies: {
// //           check_in_time: policies.check_in_time || null,
// //           check_out_time: policies.check_out_time || null,
// //           cancellation_policy: policies.cancellation_policy || null,
// //           pet_policy: policies.pet_policy || null,
// //           smoking_policy: policies.smoking_policy || null,
// //           guest_policy: policies.guest_policy || null,
// //         },
// //         facilities: {
// //           event_spaces: eventSpaces.map((space) => ({
// //             ...space,
// //             capacity: parseInt(space.capacity, 10) || 0,
// //           })),
// //         },
// //       };

// //       console.log("Submitting Data:", newResortData);

// //       // --- Step 3: Send JSON data to your API ---
// //       const response = await fetch("http://localhost:5000/api/resort/create", { // Assuming /api/resorts
// //         method: "POST",
// //         headers: {
// //           "Content-Type": "application/json",
// //           Authorization: `Bearer ${token}`,
// //         },
// //         body: JSON.stringify(newResortData),
// //       });

// //       const result = await response.json();
// //       if (!response.ok) {
// //         throw new Error(result.details || "Failed to create resort");
// //       }

// //       setSnackbar({
// //         open: true,
// //         message: "Resort created successfully!",
// //         severity: "success",
// //       });
// //       router.push("/dashboard/resorts"); // Redirect
// //     } catch (err: unknown) {
// //       let errorMessage = "An unexpected error occurred.";
// //       if (err instanceof Error) errorMessage = err.message;
// //       console.error("Error creating resort:", err);
// //       setSnackbar({ open: true, message: errorMessage, severity: "error" });
// //     } finally {
// //       setSubmitting(false);
// //       setSubmitStatus("Create Resort");
// //     }
// //   };

// //   const handleCloseSnackbar = () => {
// //     setSnackbar({ ...snackbar, open: false });
// //   };

// //   return (
// //     <LocalizationProvider dateAdapter={AdapterDateFns}>
// //       <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8">
// //         <div className="w-full max-w-2xl bg-white rounded-xl shadow-md p-4 sm:p-6 relative">
// //           {/* Header */}
// //           <div className="flex justify-between items-center border-b pb-3 mb-4">
// //             <h2 className="text-xl font-semibold text-gray-800">
// //               Create New Resort
// //             </h2>
// //             <button
// //               type="button"
// //               onClick={() => router.back()}
// //               className="text-gray-500 hover:text-gray-700"
// //             >
// //               ✕
// //             </button>
// //           </div>

// //           {/* Form */}
// //           <form className="space-y-4" onSubmit={handleSubmit}>
// //             {/* --- Basic Info --- */}
// //             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// //               <div>
// //                 <label className="text-sm font-medium text-black">
// //                   Resort Name
// //                 </label>
// //                 <input
// //                   type="text"
// //                   placeholder="e.g., Grand Hyatt Goa"
// //                   required
// //                   value={resortName}
// //                   onChange={(e) => setResortName(e.target.value)}
// //                   className={inputClass}
// //                 />
// //               </div>
// //               <div>
// //                 <label className="text-sm font-medium text-black">
// //                   Resort ID
// //                 </label>
// //                 <input
// //                   type="text"
// //                   placeholder="e.g., grand-hyatt-goa"
// //                   required
// //                   value={resortId}
// //                   onChange={(e) => setResortId(e.target.value)}
// //                   className={inputClass}
// //                 />
// //               </div>
// //             </div>
// //             <div>
// //               <label className="text-sm font-medium text-black">
// //                 Resort Description
// //               </label>
// //               <textarea
// //                 placeholder="Describe the resort..."
// //                 value={resortDescription}
// //                 onChange={(e) =>
// //                   setResortDescription(e.target.value)
// //                 }
// //                 className={`${textareaClass} h-24`}
// //               />
// //             </div>

// //             {/* --- Location --- */}
// //             <div>
// //               <label className="text-sm font-medium text-black block mb-1">
// //                 Location
// //               </label>
// //               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// //                 <input type="text" placeholder="Address" name="address" value={location.address} onChange={handleLocationChange} className={inputClass} />
// //                 <input type="text" placeholder="City" name="city" value={location.city} onChange={handleLocationChange} className={inputClass} />
// //                 <input type="text" placeholder="State" name="state" value={location.state} onChange={handleLocationChange} className={inputClass} />
// //                 <input type="text" placeholder="Country" name="country" value={location.country} onChange={handleLocationChange} className={inputClass} />
// //                 <input type="text" placeholder="Zip Code" name="zipcode" value={location.zipcode} onChange={handleLocationChange} className={`${inputClass} sm:col-span-2`} />
// //               </div>
// //             </div>

// //             {/* --- Contact --- */}
// //             <div>
// //               <label className="text-sm font-medium text-black block mb-1">
// //                 Contact Details
// //               </label>
// //               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// //                 <input type="tel" placeholder="Phone" name="phone" value={contact.phone} onChange={handleContactChange} className={inputClass} />
// //                 <input type="email" placeholder="Email" name="email" value={contact.email} onChange={handleContactChange} className={inputClass} />
// //                 <input type="url" placeholder="Website" name="website" value={contact.website} onChange={handleContactChange} className={`${inputClass} sm:col-span-2`} />
// //               </div>
// //             </div>

// //             {/* --- Images (NEW FILE UPLOAD) --- */}
// //             <div>
// //               <label className="text-sm font-medium text-black block mb-2">
// //                 Images
// //               </label>
// //               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// //                 {/* Main Image Input */}
// //                 <Box>
// //                   <Button
// //                     variant="outlined"
// //                     component="label"
// //                     startIcon={<CloudUploadIcon />}
// //                     sx={{
// //                       width: "100%",
// //                       textTransform: "none",
// //                       color: "#4B5563",
// //                       borderColor: "#D1D5DB",
// //                     }}
// //                   >
// //                     Upload Main Image
// //                     <input
// //                       type="file"
// //                       hidden
// //                       accept="image/*"
// //                       onChange={handleMainFileChange}
// //                     />
// //                   </Button>
// //                   {mainImageFile && (
// //                     <Typography
// //                       variant="body2"
// //                       className="text-green-600 mt-2 flex items-center"
// //                     >
// //                       <CheckCircleIcon fontSize="small" className="mr-1" />
// //                       {mainImageFile.name}
// //                     </Typography>
// //                   )}
// //                 </Box>
// //                 {/* Gallery Images Input */}
// //                 <Box>
// //                   <Button
// //                     variant="outlined"
// //                     component="label"
// //                     startIcon={<CloudUploadIcon />}
// //                     sx={{
// //                       width: "100%",
// //                       textTransform: "none",
// //                       color: "#4B5563",
// //                       borderColor: "#D1D5DB",
// //                     }}
// //                   >
// //                     Upload Gallery
// //                     <input
// //                       type="file"
// //                       hidden
// //                       accept="image/*"
// //                       multiple
// //                       onChange={handleGalleryFilesChange}
// //                     />
// //                   </Button>
// //                   {galleryImageFiles && galleryImageFiles.length > 0 && (
// //                     <Typography
// //                       variant="body2"
// //                       className="text-green-600 mt-2 flex items-center"
// //                     >
// //                       <CheckCircleIcon fontSize="small" className="mr-1" />
// //                       {galleryImageFiles.length} file(s) selected
// //                     </Typography>
// //                   )}
// //                 </Box>
// //               </div>
// //             </div>

// //             {/* --- Amenities & Capacity --- */}
// //             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// //               <div>
// //                 <label className="text-sm font-medium text-black">
// //                   Amenities
// //                 </label>
// //                 <Autocomplete
// //                   multiple
// //                   freeSolo
// //                   options={[]}
// //                   value={amenities}
// //                   onChange={(event, newValue) => setAmenities(newValue)}
// //                   renderTags={(value, getTagProps) =>
// //                     value.map((option, index) => {
// //                         // 1. Destructure the key out of the props
// //                         const { key, ...chipProps } = getTagProps({ index });
// //                         // 2. Pass the key directly and spread the *rest* of the props
// //                         return <Chip key={key} label={option} {...chipProps} />;
// //                     })
// //                     }
// //                   renderInput={(params) => (
// //                     <TextField
// //                       {...params}
// //                       variant="standard"
// //                       placeholder="Type and press Enter"
// //                       sx={muiInputSx}
// //                       InputProps={{
// //                         ...params.InputProps,
// //                         disableUnderline: true,
// //                       }}
// //                     />
// //                   )}
// //                   sx={{ mt: "4px" }}
// //                 />
// //               </div>
// //               <div>
// //                 <label className="text-sm font-medium text-black">
// //                   Total Occupancy
// //                 </label>
// //                 <input
// //                   type="number"
// //                   placeholder="e.g., 500"
// //                   name="total_occupancy"
// //                   value={capacity.total_occupancy}
// //                   onChange={handleCapacityChange}
// //                   className={inputClass}
// //                 />
// //               </div>
// //             </div>

// //             {/* --- Facilities / Event Spaces --- */}
// //             <div>
// //               <label className="text-sm font-medium text-black block mb-2">
// //                 Event Spaces
// //               </label>
// //               <div className="space-y-3">
// //                 {eventSpaces.map((space, index) => (
// //                   <div
// //                     key={index}
// //                     className="grid grid-cols-1 sm:grid-cols-7 gap-2 items-center p-3 bg-gray-50 rounded-lg"
// //                   >
// //                     <input type="text" placeholder="Space Name" value={space.space_name} onChange={(e) => handleEventSpaceChange(index, "space_name", e.target.value)} className={`${inputClass} sm:col-span-3`} />
// //                     <input type="number" placeholder="Capacity" value={space.capacity} onChange={(e) => handleEventSpaceChange(index, "capacity", e.target.value)} className={`${inputClass} sm:col-span-2`} />
// //                     <select value={space.indoor_outdoor} onChange={(e) => handleEventSpaceChange(index, "indoor_outdoor", e.target.value as EventSpace["indoor_outdoor"])} className={`${selectClass} sm:col-span-2`}>
// //                       <option value="">Type...</option>
// //                       <option value="Indoor">Indoor</option>
// //                       <option value="Outdoor">Outdoor</option>
// //                       <option value="Both">Both</option>
// //                     </select>
// //                     <IconButton
// //                       onClick={() => removeEventSpace(index)}
// //                       size="small"
// //                       className="sm:col-span-1 sm:ml-2 text-red-500"
// //                     >
// //                       <DeleteIcon />
// //                     </IconButton>
// //                   </div>
// //                 ))}
// //               </div>
// //               <button
// //                 type="button"
// //                 onClick={addEventSpace}
// //                 className="mt-3 text-sm font-medium text-pink-600 hover:text-pink-800 flex items-center"
// //               >
// //                 <AddIcon fontSize="small" className="mr-1" />
// //                 Add Event Space
// //               </button>
// //             </div>

// //             {/* --- Policies --- */}
// //             <div>
// //               <label className="text-sm font-medium text-black block mb-1">
// //                 Policies
// //               </label>
// //               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// //                 <input type="text" placeholder="Check-in Time (e.g., 14:00)" name="check_in_time" value={policies.check_in_time} onChange={handlePolicyChange} className={inputClass} />
// //                 <input type="text" placeholder="Check-out Time (e.g., 11:00)" name="check_out_time" value={policies.check_out_time} onChange={handlePolicyChange} className={inputClass} />
// //                 <input type="text" placeholder="Pet Policy" name="pet_policy" value={policies.pet_policy} onChange={handlePolicyChange} className={inputClass} />
// //                 <input type="text" placeholder="Smoking Policy" name="smoking_policy" value={policies.smoking_policy} onChange={handlePolicyChange} className={inputClass} />
// //                 <textarea placeholder="Cancellation Policy" name="cancellation_policy" value={policies.cancellation_policy} onChange={handlePolicyChange} className={`${textareaClass} h-20 sm:col-span-2`} />
// //                 <textarea placeholder="Guest Policy" name="guest_policy" value={policies.guest_policy} onChange={handlePolicyChange} className={`${textareaClass} h-20 sm:col-span-2`} />
// //               </div>
// //             </div>

// //             {/* --- Submit Button --- */}
// //             <button
// //               type="submit"
// //               disabled={submitting}
// //               className="w-full py-3 rounded-md text-white font-medium
// //               bg-pink-500 hover:bg-pink-600 transition-colors duration-200
// //               text-sm sm:text-base mt-2 flex items-center justify-center h-[42px]
// //               disabled:bg-pink-300"
// //             >
// //               {submitting ? (
// //                 <CircularProgress size={24} color="inherit" />
// //               ) : (
// //                 <></>
// //               )}
// //               <span className="ml-2">{submitStatus}</span>
// //             </button>
// //           </form>
// //         </div>

// //         {/* Snackbar */}
// //         <Snackbar
// //           open={snackbar.open}
// //           autoHideDuration={6000}
// //           onClose={handleCloseSnackbar}
// //           anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
// //         >
// //           <Alert
// //             onClose={handleCloseSnackbar}
// //             severity={snackbar.severity}
// //             sx={{ width: "100%" }}
// //           >
// //             {snackbar.message}
// //           </Alert>
// //         </Snackbar>
// //       </div>
// //     </LocalizationProvider>
// //   );
// // };

// // export default CreateResortPage;
// "use client";

// import React, { useState, ChangeEvent } from "react";
// import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
// import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
// import { useRouter } from "next/navigation";
// import { useSession } from "next-auth/react";
// import {
//   Snackbar,
//   Alert,
//   CircularProgress,
//   Autocomplete,
//   TextField,
//   Chip,
//   IconButton,
//   Button,
//   Box,
//   Typography,
// } from "@mui/material";
// import {
//   Delete as DeleteIcon,
//   Add as AddIcon,
//   CloudUpload as CloudUploadIcon,
//   CheckCircle as CheckCircleIcon,
// } from "@mui/icons-material";

// // --- Helper Functions & Interfaces ---

// interface EventSpace {
//   space_name: string;
//   capacity: string;
//   indoor_outdoor: "Indoor" | "Outdoor" | "Both" | "";
// }

// const inputClass = `
//   w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563]
//   placeholder-gray-500 focus:outline-none focus:ring-2
//   focus:ring-pink-500 focus:bg-white sm:text-base text-sm h-10
// `;

// const selectClass = `
//   ${inputClass} appearance-none
// `;

// const textareaClass = `
//   w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563]
//   placeholder-gray-500 focus:outline-none focus:ring-2
//   focus:ring-pink-500 focus:bg-white resize-none sm:text-base text-sm
// `;

// // --- FIX 2: Updated muiInputSx ---
// // Changed height to minHeight and height: "auto" to allow wrapping
// const muiInputSx = {
//   "& .MuiInput-root": {
//     borderRadius: "0.375rem",
//     backgroundColor: "#f3f4f6",
//     "&:before, &:after": { display: "none" },
//     "&:hover:before, &:hover:after": { display: "none" },
//     "&.Mui-focused": {
//       backgroundColor: "white",
//       outline: "2px solid #ec4899",
//       outlineOffset: "-2px",
//     },
//   },
//   "& .MuiInputBase-input": {
//     padding: "0 !important",
//     height: "100%",
//     display: "flex",
//     alignItems: "center",
//     fontSize: "1rem",
//     color: "#4B5563",
//     paddingLeft: "12px !important",
//   },
//   "& .MuiInputBase-root": {
//     backgroundColor: "#f3f4f6",
//     padding: "6px 12px", // Added vertical padding
//     width: "100%",
//     fontSize: "1rem",
//     borderRadius: "0.375rem",
//     color: "#4B5563",
//     minHeight: "42px", // <-- WAS height
//     height: "auto",      // <-- ADDED
//     "& .MuiAutocomplete-input": {
//       padding: "0 !important",
//       height: "30px", // Give the input field itself a consistent height
//     },
//     "& .MuiAutocomplete-tag": {
//       margin: "2px", // Add a little space between chips
//     },
//   },
// };

// // --- Component ---

// const CreateResortPage: React.FC = () => {
//   const router = useRouter();
//   const { data: session } = useSession();

//   // --- Form States ---
//   const [resortId, setResortId] = useState<string>("");
//   const [resortName, setResortName] = useState<string>("");
//   const [resortDescription, setResortDescription] = useState<string>("");

//   const [location, setLocation] = useState({
//     address: "", city: "", state: "", country: "", zipcode: "",
//   });

//   const [contact, setContact] = useState({
//     phone: "", email: "", website: "",
//   });

//   const [mainImageFile, setMainImageFile] = useState<File | null>(null);
//   const [galleryImageFiles, setGalleryImageFiles] = useState<FileList | null>(
//     null
//   );

//   const [amenities, setAmenities] = useState<string[]>([]);

//   const [capacity, setCapacity] = useState({
//     total_occupancy: "",
//   });

//   const [policies, setPolicies] = useState({
//     check_in_time: "",
//     check_out_time: "",
//     cancellation_policy: "",
//     pet_policy: "",
//     smoking_policy: "",
//     guest_policy: "",
//   });

//   const [eventSpaces, setEventSpaces] = useState<EventSpace[]>([]);

//   // --- UI States ---
//   const [submitting, setSubmitting] = useState(false);
//   const [submitStatus, setSubmitStatus] = useState("Create Resort");
//   const [snackbar, setSnackbar] = useState<{
//     open: boolean;
//     message: string;
//     severity: "success" | "error";
//   }>({ open: false, message: "", severity: "success" });

//   // --- Input Handlers ---
//   const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setLocation({ ...location, [e.target.name]: e.target.value });
//   };
//   const handleContactChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setContact({ ...contact, [e.target.name]: e.target.value });
//   };
//   const handleCapacityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setCapacity({ ...capacity, [e.target.name]: e.target.value });
//   };
//   const handlePolicyChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     setPolicies({ ...policies, [e.target.name]: e.target.value });
//   };

//   // --- Image File Handlers ---
//   const handleMainFileChange = (e: ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files && e.target.files.length > 0) {
//       setMainImageFile(e.target.files[0]);
//     }
//   };

//   const handleGalleryFilesChange = (e: ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files) {
//       setGalleryImageFiles(e.target.files);
//     }
//   };

//   // --- Event Space Handlers ---
//   const addEventSpace = () => {
//     setEventSpaces([
//       ...eventSpaces,
//       { space_name: "", capacity: "", indoor_outdoor: "" },
//     ]);
//   };

//   const removeEventSpace = (index: number) => {
//     setEventSpaces(eventSpaces.filter((_, i) => i !== index));
//   };

//   const handleEventSpaceChange = (
//     index: number,
//     field: keyof EventSpace,
//     value: string
//   ) => {
//     const updatedSpaces = [...eventSpaces];
//     updatedSpaces[index] = { ...updatedSpaces[index], [field]: value };
//     setEventSpaces(updatedSpaces);
//   };

//   /**
//    * ====================================================================
//    * ⚠️ PLACEHOLDER UPLOAD FUNCTION ⚠️
//    * ====================================================================
//    * This function simulates file uploads.
//    * You MUST replace this with your actual file upload logic
//    * (e.g., upload to Supabase Storage, S3, Cloudinary)
//    * and return the real URLs.
//    */
//   const uploadFiles = async (): Promise<{
//     main_image: string | null;
//     gallery_images: string[];
//   }> => {
//     // Simulate a network delay
//     await new Promise((resolve) => setTimeout(resolve, 1500));

//     let mainImageUrl: string | null = null;
//     if (mainImageFile) {
//       mainImageUrl = `https://example.com/uploads/${mainImageFile.name}`;
//     }

//     let galleryImageUrls: string[] = [];
//     if (galleryImageFiles) {
//       for (let i = 0; i < galleryImageFiles.length; i++) {
//         const file = galleryImageFiles[i];
//         galleryImageUrls.push(`https://example.com/uploads/gallery/${file.name}`);
//       }
//     }

//     return {
//       main_image: mainImageUrl,
//       gallery_images: galleryImageUrls,
//     };
//   };
//   // ====================================================================
//   // End of placeholder function
//   // ====================================================================

//   // --- Form Submission ---
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!resortId || !resortName) {
//       setSnackbar({
//         open: true,
//         message: "Please fill in Resort Name and Resort ID.",
//         severity: "error",
//       });
//       return;
//     }
//     setSubmitting(true);
//     setSubmitStatus("Uploading images...");

//     const token = session?.accessToken;
//     if (!token) {
//       setSnackbar({
//         open: true,
//         message: "Authentication error. Please log in again.",
//         severity: "error",
//       });
//       setSubmitting(false);
//       setSubmitStatus("Create Resort");
//       return;
//     }

//     try {
//       // --- Step 1: Upload Files ---
//       const uploadedImageUrls = await uploadFiles();

//       // --- Step 2: Assemble JSON data ---
//       setSubmitStatus("Saving resort data...");
//       const newResortData = {
//         resort_id: resortId,
//         resort_name: resortName,
//         resort_description: resortDescription || null,
//         location: {
//           address: location.address,
//           city: location.city,
//           state: location.state,
//           country: location.country,
//           zipcode: location.zipcode,
//         },
//         contact_details: {
//           phone: contact.phone,
//           email: contact.email,
//           website: contact.website,
//         },
//         images: uploadedImageUrls,
//         amenities: amenities,
//         capacity_info: {
//           total_occupancy: parseInt(capacity.total_occupancy, 10) || null,
//         },
//         policies: {
//           check_in_time: policies.check_in_time || null,
//           check_out_time: policies.check_out_time || null,
//           cancellation_policy: policies.cancellation_policy || null,
//           pet_policy: policies.pet_policy || null,
//           smoking_policy: policies.smoking_policy || null,
//           guest_policy: policies.guest_policy || null,
//         },
//         facilities: {
//           event_spaces: eventSpaces.map((space) => ({
//             ...space,
//             capacity: parseInt(space.capacity, 10) || 0,
//           })),
//         },
//       };

//       // --- Step 3: Send JSON data to your API ---
//       const response = await fetch("/api/resorts", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify(newResortData),
//       });

//       const result = await response.json();
//       if (!response.ok) {
//         throw new Error(result.details || "Failed to create resort");
//       }

//       setSnackbar({
//         open: true,
//         message: "Resort created successfully!",
//         severity: "success",
//       });
//       router.push("/dashboard/resorts");
//     } catch (err: unknown) {
//       let errorMessage = "An unexpected error occurred.";
//       if (err instanceof Error) errorMessage = err.message;
//       console.error("Error creating resort:", err);
//       setSnackbar({ open: true, message: errorMessage, severity: "error" });
//     } finally {
//       setSubmitting(false);
//       setSubmitStatus("Create Resort");
//     }
//   };

//   const handleCloseSnackbar = () => {
//     setSnackbar({ ...snackbar, open: false });
//   };

//   return (
//     <LocalizationProvider dateAdapter={AdapterDateFns}>
//       <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8">
//         <div className="w-full max-w-2xl bg-white rounded-xl shadow-md p-4 sm:p-6 relative">
//           {/* Header */}
//           <div className="flex justify-between items-center border-b pb-3 mb-4">
//             <h2 className="text-xl font-semibold text-gray-800">
//               Create New Resort
//             </h2>
//             <button
//               type="button"
//               onClick={() => router.back()}
//               className="text-gray-500 hover:text-gray-700"
//             >
//               ✕
//             </button>
//           </div>

//           {/* Form */}
//           <form className="space-y-4" onSubmit={handleSubmit}>
//             {/* --- Basic Info --- */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//               <div>
//                 <label className="text-sm font-medium text-black">
//                   Resort Name
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="e.g., Grand Hyatt Goa"
//                   required
//                   value={resortName}
//                   onChange={(e) => setResortName(e.target.value)}
//                   className={inputClass}
//                 />
//               </div>
//               <div>
//                 <label className="text-sm font-medium text-black">
//                   Resort ID
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="e.g., grand-hyatt-goa"
//                   required
//                   value={resortId}
//                   onChange={(e) => setResortId(e.target.value)}
//                   className={inputClass}
//                 />
//               </div>
//             </div>
//             <div>
//               <label className="text-sm font-medium text-black">
//                 Resort Description
//               </label>
//               <textarea
//                 placeholder="Describe the resort..."
//                 value={resortDescription}
//                 onChange={(e) =>
//                   setResortDescription(e.target.value)
//                 }
//                 className={`${textareaClass} h-24`}
//               />
//             </div>

//             {/* --- Location --- */}
//             <div>
//               <label className="text-sm font-medium text-black block mb-1">
//                 Location
//               </label>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <input type="text" placeholder="Address" name="address" value={location.address} onChange={handleLocationChange} className={inputClass} />
//                 <input type="text" placeholder="City" name="city" value={location.city} onChange={handleLocationChange} className={inputClass} />
//                 <input type="text" placeholder="State" name="state" value={location.state} onChange={handleLocationChange} className={inputClass} />
//                 <input type="text" placeholder="Country" name="country" value={location.country} onChange={handleLocationChange} className={inputClass} />
//                 <input type="text" placeholder="Zip Code" name="zipcode" value={location.zipcode} onChange={handleLocationChange} className={`${inputClass} sm:col-span-2`} />
//               </div>
//             </div>

//             {/* --- Contact --- */}
//             <div>
//               <label className="text-sm font-medium text-black block mb-1">
//                 Contact Details
//               </label>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <input type="tel" placeholder="Phone" name="phone" value={contact.phone} onChange={handleContactChange} className={inputClass} />
//                 <input type="email" placeholder="Email" name="email" value={contact.email} onChange={handleContactChange} className={inputClass} />
//                 <input type="url" placeholder="Website" name="website" value={contact.website} onChange={handleContactChange} className={`${inputClass} sm:col-span-2`} />
//               </div>
//             </div>

//             {/* --- Images --- */}
//             <div>
//               <label className="text-sm font-medium text-black block mb-2">
//                 Images
//               </label>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <Box>
//                   <Button
//                     variant="outlined"
//                     component="label"
//                     startIcon={<CloudUploadIcon />}
//                     sx={{
//                       width: "100%",
//                       textTransform: "none",
//                       color: "#4B5563",
//                       borderColor: "#D1D5DB",
//                     }}
//                   >
//                     Upload Main Image
//                     <input
//                       type="file"
//                       hidden
//                       accept="image/*"
//                       onChange={handleMainFileChange}
//                     />
//                   </Button>
//                   {mainImageFile && (
//                     <Typography
//                       variant="body2"
//                       className="text-green-600 mt-2 flex items-center"
//                     >
//                       <CheckCircleIcon fontSize="small" className="mr-1" />
//                       {mainImageFile.name}
//                     </Typography>
//                   )}
//                 </Box>
//                 <Box>
//                   <Button
//                     variant="outlined"
//                     component="label"
//                     startIcon={<CloudUploadIcon />}
//                     sx={{
//                       width: "100%",
//                       textTransform: "none",
//                       color: "#4B5563",
//                       borderColor: "#D1D5DB",
//                     }}
//                   >
//                     Upload Gallery
//                     <input
//                       type="file"
//                       hidden
//                       accept="image/*"
//                       multiple
//                       onChange={handleGalleryFilesChange}
//                     />
//                   </Button>
//                   {galleryImageFiles && galleryImageFiles.length > 0 && (
//                     <Typography
//                       variant="body2"
//                       className="text-green-600 mt-2 flex items-center"
//                     >
//                       <CheckCircleIcon fontSize="small" className="mr-1" />
//                       {galleryImageFiles.length} file(s) selected
//                     </Typography>
//                   )}
//                 </Box>
//               </div>
//             </div>

//             {/* --- Amenities & Capacity --- */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//               <div>
//                 <label className="text-sm font-medium text-black">
//                   Amenities
//                 </label>
//                 <Autocomplete
//                   multiple
//                   freeSolo
//                   options={[]}
//                   value={amenities}
//                   onChange={(event, newValue) => setAmenities(newValue)}
//                   // --- FIX 1: Destructured key from getTagProps ---
//                   renderTags={(value, getTagProps) =>
//                     value.map((option, index) => {
//                       const { key, ...chipProps } = getTagProps({ index });
//                       return <Chip key={key} label={option} {...chipProps} />;
//                     })
//                   }
//                   renderInput={(params) => (
//                     <TextField
//                       {...params}
//                       variant="standard"
//                       placeholder="Type and press Enter"
//                       sx={muiInputSx} // Uses the fixed sx prop
//                       InputProps={{
//                         ...params.InputProps,
//                         disableUnderline: true,
//                       }}
//                     />
//                   )}
//                   sx={{ mt: "4px" }}
//                 />
//               </div>
//               <div>
//                 <label className="text-sm font-medium text-black">
//                   Total Occupancy
//                 </label>
//                 <input
//                   type="number"
//                   placeholder="e.g., 500"
//                   name="total_occupancy"
//                   value={capacity.total_occupancy}
//                   onChange={handleCapacityChange}
//                   className={inputClass}
//                 />
//               </div>
//             </div>

//             {/* --- Facilities / Event Spaces --- */}
//             <div>
//               <label className="text-sm font-medium text-black block mb-2">
//                 Event Spaces
//               </label>
//               <div className="space-y-3">
//                 {eventSpaces.map((space, index) => (
//                   <div
//                     key={index}
//                     className="grid grid-cols-1 sm:grid-cols-7 gap-2 items-center p-3 bg-gray-50 rounded-lg"
//                   >
//                     <input type="text" placeholder="Space Name" value={space.space_name} onChange={(e) => handleEventSpaceChange(index, "space_name", e.target.value)} className={`${inputClass} sm:col-span-3`} />
//                     <input type="number" placeholder="Capacity" value={space.capacity} onChange={(e) => handleEventSpaceChange(index, "capacity", e.target.value)} className={`${inputClass} sm:col-span-2`} />
//                     <select value={space.indoor_outdoor} onChange={(e) => handleEventSpaceChange(index, "indoor_outdoor", e.target.value as EventSpace["indoor_outdoor"])} className={`${selectClass} sm:col-span-2`}>
//                       <option value="">Type...</option>
//                       <option value="Indoor">Indoor</option>
//                       <option value="Outdoor">Outdoor</option>
//                       <option value="Both">Both</option>
//                     </select>
//                     <IconButton
//                       onClick={() => removeEventSpace(index)}
//                       size="small"
//                       className="sm:col-span-1 sm:ml-2 text-red-500"
//                     >
//                       <DeleteIcon />
//                     </IconButton>
//                   </div>
//                 ))}
//               </div>
//               <button
//                 type="button"
//                 onClick={addEventSpace}
//                 className="mt-3 text-sm font-medium text-pink-600 hover:text-pink-800 flex items-center"
//               >
//                 <AddIcon fontSize="small" className="mr-1" />
//                 Add Event Space
//               </button>
//             </div>

//             {/* --- Policies --- */}
//             <div>
//               <label className="text-sm font-medium text-black block mb-1">
//                 Policies
//               </label>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <input type="text" placeholder="Check-in Time (e.g., 14:00)" name="check_in_time" value={policies.check_in_time} onChange={handlePolicyChange} className={inputClass} />
//                 <input type="text" placeholder="Check-out Time (e.g., 11:00)" name="check_out_time" value={policies.check_out_time} onChange={handlePolicyChange} className={inputClass} />
//                 <input type="text" placeholder="Pet Policy" name="pet_policy" value={policies.pet_policy} onChange={handlePolicyChange} className={inputClass} />
//                 <input type="text" placeholder="Smoking Policy" name="smoking_policy" value={policies.smoking_policy} onChange={handlePolicyChange} className={inputClass} />
//                 <textarea placeholder="Cancellation Policy" name="cancellation_policy" value={policies.cancellation_policy} onChange={handlePolicyChange} className={`${textareaClass} h-20 sm:col-span-2`} />
//                 <textarea placeholder="Guest Policy" name="guest_policy" value={policies.guest_policy} onChange={handlePolicyChange} className={`${textareaClass} h-20 sm:col-span-2`} />
//               </div>
//             </div>

//             {/* --- Submit Button --- */}
//             <button
//               type="submit"
//               disabled={submitting}
//               className="w-full py-3 rounded-md text-white font-medium
//               bg-pink-500 hover:bg-pink-600 transition-colors duration-200
//               text-sm sm:text-base mt-2 flex items-center justify-center h-[42px]
//               disabled:bg-pink-300"
//             >
//               {submitting ? (
//                 <CircularProgress size={24} color="inherit" />
//               ) : (
//                 <></>
//               )}
//               <span className="ml-2">{submitStatus}</span>
//             </button>
//           </form>
//         </div>

//         {/* Snackbar */}
//         <Snackbar
//           open={snackbar.open}
//           autoHideDuration={6000}
//           onClose={handleCloseSnackbar}
//           anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
//         >
//           <Alert
//             onClose={handleCloseSnackbar}
//             severity={snackbar.severity}
//             sx={{ width: "100%" }}
//           >
//             {snackbar.message}
//           </Alert>
//         </Snackbar>
//       </div>
//     </LocalizationProvider>
//   );
// };

// export default CreateResortPage;

"use client";

import React, { useState, ChangeEvent } from "react";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import {
  Snackbar,
  Alert,
  CircularProgress,
  Autocomplete,
  TextField,
  Chip,
  IconButton,
  Button,
  Box,
  Typography,
  ToggleButtonGroup, // Added
  ToggleButton, // Added
} from "@mui/material";
import {
  Delete as DeleteIcon,
  Add as AddIcon,
  CloudUpload as CloudUploadIcon,
  CheckCircle as CheckCircleIcon,
  Link as LinkIcon, // Added
} from "@mui/icons-material";

// --- Helper Functions & Interfaces (Same as before) ---
interface EventSpace {
  space_name: string;
  capacity: string;
  indoor_outdoor: "Indoor" | "Outdoor" | "Both" | "";
}
const inputClass = `w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:bg-white sm:text-base text-sm h-10`;
const selectClass = `${inputClass} appearance-none`;
const textareaClass = `w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:bg-white resize-none sm:text-base text-sm`;
const muiInputSx = { /* ... (same as before, no changes) ... */ };

// --- Component ---
const CreateResortPage: React.FC = () => {
  const router = useRouter();
  const { data: session } = useSession();

  // --- Form States ---
  // Removed manual resortId entry; backend will use auto-generated id
  const [resortName, setResortName] = useState<string>("");
  const [resortDescription, setResortDescription] = useState<string>("");
  const [location, setLocation] = useState({ address: "", city: "", state: "", country: "", zipcode: "" });
  const [contact, setContact] = useState({ phone: "", email: "", website: "" });
  const [amenities, setAmenities] = useState<string[]>([]);
  const [capacity, setCapacity] = useState({ total_occupancy: "" });
  const [policies, setPolicies] = useState({ check_in_time: "", check_out_time: "", cancellation_policy: "", pet_policy: "", smoking_policy: "", guest_policy: "" });
  const [additionalPolicies, setAdditionalPolicies] = useState<Array<{ key: string; value: string }>>([]);
  const [eventSpaces, setEventSpaces] = useState<EventSpace[]>([]);

  // --- NEW Image States ---
  const [mainImageMode, setMainImageMode] = useState<'upload' | 'url'>('upload');
  const [mainImageFile, setMainImageFile] = useState<File | null>(null);
  const [mainImageUrl, setMainImageUrl] = useState<string>("");
  
  const [galleryMode, setGalleryMode] = useState<'upload' | 'url'>('upload');
  const [galleryImageFiles, setGalleryImageFiles] = useState<FileList | null>(null);
  const [galleryImageUrls, setGalleryImageUrls] = useState<string>(""); // For text area

  // --- UI States ---
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("Create Resort");
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: "success" | "error"; }>({ open: false, message: "", severity: "success" });

  // --- Input Handlers (Omitted for brevity, no changes) ---
  const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => setLocation({ ...location, [e.target.name]: e.target.value });
  const handleContactChange = (e: React.ChangeEvent<HTMLInputElement>) => setContact({ ...contact, [e.target.name]: e.target.value });
  const handleCapacityChange = (e: React.ChangeEvent<HTMLInputElement>) => setCapacity({ ...capacity, [e.target.name]: e.target.value });
  const handlePolicyChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setPolicies({ ...policies, [e.target.name]: e.target.value });
  const handleAdditionalPolicyChange = (index: number, field: 'key' | 'value', val: string) => {
    const next = [...additionalPolicies];
    next[index] = { ...next[index], [field]: val };
    setAdditionalPolicies(next);
  };
  const addAdditionalPolicy = () => setAdditionalPolicies([...additionalPolicies, { key: "", value: "" }]);
  const removeAdditionalPolicy = (index: number) => setAdditionalPolicies(additionalPolicies.filter((_, i) => i !== index));
  const addEventSpace = () => setEventSpaces([...eventSpaces, { space_name: "", capacity: "", indoor_outdoor: "" }]);
  const removeEventSpace = (index: number) => setEventSpaces(eventSpaces.filter((_, i) => i !== index));
  const handleEventSpaceChange = (index: number, field: keyof EventSpace, value: string) => {
    const updatedSpaces = [...eventSpaces];
    updatedSpaces[index] = { ...updatedSpaces[index], [field]: value };
    setEventSpaces(updatedSpaces);
  };
  
  // --- Image File Handlers ---
  const handleMainFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) setMainImageFile(e.target.files[0]);
  };
  const handleGalleryFilesChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setGalleryImageFiles(e.target.files);
  };

  /**
   * ====================================================================
   * ⚠️ UPDATED UPLOAD FUNCTION ⚠️
   * ====================================================================
   */
  const uploadOrGetImageUrls = async (): Promise<{
    main_image: string | null;
    gallery_images: string[];
  }> => {
    
    let finalMainImageUrl: string | null = null;
    let finalGalleryImageUrls: string[] = [];

    // --- 1. Handle Main Image ---
    if (mainImageMode === 'url') {
      finalMainImageUrl = mainImageUrl || null;
    } else if (mainImageMode === 'upload' && mainImageFile) {
      // Upload only the main image file
      const formData = new FormData();
      formData.append("mainImage", mainImageFile);
      
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/upload/resort-images`, {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Main image upload failed");
      finalMainImageUrl = data.main_image;
    }

    // --- 2. Handle Gallery Images ---
    if (galleryMode === 'url') {
      finalGalleryImageUrls = galleryImageUrls.split(',').map(url => url.trim()).filter(url => url);
    } else if (galleryMode === 'upload' && galleryImageFiles) {
      // Upload only the gallery files
      const formData = new FormData();
      for (let i = 0; i < galleryImageFiles.length; i++) {
        formData.append("galleryImages", galleryImageFiles[i]);
      }
      
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/upload/resort-images`, {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Gallery image upload failed");
      finalGalleryImageUrls = data.gallery_images;
    }

    return {
      main_image: finalMainImageUrl,
      gallery_images: finalGalleryImageUrls,
    };
  };
  // ====================================================================
  // End of updated function
  // ====================================================================

  // --- Form Submission ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resortName) {
      setSnackbar({ open: true, message: "Please fill in Resort Name and Resort ID.", severity: "error" });
      return;
    }
    setSubmitting(true);
    setSubmitStatus("Processing images...");

    const token = session?.accessToken;
    if (!token) {
        setSnackbar({ open: true, message: "Authentication error. Please log in again.", severity: "error" });
        setSubmitting(false);
        setSubmitStatus("Create Resort");
        return;
    }

    try {
      // --- Step 1: Get Image URLs (from upload OR pasted links) ---
      const imageLinks = await uploadOrGetImageUrls();

      // --- Step 2: Assemble JSON data ---
      setSubmitStatus("Saving resort data...");
      const newResortData = {
        resort_name: resortName,
        resort_description: resortDescription || null,
        location: location,
        contact_details: contact,
        images: imageLinks, // Use the URLs from Step 1
        amenities: amenities,
        capacity_info: {
          total_occupancy: parseInt(capacity.total_occupancy, 10) || null,
        },
        policies: {
          ...policies,
          ...additionalPolicies.reduce((acc, cur) => {
            if (cur.key && cur.value) acc[cur.key] = cur.value;
            return acc;
          }, {} as Record<string, string>),
        },
        facilities: {
          event_spaces: eventSpaces.map((space) => ({
            ...space,
            capacity: parseInt(space.capacity, 10) || 0,
          })),
        },
      };

      // --- Step 3: Send JSON data to your *original* /api/resort route ---
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/resort/create`, { 
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newResortData),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.details || "Failed to create resort");
      }

      setSnackbar({ open: true, message: "Resort created successfully!", severity: "success" });
      router.push("/superAdmin/resort/display");
    } catch (err: unknown) {
      let errorMessage = "An unexpected error occurred.";
      if (err instanceof Error) errorMessage = err.message;
      console.error("Error creating resort:", err);
      setSnackbar({ open: true, message: errorMessage, severity: "error" });
    } finally {
      setSubmitting(false);
      setSubmitStatus("Create Resort");
    }
  };

  const handleCloseSnackbar = () => setSnackbar({ ...snackbar, open: false });

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8">
        <div className="w-full max-w-2xl bg-white rounded-xl shadow-md p-4 sm:p-6 relative">
          {/* Header */}
          <div className="flex justify-between items-center border-b pb-3 mb-4">
            <h2 className="text-xl font-semibold text-gray-800">
              Add New Resort
            </h2>
            {/* <button
              type="button"
              onClick={() => router.back()}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button> */}
          </div>

          {/* Form */}
          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* --- Basic Info --- */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-black">
                  Resort Name
                </label>
                <input
                  type="text"
                  placeholder="e.g., Grand Hyatt Goa"
                  required
                  value={resortName}
                  onChange={(e) => setResortName(e.target.value)}
                  className={inputClass}
                />
              </div>
              {/* Removed manual Resort ID field; id will be auto-generated */}
            </div>
            <div>
              <label className="text-sm font-medium text-black">
                Resort Description
              </label>
              <textarea
                placeholder="Describe the resort..."
                value={resortDescription}
                onChange={(e) =>
                  setResortDescription(e.target.value)
                }
                className={`${textareaClass} h-24`}
              />
            </div>

            {/* --- Location --- */}
            <div>
              <label className="text-sm font-medium text-black block mb-1">
                Location
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="text" placeholder="Address" name="address" value={location.address} onChange={handleLocationChange} className={inputClass} />
                <input type="text" placeholder="City" name="city" value={location.city} onChange={handleLocationChange} className={inputClass} />
                <input type="text" placeholder="State" name="state" value={location.state} onChange={handleLocationChange} className={inputClass} />
                <input type="text" placeholder="Country" name="country" value={location.country} onChange={handleLocationChange} className={inputClass} />
                <input type="text" placeholder="Zip Code" name="zipcode" value={location.zipcode} onChange={handleLocationChange} className={`${inputClass} sm:col-span-2`} />
              </div>
            </div>

            {/* --- Contact --- */}
            <div>
              <label className="text-sm font-medium text-black block mb-1">
                Contact Details
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="tel" placeholder="Phone" name="phone" value={contact.phone} onChange={handleContactChange} className={inputClass} />
                <input type="email" placeholder="Email" name="email" value={contact.email} onChange={handleContactChange} className={inputClass} />
                <input type="url" placeholder="Website" name="website" value={contact.website} onChange={handleContactChange} className={`${inputClass} sm:col-span-2`} />
              </div>
            </div>

            {/* --- Images --- */}
            <div>
              <label className="text-sm font-medium text-black block mb-2">
                Images
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Box>
                  <Button
                    variant="outlined"
                    component="label"
                    startIcon={<CloudUploadIcon />}
                    sx={{
                      width: "100%",
                      textTransform: "none",
                      color: "#4B5563",
                      borderColor: "#D1D5DB",
                    }}
                  >
                    Upload Main Image
                    <input
                      type="file"
                      hidden
                      accept="image/*"
                      onChange={handleMainFileChange}
                    />
                  </Button>
                  {mainImageFile && (
                    <Typography
                      variant="body2"
                      className="text-green-600 mt-2 flex items-center"
                    >
                      <CheckCircleIcon fontSize="small" className="mr-1" />
                      {mainImageFile.name}
                    </Typography>
                  )}
                </Box>
                <Box>
                  <Button
                    variant="outlined"
                    component="label"
                    startIcon={<CloudUploadIcon />}
                    sx={{
                      width: "100%",
                      textTransform: "none",
                      color: "#4B5563",
                      borderColor: "#D1D5DB",
                    }}
                  >
                    Upload Gallery
                    <input
                      type="file"
                      hidden
                      accept="image/*"
                      multiple
                      onChange={handleGalleryFilesChange}
                    />
                  </Button>
                  {galleryImageFiles && galleryImageFiles.length > 0 && (
                    <Typography
                      variant="body2"
                      className="text-green-600 mt-2 flex items-center"
                    >
                      <CheckCircleIcon fontSize="small" className="mr-1" />
                      {galleryImageFiles.length} file(s) selected
                    </Typography>
                  )}
                </Box>
              </div>
            </div>

            {/* --- Amenities & Capacity --- */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-black">Amenities</label>
                <div className="p-3 bg-gray-50 rounded-md mt-1">
                <Autocomplete
                  multiple
                  freeSolo
                  options={[]}
                  value={amenities}
                  onChange={(event, newValue) => setAmenities(newValue)}
                  renderTags={(value, getTagProps) =>
                    value.map((option, index) => {
                      const { key, ...chipProps } = getTagProps({ index });
                      return <Chip key={key} label={option} {...chipProps} />;
                    })
                  }
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      variant="standard"
                      placeholder="Type and press Enter"
                      sx={muiInputSx}
                      InputProps={{
                        ...params.InputProps,
                        disableUnderline: true,
                      }}
                    />
                  )}
                  sx={{ mt: "4px" }}
                />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-black">
                  Total Occupancy
                </label>
                <input
                  type="number"
                  placeholder="e.g., 500"
                  name="total_occupancy"
                  value={capacity.total_occupancy}
                  onChange={handleCapacityChange}
                  className={inputClass}
                />
              </div>
            </div>

            {/* --- Facilities / Event Spaces --- */}
            <div>
              <label className="text-sm font-medium text-black block mb-2">
                Event Spaces
              </label>
              <div className="space-y-3">
                {eventSpaces.map((space, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-1 sm:grid-cols-7 gap-2 items-center p-3 bg-gray-50 rounded-lg"
                  >
                    <input type="text" placeholder="Space Name" value={space.space_name} onChange={(e) => handleEventSpaceChange(index, "space_name", e.target.value)} className={`${inputClass} sm:col-span-3`} />
                    <input type="number" placeholder="Capacity" value={space.capacity} onChange={(e) => handleEventSpaceChange(index, "capacity", e.target.value)} className={`${inputClass} sm:col-span-2`} />
                    <select value={space.indoor_outdoor} onChange={(e) => handleEventSpaceChange(index, "indoor_outdoor", e.target.value as EventSpace["indoor_outdoor"])} className={`${selectClass} sm:col-span-2`}>
                      <option value="">Type...</option>
                      <option value="Indoor">Indoor</option>
                      <option value="Outdoor">Outdoor</option>
                      <option value="Both">Both</option>
                    </select>
                    <IconButton
                      onClick={() => removeEventSpace(index)}
                      size="small"
                      className="sm:col-span-1 sm:ml-2 text-red-500"
                    >
                      <DeleteIcon />
                    </IconButton>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={addEventSpace}
                className="mt-3 text-sm font-medium text-pink-600 hover:text-pink-800 flex items-center"
              >
                <AddIcon fontSize="small" className="mr-1" />
                Add Event Space
              </button>
            </div>

            {/* --- Policies --- */}
            <div>
              <label className="text-sm font-medium text-black block mb-1">
                Policies
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="text" placeholder="Check-in Time (e.g., 14:00)" name="check_in_time" value={policies.check_in_time} onChange={handlePolicyChange} className={inputClass} />
                <input type="text" placeholder="Check-out Time (e.g., 11:00)" name="check_out_time" value={policies.check_out_time} onChange={handlePolicyChange} className={inputClass} />
                <input type="text" placeholder="Pet Policy" name="pet_policy" value={policies.pet_policy} onChange={handlePolicyChange} className={inputClass} />
                <input type="text" placeholder="Smoking Policy" name="smoking_policy" value={policies.smoking_policy} onChange={handlePolicyChange} className={inputClass} />
                <textarea placeholder="Cancellation Policy" name="cancellation_policy" value={policies.cancellation_policy} onChange={handlePolicyChange} className={`${textareaClass} h-20 sm:col-span-2`} />
                <textarea placeholder="Guest Policy" name="guest_policy" value={policies.guest_policy} onChange={handlePolicyChange} className={`${textareaClass} h-20 sm:col-span-2`} />
              </div>
              {/* Additional Policies (key-value) */}
              <div className="mt-3 p-3 bg-gray-50 rounded-md">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-black">Additional Policies</span>
                  <button type="button" onClick={addAdditionalPolicy} className="text-pink-600 text-sm">+ Add</button>
                </div>
                {additionalPolicies.length === 0 && (
                  <p className="text-xs text-gray-500">Add custom policy key/value pairs, e.g. "Early Check-in" → "Subject to availability"</p>
                )}
                <div className="space-y-2">
                  {additionalPolicies.map((row, idx) => (
                    <div key={idx} className="grid grid-cols-12 gap-2">
                      <input
                        type="text"
                        placeholder="Key (e.g., Early Check-in)"
                        value={row.key}
                        onChange={(e) => handleAdditionalPolicyChange(idx, 'key', e.target.value)}
                        className={`col-span-5 ${inputClass}`}
                      />
                      <input
                        type="text"
                        placeholder="Value (e.g., Subject to availability)"
                        value={row.value}
                        onChange={(e) => handleAdditionalPolicyChange(idx, 'value', e.target.value)}
                        className={`col-span-6 ${inputClass}`}
                      />
                      <button type="button" onClick={() => removeAdditionalPolicy(idx)} className="col-span-1 text-red-600 text-sm">✖</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* --- Submit Button --- */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-md text-white font-medium
              bg-pink-500 hover:bg-pink-600 transition-colors duration-200
              text-sm sm:text-base mt-2 flex items-center justify-center h-[42px]
              disabled:bg-pink-300"
            >
              {submitting ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                <></>
              )}
              <span className="ml-2">{submitStatus}</span>
            </button>
          </form>
        </div>

        {/* Snackbar */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={6000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert
            onClose={handleCloseSnackbar}
            severity={snackbar.severity}
            sx={{ width: "100%" }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </div>
    </LocalizationProvider>
  );
};

export default CreateResortPage;