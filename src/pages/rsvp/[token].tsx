"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import '../../app/globals.css';

type Guest = {
  first_name: string;
  last_name: string;
  rsvpStatus: "Pending" | "Confirmed" | "Declined";
  side?: string;
};

const RSVPPage: React.FC = () => {
  const router = useRouter();
  const { token } = router.query;

  const [guest, setGuest] = useState<Guest | null>(null);
  const [status, setStatus] = useState<"Pending" | "Confirmed" | "Declined">("Pending");
  const [loading, setLoading] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) return;

    const fetchGuest = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/rsvp/${token}`);
        if (!res.ok) throw new Error("Invalid token or guest not found");

        const data = await res.json();
        setGuest(data.guest);
        setStatus(data.guest.rsvpStatus || "Pending");
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchGuest();
  }, [token]);


  const handleSubmit = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/rsvp/${token}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }), // backend expects "status"
      });
      if (!res.ok) throw new Error("Failed to update RSVP");

      setSubmitted(true);
    } catch (err: any) {
      alert(err.message);
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-r from-pink-100 to-pink-200">
        <p className="text-lg font-semibold text-gray-700">Loading...</p>
      </div>
    );

  if (error)
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-r from-pink-100 to-pink-200">
        <p className="text-lg font-semibold text-red-600">{error}</p>
      </div>
    );

  if (submitted)
    return (
      <div className="flex flex-col justify-center items-center h-screen bg-gradient-to-r from-pink-100 to-pink-200 text-center p-6">
        <h1 className="text-4xl font-bold text-pink-700 mb-4">Thank You!</h1>
        <p className="text-lg text-gray-700">
          Your RSVP has been recorded. We look forward to seeing you at the event!
        </p>
      </div>
    );

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-white p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-pink-600 mb-4 text-center">
          Hello {guest?.first_name}!
        </h1>
        <p className="text-gray-600 mb-6 text-center">
          Please let us know your RSVP for the event.
        </p>

        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
          <button
            className={`flex-1 py-3 rounded-xl font-semibold transition-colors ${
              status === "Confirmed" ? "bg-pink-500 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
            onClick={() => setStatus("Confirmed")}
          >
            Accept
          </button>
          <button
            className={`flex-1 py-3 rounded-xl font-semibold transition-colors ${
              status === "Declined" ? "bg-pink-500 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
            onClick={() => setStatus("Declined")}
          >
            Decline
          </button>
        </div>

        <button
          onClick={handleSubmit}
          className="w-full py-3 bg-pink-500 text-white font-bold rounded-xl hover:bg-pink-600 transition-colors"
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default RSVPPage;
