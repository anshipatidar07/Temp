"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
// ✅ 1. ADD TOOLTIP IMPORT
import { CircularProgress, Dialog, DialogActions, DialogTitle, Button, Tooltip } from "@mui/material";
// ✅ 2. ADD LOCK ICON
import { Lock } from "lucide-react";
import CustomSnackbar from "@/components/CustomSnackbar";
import { format } from "date-fns";

// ✅ 3. IMPORT SECURITY HOOK
import { useAccess } from "@/hooks/useAccess"; // Adjust path if needed

const labelClass = "block text-sm font-semibold text-gray-600";
const valueClass = "mt-1 text-base font-medium text-gray-800";

const ViewSubEvent = () => {
  const params = useParams();
  const id = params?.id as string;    
  const router = useRouter();
  const { data: session } = useSession();

  // ✅ 4. GET PERMISSION STATUS
  const { canWrite } = useAccess();
  const disabledTooltip = "You need 'Write' access to perform this action.";

  const [loading, setLoading] = useState(true);
  const [openDelete, setOpenDelete] = useState(false);

  const [data, setData] = useState<any>(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error",
  });

  useEffect(() => {
    const fetchData = async () => {
      if (!session?.accessToken) return;

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/single/${id}`,
        {
          headers: { Authorization: `Bearer ${session.accessToken}` },
        }
      );

      const json = await res.json();
      setData(json);
      setLoading(false);
    };

    fetchData();
  }, [id, session]);

  const handleDelete = async () => {
    // 🔒 EXTRA SAFETY GUARD
    if (!canWrite) return;
    
    setOpenDelete(false);

    await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/subEvent/single/delete/${id}`,
      {
        method: "DELETE",
        headers: { Authorization: `Bearer ${session?.accessToken}` },
      }
    );

    setSnackbar({ open: true, message: "Deleted successfully", severity: "success" });
    setTimeout(() => router.push("/subEvent/schedule"), 1000);
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <CircularProgress />
      </div>
    );
  }

  return (
    <div
      className="
        min-h-screen
        bg-gray-50
        p-3 sm:p-4 md:p-6 lg:p-8
        xl:pl-[calc(var(--drawer-width,0px)+1.5rem)]
        flex
        justify-start
        xl:justify-center
      "
    >
      <div className="w-full max-w-3xl bg-white rounded-xl shadow p-8 space-y-6">

        <h2 className="text-2xl font-bold">Sub-Event Details</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <p className={labelClass}>Name</p>
            <p className={valueClass}>{data.name}</p>
          </div>

          <div>
            <p className={labelClass}>Venue</p>
            <p className={valueClass}>{data.venue}</p>
          </div>

          <div>
            <p className={labelClass}>Date</p>
            <p className={valueClass}>
                {data.date ? format(new Date(data.date), "dd/MM/yyyy") : "-"}
            </p>
          </div>

          <div>
            <p className={labelClass}>Time</p>
            <p className={valueClass}>
            {data.time
                ? format(
                    new Date(`1970-01-01T${data.time}`),
                    "hh:mm aa"
                )
                : "-"}
            </p>    
          </div>

          <div>
            <p className={labelClass}>Dress Code</p>
            <p className={valueClass}>{data.dressCode || "-"}</p>
          </div>
        </div>

        <div>
          <p className={labelClass}>Notes</p>
          <p className="mt-1 text-gray-700">{data.notes || "-"}</p>
        </div>

        {/* ✅ 5. SECURED BUTTONS SECTION */}
        <div className="flex justify-end gap-4 pt-6 border-t">
          
          {/* DELETE BUTTON */}
          <Tooltip title={!canWrite ? disabledTooltip : "Delete Event"}>
            <span>
              <button
                disabled={!canWrite}
                onClick={() => setOpenDelete(true)}
                className={`px-6 py-3 rounded-lg text-white flex items-center gap-2
                  ${!canWrite 
                    ? "bg-gray-400 cursor-not-allowed" 
                    : "bg-red-500 hover:bg-red-600"
                  }`}
              >
                {!canWrite && <Lock size={16} />}
                Delete
              </button>
            </span>
          </Tooltip>

          {/* EDIT BUTTON */}
          <Tooltip title={!canWrite ? disabledTooltip : "Edit Event"}>
            <span>
              <button
                disabled={!canWrite}
                onClick={() => router.push(`/subEvent/edit/${id}`)}
                className={`px-6 py-3 rounded-lg text-white flex items-center gap-2
                  ${!canWrite 
                    ? "bg-gray-400 cursor-not-allowed" 
                    : "bg-pink-500 hover:bg-pink-600"
                  }`}
              >
                {!canWrite && <Lock size={16} />}
                Edit Sub Event
              </button>
            </span>
          </Tooltip>

        </div>
      </div>

      <Dialog open={openDelete} onClose={() => setOpenDelete(false)}>
        <DialogTitle>Delete this sub-event?</DialogTitle>
        <DialogActions>
          <Button onClick={() => setOpenDelete(false)}>Cancel</Button>
          <Button color="error" onClick={handleDelete}>Delete</Button>
        </DialogActions>
      </Dialog>

      <CustomSnackbar
        open={snackbar.open}
        message={snackbar.message}
        severity={snackbar.severity}
        onClose={() => setSnackbar(p => ({ ...p, open: false }))}
      />
    </div>
  );
};

export default ViewSubEvent;