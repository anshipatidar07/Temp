"use client";

import React, { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { withAuth } from "../../../../../../src/components/withAuth";  // Adjust path based on your folder structure

// --- Types ---
interface Guest {
  id: string;
  first_name: string;
  last_name: string;
  phoneNo: string | null;
  gender: string;
}

interface TransportDetails {
  id: string;
  time: string | null;
  date: string;
  point: string | null;
  type: string;
  guests: Guest[];
}

function ViewIncomingTransportPage() {
  const router = useRouter();
  const params = useParams(); // Get ID from URL
  const id = params?.id as string;

  const [transport, setTransport] = useState<TransportDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  useEffect(() => {
    if (id) {
      fetchTransportDetails();
    }
  }, [id]);

  const fetchTransportDetails = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE_URL}/api/transport/incoming-outgoing/${id}`);
      
      if (!res.ok) throw new Error("Failed to fetch transport details");
      
      const data = await res.json();
      setTransport(data);
    } catch (err) {
      console.error(err);
      setError("Could not load transport details.");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString(undefined, {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) return (
    <div className="flex flex-col justify-center items-center min-h-screen gap-4">
      <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      <p className="text-gray-500">Loading details...</p>
    </div>
  );

  if (error || !transport) return (
    <div className="flex justify-center items-center min-h-screen text-red-500">
      {error || "Transport not found"}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-4xl mx-auto">
        
        {/* Navigation Header */}
        <div className="flex items-center justify-between mb-6">
          <button 
            onClick={() => router.back()}
            className="flex items-center text-gray-500 hover:text-gray-800 transition-colors"
          >
            ← Back to List
          </button>
          
          <div className="flex gap-3">
             <Link
              href={`/transport/incoming/${id}/edit`}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium text-sm transition-colors shadow-sm"
            >
              Edit Details
            </Link>
          </div>
        </div>

        {/* Main Content Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6 text-white">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="inline-block px-2 py-1 bg-white/20 rounded text-xs font-semibold mb-2 backdrop-blur-sm">
                  {transport.type.toUpperCase()}
                </span>
                <h1 className="text-2xl md:text-3xl font-bold">{transport.point}</h1>
              </div>
              <div className="text-right">
                <p className="text-blue-100 text-lg">{transport.time || "Time TBA"}</p>
                <p className="font-medium opacity-90">{formatDate(transport.date)}</p>
              </div>
            </div>
          </div>

          {/* Passenger List Section */}
          <div className="p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">
                Passenger Manifest
                <span className="ml-2 bg-gray-100 text-gray-600 text-sm px-2 py-1 rounded-full">
                  {transport.guests.length}
                </span>
              </h2>
            </div>

            {transport.guests.length === 0 ? (
              <div className="text-center py-10 bg-gray-50 rounded-lg border border-dashed border-gray-200">
                <p className="text-gray-400 italic">No passengers assigned to this vehicle yet.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {transport.guests.map((guest) => (
                  <div 
                    key={guest.id} 
                    className="flex items-start p-4 rounded-xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-sm hover:border-gray-200 transition-all"
                  >
                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg mr-4 shrink-0">
                      {guest.first_name[0]}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">
                        {guest.first_name} {guest.last_name}
                      </h3>
                      <div className="text-sm text-gray-500 mt-1 space-y-1">
                        {guest.phoneNo && (
                          <p className="flex items-center gap-2">
                            📞 {guest.phoneNo}
                          </p>
                        )}
                        <p className="flex items-center gap-2 capitalize">
                           👤 {guest.gender || 'Guest'}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Metadata */}
          <div className="px-8 py-4 bg-gray-50 border-t border-gray-100 text-xs text-gray-400 flex justify-between">
             <span>Transport ID: {transport.id}</span>
             <span>Last Updated: Today</span>
          </div>

        </div>
      </div>
    </div>
  );
}

export default withAuth(ViewIncomingTransportPage);