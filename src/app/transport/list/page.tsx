 
"use client";
import React, { useState, useEffect } from "react";
import { RootState } from "../../../lib/store";
import {
  Calendar,
  Clock,
  Users,
  Bus,
  Car,
  Train,
  Plane,
  MapPin,
  ChevronRight,
  Search,
  Filter,
  MoreVertical,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useNavbar } from "../../../contexts/NavbarContext";
import { withAuth } from "../../../components/withAuth";
import { useSession } from "next-auth/react"; // Import useSession
import { useSelector } from "react-redux";

const API_BASE_URL = "http://localhost:5000";

interface Member {
  id: string;
  first_name: string;
  last_name?: string;
}

interface TransportData {
  id: string;
  eventId: string;
  date: string;
  transportId?: string; // flight/train/bus id
  transportMode: string; // matches schema
  pickupAt      :Date;
  title: string;
  pickupPoint: string;
  dropPoint: string;
  notes?: string;
  guests: Member[];
  isDraft?: boolean;
  createdAt?: string;
}

interface GroupedTransport {
  title: string;
  transports: TransportData[];
  totalMembers: number;
  uniqueMembers: Member[];
  transportModes: string[];
  dateRange: {
    earliest: string;
    latest: string;
  };
}

const TransportList: React.FC = () => {
  const router = useRouter();
  const { drawerOpen, isMobile } = useNavbar();
  const selectedEvent = useSelector(
    (state: RootState) => state.event.selectedEvent
  );
  const { data: session } = useSession(); // Get session data

  const handleCardClick = (id: string) => {
    router.push(`/transport/${id}`);
  };

  const [transports, setTransports] = useState<TransportData[]>([]);
  const [groupedTransports, setGroupedTransports] = useState<
    GroupedTransport[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterMode, setFilterMode] = useState("all");
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  // Function to group transports by title
  const groupTransportsByTitle = (
    transports: TransportData[]
    
  ): GroupedTransport[] => {
    // console.log("🚚 Incoming transports:", transports);
    const grouped = transports.reduce((acc, transport) => {
      const title = transport.title;

      if (!acc[title]) {
        acc[title] = {
          title,
          transports: [],
          totalMembers: 0,
          uniqueMembers: [],
          transportModes: [],
          dateRange: {
            earliest: transport.date,
            latest: transport.date,
          },
        };
      }

      acc[title].transports.push(transport);
      acc[title].totalMembers += transport.guests.length;

      // Add unique members (avoid duplicates)
      transport.guests.forEach((guest) => {
        if (!acc[title].uniqueMembers.find((member) => member.id === guest.id)) {
          acc[title].uniqueMembers.push(guest);
          // console.log(`✅ Added guest ${guest.first_name} (${guest.id}) to ${title}`);
        }
      });

      // Add unique transport modes
      if (!acc[title].transportModes.includes(transport.transportMode)) {
        acc[title].transportModes.push(transport.transportMode);
      }

      // Update date range
      const transportDate = new Date(transport.date);
      const earliestDate = new Date(acc[title].dateRange.earliest);
      const latestDate = new Date(acc[title].dateRange.latest);

      if (transportDate < earliestDate) {
        acc[title].dateRange.earliest = transport.date;
      }
      if (transportDate > latestDate) {
        acc[title].dateRange.latest = transport.date;
      }

      return acc;
    }, {} as Record<string, GroupedTransport>);

    // Sort transports within each group by creation date (newest first)
    Object.values(grouped).forEach((group) => {
      group.transports.sort((a, b) => {
        const dateA = new Date(a.createdAt || a.date).getTime();
        const dateB = new Date(b.createdAt || b.date).getTime();
        return dateB - dateA; // Newest first
      });
    });

    // Sort groups by the most recent transport in each group (newest first)
    const sortedGroups = Object.values(grouped).sort((a, b) => {
      const mostRecentA = new Date(
        a.transports[0].createdAt || a.transports[0].date
      ).getTime();
      const mostRecentB = new Date(
        b.transports[0].createdAt || b.transports[0].date
      ).getTime();
      return mostRecentB - mostRecentA; // Newest first
    });

    return sortedGroups;
  };

  useEffect(() => {
    const fetchTransports = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/transport/event/${selectedEvent?.id}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${session?.accessToken || ""}`, // safer null check
            },
          }
        );
        if (!response.ok) throw new Error("Failed to fetch transports");
        const data = await response.json();
        console.log("Transport data received:", data);
        console.log("First transport ID:", data[0]?.id);
        setTransports(data); // API should return an array of transports

        // Sort transports by creation date (newest first) before grouping
        const sortedData = data.sort((a: TransportData, b: TransportData) => {
          const dateA = new Date(a.createdAt || a.date).getTime();
          const dateB = new Date(b.createdAt || b.date).getTime();
          return dateB - dateA; // Newest first
        });

        // Group transports by title
        const grouped = groupTransportsByTitle(sortedData);
        setGroupedTransports(grouped);
      } catch (err) {
        console.error("Error fetching transports:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTransports();
  }, []);

  const getTransportIcon = (mode: string) => {
    const iconClass = "w-5 h-5";
    switch (mode) {
      case "bus":
        return <Bus className={iconClass} />;
      case "cab":
        return <Car className={iconClass} />;
      case "train":
        return <Train className={iconClass} />;
      case "flight":
        return <Plane className={iconClass} />;
      default:
        return <Car className={iconClass} />;
    }
  };

  const getTransportColor = (mode: string) => {
    switch (mode) {
      case "bus":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "cab":
        return "bg-purple-100 text-purple-700 border-purple-200";
      case "train":
        return "bg-green-100 text-green-700 border-green-200";
      case "flight":
        return "bg-orange-100 text-orange-700 border-orange-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = (timeString: string) => {
    if (!timeString) return "";

    // If it looks like plain "HH:mm"
    if (/^\d{2}:\d{2}$/.test(timeString)) {
      return timeString;
    }

    // Otherwise, try parsing as Date
    const date = new Date(timeString);
    if (isNaN(date.getTime())) return timeString; // fallback if invalid

    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const filteredGroupedTransports = groupedTransports.filter((group) => {
    const title = group.title?.toLowerCase() || "";
    const matchesSearch = title.includes(searchTerm.toLowerCase());
    const matchesFilter =
      filterMode === "all" || group.transportModes.includes(filterMode);
    return matchesSearch && matchesFilter;
  });

  //-----------------------LOADING SCREEN ------------------------------------
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex items-center space-x-3">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="text-gray-600 font-medium">
            Loading transports...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen bg-gray-50 transition-all duration-300 ${
        !isMobile ? `ml-[var(--drawer-width)]` : "ml-0"
      }`}
    >
      {/* Header */}
      <div className=" bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-8">
            <div className="flex items-center gap-x-4">
              <button
                onClick={() => router.push("/transport/create")}
                className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2"
              >
                <span>New Transport</span>
                <ChevronRight className="w-4 h-4" />
              </button>
               <button
                onClick={() => router.push("/transport/grid")}
                className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2"
              >
                <span>Edit Bulk Transport</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Search and Filter */}
            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search transports..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <select
                  value={filterMode}
                  onChange={(e) => setFilterMode(e.target.value)}
                  className="appearance-none pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white min-w-[160px]"
                >
                  <option value="all">All Modes</option>
                  <option value="flight">Flight</option>
                  <option value="train">Train</option>
                  <option value="bus">Bus</option>
                  <option value="cab">Cab</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Stats */}

      <div className="mt-0.5 sm:mt-0.5 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-3 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Transport Groups
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {groupedTransports.length}
              </p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Bus className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Total Transports
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {transports.length}
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <MapPin className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Drafts</p>
              <p className="text-2xl font-bold text-gray-900">
                {transports.filter((t) => t.isDraft).length}
              </p>
            </div>
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Total Members
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {groupedTransports.reduce(
                  (total, group) => total + group.uniqueMembers.length,
                  0
                )}
              </p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {filteredGroupedTransports.length === 0 ? (
          <div className="text-center py-16">
            <div className="mx-auto h-24 w-24 text-gray-400 mb-4">
              <Bus className="w-full h-full" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No transports found
            </h3>
            <p className="text-gray-600">
              {searchTerm || filterMode !== "all"
                ? "Try adjusting your search or filter criteria"
                : "Get started by creating your first transport arrangement"}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredGroupedTransports.map((group) => (
              <div
                key={group.title}
                className={`bg-white rounded-xl border border-gray-200 hover:border-gray-300 transition-all duration-200 hover:shadow-lg ${
                  expandedCard === group.title ? "shadow-lg" : "shadow-sm"
                }`}
              >
                {/* Main Card Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between">
                    {/* Left Content */}
                    <div className="flex-1">
                      {/* Title and Status */}
                      <div className="flex items-center gap-3 mb-4">
                        <h3 className="text-xl font-semibold text-gray-900">
                          {group.title}
                        </h3>
                        <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                          {group.transports.length} transport
                          {group.transports.length > 1 ? "s" : ""}
                        </span>
                        {group.transports.some((t) => t.isDraft) && (
                          <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                            Has Drafts
                          </span>
                        )}
                      </div>

                      {/* Transport Details Row */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                        {/* Transport Modes */}
                        <div className="flex items-center space-x-3">
                          <div className="flex space-x-1">
                            {group.transportModes
                              .slice(0, 2)
                              .map((mode, index) => (
                                <div
                                  key={index}
                                  className={`p-2 rounded-lg border ${getTransportColor(
                                    mode
                                  )}`}
                                >
                                  {getTransportIcon(mode)}
                                </div>
                              ))}
                            {group.transportModes.length > 2 && (
                              <div className="p-2 rounded-lg border bg-gray-100 text-gray-600">
                                <span className="text-xs">
                                  +{group.transportModes.length - 2}
                                </span>
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">
                              Transport Modes
                            </p>
                            <p className="font-medium text-gray-900">
                              {group.transportModes.join(", ")}
                            </p>
                          </div>
                        </div>

                        {/* Date Range */}
                        <div className="flex items-center space-x-3">
                          <div className="p-3 rounded-lg bg-gray-100 text-gray-600">
                            <Calendar className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">Date Range</p>
                            <p className="font-medium text-gray-900">
                              {group.dateRange.earliest ===
                              group.dateRange.latest
                                ? formatDate(group.dateRange.earliest)
                                : `${formatDate(
                                    group.dateRange.earliest
                                  )} - ${formatDate(group.dateRange.latest)}`}
                            </p>
                          </div>
                        </div>

                        {/* Total Transports */}
                        <div className="flex items-center space-x-3">
                          <div className="p-3 rounded-lg bg-gray-100 text-gray-600">
                            <Bus className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">
                              Total Transports
                            </p>
                            <p className="font-medium text-gray-900">
                              {group.transports.length}
                            </p>
                          </div>
                        </div>

                        {/* Members */}
                        <div className="flex items-center space-x-3">
                          <div className="p-3 rounded-lg bg-gray-100 text-gray-600">
                            <Users className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">
                              Total Members
                            </p>
                            <div className="flex items-center space-x-2">
                              <p className="font-medium text-gray-900">
                                {group.uniqueMembers.length} people
                              </p>
                              <div className="flex -space-x-1">
                                {group.uniqueMembers
                                  .slice(0, 3)
                                  .map((member, index) => (
                                    <div
                                      key={member.id}
                                      className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs font-medium border-2 border-white"
                                      title={`${member.first_name} ${
                                        member.last_name || ""
                                      }`}
                                    >
                                      {member.first_name
                                        ?.charAt(0)
                                        .toUpperCase() || "?"}
                                    </div>
                                  ))}
                                {group.uniqueMembers.length > 3 && (
                                  <div className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 text-xs font-medium border-2 border-white">
                                    +{group.uniqueMembers.length - 3}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center space-x-2 ml-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedCard(
                            expandedCard === group.title ? null : group.title
                          );
                        }}
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                      >
                        <ChevronRight
                          className={`w-5 h-5 transition-transform duration-200 ${
                            expandedCard === group.title ? "rotate-90" : ""
                          }`}
                        />
                      </button>
                      <button
                        onClick={(e) => e.stopPropagation()}
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                      >
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {expandedCard === group.title && (
                    <div className="mt-6 pt-6 border-t border-gray-200 space-y-6">
                      {/* Individual Transports */}
                      <div>
                        <h4 className="text-sm font-medium text-gray-900 mb-4">
                          Individual Transports ({group.transports.length})
                        </h4>
                        <div className="space-y-4">
                          {group.transports.map((transport) => (
                            <div
                              key={transport.id}
                              className="p-4 bg-gray-50 rounded-lg border border-gray-200"
                            >
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <div className="flex items-center gap-3 mb-3">
                                    <div
                                      className={`p-2 rounded-lg border ${getTransportColor(
                                        transport.transportMode
                                      )}`}
                                    >
                                      {getTransportIcon(
                                        transport.transportMode
                                      )}
                                    </div>
                                    <div>
                                      <p className="font-medium text-gray-900">
                                        {transport.transportId || "No ID"}
                                      </p>
                                      <p className="text-sm text-gray-500 capitalize">
                                        {transport.transportMode}
                                      </p>
                                    </div>
                                    {transport.isDraft && (
                                      <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2 py-1 rounded-full">
                                        Draft
                                      </span>
                                    )}
                                  </div>

                                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                                    <div>
                                      <p className="text-gray-500">Date</p>
                                      <p className="font-medium">
                                        {formatDate(transport.date)}
                                      </p>
                                    </div>
                                    <div>
                                      <p className="text-gray-500">Route</p>
                                      <p className="font-medium">
                                        {transport.pickupPoint} →{" "}
                                        {transport.dropPoint}
                                      </p>
                                    </div>
                                    <div>
                                      <p className="text-gray-500">Members</p>
                                      <p className="font-medium">
                                        {transport.guests.length} people
                                      </p>
                                    </div>
                                  </div>

                                  {transport.notes && (
                                    <div className="mt-3">
                                      <p className="text-gray-500 text-sm">
                                        Notes
                                      </p>
                                      <p className="text-sm text-gray-700 mt-1">
                                        {transport.notes}
                                      </p>
                                    </div>
                                  )}
                                </div>

                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleCardClick(transport.id);
                                  }}
                                  className="ml-4 px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors duration-200"
                                >
                                  View Details
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* All Total Members */}
                      <div>
                        <h4 className="text-sm font-medium text-gray-900 mb-3">
                        Total Members ({group.uniqueMembers.length})
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                          {group.uniqueMembers.map((member) => (
                            <div
                              key={member.id}
                              className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg"
                            >
                              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-sm font-medium">
                                {member.first_name?.charAt(0).toUpperCase() ||
                                  "?"}
                              </div>
                              <div className="min-w-0">
                                <p className="text-sm font-medium text-gray-900 truncate">
                                  {member.first_name} {member.last_name || ""}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default withAuth(TransportList);