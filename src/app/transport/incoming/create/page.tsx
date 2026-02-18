 "use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react"; // Added for Auth
import { useSelector } from "react-redux";    // Added for Event ID
import { withAuth } from "../../../../../src/components/withAuth"; 

// Adjust this import path to match where your store is defined
import { RootState } from "../../../../lib/store"; 

// --- Types ---
interface Guest {
  id: string;
  first_name: string;
  last_name: string;
  phoneNo: string | null;
  // Handle inconsistent backend fields just in case
  name?: string; 
  surname?: string;
}

function CreateIncomingPage() {
  const router = useRouter();
  const { data: session } = useSession();
  
  // 1. Get the selected event from Redux
  const selectedEvent = useSelector((state: RootState) => state.event.selectedEvent);
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  // --- Form State ---
  const [point, setPoint] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [selectedGuestIds, setSelectedGuestIds] = useState<string[]>([]);
  
  // --- Data State ---
  const [guests, setGuests] = useState<Guest[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // --- 2. Fetch Guests using the Logic you provided ---
  useEffect(() => {
    const fetchGuests = async () => {
      // Don't fetch if we don't have event ID or Token yet
      if (!selectedEvent?.id || !session?.accessToken) {
        return;
      }

      try {
        setLoading(true);
        
        const res = await fetch(
          `${API_BASE_URL}/api/eventguest/event/${selectedEvent.id}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${session.accessToken}`,
            },
          }
        );

        if (!res.ok) {
          throw new Error("Failed to load guests");
        }

        const data = await res.json();
        
        // Handle different response structures (data.data, data.guests, or direct array)
        let guestList = data;
        if (data.data) guestList = data.data;
        if (data.guests) guestList = data.guests;

        if (Array.isArray(guestList)) {
          // Map backend fields to our interface
          const mappedGuests = guestList.map((g: any) => ({
            id: g._id || g.id,
            first_name: g.first_name || g.name || "Unknown",
            last_name: g.last_name || g.surname || "",
            phoneNo: g.phoneNo || ""
          }));
          setGuests(mappedGuests);
        }

      } catch (err: any) {
        console.error(err);
        setError("Could not load guest list for this event.");
      } finally {
        setLoading(false);
      }
    };

    fetchGuests();
  }, [selectedEvent?.id, session?.accessToken, API_BASE_URL]);

  // --- Handlers ---
  const handleGuestChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = e.target.value;
    if (!selectedId) return;
    if (!selectedGuestIds.includes(selectedId)) {
      setSelectedGuestIds([...selectedGuestIds, selectedId]);
    }
  };

  const removeGuest = (idToRemove: string) => {
    setSelectedGuestIds(selectedGuestIds.filter(id => id !== idToRemove));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEvent?.id) {
      setError("No event selected.");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const payload = {
        type: "Incoming",
        point,
        date, 
        time,
        guestIds: selectedGuestIds
      };

      const res = await fetch(`${API_BASE_URL}/api/transport/incoming-outgoing/create`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${session?.accessToken || ""}`, // Add Auth to create call too
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to create transport");
      }

      router.push("/transport/show");

    } catch (err: any) {
      console.error(err);
      setError(err.message);
      setSubmitting(false);
    }
  };

  // --- Render ---
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-lg overflow-hidden border border-gray-100">
        
        <div className="bg-blue-600 px-6 py-4">
          <h1 className="text-xl font-bold text-white">✈️ Schedule Incoming Arrival</h1>
          <p className="text-blue-100 text-sm">
            For Event: {selectedEvent?.name || "Loading..."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          
          {error && (
            <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-100">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Arrival Point / Terminal
            </label>
            <input
              required
              type="text"
              placeholder="e.g. Mumbai Airport T2"
              value={point}
              onChange={(e) => setPoint(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <input
                required
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
              <input
                required
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Guest Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select Guests ({guests.length} available)
            </label>
            <select
              onChange={handleGuestChange}
              disabled={loading || guests.length === 0}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
              defaultValue=""
            >
              <option value="" disabled>
                {loading ? "Loading guests..." : "Select a guest..."}
              </option>
              {guests.map((guest) => (
                <option key={guest.id} value={guest.id}>
                  {guest.first_name} {guest.last_name}
                </option>
              ))}
            </select>
            {guests.length === 0 && !loading && (
               <p className="text-xs text-orange-500 mt-1">No guests found for this event.</p>
            )}
          </div>

          {/* Selected Guests Tags */}
          <div className="min-h-[40px]">
            {selectedGuestIds.length > 0 ? (
              <div className="flex flex-wrap gap-2 mt-2">
                {selectedGuestIds.map((id) => {
                  const guest = guests.find((g) => g.id === id);
                  return (
                    <span
                      key={id}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-50 text-blue-700 border border-blue-200"
                    >
                      {guest?.first_name} {guest?.last_name}
                      <button
                        type="button"
                        onClick={() => removeGuest(id)}
                        className="ml-2 text-blue-400 hover:text-blue-900 font-bold"
                      >
                        ×
                      </button>
                    </span>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-gray-400 mt-1 italic">No guests added yet.</p>
            )}
          </div>

          <div className="pt-4 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => router.back()}
              className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold shadow-md transition-all disabled:opacity-50"
            >
              {submitting ? "Creating..." : "Create Schedule"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default withAuth(CreateIncomingPage);