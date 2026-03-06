"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useSelector } from "react-redux";
import { RootState } from "../../../lib/store";
import { useTheme, useMediaQuery } from "@mui/material";
import { TransportDashboardSkeleton } from "../../../components/ui/skeletons/transport-dashboard-skeleton";

interface Guest {
  id: string;
  first_name: string;
  last_name: string;
  phoneNo: string | null;
}

interface Transport {
  id: string;
  time: string | null;
  date: string;
  point: string | null;
  type: "Incoming" | "Outgoing";
  guests: Guest[];
}

interface PickupDrop {
  id: string;
  pickupPoint?: string;
  dropPoint?: string;
  date: string;
  time: string;
}

const TransportDashboard: React.FC = () => {

  const router = useRouter();
  const { data: session } = useSession();
  const selectedEvent = useSelector((state: RootState) => state.event.selectedEvent);

  const [incomingList, setIncomingList] = useState<Transport[]>([]);
  const [outgoingList, setOutgoingList] = useState<Transport[]>([]);
  const [pickupList, setPickupList] = useState<PickupDrop[]>([]);
  const [dropList, setDropList] = useState<PickupDrop[]>([]);

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  const theme = useTheme();
  const isMobileView = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    if (selectedEvent?.id && session?.accessToken) {
      fetchTransports();
    }
  }, [selectedEvent?.id, session?.accessToken]);

  const fetchTransports = async () => {
    try {
      setLoading(true);

      /* -------- Incoming / Outgoing -------- */

      const transportRes = await fetch(
        `${API_BASE_URL}/api/transport/incoming-outgoing?eventId=${selectedEvent?.id}`,
        {
          headers: {
            Authorization: `Bearer ${session?.accessToken}`,
          },
        }
      );

      const transportData: Transport[] = await transportRes.json();

      setIncomingList(transportData.filter((t) => t.type === "Incoming"));
      setOutgoingList(transportData.filter((t) => t.type === "Outgoing"));

      /* -------- Pickup -------- */

      const pickupRes = await fetch(
        `${API_BASE_URL}/api/pickup-drop?eventId=${selectedEvent?.id}&direction=PICKUP`,
        {
          headers: {
            Authorization: `Bearer ${session?.accessToken}`,
          },
        }
      );

      const pickupData = await pickupRes.json();
      setPickupList(pickupData);

      /* -------- Drop -------- */

      const dropRes = await fetch(
        `${API_BASE_URL}/api/pickup-drop?eventId=${selectedEvent?.id}&direction=DROP`,
        {
          headers: {
            Authorization: `Bearer ${session?.accessToken}`,
          },
        }
      );

      const dropData = await dropRes.json();
      setDropList(dropData);

    } catch (err) {
      console.error(err);
      setError("Could not load transport details.");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  
  if (loading) return <TransportDashboardSkeleton />;

  if (error)
    return <div className="p-8 text-center text-red-500">{error}</div>;

  return (
    <div
      className="min-h-screen bg-[#F4F6F8]"
      style={{
        marginLeft: isMobileView ? 0 : "var(--drawer-width, 240px)",
        padding: isMobileView ? "16px" : "32px",
      }}
    >
      <div className="max-w-7xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          Transport Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          <TransportCard
            title="✈️ Incoming Arrivals"
            count={incomingList.length}
            color="blue"
            viewAllRoute="/transport/incoming/list"
            data={incomingList.slice(0, 3)}
            formatDate={formatDate}
          />

          <TransportCard
            title="🚗 Outgoing Departures"
            count={outgoingList.length}
            color="blue"
            viewAllRoute="/transport/outgoing/list"
            data={outgoingList.slice(0, 3)}
            formatDate={formatDate}
          />

          <TransportCard
            title="📦 Scheduled Pickup"
            count={pickupList.length}
            color="green"
            viewAllRoute="/transport/pickup/list"
            data={pickupList.slice(0, 3)}
            formatDate={formatDate}
          />

          <TransportCard
            title="📤 Scheduled Drop"
            count={dropList.length}
            color="purple"
            viewAllRoute="/transport/drop/list"
            data={dropList.slice(0, 3)}
            formatDate={formatDate}
          />

        </div>

      </div>
    </div>
  );
};

const TransportCard: React.FC<any> = ({
  title,
  count,
  color,
  viewAllRoute,
  data,
  formatDate,
}) => {

  const router = useRouter();

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-100 h-[320px] flex flex-col">

      <div className={`bg-${color}-600 px-5 py-3 flex justify-between`}>

        <h2 className="text-white text-sm font-semibold">
          {title} ({count})
        </h2>

        <button
          onClick={() => router.push(viewAllRoute)}
          className="text-xs text-white bg-white/20 px-3 py-1 rounded"
        >
          View All
        </button>

      </div>

      <div className="flex-1 divide-y overflow-hidden">

        {data.length === 0 ? (
          <p className="p-4 text-xs text-gray-400">No records</p>
        ) : (
          data.map((item: any) => (
            <TransportItem key={item.id} data={item} formatDate={formatDate} />
          ))
        )}

      </div>

    </div>
  );
};

const TransportItem = ({ data, formatDate }: any) => {
  return (
    <div className="px-4 py-2 text-xs">
      <p className="font-semibold text-gray-800">
        {data.point || data.pickupPoint || data.dropPoint || "Location"}
      </p>

      <p className="text-gray-500">
        {formatDate(data.date)} • {data.time || "TBA"}
      </p>
    </div>
  );
};

export default TransportDashboard;