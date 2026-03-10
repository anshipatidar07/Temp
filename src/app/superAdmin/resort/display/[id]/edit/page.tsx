"use client";

import React, { useState, useEffect, ChangeEvent } from "react";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { uploadToS3 } from "@/utils/upload";
import { withAuth } from "@/components/withAuth";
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
  ArrowBack as ArrowBackIcon,
} from "@mui/icons-material";

interface EventSpace {
  space_name: string;
  capacity: string;
  indoor_outdoor: "Indoor" | "Outdoor" | "Both" | "";
}

interface ResortData {
  id: string;
  resort_name: string;
  resort_description: string | null;
  location: { address?: string; city?: string; state?: string; country?: string; zipcode?: string };
  contact_details: { phone?: string; email?: string; website?: string };
  amenities: string[];
  images?: { main_image?: string | null; gallery_images?: string[] };
  capacity_info?: { total_occupancy?: number | null };
  policies?: Record<string, unknown>;
  facilities?: { event_spaces?: EventSpace[] };
}

const inputClass = `w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:bg-white sm:text-base text-sm h-10`;
const selectClass = `${inputClass} appearance-none`;
const textareaClass = `w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-[#4B5563] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:bg-white resize-none sm:text-base text-sm`;
const muiInputSx = {};

const validatePincode = (pin: string) => /^[1-9][0-9]{5}$/.test(pin);
const validateEmail = (email: string) => email === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const validatePhone = (phone: string) => phone === "" || /^[0-9+\-()\s]{7,15}$/.test(phone);

const EditResortPage: React.FC = () => {
  const router = useRouter();
  const { data: session } = useSession();
  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  const [resortId, setResortId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const [resortName, setResortName] = useState("");
  const [resortDescription, setResortDescription] = useState("");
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
  const [additionalPolicies, setAdditionalPolicies] = useState<Array<{ key: string; value: string }>>([]);
  const [eventSpaces, setEventSpaces] = useState<EventSpace[]>([]);

  const [mainImageCurrentUrl, setMainImageCurrentUrl] = useState<string | null>(null);
  const [mainImageRemove, setMainImageRemove] = useState(false);
  const [mainImageFile, setMainImageFile] = useState<File | null>(null);

  const [galleryCurrentUrls, setGalleryCurrentUrls] = useState<string[]>([]);
  const [galleryRemovedIndices, setGalleryRemovedIndices] = useState<Set<number>>(new Set());
  const [galleryImageFiles, setGalleryImageFiles] = useState<File[]>([]);

  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("Save Changes");
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" as "success" | "error" });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const pathSegments = window.location.pathname.split("/");
    const editIndex = pathSegments.indexOf("edit");
    if (editIndex > 0 && pathSegments[editIndex - 1]) {
      setResortId(pathSegments[editIndex - 1]);
    } else {
      setSnackbar({ open: true, message: "Resort ID not found in URL.", severity: "error" });
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const fetchResort = async () => {
      if (!resortId || !session?.accessToken) return;
      setLoading(true);
      try {
        const res = await fetch(`${API_URL}/api/resort/${resortId}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.accessToken}`,
          },
        });
        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.error || "Failed to load resort");
        }
        const data: ResortData = await res.json();

        setResortName(data.resort_name || "");
        setResortDescription(data.resort_description || "");
        setLocation({
          address: (data.location as { address?: string })?.address ?? "",
          city: (data.location as { city?: string })?.city ?? "",
          state: (data.location as { state?: string })?.state ?? "",
          country: (data.location as { country?: string })?.country ?? "",
          zipcode: (data.location as { zipcode?: string })?.zipcode ?? "",
        });
        setContact({
          phone: data.contact_details?.phone ?? "",
          email: data.contact_details?.email ?? "",
          website: data.contact_details?.website ?? "",
        });
        setAmenities(Array.isArray(data.amenities) ? data.amenities : []);
        setCapacity({
          total_occupancy: data.capacity_info?.total_occupancy != null ? String(data.capacity_info.total_occupancy) : "",
        });

        const pol = data.policies as Record<string, string> | undefined;
        if (pol) {
          setPolicies({
            check_in_time: pol.check_in_time ?? "",
            check_out_time: pol.check_out_time ?? "",
            cancellation_policy: pol.cancellation_policy ?? "",
            pet_policy: pol.pet_policy ?? "",
            smoking_policy: pol.smoking_policy ?? "",
            guest_policy: pol.guest_policy ?? "",
          });
          const addPol = pol.additional_policies as unknown as Record<string, string> | undefined;

          if (addPol && typeof addPol === "object") {
            setAdditionalPolicies(
              Object.entries(addPol).map(([key, value]) => ({
                key,
                value: String(value),
              }))
            );
          }
        }

        const fac = data.facilities as { event_spaces?: EventSpace[] } | undefined;
        if (fac?.event_spaces?.length) {
          setEventSpaces(
            fac.event_spaces.map((s) => ({
              space_name: s.space_name ?? "",
              capacity: s.capacity != null ? String(s.capacity) : "",
              indoor_outdoor: s.indoor_outdoor ?? "",
            }))
          );
        }

        if (data.images) {
          if (data.images.main_image) setMainImageCurrentUrl(data.images.main_image);
          if (Array.isArray(data.images.gallery_images)) setGalleryCurrentUrls(data.images.gallery_images);
        }
      } catch (err) {
        setSnackbar({
          open: true,
          message: err instanceof Error ? err.message : "Failed to load resort",
          severity: "error",
        });
      } finally {
        setLoading(false);
      }
    };
    if (resortId && session?.accessToken) fetchResort();
  }, [resortId, session?.accessToken, API_URL]);

  const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setLocation({ ...location, [e.target.name]: e.target.value });
  const handleContactChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setContact({ ...contact, [e.target.name]: e.target.value });
  const handleCapacityChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setCapacity({ ...capacity, [e.target.name]: e.target.value });
  const handlePolicyChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setPolicies({ ...policies, [e.target.name]: e.target.value });
  const handleAdditionalPolicyChange = (index: number, field: "key" | "value", val: string) => {
    const next = [...additionalPolicies];
    next[index] = { ...next[index], [field]: val };
    setAdditionalPolicies(next);
  };
  const removeAdditionalPolicy = (index: number) =>
    setAdditionalPolicies(additionalPolicies.filter((_, i) => i !== index));
  const addAdditionalPolicy = () => setAdditionalPolicies([...additionalPolicies, { key: "", value: "" }]);
  const addEventSpace = () => setEventSpaces([...eventSpaces, { space_name: "", capacity: "", indoor_outdoor: "" }]);
  const removeEventSpace = (index: number) => setEventSpaces(eventSpaces.filter((_, i) => i !== index));
  const handleEventSpaceChange = (index: number, field: keyof EventSpace, value: string) => {
    const updated = [...eventSpaces];
    updated[index] = { ...updated[index], [field]: value };
    setEventSpaces(updated);
  };

  const handleMainFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setMainImageFile(e.target.files[0]);
      setMainImageRemove(false);
    }
  };
  const removeMainImage = () => {
    setMainImageCurrentUrl(null);
    setMainImageFile(null);
    setMainImageRemove(true);
  };
  const handleGalleryFilesChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const files = Array.from(e.target.files);
    setGalleryImageFiles((prev) => [
      ...prev,
      ...files.filter((f) => !prev.some((p) => p.name === f.name && p.size === f.size)),
    ]);
    e.target.value = "";
  };
  const removeGalleryFile = (index: number) => {
    setGalleryImageFiles((prev) => prev.filter((_, i) => i !== index));
  };
  const removeGalleryCurrentUrl = (index: number) => {
    setGalleryRemovedIndices((prev) => new Set(prev).add(index));
  };
  const galleryKeptUrls = galleryCurrentUrls.filter((_, i) => !galleryRemovedIndices.has(i));

  const uploadOrGetImageUrls = async () => {
    let finalMain: string | null = null;
    if (!mainImageRemove) {
      if (mainImageFile) {
        finalMain = await uploadToS3(mainImageFile, "resorts/main");
      } else if (mainImageCurrentUrl) {
        finalMain = mainImageCurrentUrl;
      }
    }
    const newGallery = await Promise.all(
      galleryImageFiles.map((file) => uploadToS3(file, "resorts/gallery"))
    );
    const newGalleryUrls = newGallery.filter((u): u is string => u !== null);
    const finalGallery = [...galleryKeptUrls, ...newGalleryUrls];
    return { main_image: finalMain, gallery_images: finalGallery };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resortId || !session?.accessToken) return;
    if (!resortName.trim()) {
      setSnackbar({ open: true, message: "Resort name is required.", severity: "error" });
      return;
    }
    if (!location.address?.trim() || !location.city?.trim() || !location.state?.trim() || !location.country?.trim() || !location.zipcode?.trim()) {
      setSnackbar({ open: true, message: "All location fields are required.", severity: "error" });
      return;
    }
    if (!contact.phone?.trim()) {
      setSnackbar({ open: true, message: "Phone is required.", severity: "error" });
      return;
    }
    if (!contact.email?.trim()) {
      setSnackbar({ open: true, message: "Email is required.", severity: "error" });
      return;
    }
    if (!validatePincode(location.zipcode)) {
      setSnackbar({ open: true, message: "Valid 6-digit pincode is required.", severity: "error" });
      return;
    }
    if (!validateEmail(contact.email)) {
      setSnackbar({ open: true, message: "Invalid email format.", severity: "error" });
      return;
    }
    if (!validatePhone(contact.phone)) {
      setSnackbar({ open: true, message: "Invalid phone format.", severity: "error" });
      return;
    }

    setSubmitting(true);
    setSubmitStatus("Processing images...");
    try {
      const images = await uploadOrGetImageUrls();
      setSubmitStatus("Saving resort...");

      const payload = {
        resort_name: resortName.trim(),
        resort_description: resortDescription.trim() || null,
        location,
        contact_details: contact,
        images,
        amenities,
        capacity_info: { total_occupancy: capacity.total_occupancy ? parseInt(capacity.total_occupancy, 10) : null },
        policies: {
          ...policies,
          additional_policies: additionalPolicies.reduce((acc, curr) => {
            if (curr.key.trim()) acc[curr.key] = curr.value;
            return acc;
          }, {} as Record<string, string>),
        },
        facilities: {
          event_spaces: eventSpaces.map((s) => ({
            ...s,
            capacity: parseInt(s.capacity, 10) || 0,
          })),
        },
      };

      const response = await fetch(`${API_URL}/api/resort/update/${resortId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.accessToken}`,
        },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || result.details || "Failed to update resort");

      setSnackbar({ open: true, message: "Resort updated successfully!", severity: "success" });
      setTimeout(() => router.push(`/superAdmin/resort/display/${resortId}`), 800);
    } catch (err) {
      setSnackbar({
        open: true,
        message: err instanceof Error ? err.message : "Something went wrong.",
        severity: "error",
      });
    } finally {
      setSubmitting(false);
      setSubmitStatus("Save Changes");
    }
  };

  const handleCloseSnackbar = () => setSnackbar((s) => ({ ...s, open: false }));

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
        <CircularProgress />
        <Typography variant="body1" className="ml-3 text-gray-700">
          Loading resort...
        </Typography>
      </div>
    );
  }

  if (!resortId) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
        <Typography color="error">Resort ID not found.</Typography>
      </div>
    );
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8">
        <div className="w-full max-w-2xl bg-white rounded-xl shadow-md p-4 sm:p-6 relative">
          <div className="flex justify-between items-center border-b pb-3 mb-4">
            <Button startIcon={<ArrowBackIcon />} onClick={() => router.push(`/superAdmin/resort/display/${resortId}`)} sx={{ textTransform: "none" }}>
              Back
            </Button>
            <h2 className="text-xl font-semibold text-gray-800">Edit Resort</h2>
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

            <div>
              <label className="text-sm font-medium text-black">Address</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-1">
                <input placeholder="Address" name="address" value={location.address} onChange={handleLocationChange} className={inputClass} />
                <input placeholder="City" name="city" value={location.city} onChange={handleLocationChange} className={inputClass} />
                <input placeholder="State" name="state" value={location.state} onChange={handleLocationChange} className={inputClass} />
                <input placeholder="Country" name="country" value={location.country} onChange={handleLocationChange} className={inputClass} />
                <input placeholder="Pincode (6 digits)" name="zipcode" value={location.zipcode} onChange={handleLocationChange} className={inputClass} maxLength={6} />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-black">Contact Details</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-1">
                <input type="tel" name="phone" placeholder="Phone" value={contact.phone} onChange={handleContactChange} className={inputClass} />
                <input type="email" name="email" placeholder="Email" value={contact.email} onChange={handleContactChange} className={inputClass} />
                <input type="url" name="website" placeholder="Website" value={contact.website} onChange={handleContactChange} className={`${inputClass} sm:col-span-2`} />
              </div>
            </div>

            {/* Images: fetch, edit, delete */}
            <div>
              <label className="text-sm font-medium text-black">Images</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-1">
                <Box>
                  <Typography variant="subtitle2" color="textSecondary" className="mb-1">Main Image</Typography>
                  {(mainImageCurrentUrl && !mainImageRemove) || mainImageFile ? (
                    <div className="relative inline-block">
                      <img
                        src={mainImageFile ? URL.createObjectURL(mainImageFile) : mainImageCurrentUrl || ""}
                        alt="Main"
                        className="w-full max-h-40 object-cover rounded border"
                        style={{ width: "100%", maxWidth: 200 }}
                      />
                      <IconButton
                        size="small"
                        onClick={removeMainImage}
                        sx={{ position: "absolute", top: 4, right: 4, bgcolor: "rgba(255,255,255,0.9)" }}
                      >
                        <DeleteIcon fontSize="small" color="error" />
                      </IconButton>
                    </div>
                  ) : null}
                  {(!mainImageCurrentUrl || mainImageRemove) && !mainImageFile && (
                    <Typography variant="body2" color="textSecondary">No main image (upload below)</Typography>
                  )}
                  <Button variant="outlined" component="label" startIcon={<CloudUploadIcon />} sx={{ width: "100%", mt: 1 }}>
                    {mainImageCurrentUrl && !mainImageRemove ? "Replace Main Image" : "Upload Main Image"}
                    <input type="file" hidden accept="image/jpeg,image/jpg,image/png,image/webp,image/avif" onChange={handleMainFileChange} />
                  </Button>
                  {mainImageFile && (
                    <Typography variant="body2" className="text-green-600 mt-1 flex items-center">
                      <CheckCircleIcon fontSize="small" className="mr-1" /> {mainImageFile.name}
                    </Typography>
                  )}
                </Box>

                <Box>
                  <Typography variant="subtitle2" color="textSecondary" className="mb-1">Gallery</Typography>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {galleryCurrentUrls.map((url, i) =>
                      galleryRemovedIndices.has(i) ? null : (
                        <div key={i} className="relative">
                          <img src={url} alt={`Gallery ${i}`} className="w-16 h-16 object-cover rounded border" onError={(e) => { (e.target as HTMLImageElement).src = "/placeholder-image.jpg"; }} />
                          <IconButton size="small" onClick={() => removeGalleryCurrentUrl(i)} sx={{ position: "absolute", top: -4, right: -4, bgcolor: "white" }}>
                            <DeleteIcon fontSize="small" color="error" />
                          </IconButton>
                        </div>
                      )
                    )}
                    {galleryImageFiles.map((file, i) => (
                      <div key={`f-${i}`} className="flex items-center gap-1 bg-gray-100 rounded px-2 py-1">
                        <Typography variant="caption">{file.name}</Typography>
                        <IconButton size="small" onClick={() => removeGalleryFile(i)}><DeleteIcon fontSize="small" /></IconButton>
                      </div>
                    ))}
                  </div>
                  <Button variant="outlined" component="label" startIcon={<CloudUploadIcon />} sx={{ width: "100%" }}>
                    Add Gallery Images
                    <input type="file" hidden multiple accept="image/jpeg,image/jpg,image/png,image/webp,image/avif" onChange={handleGalleryFilesChange} />
                  </Button>
                </Box>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-black">Amenities</label>
                <Autocomplete
                  multiple
                  freeSolo
                  options={[]}
                  value={amenities}
                  onChange={(_, v) => setAmenities(v)}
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

            <div>
              <label className="text-sm font-medium text-black">Event Spaces</label>
              <div className="space-y-2 mt-2">
                {eventSpaces.map((space, index) => (
                  <div key={index} className="grid grid-cols-1 sm:grid-cols-7 gap-2 bg-gray-50 p-3 rounded-lg items-center">
                    <input placeholder="Space Name" className={`${inputClass} sm:col-span-3`} value={space.space_name} onChange={(e) => handleEventSpaceChange(index, "space_name", e.target.value)} />
                    <input placeholder="Capacity" className={`${inputClass} sm:col-span-2`} value={space.capacity} onChange={(e) => handleEventSpaceChange(index, "capacity", e.target.value)} />
                    <select className={`${selectClass} sm:col-span-2}`} value={space.indoor_outdoor} onChange={(e) => handleEventSpaceChange(index, "indoor_outdoor", e.target.value)}>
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
              <label className="text-sm font-medium text-black block mb-1">Policies</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="text" placeholder="Check-in Time" name="check_in_time" value={policies.check_in_time} onChange={handlePolicyChange} className={inputClass} />
                <input type="text" placeholder="Check-out Time" name="check_out_time" value={policies.check_out_time} onChange={handlePolicyChange} className={inputClass} />
                <select name="pet_policy" value={policies.pet_policy} onChange={(e) => setPolicies({ ...policies, pet_policy: e.target.value })} className={selectClass}>
                  <option value="">Pet Policy...</option>
                  <option value="Allowed">Allowed</option>
                  <option value="Not Allowed">Not Allowed</option>
                </select>
                <select name="smoking_policy" value={policies.smoking_policy} onChange={(e) => setPolicies({ ...policies, smoking_policy: e.target.value })} className={selectClass}>
                  <option value="">Smoking Policy...</option>
                  <option value="Allowed">Allowed</option>
                  <option value="Not Allowed">Not Allowed</option>
                </select>
                <textarea placeholder="Cancellation Policy" name="cancellation_policy" value={policies.cancellation_policy} onChange={handlePolicyChange} className={`${textareaClass} h-20 sm:col-span-2`} />
                <textarea placeholder="Guest Policy" name="guest_policy" value={policies.guest_policy} onChange={handlePolicyChange} className={`${textareaClass} h-20 sm:col-span-2`} />
              </div>
              <div className="mt-3 p-3 bg-gray-50 rounded-md">
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-black">Additional Policies</span>
                  <button type="button" onClick={addAdditionalPolicy} className="text-pink-600 text-sm">+ Add</button>
                </div>
                <div className="space-y-2">
                  {additionalPolicies.map((row, idx) => (
                    <div key={idx} className="grid grid-cols-12 gap-2">
                      <input type="text" placeholder="Key" value={row.key} onChange={(e) => handleAdditionalPolicyChange(idx, "key", e.target.value)} className={`col-span-5 ${inputClass}`} />
                      <input type="text" placeholder="Value" value={row.value} onChange={(e) => handleAdditionalPolicyChange(idx, "value", e.target.value)} className={`col-span-6 ${inputClass}`} />
                      <button type="button" onClick={() => removeAdditionalPolicy(idx)} className="col-span-1 text-red-600 text-sm">✖</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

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

        <Snackbar open={snackbar.open} autoHideDuration={6000} onClose={handleCloseSnackbar} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
          <Alert severity={snackbar.severity} onClose={handleCloseSnackbar}>
            {snackbar.message}
          </Alert>
        </Snackbar>
      </div>
    </LocalizationProvider>
  );
};

export default withAuth(EditResortPage);
