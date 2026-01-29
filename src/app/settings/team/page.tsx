"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/lib/store";
import { useSession } from "next-auth/react";
import { Guard } from "@/components/auth/Guard"; // 🔒 Protects the page
import { ChevronLeft, Trash2, Shield, Plus, Mail, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import CustomSnackbar from "@/components/CustomSnackbar";

const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}`;

interface TeamMember {
  id: string; // Permission ID
  email: string;
  name?: string;
  role: "READ" | "WRITE" | "FULL";
}

const TeamSettings = () => {
  const router = useRouter();
  const { data: session } = useSession();
  const { selectedEvent } = useSelector((state: RootState) => state.event);

  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  
  // New User Form State
  const [newEmail, setNewEmail] = useState("");
  const [newRole, setNewRole] = useState<"READ" | "WRITE" | "FULL">("READ");
  const [adding, setAdding] = useState(false);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error",
  });

  // 1. Fetch Team Members
  const fetchTeam = useCallback(async () => {
    if (!selectedEvent?.id || !session?.accessToken) return;
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE_URL}/api/eventPermission/event/${selectedEvent.id}`, {
        headers: { Authorization: `Bearer ${session.accessToken}` },
      });
      if (res.ok) {
        const data = await res.json();
        setMembers(data); 
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [selectedEvent?.id, session?.accessToken]);

  useEffect(() => {
    fetchTeam();
  }, [fetchTeam]);

  // 2. Add New Member
  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmail) return;

    try {
      setAdding(true);
      const res = await fetch(`${API_BASE_URL}/api/eventPermission/invite`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session?.accessToken}`,
        },
        body: JSON.stringify({
          eventId: selectedEvent?.id,
          email: newEmail,
          role: newRole,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to add user (User might not exist)");
      }

      setSnackbar({ open: true, message: "User invited successfully!", severity: "success" });
      setNewEmail("");
      fetchTeam(); // Refresh list
    } catch (err: any) {
      setSnackbar({ open: true, message: err.message, severity: "error" });
    } finally {
      setAdding(false);
    }
  };

  // 3. Remove Member
  const handleRemoveMember = async (permissionId: string) => {
    if (!confirm("Are you sure you want to remove this user from the event?")) return;

    try {
      // 🔥 IMPORTANT: Passing eventId in query so middleware validates it
      const res = await fetch(`${API_BASE_URL}/api/eventPermission/${permissionId}?eventId=${selectedEvent?.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${session?.accessToken}` },
      });

      if (res.ok) {
        setSnackbar({ open: true, message: "User removed.", severity: "success" });
        setMembers((prev) => prev.filter((m) => m.id !== permissionId));
      } else {
        throw new Error("Failed to remove");
      }
    } catch (err) {
      setSnackbar({ open: true, message: "Could not remove user.", severity: "error" });
    }
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case "FULL": return "bg-purple-100 text-purple-700 border-purple-200";
      case "WRITE": return "bg-blue-100 text-blue-700 border-blue-200";
      default: return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    // 🔒 Protect Page: Only FULL access users can see this page
    <Guard require="FULL" fallback={
      <div className="flex h-screen items-center justify-center text-gray-500">
        Access Denied. You need Admin permissions.
      </div>
    }>
      <div className="p-6 bg-gray-50 min-h-screen" style={{ marginLeft: "var(--drawer-width, 240px)" }}>
        <div className="max-w-4xl mx-auto">
          
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <button onClick={() => router.back()} className="p-2 hover:bg-white rounded-full transition-colors">
              <ChevronLeft className="w-6 h-6 text-gray-600" />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Manage Team</h1>
              <p className="text-gray-500 text-sm">Assign roles and manage access for your event.</p>
            </div>
          </div>

          {/* Add User Form */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-8 border border-gray-100">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Plus className="w-5 h-5 text-pink-500" /> Invite New Member
            </h2>
            <form onSubmit={handleAddMember} className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Mail className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  required
                  placeholder="Enter user email address"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none"
                />
              </div>
              <div className="w-full md:w-48">
                <select
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value as any)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 outline-none bg-white"
                >
                  <option value="READ">Read Only</option>
                  <option value="WRITE">Write Access</option>
                  <option value="FULL">Full Access</option>
                </select>
              </div>
              <button
                type="submit"
                disabled={adding}
                className="bg-pink-500 hover:bg-pink-600 text-white font-medium px-6 py-2.5 rounded-lg transition-colors disabled:opacity-70 disabled:cursor-not-allowed whitespace-nowrap"
              >
                {adding ? "Sending..." : "Send Invite"}
              </button>
            </form>
          </div>

          {/* Members List */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-500" /> Current Team ({members.length})
              </h2>
            </div>
            
            {loading ? (
              <div className="p-8 text-center text-gray-500">Loading team...</div>
            ) : members.length === 0 ? (
              <div className="p-8 text-center text-gray-500">No other members in this event yet.</div>
            ) : (
              <div className="divide-y divide-gray-100">
                {members.map((member) => (
                  <div key={member.id} className="p-5 flex items-center justify-between hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-gray-600 font-bold border border-gray-200">
                        {member.name ? member.name[0].toUpperCase() : member.email[0].toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{member.name || "User"}</p>
                        <p className="text-sm text-gray-500">{member.email}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-1 ${getRoleBadgeColor(member.role)}`}>
                        <Shield className="w-3 h-3" /> {member.role}
                      </span>
                      
                      <button
                        onClick={() => handleRemoveMember(member.id)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-all"
                        title="Remove User"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
        <CustomSnackbar
          open={snackbar.open}
          message={snackbar.message}
          severity={snackbar.severity}
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        />
      </div>
    </Guard>
  );
};

export default TeamSettings;