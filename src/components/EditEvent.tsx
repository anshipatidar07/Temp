// dispatch is a function that sends an action to Redux.
// Actions tell Redux: “Hey, update the state like this!”
// useSelector is used to read values from Redux store inside your component.
// CreateSlice()

// A helper that automatically generates:
// ✔ reducers
// ✔ action creators
// ✔ slice name
// ✔ initial state
// Reducers define HOW your state changes.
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
  XCircle, // Added for error icon
} from "lucide-react";
import { useSession } from "next-auth/react";
import { RootState, AppDispatch } from "../lib/store";
import { useDispatch, useSelector } from 'react-redux';
import { updateEvent } from '../lib/features/event/eventSlice';
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";

// 1. Define the specific interface for the event data fetched from the API
interface EventDetails {
  id: string;
  name: string;
  description: string | null;
  startDate: string; // ISO date string (e.g., '2024-12-31T00:00:00.000Z')
  endDate: string; // ISO date string
  contactPerson: string;
  contactNo: string;
  checkInTime: string | null;
  checkOutTime: string | null;
}

// Helper component for detail items
interface DetailItemProps {
  icon: React.ReactNode;
  label: string;
  value: string | null;
  isEditing: boolean;
  name: keyof EventDetails;
  type?: string;
}

const EventDetailsView = () => {
  const [isEditing, setIsEditing] = useState(false);
  // 1. FIXED: Replace 'any' with the specific interface 'EventDetails | null'
  const [eventData, setEventData] = useState<EventDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState<EventDetails | null>(null);
  const { data: session } = useSession();
  const dispatch: AppDispatch = useDispatch();
  const { selectedEvent } = useSelector((state: RootState) => state.event);
  const EventID = selectedEvent?.id;

  // Function to safely extract error message from unknown catch object
  const getErrorMessage = (err: unknown): string => {
    if (err instanceof Error) {
      return err.message;
    }
    if (typeof err === 'string') {
      return err;
    }
    return "An unknown error occurred.";
  };

  // Fetch event data
  useEffect(() => {
    const fetchEventData = async () => {
      if (!EventID || !session?.accessToken) {
        setError("Missing event ID or authentication token");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const response = await fetch(
          `http://localhost:5000/api/events/single/${EventID}`,
          {
            headers: {
              Authorization: `Bearer ${session.accessToken}`,
            },
          }
        );

        if (!response.ok) throw new Error("Failed to fetch event data");

        const data: EventDetails = await response.json();
        setEventData(data);
        setError(null);
      // 2. FIXED: Use 'unknown' for catch parameter and safely check its type
      } catch (err: unknown) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };

    fetchEventData();
  }, [EventID, session?.accessToken, selectedEvent]);

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "N/A";
  const date = new Date(dateString);
  // This line formats the date to a more readable, local-friendly string
  return date.toLocaleDateString("en-US", {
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
    // Add 1 day to include both start and end dates (inclusive count)
    const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24)) + 1;
    return days === 1 ? "1 day" : `${days} days`;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (!isEditing || !formData) return;
  
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev!,
      [name]: value,
    }));
  };
  
  const handleSave = async () => {
      console.log("🔥 handleSave called");
     if (!EventID || !formData) {
    console.log("⛔ Missing EventID or formData");
    return;
  }
   
    try {
      setSaving(true);
      setError(null);
  
      const API_ENDPOINT = `http://localhost:5000/api/events/single/update/${EventID}`;
      const payload = {
        name: formData.name,
        description: formData.description || "",
        startDate: formData.startDate
          ? new Date(formData.startDate).toISOString()
          : null,
        endDate: formData.endDate
          ? new Date(formData.endDate).toISOString()
          : null,
        contactPerson: formData.contactPerson,
        contactNo: formData.contactNo,
        checkInTime: formData.checkInTime || null,
        checkOutTime: formData.checkOutTime || null,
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
      console.log("Updated event json: ",updatedEvent);
       
  
      // ✅ Update local state after successful save
      setEventData(updatedEvent);
      setFormData(updatedEvent);
      dispatch(
        updateEvent({
          id: updatedEvent.id,
          name: updatedEvent.name,
          description: updatedEvent.description ?? undefined,
        })
      );
      setIsEditing(false);
    } 
    catch (err: unknown) {
      setError(`Update failed: ${getErrorMessage(err)}`);
    } finally {
      setSaving(false);
    }
  };

  // -------------------- UI Component --------------------
  const DetailItem: React.FC<DetailItemProps> = ({
    icon,
    label,
    value,
    isEditing,
    name,
    type = 'text'
  }) => (
    <div>
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
        {icon}
        <p>{label}</p>
      </div>
      {isEditing ? (
        <input
          type={type}
          name={name}
          // Handle date input value to be in 'YYYY-MM-DD' format if it's an ISO string
          value={type === 'date' ? (value ? new Date(value).toISOString().split('T')[0] : "") : (value || "")}
          onChange={handleInputChange}
          className="w-full border rounded px-2 py-1 text-gray-800 transition duration-150 ease-in-out focus:ring-pink-500 focus:border-pink-500"
        />
      ) : (
       <p className="font-semibold text-gray-800 break-words">
        {type === 'date' ? formatDate(value) : (value || "N/A")}
      </p>
      )}
    </div>
  );
  
  // -------------------- RENDER SECTION --------------------

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-12 h-12 text-pink-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading event details...</p>
        </div>
      </div>
    );
  }

  if (error && !eventData) { // Show full-screen error if no data loaded
    return (
      <div className="min-h-screen  flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md text-center border-t-4 border-red-500">
          <XCircle className="w-10 h-10 text-red-500 mx-auto mb-4" />
          <p className="text-red-600 font-bold text-lg">Error Loading Data</p>
          <p className="text-gray-600 mt-2">{error}</p>
        </div>
      </div>
    );
  }

  // Check for eventData is guaranteed to be true here, or the component would have returned null/error
  if (!eventData) {
     return (
       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
         <p className="text-gray-600">No event data found after loading.</p>
       </div>
     );
  }
  
  const { 
    name, 
    description, 
    startDate, 
    endDate, 
    contactPerson, 
    contactNo, 
    checkInTime, 
    checkOutTime 
  } = eventData;


  return (
    <div className="min-h-screen p-4 md:p-8 ">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-pink-600 text-white p-6 md:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center">
          {isEditing ? (
            <input
              name="name"
              value={formData?.name || ""}
              onChange={handleInputChange}
              placeholder="Event Name"
              className="bg-white text-gray-800 text-2xl md:text-3xl font-bold px-3 py-1 rounded w-full sm:w-2/3"
            />
          ) : (
            <h1 className="text-3xl md:text-4xl font-extrabold break-words max-w-full pr-4">
              {name}
            </h1>
          )}

{/* editing button */}
          <button
            onClick={() => (isEditing ? handleSave() : (setIsEditing(true), setFormData(eventData)))}
            disabled={saving}
            className={`flex items-center gap-2 mt-4 sm:mt-0 bg-white text-pink-600 px-4 py-2 rounded-lg font-semibold transition-all duration-200 
              ${saving ? 'opacity-70 cursor-not-allowed' : 'hover:bg-pink-50 hover:shadow-lg'}`}
          >
            {saving ? (
              <Loader className="w-5 h-5 animate-spin" />
            ) : (
              <Edit className="w-5 h-5" />
            )}
            {isEditing ? (saving ? "Saving..." : "Save Changes") : "Edit Details"}
          </button>
        </div>
        
        {/* Error message display if any error occurred during the last operation (e.g., save) */}
        {error && eventData && (
          <div className="bg-red-100 text-red-700 p-4 border-l-4 border-red-500 flex items-center gap-3">
            <XCircle className="w-5 h-5 flex-shrink-0" />
            <p className="text-sm font-medium">
              {error}
            </p>
          </div>
        )}

        {/* Body */}
        <div className="p-6 md:p-8 space-y-8">
          
          {/* Contact & General Info */}
          <div className="space-y-6 md:space-y-0 md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 pb-4 border-b border-gray-100">
            <DetailItem 
              icon={<User className="w-4 h-4 text-pink-600" />} 
              label="Contact Person" 
              value={isEditing ? (formData?.contactPerson || "") : contactPerson} 
              isEditing={isEditing} 
              name="contactPerson"
            />
            <DetailItem 
              icon={<Phone className="w-4 h-4 text-pink-600" />} 
              label="Phone Number" 
              value={isEditing ? (formData?.contactNo || "") : contactNo} 
              isEditing={isEditing} 
              name="contactNo"
              type="tel"
            />
          </div>

          {/* Timeline & Duration */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-pink-600" />
              <h2 className="text-xl font-semibold text-gray-800">Date & Duration</h2>
            </div>
            
            <div className="grid sm:grid-cols-3 gap-6">
              <DetailItem 
                icon={<Clock className="w-4 h-4 text-pink-600" />} 
                label="Start Date" 
              value={isEditing ? (formData?.startDate || "") : startDate} 
              isEditing={isEditing} 
                name="startDate"
                type="date"
              />
              <DetailItem 
                icon={<Clock className="w-4 h-4 text-pink-600" />} 
                label="End Date" 
                value={isEditing ? (formData?.endDate || "") : endDate} 
                isEditing={isEditing} 
                name="endDate"
                type="date"
              />
              {/* Duration is always read-only */}
              <DetailItem 
                icon={<Calendar className="w-4 h-4 text-pink-600" />} 
                label="Duration" 
                value={calculateDuration(startDate, endDate)} 
                isEditing={false} 
                name="startDate" // Dummy name, not used in read-only mode
              />
            </div>
          </div>
          
          {/* Times */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-pink-600" />
              <h2 className="text-xl font-semibold text-gray-800">Check-in / Check-out Times</h2>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <DetailItem 
                icon={<Clock className="w-4 h-4 text-pink-600" />} 
                label="Check-in Time" 
              value={isEditing ? (formData?.checkInTime || "") : checkInTime} 
                isEditing={isEditing} 
                name="checkInTime"
                type="time"
              />
              <DetailItem 
                icon={<Clock className="w-4 h-4 text-pink-600" />} 
                label="Check-out Time" 
              value={isEditing ? (formData?.checkOutTime || "") : checkOutTime} 
                isEditing={isEditing} 
                name="checkOutTime"
                type="time"
              />
            </div>
          </div>


          {/* Description */}
          <div className="border-t border-gray-200 pt-8">
            <div className="flex items-center gap-3 mb-4">
              <FileText className="w-5 h-5 text-pink-600" />
              <h2 className="text-xl font-semibold text-gray-800">Event Details/Description</h2>
            </div>
            {isEditing ? (
              <textarea
                name="description"
                value={formData?.description || ""}
                onChange={handleInputChange}
                className="w-full border rounded p-3 text-gray-800 focus:ring-pink-500 focus:border-pink-500"
                rows={4}
                placeholder="Enter a detailed description of your event, e.g., the venue address or special notes."
              />
            ) : (
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {description || "No description provided."}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetailsView;