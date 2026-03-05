"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useSelector } from "react-redux";
import { RootState } from "../../lib/store";
import { withAuth } from "../../components/withAuth";

// Security Hooks
import { useAccess } from "../../hooks/useAccess";

// MUI Icons
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import LockIcon from "@mui/icons-material/Lock"; // Added Lock Icon for visual cue

// MUI Components
import {
  Dialog,
  DialogTitle,
  DialogActions,
  Button,
  Snackbar,
  Alert,
  IconButton,
  Tooltip, // Ensure Tooltip is imported
  useTheme,
  useMediaQuery,
  Card,
  CardContent,
  Divider,
} from "@mui/material";

import { GuestListSkeleton } from "@/components/ui/skeletons/guest-list";
import CustomSnackbar from "@/components/CustomSnackbar";

/* ================= TYPES ================= */

interface BackendGuest {
  id: string;
  first_name: string;
  last_name: string;
  side: string;
  rsvpStatus: "Confirmed" | "Declined" | "Pending";
}

interface Guest {
  id: string;
  name: string;
  side: string;
  rsvpStatus: "Confirmed" | "Declined" | "Pending";
  attending: boolean;
}

const GuestPage = () => {
  const router = useRouter();
  const { data: session } = useSession();
  const { selectedEvent } = useSelector((state: RootState) => state.event);

  // PERMISSION CHECK
  // ✅ Use isFullAccess to guard the Delete All Guests action
  const { canWrite, isFullAccess } = useAccess();
  const disabledTooltip = "You need 'Write' access to perform this action.";
  const disabledTooltipFull = "You need 'Full' access to delete all guests for this event.";

  const theme = useTheme();
  const isMobileView = useMediaQuery(theme.breakpoints.down("md"));
  const isTabletView = useMediaQuery(theme.breakpoints.between("md", "lg"));

  /* ===== SSRM STATES ===== */
  const [guests, setGuests] = useState<Guest[]>([]);
  const [totalGuests, setTotalGuests] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const guestsPerPage = 10;

  const [searchQuery, setSearchQuery] = useState("");
  const [filterAttending, setFilterAttending] = useState<
    "Confirmed" | "Declined" | "Pending" | null
  >(null);
  const [filterSide, setFilterSide] = useState<"Bride" | "Groom" | null>(null);

  const [loading, setLoading] = useState(true);
  const [isAttendingOpen, setIsAttendingOpen] = useState(false);
  const [isSideOpen, setIsSideOpen] = useState(false);

  const [openConfirmDelete, setOpenConfirmDelete] = useState(false);
  const [guestToDeleteId, setGuestToDeleteId] = useState<string | null>(null);

  // ✅ New state to confirm "Delete All Guests"
  const [openConfirmDeleteAll, setOpenConfirmDeleteAll] = useState(false);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error",
  });

  const fetchGuests = useCallback(async (query=searchQuery) => {
    if (!selectedEvent?.id || !session?.accessToken) return;

    try {
      setLoading(true);
      const params = new URLSearchParams({
        eventId: selectedEvent.id,
        page: currentPage.toString(),
        limit: guestsPerPage.toString(),
        search: query.trim(),
      });

      if (filterAttending) params.append("rsvpStatus", filterAttending);
      if (filterSide) params.append("side", filterSide);

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/event/ssrm?${params}`,
        {
          headers: {
            Authorization: `Bearer ${session.accessToken}`,
            "Cache-Control": "no-cache",
          },
        }
      );

      if (!res.ok) throw new Error("Failed to fetch guests");

      const data = await res.json();
      setGuests(
        data.rows.map((g: BackendGuest) => ({
          id: g.id,
          name: `${g.first_name} ${g.last_name}`,
          side: g.side,
          rsvpStatus: g.rsvpStatus,
          attending: g.rsvpStatus === "Confirmed",
        }))
      );
      setTotalGuests(data.totalCount);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [
    selectedEvent?.id,
    session?.accessToken,
    currentPage,
    filterAttending,
    filterSide,
  ]);

  useEffect(() => {
    fetchGuests(searchQuery);
  }, [fetchGuests]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery !== "") setCurrentPage(1);
      fetchGuests(searchQuery);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const updateGuestStatus = async (
    guestId: string,
    newStatus: "Confirmed" | "Declined" | "Pending"
  ) => {
    if (!canWrite || !selectedEvent?.id) return; // Logic Guard

    const prev = [...guests];
    setGuests((g) =>
      g.map((x) =>
        x.id === guestId ? { ...x, rsvpStatus: newStatus, attending: newStatus === "Confirmed" } : x
      )
    );

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/update/${guestId}?eventId=${selectedEvent?.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session?.accessToken}`,
        },
        body: JSON.stringify({ 
        rsvpStatus: newStatus,
        eventId: selectedEvent.id 
      }),
      });
      if (!res.ok) throw new Error();
    } catch {
      setGuests(prev);
      setSnackbar({ open: true, message: "Failed to update RSVP", severity: "error" });
    }
  };
  const UserID = session?.user?.adminId; 
  const deleteGuest = async () => {
  console.log("Current Token:", session?.accessToken);
  if (!guestToDeleteId) return;
  if (!canWrite) {
    setSnackbar({ open: true, message: "You don't have permission to delete this guest", severity: "error" });
    setOpenConfirmDelete(false);
    return;
  }

  setOpenConfirmDelete(false);
  
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/delete/${guestToDeleteId}?eventId=${selectedEvent?.id}&userId=${UserID}`,
      {
        method: "DELETE",
        headers: { Authorization: `Bearer ${session?.accessToken}` },
      }
    );

    if (!res.ok) {
      // Try to extract error message from response
      let errMsg = "Delete failed";
      try {
        const data = await res.json();
        errMsg = data?.error || data?.message || errMsg;
      } catch (e) { /* ignore parse error */ }
      throw new Error(errMsg);
    }

    // Success: refresh list and show centered snackbar
    await fetchGuests();
    setSnackbar({ open: true, message: "Guest deleted", severity: "success" });
  } catch (err: any) {
    console.error("Delete guest error:", err);
    setSnackbar({ open: true, message: err?.message || "Delete failed", severity: "error" });
  }
};

  // ✅ New: Delete All Guests for current event (requires FULL access)
  const deleteAllGuests = async () => {
    if (!isFullAccess) return;
    if (!selectedEvent?.id || !session?.accessToken) return;

    setOpenConfirmDeleteAll(false);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/eventguest/delete-by-event?eventId=${selectedEvent.id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${session?.accessToken}` },
        }
      );

      if (!res.ok) {
        const text = await res.text().catch(() => null);
        throw new Error(text || "Delete all guests failed");
      }

      // refresh
      await fetchGuests();
      setSnackbar({ open: true, message: "All guests deleted", severity: "success" });
    } catch (err) {
      console.error(err);
      setSnackbar({ open: true, message: "Delete all guests failed", severity: "error" });
    }
  };

  /* ================= UI HELPERS ================= */

  const totalPages = Math.ceil(totalGuests / guestsPerPage);

  const renderPagination = () =>
    totalPages > 1 && (
      <div className="flex justify-center items-center py-4 border-t mt-4 gap-4">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
          className="px-3 py-1 border rounded-md disabled:opacity-50"
        >
          Prev
        </button>
        <span className="text-sm text-gray-600">
          Page {currentPage} of {totalPages}
        </span>
        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((p) => p + 1)}
          className="px-3 py-1 border rounded-md disabled:opacity-50"
        >
          Next
        </button>
      </div>
    );

  const renderDialogs = () => (
    <>
      <Dialog open={openConfirmDelete} onClose={() => setOpenConfirmDelete(false)}>
        <DialogTitle>Delete this guest?</DialogTitle>
        <DialogActions>
          <Button onClick={() => setOpenConfirmDelete(false)}>Cancel</Button>
          <Button color="error" onClick={deleteGuest}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* ✅ Confirmation dialog for deleting all guests */}
      <Dialog open={openConfirmDeleteAll} onClose={() => setOpenConfirmDeleteAll(false)}>
        <DialogTitle>Delete all guests for this event?</DialogTitle>
        <DialogActions>
          <Button onClick={() => setOpenConfirmDeleteAll(false)}>Cancel</Button>
          <Button color="error" onClick={deleteAllGuests}>
            Delete All
          </Button>
        </DialogActions>
      </Dialog>

      <CustomSnackbar
        open={snackbar.open}
        message={snackbar.message}
        severity={snackbar.severity as "success"|"error"|"info"|"warning"}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      />
        {/* <Alert severity={snackbar.severity}>{snackbar.message}</Alert> */}
      
    </>
  );

  const getRSVPClass = (status: string) => {
    switch (status) {
      case "Confirmed":
        return "bg-green-50 text-green-700 border-green-200";
      case "Declined":
        return "bg-red-50 text-red-700 border-red-200";
      default:
        return "bg-yellow-50 text-yellow-700 border-yellow-200";
    }
  };

  if (loading && guests.length === 0) return <GuestListSkeleton />;

  /* ================= RENDER LOGIC ================= */

  // Helper to render the Action Buttons (Add/Bulk/DeleteAll)
  // Helper to render the Action Buttons (Add/Bulk/DeleteAll)
const renderHeaderButtons = () => {
  const btnBase = "inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md text-sm font-medium shadow-sm transition-colors";
  const fullWidthClass = isMobileView ? "w-full" : "min-w-[140px]";

  return (
    <div className={`flex ${isMobileView ? "flex-col w-full space-y-2" : "flex-row items-center gap-3"}`}>
      {/* ADD GUEST */}
      <Tooltip title={!canWrite ? disabledTooltip : "Add a new guest"}>
        <span className={fullWidthClass}>
          <button
            disabled={!canWrite}
            className={`${btnBase} ${fullWidthClass} ${!canWrite ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-pink-500 hover:bg-pink-600 text-white"}`}
            onClick={() => router.push("/guest/single")}
          >
            {!canWrite ? <LockIcon sx={{ fontSize: 16 }} /> : <AddIcon sx={{ fontSize: 18 }} />}
            Add Guest
          </button>
        </span>
      </Tooltip>

      {/* BULK UPLOAD */}
      <Tooltip title={!canWrite ? disabledTooltip : "Upload multiple guests"}>
        <span className={fullWidthClass}>
          <button
            disabled={!canWrite}
            className={`${btnBase} ${fullWidthClass} ${!canWrite ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-pink-500 hover:bg-pink-600 text-white"}`}
            onClick={() => router.push("/guest/bulk-upload")}
          >
            {!canWrite ? <LockIcon sx={{ fontSize: 16 }} /> : <AddIcon sx={{ fontSize: 18 }} />}
            Bulk Upload
          </button>
        </span>
      </Tooltip>

      {/* DELETE ALL (fills like others, red when enabled) */}
      <Tooltip title={!isFullAccess ? disabledTooltipFull : "Delete all guests for this event"}>
        <span className={fullWidthClass}>
          <button
            disabled={!isFullAccess}
            onClick={() => setOpenConfirmDeleteAll(true)}
            className={`${btnBase} ${fullWidthClass} ${!isFullAccess ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-red-600 hover:bg-red-700 text-white"}`}
          >
            {!isFullAccess ? <LockIcon sx={{ fontSize: 16 }} /> : <DeleteIcon sx={{ fontSize: 18 }} />}
            Delete All
          </button>
        </span>
      </Tooltip>
    </div>
  );
};

  // --- MOBILE VIEW ---
  if (isMobileView) {
    return (
      <div className="pb-20 p-4 bg-[#F4F6F8] min-h-screen">
        <div className="flex flex-col gap-4 mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Guests</h1>
          {renderHeaderButtons()}
        </div>

        <div className="bg-white p-4 rounded-lg shadow mb-6 flex flex-col gap-3">
          {/* Search & Filters */}
          <div className="flex items-center gap-2 bg-[#F4F6F8] rounded-md px-3 py-2">
            <SearchIcon sx={{ fontSize: 18 }} />
            <input className="w-full bg-transparent outline-none text-sm" placeholder="Search guests..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          </div>
          <div className="flex gap-2">
            <select className="w-1/2 p-2 border rounded text-sm" value={filterAttending || ""} onChange={(e) => setFilterAttending(e.target.value as any || null)}>
              <option value="">All RSVP</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Pending">Pending</option>
              <option value="Declined">Declined</option>
            </select>
           {selectedEvent?.isWedding && (
<select
  className="w-1/2 p-2 border rounded text-sm"
  value={filterSide || ""}
  onChange={(e) => setFilterSide(e.target.value as any || null)}
>
  <option value="">All Sides</option>
  <option value="Bride">Bride</option>
  <option value="Groom">Groom</option>
</select>
)}
          </div>
        </div>

        <div className="space-y-4">
          {guests.map((guest) => (
            <Card key={guest.id} className="shadow-sm">
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-bold text-lg">{guest.name}</h3>
                    <span className="text-xs font-semibold uppercase text-gray-500 bg-gray-100 px-2 py-0.5 rounded">{guest.side}</span>
                  </div>
                  <div className="flex gap-1">
                    <IconButton size="small" onClick={() => router.push(`/guest/single?id=${guest.id}&view=true`)}><VisibilityIcon fontSize="small" /></IconButton>

                    {/* EDIT BUTTON (Disabled View) */}
                    <Tooltip title={!canWrite ? disabledTooltip : "Edit"}>
                      <span>
                        <IconButton 
                          size="small" 
                          disabled={!canWrite}
                          onClick={() => router.push(`/guest/single?id=${guest.id}`)}
                        >
                          <EditIcon fontSize="small" />
                        </IconButton>
                      </span>
                    </Tooltip>

                    {/* DELETE BUTTON (Disabled View) */}
                    <Tooltip title={!canWrite ? disabledTooltip : "Delete"}>
                      <span>
                        <IconButton 
                          size="small" 
                          disabled={!canWrite} 
                          color={canWrite ? "default" : "default"} // Don't show red if disabled
                          onClick={() => { setGuestToDeleteId(guest.id); setOpenConfirmDelete(true); }}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </span>
                    </Tooltip>

                  </div>
                </div>
                <Divider className="my-2" />
                <div className="flex justify-between items-center mt-3">
                  <span className="text-sm text-gray-600">RSVP:</span>
                  <Tooltip title={!canWrite ? disabledTooltip : ""}>
                    <span>
                      <select 
                        disabled={!canWrite}
                        value={guest.rsvpStatus} 
                        onChange={(e) => updateGuestStatus(guest.id, e.target.value as any)} 
                        className={`text-sm rounded px-2 py-1 font-medium border ${getRSVPClass(guest.rsvpStatus)} ${!canWrite ? 'opacity-60 cursor-not-allowed' : ''}`}
                      >
                        <option value="Confirmed">Confirmed</option>
                        <option value="Pending">Pending</option>
                        <option value="Declined">Declined</option>
                      </select>
                    </span>
                  </Tooltip>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        {renderPagination()}
        {renderDialogs()}
      </div>
    );
  }

  // --- TABLET & DESKTOP VIEW ---
  return (
    <div 
      className="min-h-screen bg-[#F4F6F8] transition-all duration-300"
      style={{ 
        marginLeft: isMobileView ? 0 : "var(--drawer-width, 240px)",
        padding: isMobileView ? "16px" : "32px",
      }}
    >
      <div className="max-w-7xl mx-auto flex flex-col h-full">
        <div className="flex justify-between items-center mb-8">
          <h1 className={`${isTabletView ? "text-2xl" : "text-4xl"} font-bold`}>Guests</h1>
          {renderHeaderButtons()}
        </div>

        {/* Filters */}
        <div className="p-4 bg-white rounded-lg flex items-center gap-4 mb-8 shadow">
           {/* ... Search ... */}
          <div className="flex items-center gap-2 flex-1 bg-[#F4F6F8] rounded-md px-3 py-2">
            <SearchIcon sx={{ fontSize: 18 }} />
            <input className="w-full bg-transparent outline-none" placeholder="Search guests" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          </div>
           {/* ... Dropdowns ... */}
          <div className="relative">
            <button className="inline-flex items-center gap-2 border rounded-md px-4 py-2 bg-white" onClick={() => setIsAttendingOpen(!isAttendingOpen)}>
              {filterAttending || "RSVP"} <ExpandMoreIcon sx={{ fontSize: 16 }} />
            </button>
            {isAttendingOpen && (
              <div className="absolute right-0 mt-2 bg-white border rounded-md shadow-md w-32 z-10">
                {["Confirmed", "Pending", "Declined"].map((status) => (
                  <button key={status} className="block w-full text-left px-4 py-2 hover:bg-gray-50" onClick={() => { setFilterAttending(status as any); setIsAttendingOpen(false); }}>{status}</button>
                ))}
                <button className="block w-full px-4 py-2 hover:bg-gray-50 text-left border-t" onClick={() => { setFilterAttending(null); setIsAttendingOpen(false); }}>All</button>
              </div>
            )}
          </div>
         {selectedEvent?.isWedding && (
  <div className="relative">
    <button className="inline-flex items-center gap-2 border rounded-md px-4 py-2 bg-white" onClick={() => setIsSideOpen(!isSideOpen)}>
      {filterSide || "Side"} <ExpandMoreIcon sx={{ fontSize: 16 }} />
    </button>
            {isSideOpen && (
              <div className="absolute right-0 mt-2 bg-white border rounded-md shadow-md w-32 z-10">
                {["Bride", "Groom"].map((side) => (
                  <button key={side} className="block w-full text-left px-4 py-2 hover:bg-gray-50" onClick={() => { setFilterSide(side as any); setIsSideOpen(false); }}>{side}</button>
                ))}
                <button className="block w-full px-4 py-2 hover:bg-gray-50 text-left border-t" onClick={() => { setFilterSide(null); setIsSideOpen(false); }}>All</button>
              </div>
            )}
          </div>
         )}
        </div>
         
        {/* Guest Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
         <div className="flex bg-gray-50 py-4 px-6 border-b font-bold text-gray-700">
  <span style={{ flex: 1.5 }}>Name</span>

  {selectedEvent?.isWedding && (
    <span style={{ flex: 1 }}>Side</span>
  )}

  <span style={{ flex: 0.7 }}>RSVP</span>
  <span style={{ flex: 0.6, textAlign: "right" }}>Actions</span>
</div>
          <div className="divide-y">
            {guests.length === 0 ? (
              <div className="p-12 text-center text-gray-500">No guests found.</div>
            ) : (
              guests.map((guest) => (
                <div key={guest.id} className="flex items-center py-4 px-6 hover:bg-gray-50 transition">
                  
                  <span style={{ flex: 1.5 }} className="font-medium">{guest.name}</span>
                
                  {selectedEvent?.isWedding && <span style={{ flex: 1 }} className="text-gray-500">{guest.side}</span> }
                  <div style={{ flex: 0.7 }}>
                     {/* DISABLED RSVP SELECT */}
                    <Tooltip title={!canWrite ? disabledTooltip : ""}>
                      <span>
                        <select 
                          disabled={!canWrite}
                          value={guest.rsvpStatus} 
                          onChange={(e) => updateGuestStatus(guest.id, e.target.value as any)} 
                          className={`text-sm rounded-md px-3 py-1.5 border font-medium ${getRSVPClass(guest.rsvpStatus)} ${!canWrite ? 'opacity-60 cursor-not-allowed' : ''}`}
                        >
                          <option value="Confirmed">Confirmed</option>
                          <option value="Pending">Pending</option>
                          <option value="Declined">Declined</option>
                        </select>
                      </span>
                    </Tooltip>
                  </div>
                  <div style={{ flex: 0.6 }} className="flex justify-end gap-2">
                    <IconButton size="small" onClick={() => router.push(`/guest/single?id=${guest.id}&view=true`)}><VisibilityIcon /></IconButton>
                    
                    {/* EDIT BUTTON (Desktop) */}
                    <Tooltip title={!canWrite ? disabledTooltip : "Edit"}>
                      <span>
                        <IconButton 
                          size="small" 
                          disabled={!canWrite}
                          onClick={() => router.push(`/guest/single?id=${guest.id}`)}
                        >
                          <EditIcon />
                        </IconButton>
                      </span>
                    </Tooltip>

                    {/* DELETE BUTTON (Desktop) */}
                    <Tooltip title={!canWrite ? disabledTooltip : "Delete"}>
                      <span>
                        <IconButton 
                          size="small" 
                          disabled={!canWrite}
                          onClick={() => { setGuestToDeleteId(guest.id); setOpenConfirmDelete(true); }}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </span>
                    </Tooltip>
                  </div>
                </div>
              ))
            )}
          </div>
          {renderPagination()}
        </div>
      </div>
      {renderDialogs()}
    </div>
  );
};

export default withAuth(GuestPage);