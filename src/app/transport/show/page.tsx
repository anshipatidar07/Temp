// "use client";
// import React, { useEffect, useState } from 'react';
// import { useRouter } from 'next/navigation';
// import { useSession } from "next-auth/react";

// // --- Types based on your Prisma Model ---
// interface Guest {
//   id: string;
//   first_name: string;
//   last_name: string;
//   phoneNo: string | null;
// }

// interface Transport {
//   id: string;
//   time: string | null;
//   date: string;
//   point: string | null;
//   type: 'Incoming' | 'Outgoing';
//   guests: Guest[];
// }

// const TransportDashboard: React.FC = () => {
//   const [incomingList, setIncomingList] = useState<Transport[]>([]);
//   const [outgoingList, setOutgoingList] = useState<Transport[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);

//   const router = useRouter();
//   const { data: session } = useSession();

//   useEffect(() => {
//     fetchTransports();
//   }, []);

//   const fetchTransports = async () => {
//     try {
//       setLoading(true);
//       const response = await fetch('http://localhost:5000/api/transport/incoming-outgoing',
//         {
//           headers: {
//             Authorization: `Bearer ${session?.accessToken}`,
//             "Cache-Control": "no-cache",
//           },
//         }
//       );

//       if (!response.ok) {
//         throw new Error('Failed to fetch data');
//       }

//       const data: Transport[] = await response.json();

//       setIncomingList(data.filter((t) => t.type === 'Incoming'));
//       setOutgoingList(data.filter((t) => t.type === 'Outgoing'));
//     } catch (err) {
//       console.error(err);
//       setError('Could not load transport details.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const formatDate = (dateString: string) => {
//     if (!dateString) return '-';
//     return new Date(dateString).toLocaleDateString(undefined, {
//       weekday: 'short',
//       month: 'short',
//       day: 'numeric',
//     });
//   };

//   if (loading) return <div className="p-8 text-center">Loading transports...</div>;
//   if (error) return <div className="p-8 text-center text-red-500">{error}</div>;

//   return (
//     <div className="min-h-screen bg-gray-50 p-8">
//       <h1 className="text-3xl font-bold text-gray-800 mb-8">Transport Dashboard</h1>

//       {/* ✅ 2 x 2 GRID */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

//         {/* ================= INCOMING ================= */}
//         <TransportCard
//           title="✈️ Incoming Arrivals"
//           count={incomingList.length}
//           color="blue"
//           viewAllRoute="incoming/list"
//           data={incomingList.slice(0, 3)}
//           formatDate={formatDate}
//         />

//         {/* ================= OUTGOING ================= */}
//         <TransportCard
//           title="🚗 Outgoing Departures"
//           count={outgoingList.length}
//           color="blue"
//           viewAllRoute="outgoing/list"
//           data={outgoingList.slice(0, 3)}
//           formatDate={formatDate}
//         />

//         {/* ================= SCHEDULED PICKUP ================= */}
//         <TransportCard
//           title="📦 Scheduled Pickup"
//           count={incomingList.length}
//           color="green"
//           viewAllRoute="/pickup/list"
//           data={incomingList.slice(0, 3)}
//           formatDate={formatDate}
//         />

//         {/* ================= SCHEDULED DROP ================= */}
//         <TransportCard
//           title="📤 Scheduled Drop"
//           count={outgoingList.length}
//           color="purple"
//           viewAllRoute="/drop/list"
//           data={outgoingList.slice(0, 3)}
//           formatDate={formatDate}
//         />

//       </div>
//     </div>
//   );
// };

// /* ===================== REUSABLE CARD ===================== */
// const TransportCard: React.FC<{
//   title: string;
//   count: number;
//   color: string;
//   viewAllRoute: string;
//   data: Transport[];
//   formatDate: (d: string) => string;
// }> = ({ title, count, color, viewAllRoute, data, formatDate }) => {
//   const router = useRouter();

//   return (
//     <div className="bg-white rounded-xl shadow-md border border-gray-100 h-[320px] flex flex-col">
//       <div className={`bg-${color}-600 px-5 py-3 flex items-center justify-between`}>
//         <h2 className="text-white font-semibold text-sm flex items-center gap-2">
//           {title}
//           <span className={`bg-${color}-500 text-xs px-2 py-0.5 rounded-full`}>
//             {count}
//           </span>
//         </h2>

//         <button
//           onClick={() => router.push(viewAllRoute)}
//           className="text-xs bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded border border-white/30"
//         >
//           View All
//         </button>
//       </div>

//       <div className="flex-1 divide-y divide-gray-100 overflow-hidden">
//         {data.length === 0 ? (
//           <p className="p-4 text-xs text-gray-400 italic">No records available</p>
//         ) : (
//           data.map((item) => (
//             <TransportItem key={item.id} data={item} formatDate={formatDate} />
//           ))
//         )}
//       </div>
//     </div>
//   );
// };

// /* ===================== ITEM ===================== */
// const TransportItem: React.FC<{
//   data: Transport;
//   formatDate: (d: string) => string;
// }> = ({ data, formatDate }) => {
//   return (
//     <div className="px-4 py-2 text-xs">
//       <p className="font-semibold text-gray-800">{data.point || 'Unknown Point'}</p>
//       <p className="text-gray-500">
//         {formatDate(data.date)} • {data.time || 'TBA'}
//       </p>
//     </div>
//   );
// };

// export default TransportDashboard;
"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from "next-auth/react";
import { useTheme, useMediaQuery } from "@mui/material";

// --- Types based on your Prisma Model ---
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
  type: 'Incoming' | 'Outgoing';
  guests: Guest[];
}

const TransportDashboard: React.FC = () => {
  const [incomingList, setIncomingList] = useState<Transport[]>([]);
  const [outgoingList, setOutgoingList] = useState<Transport[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();
  const { data: session } = useSession();

  // ✅ Same responsive logic as GuestPage
  const theme = useTheme();
  const isMobileView = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    fetchTransports();
  }, []);

  const fetchTransports = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        'http://localhost:5000/api/transport/incoming-outgoing',
        {
          headers: {
            Authorization: `Bearer ${session?.accessToken}`,
            "Cache-Control": "no-cache",
          },
        }
      );

      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }

      const data: Transport[] = await response.json();

      setIncomingList(data.filter((t) => t.type === 'Incoming'));
      setOutgoingList(data.filter((t) => t.type === 'Outgoing'));
    } catch (err) {
      console.error(err);
      setError('Could not load transport details.');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString(undefined, {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  if (loading) return <div className="p-8 text-center">Loading transports...</div>;
  if (error) return <div className="p-8 text-center text-red-500">{error}</div>;

  return (
    <div
      className="min-h-screen bg-[#F4F6F8] transition-all duration-300"
      style={{
        marginLeft: isMobileView ? 0 : "var(--drawer-width, 240px)",
        padding: isMobileView ? "16px" : "32px",
      }}
    >
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          Transport Dashboard
        </h1>

        {/* 2 x 2 GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* INCOMING */}
          <TransportCard
            title="✈️ Incoming Arrivals"
            count={incomingList.length}
            color="blue"
            viewAllRoute="incoming/list"
            data={incomingList.slice(0, 3)}
            formatDate={formatDate}
          />

          {/* OUTGOING */}
          <TransportCard
            title="🚗 Outgoing Departures"
            count={outgoingList.length}
            color="blue"
            viewAllRoute="outgoing/list"
            data={outgoingList.slice(0, 3)}
            formatDate={formatDate}
          />

          {/* SCHEDULED PICKUP */}
          <TransportCard
            title="📦 Scheduled Pickup"
            count={incomingList.length}
            color="green"
            viewAllRoute="/pickup/list"
            data={incomingList.slice(0, 3)}
            formatDate={formatDate}
          />

          {/* SCHEDULED DROP */}
          <TransportCard
            title="📤 Scheduled Drop"
            count={outgoingList.length}
            color="purple"
            viewAllRoute="/drop/list"
            data={outgoingList.slice(0, 3)}
            formatDate={formatDate}
          />

        </div>
      </div>
    </div>
  );
};

/* ===================== REUSABLE CARD ===================== */
const TransportCard: React.FC<{
  title: string;
  count: number;
  color: string;
  viewAllRoute: string;
  data: Transport[];
  formatDate: (d: string) => string;
}> = ({ title, count, color, viewAllRoute, data, formatDate }) => {
  const router = useRouter();

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-100 h-[320px] flex flex-col">
      <div className={`bg-${color}-600 px-5 py-3 flex items-center justify-between`}>
        <h2 className="text-white font-semibold text-sm flex items-center gap-2">
          {title}
          <span className={`bg-${color}-500 text-xs px-2 py-0.5 rounded-full`}>
            {count}
          </span>
        </h2>

        <button
          onClick={() => router.push(viewAllRoute)}
          className="text-xs bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded border border-white/30"
        >
          View All
        </button>
      </div>

      <div className="flex-1 divide-y divide-gray-100 overflow-hidden">
        {data.length === 0 ? (
          <p className="p-4 text-xs text-gray-400 italic">No records available</p>
        ) : (
          data.map((item) => (
            <TransportItem key={item.id} data={item} formatDate={formatDate} />
          ))
        )}
      </div>
    </div>
  );
};

/* ===================== ITEM ===================== */
const TransportItem: React.FC<{
  data: Transport;
  formatDate: (d: string) => string;
}> = ({ data, formatDate }) => {
  return (
    <div className="px-4 py-2 text-xs">
      <p className="font-semibold text-gray-800">{data.point || 'Unknown Point'}</p>
      <p className="text-gray-500">
        {formatDate(data.date)} • {data.time || 'TBA'}
      </p>
    </div>
  );
};

export default TransportDashboard;