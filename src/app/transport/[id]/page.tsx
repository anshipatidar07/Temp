"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";

const API_BASE_URL = "http://localhost:5000";

export default function TransportDetailsPage() {
  const { id } = useParams(); // transport ID from URL
  const [transport, setTransport] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTransport = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/transport/${id}`);
        const data = await response.json();
        setTransport(data);
      } catch (err) {
        console.error("Error fetching transport:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchTransport();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!transport) return <p>Transport not found</p>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold">{transport.title}</h1>
      <p className="text-gray-600">Mode: {transport.transportMode}</p>
      <p>Date: {transport.date}</p>
      <p>From: {transport.arrival} → To: {transport.destination}</p>
      <p>Notes: {transport.notes || "No notes"}</p>

      <h2 className="mt-4 font-semibold">Members</h2>
      <ul className="list-disc pl-6">
        {transport.guests.map((g: any) => (
          <li key={g.id}>{g.name} ({g.email})</li>
        ))}
      </ul>

      <button className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg">
        Edit Transport
      </button>
    </div>
  );
}
