"use client";

import React, { useState, ChangeEvent } from "react";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { uploadToS3 } from "@/utils/upload";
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
} from "@mui/material";
import {
  Delete as DeleteIcon,
  Add as AddIcon,
  CloudUpload as CloudUploadIcon,
  CheckCircle as CheckCircleIcon,
} from "@mui/icons-material";

interface EventSpace {
  space_name: string;
  capacity: string;
  indoor_outdoor: "Indoor" | "Outdoor" | "Both" | "";
}

const inputClass = `w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:bg-white sm:text-base text-sm h-10`;
const selectClass = `${inputClass} appearance-none`;
const textareaClass = `w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:bg-white resize-none sm:text-base text-sm`;

const muiInputSx = {};

const CreateResortPage: React.FC = () => {
  const router = useRouter();
  const { data: session } = useSession();
  const [resortName, setResortName] = useState<string>("");
  const [resortDescription, setResortDescription] = useState<string>("");
  const [location, setLocation] = useState({ address: "", city: "", state: "", country: "", zipcode: "" });
  const [contact, setContact] = useState({ phone: "", email: "", website: "" });
  const [amenities, setAmenities] = useState<string[]>([]);
  const [capacity, setCapacity] = useState({ total_occupancy: "" });
  const [policies, setPolicies] = useState({
    check_in_time: "",
    check_out_time: "",
    cancellation_policy: "",
    pet_policy: "",
    smoking_policy: "",
    guest_policy: "",
  });
  const addAdditionalPolicy = () => setAdditionalPolicies([...additionalPolicies, { key: "", value: "" }]);
  const [additionalPolicies, setAdditionalPolicies] = useState<Array<{ key: string; value: string }>>([]);
  const [eventSpaces, setEventSpaces] = useState<EventSpace[]>([]);
  const [lastFetchedPincode, setLastFetchedPincode] = useState<string>("");
  const [mainImageMode] = useState<'upload' | 'url'>('upload');
  const [mainImageFile, setMainImageFile] = useState<File | null>(null);
  const [mainImageUrl] = useState<string>("");

  const [galleryMode] = useState<'upload' | 'url'>('upload');
  const [galleryImageFiles, setGalleryImageFiles] = useState<File[]>([]);
  const [galleryImageUrls] = useState<string>("");

  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("Create Resort");
  const [snackbar, setSnackbar] = useState({
    open: false, message: "", severity: "success" as "success" | "error"
  });

  const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => setLocation({ ...location, [e.target.name]: e.target.value });
  const handleContactChange = (e: React.ChangeEvent<HTMLInputElement>) => setContact({ ...contact, [e.target.name]: e.target.value });
  const handleCapacityChange = (e: React.ChangeEvent<HTMLInputElement>) => setCapacity({ ...capacity, [e.target.name]: e.target.value });
  const handlePolicyChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setPolicies({ ...policies, [e.target.name]: e.target.value });
  const handleAdditionalPolicyChange = (index: number, field: 'key' | 'value', val: string) => {
    const next = [...additionalPolicies];
    next[index] = { ...next[index], [field]: val };
    setAdditionalPolicies(next);
  };
  const removeAdditionalPolicy = (index: number) => setAdditionalPolicies(additionalPolicies.filter((_, i) => i !== index));
  const addEventSpace = () => setEventSpaces([...eventSpaces, { space_name: "", capacity: "", indoor_outdoor: "" }]);
  const removeEventSpace = (index: number) => setEventSpaces(eventSpaces.filter((_, i) => i !== index));
  const handleEventSpaceChange = (index: number, field: keyof EventSpace, value: string) => {
    const updatedSpaces = [...eventSpaces];
    updatedSpaces[index] = { ...updatedSpaces[index], [field]: value };
    setEventSpaces(updatedSpaces);
  };

  const handleMainFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) setMainImageFile(e.target.files[0]);
  };
  const handleGalleryFilesChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const selectedFiles = Array.from(e.target.files);
  
    setGalleryImageFiles(prev => [
      ...prev,
      ...selectedFiles.filter(
        f => !prev.some(p => p.name === f.name && p.size === f.size)
      )
    ]);
  
    e.target.value = ""; // reset input so same file can be re-selected if needed
  };
  
  const removeGalleryImage = (index: number) => {
    setGalleryImageFiles(prev => prev.filter((_, i) => i !== index));
  };
  
  // Validate Indian Pincode (6 digits)
const validatePincode = (pin: string) => /^[1-9][0-9]{5}$/.test(pin);

const resetAutoLocation = () => {
  setLocation(prev => ({
    ...prev,
    city: "",
    state: "",
    country: "",
  }));
};
// Auto fill location fields from PIN
const fetchLocationFromPincode = async (pin: string) => {
  if (!validatePincode(pin)) return;

  try {
    const response = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
    const data = await response.json();

    if (data[0].Status === "Success") {
      const post = data[0].PostOffice[0];

      setLocation(prev => ({
        ...prev,
        city: post.District || prev.city,
        state: post.State || prev.state,
        country: "India", // API confirms India always
      }));

      setSnackbar({
        open: true,
        message: "Location retrieved successfully",
        severity: "success",
      });
    } else {
      setLocation(prev => ({
        ...prev,
        city: "",
        state: "",
        country: ""
      }));
    
      setSnackbar({
        open: true,
        message: "Invalid pincode! Please enter a valid one.",
        severity: "error",
      });
    }
      
  } catch (err) {
    console.error("Pincode lookup failed:", err);
  }
};


  /** 🔹 Validation Helpers */
  const validateEmail = (email: string) => email === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhone = (phone: string) =>
    phone === "" || /^[0-9+\-()\s]{7,15}$/.test(phone);
  const validateWebsite = (url: string) =>
    url === "" || /^(https?:\/\/)?([\w\-])+(\.[\w\-]+)+[/#?]?.*$/.test(url);

  const uploadOrGetImageUrls = async () => {
    let finalMainImageUrl: string | null = null;
    let finalGalleryImageUrls: string[] = [];
  
    // Handle Main Image
    if (mainImageFile) {
      finalMainImageUrl = await uploadToS3(mainImageFile, "resorts/main");
    }
  
    // Handle Gallery Images
    if (galleryImageFiles.length > 0) {
      const results = await Promise.all(
        galleryImageFiles.map(file => uploadToS3(file, "resorts/gallery"))
      );
  
      // ✅ This filter removes any 'null' values and 
      // satisfies TypeScript that the result is purely string[]
      finalGalleryImageUrls = results.filter((url): url is string => url !== null);
    }
  
    return { main_image: finalMainImageUrl, gallery_images: finalGalleryImageUrls };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
  
    // Required fields check
    if (!resortName.trim()) {
      return setSnackbar({ open: true, message: "Resort Name is required.", severity: "error" });
    }
  
    if (!location.address.trim() || !location.city.trim() || !location.state.trim() ||
        !location.country.trim() || !location.zipcode.trim()) {
      return setSnackbar({ open: true, message: "All location fields are required.", severity: "error" });
    }
  
    if (!contact.phone.trim()) {
      return setSnackbar({ open: true, message: "Phone number is required.", severity: "error" });
    }
  
    if (!contact.email.trim()) {
      return setSnackbar({ open: true, message: "Email address is required.", severity: "error" });
    }
  
    if (!validatePincode(location.zipcode)) {
      return setSnackbar({
        open: true,
        message: "Valid 6-digit pincode is required.",
        severity: "error",
      });
    }
    
    // Format validation
    if (!validateEmail(contact.email)) {
      return setSnackbar({ open: true, message: "Invalid email format.", severity: "error" });
    }
  
    if (!validatePhone(contact.phone)) {
      return setSnackbar({ open: true, message: "Invalid phone number format.", severity: "error" });
    }
  
    setSubmitting(true);
    setSubmitStatus("Processing images...");
  
    try {
      const images = await uploadOrGetImageUrls();
      setSubmitStatus("Saving resort data...");
  
      const newResortData = {
        resort_name: resortName,
        resort_description: resortDescription || null,
        location,
        contact_details: contact,
        images,
        amenities,
        capacity_info: { total_occupancy: parseInt(capacity.total_occupancy) || null },
        policies: {
          ...policies,
          additional_policies: additionalPolicies.reduce((acc, curr) => {
            if (curr.key.trim()) acc[curr.key] = curr.value;
            return acc;
          }, {} as Record<string, string>)
        },
        facilities: {
          event_spaces: eventSpaces.map((s) => ({
            ...s,
            capacity: parseInt(s.capacity) || 0,
          })),
        },
      };
      if (!session?.accessToken) {
        console.warn("No access token available yet.");
        return;
      }
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/resort/create`, 
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.accessToken}`,
          },
          body: JSON.stringify(newResortData), // <--- ADD THIS LINE
        } );
  
      const result = await response.json();
      if (!response.ok) throw new Error(result.details || "Failed to create resort");
  
      setSnackbar({ open: true, message: "Resort created successfully!", severity: "success" });
      router.push("/superAdmin/resort/display");
  
    } catch (err: any) {
      setSnackbar({
        open: true,
        message: err.message || "Something went wrong.",
        severity: "error",
      });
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
          <div className="flex justify-between items-center border-b pb-3 mb-4">
            <h2 className="text-xl font-semibold text-gray-800">Add New Resort</h2>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-black">Resort Name</label>
                <input
                  type="text"
                  value={resortName}
                  onChange={(e) => setResortName(e.target.value)}
                  required
                  className={inputClass}
                  placeholder="e.g., Grand Hyatt Goa"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-black">Resort Description</label>
              <textarea
                value={resortDescription}
                onChange={(e) => setResortDescription(e.target.value)}
                className={`${textareaClass} h-24`}
                placeholder="Describe the resort..."
              />
            </div>

            {/* Location */}
            <div>
              <label className="text-sm font-medium text-black">Address</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-1">
                <input placeholder="Address" name="address" value={location.address} onChange={handleLocationChange} className={inputClass} />
                {/* <input placeholder="City" name="city" value={location.city} onChange={handleLocationChange} className={inputClass} />
                <input placeholder="State" name="state" value={location.state} onChange={handleLocationChange} className={inputClass} />
                <input placeholder="Country" name="country" value={location.country} onChange={handleLocationChange} className={inputClass} /> */}
                {/* Auto-filled Location Fields (Locked) */}
                <input
                  placeholder="City"
                  name="city"
                  value={location.city}
                  readOnly
                  className={`${inputClass} bg-gray-200 cursor-not-allowed`}
                />
                <input
                  placeholder="State"
                  name="state"
                  value={location.state}
                  readOnly
                  className={`${inputClass} bg-gray-200 cursor-not-allowed`}
                />
                <input
                  placeholder="Country"
                  name="country"
                  value={location.country}
                  readOnly
                  className={`${inputClass} bg-gray-200 cursor-not-allowed`}
                />

                <input
  type="text"
  placeholder="Pincode (6 digits)"
  name="zipcode"
  value={location.zipcode}
  maxLength={6}
  onChange={(e) => {
    const val = e.target.value;

    // allow only digits
    if (!/^\d*$/.test(val)) return;

    handleLocationChange(e);

    // ❌ If pincode is edited to less than 6 digits → clear auto-filled location
    if (val.length < 6) {
      resetAutoLocation();
      setLastFetchedPincode("");
      setSnackbar({
          open: true,
          message: "Please enter a valid 6-digit pincode.",
          severity: "error",
        });
      return;
    }

    // ✅ Only when EXACTLY 6 digits
    if (val.length === 6 && val !== lastFetchedPincode) {
      if (!validatePincode(val)) {
        resetAutoLocation();
        setSnackbar({
          open: true,
          message: "Invalid pincode. Please enter a valid 6-digit pincode.",
          severity: "error",
        });
        return;
      }

      setLastFetchedPincode(val);
      fetchLocationFromPincode(val);
    }
  }}
  onBlur={() => {
    if (location.zipcode.length > 0 && location.zipcode.length < 6) {
      resetAutoLocation();
      setSnackbar({
        open: true,
        message: "Pincode must be exactly 6 digits.",
        severity: "error",
      });
    }
  }}
  className={`${inputClass} sm:col-span-2`}
/>

              </div>
            </div>

            {/* Contact */}
            <div>
              <label className="text-sm font-medium text-black">Contact Details</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-1">
                <input type="tel" name="phone" placeholder="Phone" value={contact.phone} onChange={handleContactChange} className={inputClass} />
                <input type="email" name="email" placeholder="Email" value={contact.email} onChange={handleContactChange} className={inputClass} />
                <input type="url" name="website" placeholder="Website" value={contact.website} onChange={handleContactChange} className={`${inputClass} sm:col-span-2`} />
              </div>
            </div>

            {/* Images */}
            <div>
              <label className="text-sm font-medium text-black">Images</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-1">
                <Box>
                  <Button variant="outlined" component="label" startIcon={<CloudUploadIcon />} sx={{ width: "100%" }}>
                    Upload Main Image
                    {/* <input type="file" hidden accept="image/*" onChange={handleMainFileChange} /> */}
                    <input
                    type="file"
                    hidden
                    accept="image/jpeg,image/jpg,image/png,image/webp,image/avif"
                    onChange={handleMainFileChange}
                  />
                  </Button>
                  {mainImageFile && (
                    <Typography variant="body2" className="text-green-600 mt-2 flex items-center">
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
                  sx={{ width: "100%" }}
                >
                  Upload Gallery
                  <input
                    type="file"
                    hidden  
                    multiple
                    accept="image/jpeg,image/jpg,image/png,image/webp,image/avif"
                    onChange={handleGalleryFilesChange}
                  />
                </Button>

                {/* Selected Files Table */}
                {galleryImageFiles.length > 0 && (
                  <div className="mt-3 border rounded-md overflow-hidden">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-100">
                        <tr>
                          <th className="py-2 px-3 text-left">File Name</th>
                          <th className="py-2 px-3 text-left">Size</th>
                          <th className="py-2 px-3 text-center">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {galleryImageFiles.map((file, index) => (
                          <tr key={index} className="border-t">
                            <td className="py-2 px-3">{file.name}</td>
                            <td className="py-2 px-3">{(file.size / 1024).toFixed(1)} KB</td>
                            <td className="py-2 px-3 text-center">
                              <button
                                type="button"
                                onClick={() => removeGalleryImage(index)}
                                className="text-red-600 hover:text-red-800 text-xs font-medium"
                              >
                                Remove
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </Box>

              </div>
            </div>

            {/* Amenities + Capacity */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-black">Amenities</label>
                <Autocomplete
                  multiple
                  freeSolo
                  options={[]}
                  value={amenities}
                  onChange={(e, v) => setAmenities(v)}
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
                      InputProps={{ ...params.InputProps, disableUnderline: true }}
                    />
                  )}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-black">Total Occupancy</label>
                <input type="number" name="total_occupancy" placeholder="e.g., 500" value={capacity.total_occupancy} onChange={handleCapacityChange} className={inputClass} />
              </div>
            </div>

            {/* Event spaces */}
            <div>
              <label className="text-sm font-medium text-black">Event Spaces</label>
              <div className="space-y-2 mt-2">
                {eventSpaces.map((space, index) => (
                  <div key={index} className="grid grid-cols-1 sm:grid-cols-7 gap-2 bg-gray-50 p-3 rounded-lg items-center">
                    <input placeholder="Space Name" className={`${inputClass} sm:col-span-3`} value={space.space_name} onChange={(e) => handleEventSpaceChange(index, "space_name", e.target.value)} />
                    <input placeholder="Capacity" className={`${inputClass} sm:col-span-2`} value={space.capacity} onChange={(e) => handleEventSpaceChange(index, "capacity", e.target.value)} />
                    <select className={`${selectClass} sm:col-span-2`} value={space.indoor_outdoor} onChange={(e) => handleEventSpaceChange(index, "indoor_outdoor", e.target.value as any)}>
                      <option value="">Type...</option>
                      <option value="Indoor">Indoor</option>
                      <option value="Outdoor">Outdoor</option>
                      <option value="Both">Both</option>
                    </select>
                    <IconButton onClick={() => removeEventSpace(index)} className="text-red-500"><DeleteIcon /></IconButton>
                  </div>
                ))}
              </div>

              <button type="button" onClick={addEventSpace} className="mt-2 text-sm text-pink-600 flex items-center">
                <AddIcon fontSize="small" className="mr-1" /> Add Event Space
              </button>
            </div>

            <div>
              <label className="text-sm font-medium text-black block mb-1">
                Policies
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="text" placeholder="Check-in Time (e.g., 14:00)" name="check_in_time" value={policies.check_in_time} onChange={handlePolicyChange} className={inputClass} />
                <input type="text" placeholder="Check-out Time (e.g., 11:00)" name="check_out_time" value={policies.check_out_time} onChange={handlePolicyChange} className={inputClass} />
                <select
                  name="pet_policy"
                  value={policies.pet_policy}
                  onChange={(e) =>
                    setPolicies({ ...policies, pet_policy: e.target.value })
                  }
                  className={selectClass}
                >
                  <option value="">Pet Policy...</option>
                  <option value="Allowed">Allowed</option>
                  <option value="Not Allowed">Not Allowed</option>
                </select>

                <select
                  name="smoking_policy"
                  value={policies.smoking_policy}
                  onChange={(e) =>
                    setPolicies({ ...policies, smoking_policy: e.target.value })
                  }
                  className={selectClass}
                >
                  <option value="">Smoking Policy...</option>
                  <option value="Allowed">Allowed</option>
                  <option value="Not Allowed">Not Allowed</option>
                </select>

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

            

            {/* Submit button */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 bg-pink-500 text-white rounded-md font-medium flex justify-center items-center disabled:bg-pink-300"
            >
              {submitting && <CircularProgress size={20} className="mr-2" />}
              {submitStatus}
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
          <Alert severity={snackbar.severity} onClose={handleCloseSnackbar}>
            {snackbar.message}
          </Alert>
        </Snackbar>
      </div>
    </LocalizationProvider>
  );
};

export default CreateResortPage;
