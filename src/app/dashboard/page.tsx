"use client";
import React, { useState, useEffect, useMemo } from "react";
import { DashboardSkeleton } from "../../components/ui/skeletons/dashboard-skeleton";
import {
  Settings,
  Plus,
  Car,
  Eye,
  Bell,
  Send,
  FileText,
  BedDouble,
  CalendarCheck,
  SquareMousePointer,
  BadgePlus,
} from "lucide-react";
import { People } from "@mui/icons-material";
import { withAuth } from "../../components/withAuth";
import { useSession } from "next-auth/react";
import { useSelector } from "react-redux";
import { RootState } from "../../lib/store";
import { useRouter } from "next/navigation";

interface DashboardData {
  totalGuests: number;
  roomsAllocated: number;
  roomsPending: number;
  transportArranged: number;
  pendingRSVPs: number;
  confirmedRSVPs: number;
  declinedRSVPs: number;
  unconfirmedGuests: number;
}

const Dashboard: React.FC = () => {
  const [data, setData] = useState<DashboardData>({
    totalGuests: 0,
    roomsAllocated: 0,
    roomsPending: 0,
    transportArranged: 0,
    pendingRSVPs: 0,
    confirmedRSVPs: 0,
    declinedRSVPs: 0,
    unconfirmedGuests: 0,
  });

  const [loading, setLoading] = useState(true);

  const { data: session } = useSession();
  const { selectedEvent } = useSelector((state: RootState) => state.event);
  const router = useRouter();

  // ---------------- FETCH DASHBOARD ----------------
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const EventID = selectedEvent?.id;

        if (!session?.accessToken) {
          setLoading(false);
          return;
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/event/${EventID}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${session.accessToken}`,
            },
          }
        );

        if (!response.ok) throw new Error("Failed to fetch");

        const d = await response.json();

        const totalGuests = d.totalGuests || 0;
        const roomsAllocated = d.roomsAllocated || 0;

        setData({
          totalGuests,
          roomsAllocated,
          roomsPending: Math.max(totalGuests - roomsAllocated, 0),
          transportArranged: d.transportArranged || 0,
          pendingRSVPs: d.pendingRSVPs || 0,
          confirmedRSVPs: d.confirmedRSVPs || 0,
          declinedRSVPs: d.declinedRSVPs || 0,
          unconfirmedGuests: d.unconfirmedGuests || d.pendingRSVPs || 0,
        });

        setLoading(false);
      } catch (err) {
        console.error("Error:", err);
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const pendingPercentage = useMemo(() => {
    if (!data.totalGuests) return 0;
    return Math.round((data.pendingRSVPs / data.totalGuests) * 100);
  }, [data.pendingRSVPs, data.totalGuests]);

  const roomPendingPercentage = useMemo(() => {
    if (!data.totalGuests) return 0;
    return Math.round((data.roomsPending / data.totalGuests) * 100);
  }, [data.roomsPending, data.totalGuests]);

  const daysUntilWedding = useMemo(() => {
    console.log("selectedEvent",selectedEvent)
    if (!selectedEvent?.startDate) return null;
    const today = new Date();
    const eventDate = new Date(selectedEvent.startDate);
    const diffTime = eventDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  }, [selectedEvent?.startDate]);

  // ---------------- REMINDERS WE ALWAYS SHOW ----------------
  const showRsvpReminder = data.pendingRSVPs > 0;
  const showRoomReminder = data.roomsPending > 0;

  const eventHasEnded = selectedEvent?.endDate
    ? new Date() > new Date(selectedEvent.endDate)
    : false;

  const showThankYouReminder = eventHasEnded;

  // ---------------- QUICK ACTION BUTTONS ----------------
  const quickActionButtons = [
    { icon: BadgePlus, label: "Create new event", path: "/event/create" },
    { icon: SquareMousePointer, label: "Event Selection", path: "/event-selection" },
    { icon: CalendarCheck, label: "Sub Events Schedule", path: "/subEvent/schedule" },
    { icon: People, label: "Manage Guests", path: "/guest" },
    { icon: Car, label: "Arrange Transportation", path: "/transport/list" },
    { icon: BedDouble, label: "Resorts", path: "/resort" },
    { icon: FileText, label: "Reports", path: "/reports" },
    { icon: Send, label: "Send Invitation", path: "/communication" },
  ];

    // ---------------- LOADING STATE ----------------
if (loading) {
  return <DashboardSkeleton />;
}

  return (
    <div>
      {/* ================== DESKTOP VIEW ================== */}
      <div
        className="hidden md:block p-6 bg-gray-50 min-h-svh"
        style={{ marginLeft: "var(--drawer-width, 240px)" }}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Dashboard</h1>
            <p className="text-gray-500 text-sm">
              {selectedEvent?.startDate
                ? new Date(selectedEvent.startDate).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })
                : "N/A"}{" "}
              •{" "}
              {daysUntilWedding !== null
                ? daysUntilWedding > 0
                  ? `${daysUntilWedding} days until wedding`
                  : "Wedding has passed"
                : "Calculating..."}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={()=>router.push("/guest/single")} className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-full flex items-center gap-2 transition-colors">
              <Plus size={16} /> Add Guest
            </button>
            <button onClick={()=>router.push("/roomAllocation")} className="border border-gray-300 text-gray-600 px-6 py-2 rounded-full hover:bg-gray-50 transition-colors">
              Allocate Room
            </button>
            <button onClick={()=>router.push("/settings")} className="p-2 text-gray-500 hover:text-gray-700 transition-colors">
              <Settings size={20} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-3">
            {/* Key Metrics */}
            <h2 className="text-xl font-bold text-gray-800 mb-4">Key Metrics</h2>
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-white rounded-lg shadow-sm p-6 text-center">
                <p className="text-gray-500 text-sm mb-2">Total Guests</p>
                <p className="text-4xl font-bold text-gray-800">
                  {loading ? "..." : data.totalGuests}
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-sm p-6 text-center">
                <p className="text-gray-500 text-sm mb-2">Rooms Allocated</p>
                <p className="text-4xl font-bold text-gray-800">
                  {loading ? "..." : data.roomsAllocated}
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-sm p-6 text-center">
                <p className="text-gray-500 text-sm mb-2">Transport</p>
                <p className="text-4xl font-bold text-gray-800">
                  {loading ? "..." : data.transportArranged}
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-4 gap-4">
              {quickActionButtons.map((action, i) => (
                <div
                  key={i}
                  onClick={() => router.push(action.path)}
                  className="bg-white rounded-lg shadow-sm p-6 text-center cursor-pointer hover:shadow-md hover:-translate-y-1 active:scale-95 transition-all"
                >
                  <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center mx-auto mb-3">
                    <action.icon className="text-white" size={24} />
                  </div>
                  <p className="text-gray-800 font-medium text-sm">{action.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-1">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Pending Tasks</h2>
            <div className="bg-white rounded-lg shadow-sm p-4">
            {!showThankYouReminder && !showRsvpReminder && !showRoomReminder && (
                <div className="text-center py-4 text-gray-500 text-sm">
                  No pending tasks for right now! 🎉
                </div>
              )}
              {/* THANK YOU */}
              {showThankYouReminder && (
                <div
                  onClick={() => router.push("/communication")}
                  className="mb-6 border border-green-200 rounded-lg p-3 bg-green-50 cursor-pointer hover:bg-green-100 transition"
                >
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                      <Send className="text-green-600" size={16} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">
                        Send Thank You Messages
                      </p>
                      <p className="text-gray-500 text-xs">
                        Your event has ended. Share appreciation.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* RSVP */}
              {showRsvpReminder && (
                <div
                  onClick={() => router.push("/communication")}
                  className="mb-6 border border-yellow-200 rounded-lg p-3 bg-yellow-50 cursor-pointer hover:bg-yellow-100 transition"
                >
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center mr-3">
                      <Bell className="text-yellow-600" size={16} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">
                        Pending RSVP Reminder
                      </p>
                      <p className="text-gray-500 text-xs">
                        {pendingPercentage}% RSVPs still pending.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* ROOM */}
              {showRoomReminder && (
                <div
                  onClick={() => router.push("/roomAllocation")}
                  className="mb-6 border border-blue-200 rounded-lg p-3 bg-blue-50 cursor-pointer hover:bg-blue-100 transition"
                >
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                      <BedDouble className="text-blue-600" size={16} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">
                        Room Allocation Reminder
                      </p>
                      <p className="text-gray-500 text-xs">
                        {roomPendingPercentage}% guests still need rooms.
                      </p>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>

      {/* ================== MOBILE VIEW (simplified) ================== */}
      {/* ================== MOBILE VIEW ================== */}
<div className="block md:hidden max-w-md mx-auto bg-white min-h-screen">

{/* Header */}
<div className="flex items-center justify-between p-4 border-b border-gray-100">
  <div>
    <h1 className="text-xl font-semibold text-gray-900">
      {selectedEvent?.name || "Your Event"}
    </h1>
    <p className="text-sm text-gray-500">
      {selectedEvent?.startDate ? new Date(selectedEvent.startDate).toDateString() : ""}
    </p>
  </div>
  <Settings className="text-gray-400 w-6 h-6" />
</div>

{/* Buttons */}
<div className="flex gap-3 p-4">
  <button className="flex-1 bg-pink-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-pink-600">
    Add Guest
  </button>
  <button className="flex-1 border border-gray-200 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-50">
    Add Room
  </button>
</div>

{/* ================== KEY METRICS ================== */}
<div className="p-4">
  <h2 className="text-lg font-semibold text-gray-900 mb-4">Key Metrics</h2>

  <div className="grid grid-cols-2 gap-4 mb-4">
    <div className="bg-gray-50 p-4 rounded-lg">
      <p className="text-sm text-gray-600 mb-1">Total Guests</p>
      <p className="text-2xl font-bold text-gray-900">
        {loading ? "..." : data.totalGuests}
      </p>
    </div>
    <div className="bg-gray-50 p-4 rounded-lg">
      <p className="text-sm text-gray-600 mb-1">Rooms Allocated</p>
      <p className="text-2xl font-bold text-gray-900">
        {loading ? "..." : data.roomsAllocated}
      </p>
    </div>
  </div>

  <div className="bg-gray-50 p-4 rounded-lg">
    <p className="text-sm text-gray-600 mb-1">Transport Arranged</p>
    <p className="text-2xl font-bold text-gray-900">
      {loading ? "..." : data.transportArranged}
    </p>
  </div>
</div>

{/* ================== PENDING TASKS CAROUSEL ================== */}
<div className="p-4">
  <h2 className="text-lg font-semibold text-gray-900 mb-4">Pending Tasks</h2>

  <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2">

    {/* Thank You Card */}
    {showThankYouReminder && (
      <div
        className="min-w-[250px] snap-start bg-green-50 border border-green-200 rounded-lg p-4 cursor-pointer hover:bg-green-100 transition"
        onClick={() => router.push("/communication")}
      >
        <p className="font-semibold text-gray-900 text-sm mb-1">
          Send Thank You Messages
        </p>
        <p className="text-xs text-gray-600">
          Event concluded. Share appreciation.
        </p>
      </div>
    )}

    {/* RSVP Card */}
    {showRsvpReminder && (
      <div
        className="min-w-[250px] snap-start bg-yellow-50 border border-yellow-200 rounded-lg p-4 cursor-pointer hover:bg-yellow-100 transition"
        onClick={() => router.push("/communication")}
      >
        <p className="font-semibold text-gray-900 text-sm mb-1">
          Pending RSVP Reminder
        </p>
        <p className="text-xs text-gray-600">
          {pendingPercentage}% RSVPs pending.
        </p>
      </div>
    )}

    {/* Room Allocation Card */}
    {showRoomReminder && (
      <div
        className="min-w-[250px] snap-start bg-blue-50 border border-blue-200 rounded-lg p-4 cursor-pointer hover:bg-blue-100 transition"
        onClick={() => router.push("/roomAllocation")}
      >
        <p className="font-semibold text-gray-900 text-sm mb-1">
          Room Allocation Reminder
        </p>
        <p className="text-xs text-gray-600">
          {roomPendingPercentage}% need rooms.
        </p>
      </div>
    )}
  </div>
</div>

{/* ================== QUICK ACTIONS ================== */}
<div className="p-4">
  <h2 className="text-lg font-semibold text-gray-900 mb-4">
    Quick Actions
  </h2>
  <div className="grid grid-cols-2 gap-3 max-h-[400px] overflow-y-auto">
    {quickActionButtons.map((action, i) => (
      <div
        key={i}
        onClick={() => router.push(action.path)}
        className="flex flex-col items-center p-4 bg-gray-50 rounded-lg 
                   hover:bg-gray-100 cursor-pointer active:scale-95 transition"
      >
        <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center mb-2">
          <action.icon className="text-white" size={20} />
        </div>
        <span className="text-sm font-medium text-gray-900 text-center">
          {action.label}
        </span>
      </div>
    ))}
  </div>
</div>
</div>

    </div>
  );
};

export default withAuth(Dashboard);
