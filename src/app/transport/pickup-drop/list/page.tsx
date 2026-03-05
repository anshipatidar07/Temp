"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useSelector } from "react-redux";
import { RootState } from "../../../../lib/store";
import { withAuth } from "../../../../../src/components/withAuth";

type PickupDropDirection = "PICKUP" | "DROP";

interface PickupDropGuest {
  id: string;
  first_name: string;
  last_name: string;
  side: string;
}

interface LinkedIOTransport {
  id: string;
  type: string | null;
  point: string | null;
  time: string | null;
  date: string | null;
  method?: string | null;
}

interface PickupDropItem {
  id: string;
  eventId: string;
  direction: PickupDropDirection;
  pickupPoint: string;
  dropPoint: string;
  date: string;
  time: string;
  vehicleNo: string;
  vehicleType: "CAR" | "BUS";
  capacityType: "FOUR" | "SIX" | "CUSTOM";
  capacity: number;
  driverName: string;
  driverPhone: string;
  ioTransport?: LinkedIOTransport | null;
  guests: PickupDropGuest[];
}

function PickupDropListPage() {
  const { data: session } = useSession();
  const { selectedEvent } = useSelector((state: RootState) => state.event);
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  const [items, setItems] = useState<PickupDropItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [directionFilter, setDirectionFilter] = useState<"" | PickupDropDirection>("");

  useEffect(() => {
    if (!selectedEvent?.id || !session?.accessToken) {
      setLoading(false);
      return;
    }
    fetchPickupDrop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedEvent?.id, session?.accessToken, directionFilter]);

  const fetchPickupDrop = async () => {
    try {
      setLoading(true);
      setError(null);

      const params = new URLSearchParams({
        eventId: selectedEvent!.id,
      });
      if (directionFilter) {
        params.append("direction", directionFilter);
      }

      const res = await fetch(`${API_BASE_URL}/api/pickup-drop?${params.toString()}`, {
        headers: {
          Authorization: `Bearer ${session?.accessToken}`,
        },
      });

      if (!res.ok) {
        throw new Error("Failed to fetch pickup/drop schedules");
      }

      const data = await res.json();
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError("Unable to load pickup/drop schedules.");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (iso: string) => {
    if (!iso) return "-";
    return new Date(iso).toLocaleDateString(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  const formatTime = (time: string | null | undefined) => time || "TBA";

  const badgeForDirection = (direction: PickupDropDirection) =>
    direction === "PICKUP" ? "Pickup" : "Drop";

  const directionClass = (direction: PickupDropDirection) =>
    direction === "PICKUP"
      ? "bg-emerald-50 text-emerald-700 border-emerald-100"
      : "bg-orange-50 text-orange-700 border-orange-100";

  if (!selectedEvent?.id) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Please select an event first.
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 text-gray-500">
        <div className="w-8 h-8 border-4 border-pink-500 border-t-transparent rounded-full animate-spin" />
        <p>Loading pickup/drop schedules…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 text-red-500">
        <p>{error}</p>
        <button
          onClick={fetchPickupDrop}
          className="px-4 py-2 text-sm rounded-lg border border-red-300 text-red-600 hover:bg-red-50"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-[#F4F6F8] transition-all duration-300"
      style={{
        marginLeft: "var(--drawer-width, 240px)",
        padding: "32px",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="page-title mb-1">Pickup & Drop</h1>
            <p className="small-text">
              Local transport plans for {selectedEvent?.name}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <select
              value={directionFilter}
              onChange={(e) =>
                setDirectionFilter(
                  e.target.value === "" ? "" : (e.target.value as PickupDropDirection)
                )
              }
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white"
            >
              <option value="">All directions</option>
              <option value="PICKUP">Pickup only</option>
              <option value="DROP">Drop only</option>
            </select>

            <Link
              href="/transport/pickup-drop/create"
              className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm"
            >
              + Add Pickup / Drop
            </Link>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="bg-white border border-dashed border-gray-300 rounded-xl py-12 text-center">
            <p className="body-text">No pickup/drop schedules created yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow flex flex-col h-full"
              >
                <div className="p-5 border-b border-gray-100">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <h3 className="card-title text-base mb-1">
                        {item.pickupPoint} → {item.dropPoint}
                      </h3>
                      <p className="small-text">
                        {formatDate(item.date)} • {formatTime(item.time)}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded-full border ${directionClass(
                        item.direction
                      )}`}
                    >
                      {badgeForDirection(item.direction)}
                    </span>
                  </div>

                  <p className="small-text mt-1">
                    {item.vehicleType === "CAR" ? "Car" : "Bus"} •{" "}
                    {item.vehicleNo} • Capacity {item.capacity}
                  </p>
                  <p className="small-text mt-1">
                    Driver: {item.driverName} ({item.driverPhone})
                  </p>

                  {item.ioTransport && (
                    <p className="small-text mt-2">
                      Linked to {item.ioTransport.type || "Transport"} at{" "}
                      {item.ioTransport.point || "-"}{" "}
                      ({formatTime(item.ioTransport.time)})
                    </p>
                  )}
                </div>

                <div className="p-5 flex-grow">
                  <p className="small-text mb-2">
                    Guests ({item.guests.length})
                  </p>
                  <div className="space-y-1 max-h-32 overflow-y-auto pr-1">
                    {item.guests.length === 0 ? (
                      <p className="small-text text-gray-400 italic">
                        No guests assigned
                      </p>
                    ) : (
                      item.guests.map((g) => (
                        <div
                          key={g.id}
                          className="flex items-center gap-2 text-xs text-gray-700"
                        >
                          <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-[11px] font-semibold text-gray-600">
                            {g.first_name[0]}
                          </div>
                          <span className="truncate">
                            {g.first_name} {g.last_name} • {g.side}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default withAuth(PickupDropListPage);

