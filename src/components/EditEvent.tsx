 
 
"use client";

import React, { useState, useEffect, useMemo } from "react";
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

// MUI Imports
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { TextField } from "@mui/material";

// --- Interfaces ---
interface EventDetails {
  id: string;
  name: string;
  description: string | null;
  startDate: string; // ISO string
  endDate: string; // ISO string
  contactPerson: string;
  contactNo: string;
  checkInTime: string | null;
  checkOutTime: string | null;
}

interface DetailItemProps {
  icon: React.ReactNode;
  label: string;
  value: string | null;
  isEditing: boolean;
  name: keyof EventDetails;
  type?: "text" | "time" | "tel";
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

// --- Helper Components (Defined OUTSIDE to fix focus issues) ---

const DetailItem: React.FC<DetailItemProps> = ({
  icon,
  label,
  value,
  isEditing,
  name,
  type = "text",
  onChange,
}) => (
  <div className="w-full">
    <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
      {icon}
      <p>{label}</p>
    </div>
    {isEditing ? (
      <input
        type={type}
        name={name}
        value={value || ""}
        onChange={onChange}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
      />
    ) : (
      <p className="font-semibold text-gray-800 break-words text-lg">
        {value || "N/A"}
      </p>
    )}
  </div>
);

// --- Main Component ---

const EventDetailsView = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [eventData, setEventData] = useState<EventDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  
  // Form data matches EventDetails
  const [formData, setFormData] = useState<EventDetails | null>(null);

  const { data: session } = useSession();
  const dispatch: AppDispatch = useDispatch();
  const { selectedEvent } = useSelector((state: RootState) => state.event);
  const EventID = selectedEvent?.id;

  // --- Helpers ---
  const getErrorMessage = (err: unknown): string => {
    if (err instanceof Error) return err.message;
    if (typeof err === "string") return err;
    return "An unknown error occurred.";
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const calculateDuration = (startDate: string | null, endDate: string | null) => {
    if (!startDate || !endDate) return "N/A";
    const start = new Date(startDate);
    const end = new Date(endDate);
    const timeDiff = end.getTime() - start.getTime();
    if (timeDiff < 0) return "Invalid dates";
    const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24)) + 1;
    return days === 1 ? "1 day" : `${days} days`;
  };

  // --- Fetch Data ---
  useEffect(() => {
    const fetchEventData = async () => {
      if (!EventID || !session?.accessToken) {
        // Only set error if we actually expected data but didn't have ID/Token
        if(EventID) setError("Missing authentication token");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/events/single/${EventID}`,
          {
            headers: { Authorization: `Bearer ${session.accessToken}` },
          }
        );

        if (!response.ok) throw new Error("Failed to fetch event data");

        const data: EventDetails = await response.json();
        setEventData(data);
        setError(null);
      } catch (err: unknown) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };

    fetchEventData();
  }, [EventID, session?.accessToken]);

  // --- Handlers ---

  // Standard Text/Time Inputs
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (!isEditing || !formData) return;
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev!, [name]: value }));
  };

  // MUI Date Picker Handler
  const handleDateChange = (key: "startDate" | "endDate", date: Date | null) => {
    if (!isEditing || !formData || !date) return;
    
    // Convert Date object back to ISO string for state
    setFormData((prev) => ({
        ...prev!,
        [key]: date.toISOString()
    }));
  };

  const handleSave = async () => {
    if (!EventID || !formData) return;

    try {
      setSaving(true);
      setError(null);

      const API_ENDPOINT = `${process.env.NEXT_PUBLIC_API_URL}/api/events/single/update/${EventID}`;
      
      // Prepare payload ensuring dates are in ISO format
      const payload = {
        ...formData,
        startDate: formData.startDate ? new Date(formData.startDate).toISOString() : null,
        endDate: formData.endDate ? new Date(formData.endDate).toISOString() : null,
      };

      const response = await fetch(API_ENDPOINT, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session?.accessToken}`,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      const updatedEvent = result.updatedEvent;

      // Update Local State & Redux
      setEventData(updatedEvent);
      setFormData(updatedEvent); // Sync form data
      
      dispatch(
        updateEvent({
          id: updatedEvent.id,
          name: updatedEvent.name,
          description: updatedEvent.description ?? undefined,
        })
      );
      
      setIsEditing(false);
    } catch (err: unknown) {
      setError(`Update failed: ${getErrorMessage(err)}`);
    } finally {
      setSaving(false);
    }
  };

  const startEditing = () => {
    setFormData(eventData);
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setIsEditing(false);
    setFormData(eventData); // Revert changes
    setError(null);
  };

  // --- Render Loading / Error ---
  if (loading) {
    return (
      <div className="min-h-screen  flex items-center justify-center">
        <div className="flex flex-col items-center">
          <Loader className="w-10 h-10 text-pink-600 animate-spin mb-3" />
          <p className="text-gray-500 font-medium">Loading details...</p>
        </div>
      </div>
    );
  }

  if (error && !eventData) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 ">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md text-center border-t-4 border-red-500">
          <XCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-800 mb-2">Error</h3>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  if (!eventData) return null;

  // Destructure for display (Read Mode)
  const {
    name,
    description,
    startDate,
    endDate,
    contactPerson,
    contactNo,
    checkInTime,
    checkOutTime,
  } = eventData;

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <div className="min-h-screen p-4 md:p-8 ">
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          
          {/* --- Header Section --- */}
          <div className="bg-gradient-to-r from-pink-600 to-rose-500 p-8 text-white">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="w-full">
                {isEditing ? (
                  <div>
                    <label className="text-pink-100 text-xs uppercase font-bold tracking-wider mb-1 block">Event Name</label>
                    <input
                      name="name"
                      value={formData?.name || ""}
                      onChange={handleInputChange}
                      className="bg-white/20 backdrop-blur-sm text-white placeholder-pink-200 text-2xl md:text-3xl font-bold px-4 py-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-white/50 border border-transparent focus:border-white/30 transition-all"
                      placeholder="Event Name"
                    />
                  </div>
                ) : (
                  <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">{name}</h1>
                )}
              </div>

              <div className="flex items-center gap-3 flex-shrink-0">
                {isEditing ? (
                  <>
                     <button
                      onClick={cancelEditing}
                      className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg font-semibold transition-all backdrop-blur-sm"
                    >
                      <X className="w-4 h-4" /> Cancel
                    </button>
                    <button
                      onClick={handleSave}
                      disabled={saving}
                      className="flex items-center gap-2 bg-white text-pink-600 px-5 py-2 rounded-lg font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all disabled:opacity-70 disabled:hover:scale-100"
                    >
                      {saving ? <Loader className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                      {saving ? "Saving..." : "Save"}
                    </button>
                  </>
                ) : (
                  <button
                    onClick={startEditing}
                    className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/30 px-5 py-2 rounded-lg font-semibold transition-all backdrop-blur-md"
                  >
                    <Edit className="w-4 h-4" /> Edit Details
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* --- Error Toast --- */}
          {error && eventData && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 mx-8 mt-6 flex items-center gap-3">
              <XCircle className="w-5 h-5 text-red-500" />
              <span className="text-red-700 font-medium">{error}</span>
            </div>
          )}

          {/* --- Main Content Grid --- */}
          <div className="p-6 md:p-8 space-y-10">
            
            {/* Section 1: Contact Info */}
            <section>
              <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-4">Contact Information</h3>
              <div className="grid md:grid-cols-2 gap-8   p-6 rounded-xl  ">
                <DetailItem
                  icon={<User className="w-4 h-4 text-pink-500" />}
                  label="Contact Person"
                  value={isEditing ? formData?.contactPerson || "" : contactPerson}
                  isEditing={isEditing}
                  name="contactPerson"
                  onChange={handleInputChange}
                />
                <DetailItem
                  icon={<Phone className="w-4 h-4 text-pink-500" />}
                  label="Phone Number"
                  value={isEditing ? formData?.contactNo || "" : contactNo}
                  isEditing={isEditing}
                  name="contactNo"
                  type="tel"
                  onChange={handleInputChange}
                />
              </div>
            </section>

            {/* Section 2: Schedule (Date & Time) */}
            <section>
               <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-4">Schedule & Timing</h3>
               <div className="grid md:grid-cols-3 gap-6">
                 
                 {/* Start Date */}
                 <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                        <Calendar className="w-4 h-4 text-pink-500" />
                        <p>Start Date</p>
                    </div>
                    {isEditing ? (
                        <DatePicker 
                            value={formData?.startDate ? new Date(formData.startDate) : null}
                            onChange={(newValue) => handleDateChange('startDate', newValue)}
                            disablePast // Constraint: Cannot select past dates
                            slotProps={{ textField: { size: 'small', fullWidth: true } }}
                        />
                    ) : (
                        <p className="text-lg font-semibold text-gray-800">{formatDate(startDate)}</p>
                    )}
                 </div>

                 {/* End Date */}
                 <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                        <Calendar className="w-4 h-4 text-pink-500" />
                        <p>End Date</p>
                    </div>
                    {isEditing ? (
                        <DatePicker 
                            value={formData?.endDate ? new Date(formData.endDate) : null}
                            onChange={(newValue) => handleDateChange('endDate', newValue)}
                            minDate={formData?.startDate ? new Date(formData.startDate) : undefined} // Constraint: End Date >= Start Date
                            slotProps={{ textField: { size: 'small', fullWidth: true } }}
                        />
                    ) : (
                        <p className="text-lg font-semibold text-gray-800">{formatDate(endDate)}</p>
                    )}
                 </div>

                 {/* Duration (Read Only) */}
                 <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                        <Clock className="w-4 h-4 text-pink-500" />
                        <p>Duration</p>
                    </div>
                    <p className="text-lg font-semibold text-gray-800">
                        {isEditing 
                            ? calculateDuration(formData?.startDate || null, formData?.endDate || null) 
                            : calculateDuration(startDate, endDate)
                        }
                    </p>
                 </div>
               </div>

               <div className="grid md:grid-cols-2 gap-6 mt-6 pt-6 -t  ">
                  <DetailItem
                    icon={<Clock className="w-4 h-4 text-pink-500" />}
                    label="Check-in Time"
                    value={isEditing ? formData?.checkInTime || "" : checkInTime}
                    isEditing={isEditing}
                    name="checkInTime"
                    type="time"
                    onChange={handleInputChange}
                  />
                   <DetailItem
                    icon={<Clock className="w-4 h-4 text-pink-500" />}
                    label="Check-out Time"
                    value={isEditing ? formData?.checkOutTime || "" : checkOutTime}
                    isEditing={isEditing}
                    name="checkOutTime"
                    type="time"
                    onChange={handleInputChange}
                  />
               </div>
            </section>

            {/* Section 3: Description */}
            <section>
                <div className="flex items-center gap-2 mb-4">
                    <FileText className="w-5 h-5 text-pink-600" />
                    <h2 className="text-lg font-bold text-gray-800">Event Description</h2>
                </div>
                {isEditing ? (
                    <textarea
                    name="description"
                    value={formData?.description || ""}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-xl p-4 text-gray-800 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all resize-y min-h-[120px]"
                    placeholder="Enter a detailed description..."
                    />
                ) : (
                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                            {description || "No description provided."}
                        </p>
                    </div>
                )}
            </section>

          </div>
        </div>
      </div>
    </LocalizationProvider>
  );
};

export default EventDetailsView;
 
