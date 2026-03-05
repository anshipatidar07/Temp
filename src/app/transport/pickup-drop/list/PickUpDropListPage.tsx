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

function PickupDropListPage({
  fixedDirection,
}: {
  fixedDirection?: PickupDropDirection;
}) {
  const { data: session } = useSession();
  const { selectedEvent } = useSelector((state: RootState) => state.event);
  const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  const [items, setItems] = useState<PickupDropItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const directionFilter = fixedDirection || "";

  useEffect(() => {
    if (!selectedEvent?.id || !session?.accessToken) {
      setLoading(false);
      return;
    }

    fetchPickupDrop();
  }, [selectedEvent?.id, session?.accessToken]);

  const fetchPickupDrop = async () => {
    try {
      setLoading(true);

      const params = new URLSearchParams({
        eventId: selectedEvent!.id,
      });

      if (directionFilter) params.append("direction", directionFilter);

      const res = await fetch(
        `${API_BASE_URL}/api/pickup-drop?${params.toString()}`,
        {
          headers: {
            Authorization: `Bearer ${session?.accessToken}`,
          },
        }
      );

      const data = await res.json();
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      setError("Unable to load pickup/drop schedules.");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric",
    });

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen">
        Loading...
      </div>
    );

  if (!selectedEvent?.id)
    return (
      <div className="flex items-center justify-center min-h-screen">
        Select event first
      </div>
    );

  return (
    <div
      className="min-h-screen bg-[#F4F6F8]"
      style={{ marginLeft: "var(--drawer-width,240px)", padding: "32px" }}
    >
      <div className="max-w-6xl mx-auto">

        <div className="flex justify-between mb-6">
          <h1 className="text-xl font-semibold">
            {fixedDirection === "PICKUP" ? "Pickup Transport" : "Drop Transport"}
          </h1>

          <Link
            href={
              fixedDirection === "PICKUP"
                ? "/transport/pickup/create"
                : "/transport/drop/create"
            }
            className="bg-pink-500 text-white px-4 py-2 rounded-lg text-sm"
          >
            + Add
          </Link>
        </div>

        {items.length === 0 ? (
          <div className="bg-white p-10 rounded-lg text-center">
            No schedules created
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl border border-gray-200 p-5"
              >
                <h3 className="font-semibold mb-1">
                  {item.pickupPoint} → {item.dropPoint}
                </h3>

                <p className="text-sm text-gray-500">
                  {formatDate(item.date)} • {item.time}
                </p>

                <p className="text-sm mt-2">
                  {item.vehicleType} • {item.vehicleNo} • Capacity{" "}
                  {item.capacity}
                </p>

                <p className="text-sm">
                  Driver: {item.driverName} ({item.driverPhone})
                </p>

                <p className="text-sm mt-3 font-medium">
                  Guests ({item.guests.length})
                </p>

                <div className="mt-2 space-y-1 max-h-28 overflow-y-auto">
                  {item.guests.map((g) => (
                    <div key={g.id} className="text-xs">
                      {g.first_name} {g.last_name}
                    </div>
                  ))}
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