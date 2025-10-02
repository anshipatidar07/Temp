"use client";

import React, { useState, useEffect } from "react";
import { ArrowLeft, Utensils, Sun, Music } from "lucide-react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Snackbar, Alert, CircularProgress } from '@mui/material';
import { format } from "date-fns";
import { useSelector } from 'react-redux';
import { RootState } from '../../src/lib/store'

// Your existing component code
interface SubEvent {
    id: string;
    name: string;
    date: string;
    time: string;
    dressCode?: string;
    notes?: string;
    eventId: string;
}

const ScheduleEvents: React.FC = () => {
    const router = useRouter();
    const { data: session, status } = useSession();

    const [subEvents, setSubEvents] = useState<SubEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({ open: false, message: '', severity: 'success' });
    const { selectedEvent } = useSelector((state: RootState) => state.event);

    useEffect(() => {
        const fetchSubEvents = async () => {
            if (status === 'loading') return;
            console.log('hi');
            const eventId = selectedEvent?.id
            console.log("event id is: ",eventId);
            const token = session?.accessToken;

            if (!eventId || !token) {
                setSnackbar({ open: true, message: 'Event ID or authentication token not found. Please log in again.', severity: 'error' });
                setLoading(false);
                return;
            }

            try {
                const response = await fetch(`http://localhost:5000/api/subEvent/${eventId}`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`,
                    },
                });

                if (!response.ok) {
                    const errorData = await response.json().catch(() => ({}));
                    throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
                }

                const result = await response.json();
                setSubEvents(result);
            } catch (e: unknown) {
                let errorMessage = 'Failed to fetch sub-events.';
                if (e instanceof Error) {
                    errorMessage = e.message;
                } else if (typeof e === 'string') {
                    errorMessage = e;
                }
                console.error('Error fetching sub-events:', e);
                setSnackbar({ open: true, message: errorMessage, severity: 'error' });
            } finally {
                setLoading(false);
            }
        };

        fetchSubEvents();
    }, [session, status, selectedEvent]);

    const getIconForEvent = (eventName: string) => {
        switch (eventName.toLowerCase()) {
            case "welcome dinner":
            case "dinner":
                return <Utensils className="w-6 h-6 text-pink-500" />;
            case "wedding ceremony":
            case "ceremony":
                return <Sun className="w-6 h-6 text-pink-500" />;
            case "reception":
                return <Music className="w-6 h-6 text-pink-500" />;
            default:
                return <span className="text-pink-500">✨</span>;
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex justify-center items-center">
                <CircularProgress />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 flex justify-center items-start p-4 sm:p-6 md:p-8" style={{ paddingLeft: 'calc(var(--drawer-width, 0px) + 1rem)' }}>
            <div className="w-full max-w-4xl bg-white rounded-xl shadow p-6 sm:p-8">
                <div className="flex items-center gap-2 mb-6">
                    <ArrowLeft className="w-6 h-6 text-gray-600" />
                    <h2 className="text-2xl font-semibold text-gray-800">Schedule</h2>
                </div>
                <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
                    {subEvents.length > 0 ? (
                        subEvents.map((event) => (
                            <div
                                key={event.id}
                                className="flex items-center gap-4 p-5 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                                onClick={() => router.push(`/subEvent/${event.id}`)}
                            >
                                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-pink-100">
                                    {getIconForEvent(event.name)}
                                </div>
                                <div>
                                    <h3 className="text-base font-semibold text-gray-800">
                                        {event.name}
                                    </h3>
                                    <p className="text-sm text-gray-500">
                                        {format(new Date(event.date), "EEEE, MMMM do")} at {event.time} - {event.dressCode}
                                    </p>
                                    {event.notes && (
                                        <p className="text-xs text-gray-400 mt-1">Notes: {event.notes}</p>
                                    )}
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-600 text-center">No sub-events scheduled yet.</p>
                    )}
                </div>
                
                <div className="flex justify-end mt-6">
                    <button
                        onClick={() => router.push('/subEvent/create')}
                        className="flex items-center gap-2 bg-pink-200 hover:bg-pink-300 transition rounded-full px-5 py-2 text-gray-900 font-medium cursor-pointer"
                    >
                        <span className="text-xl">+</span>
                        <span>Add Event</span>
                    </button>
                </div>
            </div>
            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert
                    onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
                    severity={snackbar.severity}
                    variant="filled"
                    sx={{ width: '100%' }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </div>
    );
};

export default ScheduleEvents;