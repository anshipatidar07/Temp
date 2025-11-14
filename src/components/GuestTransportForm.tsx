// wedworks-fe/src/components/GuestTransportForm.tsx

import React, { useState, useEffect } from "react";
import { format, parseISO, isValid } from "date-fns"; // Import isValid for robust date checking
import { useRouter } from "next/router"; // Correct import for pages directory

interface Transport {
  id: string;
  transportMode: string;
  transportId?: string;
  title: string;
  notes?: string;
  dropPoint: string;
  pickupAt: string; // This will be an ISO string from the backend
  pickupPoint: string;
  serviceType: "Pickup" | "Drop";
}

interface Guest {
  id: string;
  first_name: string;
  last_name: string;
  is_family_head: boolean;
  family_head_name?: string;
  transports: Transport[]; // Adjust type based on your actual Transport model
  transport_status: string; // e.g., "Arranged", "Pending", "NotRequired"
  eventId: string; // Added eventId to Guest interface for clarity in event access
  events: EventData[]; // Added events array to Guest interface
}

interface EventData {
  id: string;
  name: string;
  checkinTime?: string;
  checkoutTime?: string;
}

interface TransportDetail {
  pickupPoint: string;
  pickupDate: string;
  pickupTime: string;
  dropPoint: string;
  dropDate: string;
  dropTime: string;
  transportMode: string;
  transportId: string; // Flight/Train number
  notes: string;
}

interface GuestTransportFormProps {
  token: string;
}

const GuestTransportForm: React.FC<GuestTransportFormProps> = ({ token }) => {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [guestData, setGuestData] = useState<{
    guest: Guest;
    familyMembers: Guest[];
  } | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [transportDetails, setTransportDetails] = useState<TransportDetail>({
    pickupPoint: "",
    pickupDate: "",
    pickupTime: "",
    dropPoint: "",
    dropDate: "",
    dropTime: "",
    transportMode: "",
    transportId: "",
    notes: "",
  });

  const [selectedFamilyMembers, setSelectedFamilyMembers] = useState<string[]>([]);

  useEffect(() => {
    const fetchGuestData = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/guest-transport/${token}`);
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to fetch guest details.");
        }

        setGuestData(data);
        if (data.guest.is_family_head) {
          // Pre-select all family members for family head
          setSelectedFamilyMembers(data.familyMembers.map((member: Guest) => member.id));
        } else {
          // For individual guest, pre-select only themselves
          setSelectedFamilyMembers([data.guest.id]);
        }

        const allRelevantGuests: Guest[] = data.guest.is_family_head ? data.familyMembers : [data.guest];
        const hasArrangedTransport = allRelevantGuests.some((g: Guest) => g.transport_status === "Arranged");
        setIsSubmitted(hasArrangedTransport);

        // Pre-fill form if existing guest-provided transport data is found
        if (hasArrangedTransport) {
          // Find a guest-provided pickup transport among the relevant guests
          const pickupTransport = allRelevantGuests
            .flatMap(g => g.transports)
            .find(t => t.serviceType === "Pickup" && t.title.includes("Guest Provided Pickup"));

          // Find a guest-provided drop transport among the relevant guests
          const dropTransport = allRelevantGuests
            .flatMap(g => g.transports)
            .find(t => t.serviceType === "Drop" && t.title.includes("Guest Provided Drop"));

          const getFormattedDate = (isoString?: string) => {
            if (isoString) {
              const date = parseISO(isoString);
              return isValid(date) ? format(date, "yyyy-MM-dd") : "";
            }
            return "";
          };

          const getFormattedTime = (isoString?: string) => {
            if (isoString) {
              const date = parseISO(isoString);
              return isValid(date) ? format(date, "HH:mm") : "";
            }
            return "";
          };

          setTransportDetails({
            pickupPoint: pickupTransport?.pickupPoint || "",
            pickupDate: getFormattedDate(pickupTransport?.pickupAt),
            pickupTime: getFormattedTime(pickupTransport?.pickupAt),
            dropPoint: dropTransport?.dropPoint || "",
            dropDate: getFormattedDate(dropTransport?.pickupAt), // Assuming pickupAt is used for drop-off time
            dropTime: getFormattedTime(dropTransport?.pickupAt), // Assuming pickupAt is used for drop-off time
            transportMode: pickupTransport?.transportMode || dropTransport?.transportMode || "",
            transportId: pickupTransport?.transportId || dropTransport?.transportId || "",
            notes: pickupTransport?.notes || dropTransport?.notes || "",
          });
        }
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchGuestData();
  }, [token]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setTransportDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleFamilyMemberToggle = (id: string) => {
    setSelectedFamilyMembers((prev) =>
      prev.includes(id) ? prev.filter((mid) => mid !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedFamilyMembers.length === 0) {
      alert("Please select at least one family member for transport.");
      return;
    }

    // Basic validation for required fields
    if (!transportDetails.pickupPoint || !transportDetails.pickupDate || !transportDetails.pickupTime || !transportDetails.transportMode) {
        alert("Please fill in all required Arrival details and Mode of Transport.");
        return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/guest-transport/${token}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          transportDetails,
          guestIdsToUpdate: selectedFamilyMembers,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to submit transport details.");
      }

      setIsSubmitted(true);
      alert("Transport details submitted successfully!");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-100"><p>Loading transport details...</p></div>;
  }

  if (error) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-100 text-red-600"><p>Error: {error}</p></div>;
  }

  if (!guestData) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-100"><p>No guest data found.</p></div>;
  }

  const { guest, familyMembers } = guestData;
  // Ensure event is safely accessed, guest.events might be empty or undefined
  const event = guest.events && guest.events.length > 0 ? guest.events[0] : null;

  const today = format(new Date(), "yyyy-MM-dd");

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-2xl">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Transport Details for {event?.name || "Your Event"}
        </h1>
        <p className="text-gray-600 mb-6">
          Please provide your transport information for arrival and departure.
        </p>

        {isSubmitted && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-6" role="alert">
            <strong className="font-bold">Thank You!</strong>
            <span className="block sm:inline"> Your transport details have been submitted. You can re-submit if changes are needed.</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {guest.is_family_head && familyMembers.length > 1 && (
            <div className="border p-4 rounded-md bg-blue-50">
              <h3 className="text-lg font-semibold text-gray-700 mb-3">
                Select Family Members for Transport
              </h3>
              <div className="space-y-2">
                {familyMembers.map((member) => (
                  <label key={member.id} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={selectedFamilyMembers.includes(member.id)}
                      onChange={() => handleFamilyMemberToggle(member.id)}
                      className="form-checkbox h-4 w-4 text-pink-600 transition duration-150 ease-in-out"
                    />
                    <span className="text-gray-700">
                      {member.first_name} {member.last_name} {member.is_family_head ? "(Family Head)" : ""}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {!guest.is_family_head && (
            <div className="border p-4 rounded-md bg-blue-50">
              <h3 className="text-lg font-semibold text-gray-700 mb-3">
                Providing details for: {guest.first_name} {guest.last_name}
              </h3>
            </div>
          )}

          {/* Pickup Details */}
          <fieldset className="border p-4 rounded-md shadow-sm">
            <legend className="text-lg font-semibold text-gray-700 px-2">Arrival Details</legend>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div>
                <label htmlFor="pickupPoint" className="block text-sm font-medium text-gray-700">
                  Arrival Point
                </label>
                <input
                  type="text"
                  name="pickupPoint"
                  id="pickupPoint"
                  value={transportDetails.pickupPoint}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
                  required
                />
              </div>
              <div>
                <label htmlFor="pickupDate" className="block text-sm font-medium text-gray-700">
                  Arrival Date
                </label>
                <input
                  type="date"
                  name="pickupDate"
                  id="pickupDate"
                  value={transportDetails.pickupDate}
                  onChange={handleChange}
                  min={today}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
                  required
                />
              </div>
              <div>
                <label htmlFor="pickupTime" className="block text-sm font-medium text-gray-700">
                  Arrival Time
                </label>
                <input
                  type="time"
                  name="pickupTime"
                  id="pickupTime"
                  value={transportDetails.pickupTime}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
                  required
                />
              </div>
            </div>
          </fieldset>

          {/* Drop Details (Optional) */}
          <fieldset className="border p-4 rounded-md shadow-sm">
            <legend className="text-lg font-semibold text-gray-700 px-2">Departure Details (Optional)</legend>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div>
                <label htmlFor="dropPoint" className="block text-sm font-medium text-gray-700">
                  Departure Point
                </label>
                <input
                  type="text"
                  name="dropPoint"
                  id="dropPoint"
                  value={transportDetails.dropPoint}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="dropDate" className="block text-sm font-medium text-gray-700">
                  Departure Date
                </label>
                <input
                  type="date"
                  name="dropDate"
                  id="dropDate"
                  value={transportDetails.dropDate}
                  onChange={handleChange}
                  min={today}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="dropTime" className="block text-sm font-medium text-gray-700">
                  Departure Time
                </label>
                <input
                  type="time"
                  name="dropTime"
                  id="dropTime"
                  value={transportDetails.dropTime}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
                />
              </div>
            </div>
          </fieldset>

          {/* Transport Mode & ID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="transportMode" className="block text-sm font-medium text-gray-700">
                Mode of Transport
              </label>
              <select
                name="transportMode"
                id="transportMode"
                value={transportDetails.transportMode}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
                required
              >
                <option value="">Select Mode</option>
                <option value="Flight">Flight</option>
                <option value="Train">Train</option>
                <option value="Bus">Bus</option>
                <option value="Car">Personal Car</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label htmlFor="transportId" className="block text-sm font-medium text-gray-700">
                Flight/Train Number (Optional)
              </label>
              <input
                type="text"
                name="transportId"
                id="transportId"
                value={transportDetails.transportId}
                onChange={handleChange}
                placeholder="e.g., BA123, Rajdhani Express"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
              />
            </div>
          </div>

          {/* Additional Notes */}
          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-gray-700">
              Additional Notes (Optional)
            </label>
            <textarea
              name="notes"
              id="notes"
              rows={3}
              value={transportDetails.notes}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
              placeholder="Any specific requests or details..."
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={submitting || selectedFamilyMembers.length === 0}
            className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
              submitting || selectedFamilyMembers.length === 0
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
            }`}
          >
            {submitting ? "Submitting..." : "Submit Transport Details"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default GuestTransportForm;  