"use client";

import React, { useState } from "react";
import { LocalizationProvider, TimePicker } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { format } from "date-fns";

const NewEventForm: React.FC = () => {
    const [eventName, setEventName] = useState("");
    const [venue, setVenue] = useState("");
    const [date, setDate] = useState("2024-08-12");
    const [time, setTime] = useState<Date | null>(new Date()); // store as Date
    const [dressCode, setDressCode] = useState("");
    const [notes, setNotes] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const formattedTime = time ? format(time, "hh:mm a") : "";
        console.log({
            eventName,
            venue,
            date,
            time: formattedTime,
            dressCode,
            notes,
        });
    };

    return (
        <LocalizationProvider dateAdapter={AdapterDateFns}>
            <div className="flex items-center justify-center min-h-screen bg-gray-50 pl-64">
                <div className="w-full max-w-2xl bg-white rounded-xl shadow-md p-6 relative">
                    {/* Header */}
                    <div className="flex justify-between items-center border-b pb-3 mb-4">
                        <h2 className="text-xl font-semibold text-gray-800">New Event</h2>
                        <button className="text-gray-500 hover:text-gray-700">✕</button>
                    </div>

                    {/* Form */}
                    <form className="space-y-4" onSubmit={handleSubmit}>
                        {/* Event Name & Venue */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-medium text-black">
                                    Event Name
                                </label>
                                <input
                                    type="text"
                                    placeholder="Reception"
                                    value={eventName}
                                    onChange={(e) => setEventName(e.target.value)}
                                    className="w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-gray-700
                           placeholder-gray-500 focus:outline-none focus:ring-2
                           focus:ring-pink-500 focus:bg-white"
                                />
                            </div>
                            <div>
                                <label className="text-sm font-medium text-black">Venue</label>
                                <input
                                    type="text"
                                    placeholder="The Grand Ballroom"
                                    value={venue}
                                    onChange={(e) => setVenue(e.target.value)}
                                    className="w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-gray-700
                           placeholder-gray-500 focus:outline-none focus:ring-2
                           focus:ring-pink-500 focus:bg-white"
                                />
                            </div>
                        </div>

                        {/* Date & Time */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-medium text-black">Date</label>
                                <input
                                    type="date"
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                    className="w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-gray-700
                           focus:outline-none focus:ring-2 focus:ring-pink-500
                           focus:bg-white cursor-pointer"
                                />
                            </div>
                            <div>
                                <label className="text-sm font-medium text-black">Time</label>
                                <TimePicker
                                    ampm
                                    value={time}
                                    onChange={(newValue) => setTime(newValue)}
                                    format="hh:mm aa"
                                    slotProps={{
                                        textField: {
                                            fullWidth: true,
                                            placeholder: "hh:mm aa",
                                            variant: "filled",
                                            InputProps: {
                                                disableUnderline: true,
                                                sx: {
                                                    backgroundColor: "#f5f5f5",
                                                    borderRadius: "6px",
                                                    mt: "4px",
                                                    height: "42px",
                                                    "& .MuiInputBase-input": {
                                                        padding: "0 12px",
                                                        height: "42px",
                                                        lineHeight: "42px",
                                                        boxSizing: "border-box",
                                                        fontSize: "0.875rem",
                                                        color: "#374151",  // ✅ Value text grey to match other inputs (text-gray-700)
                                                        textAlign: "center",
                                                    },
                                                    "& .MuiInputBase-input::placeholder": {
                                                        color: "#6b7280",  // ✅ Placeholder grey (gray-500)
                                                        opacity: 1,
                                                    },
                                                    "&:focus-within": {
                                                        backgroundColor: "white",
                                                        boxShadow: "0 0 0 2px #ec4899",
                                                    },
                                                },
                                            },
                                        },
                                        popper: {
                                            sx: {
                                                "& .MuiPaper-root": {
                                                    transform: "scale(0.8)",
                                                    transformOrigin: "top center",
                                                },
                                                "& .MuiClock-root": {
                                                    width: "220px",
                                                    height: "220px",
                                                },
                                                "& .MuiClockNumber-root": {
                                                    fontSize: "0.75rem",
                                                },
                                                "& .MuiClockPointer-root": {
                                                    width: "2px",
                                                },
                                            },
                                        },
                                    }}
                                />

                            </div>
                        </div>

                        {/* Dress Code */}
                        <div>
                            <label className="text-sm font-medium text-black">Dress Code</label>
                            <input
                                type="text"
                                placeholder="Formal"
                                value={dressCode}
                                onChange={(e) => setDressCode(e.target.value)}
                                className="w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-gray-700
                         placeholder-gray-500 focus:outline-none focus:ring-2
                         focus:ring-pink-500 focus:bg-white"
                            />
                        </div>

                        {/* Notes */}
                        <div>
                            <label className="text-sm font-medium text-black">
                                Notes for Event Manager
                            </label>
                            <textarea
                                placeholder="Add any special notes or requirements..."
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                className="w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-gray-700
                         placeholder-gray-500 focus:outline-none focus:ring-2
                         focus:ring-pink-500 focus:bg-white h-24 resize-none"
                            />
                        </div>

                        {/* Button */}
                        <button
                            type="submit"
                            className="w-full py-3 rounded-md text-white font-medium
                       bg-pink-500 hover:bg-pink-600 transition-colors duration-200"
                        >
                            Create Event
                        </button>
                    </form>
                </div>
            </div>
        </LocalizationProvider>
    );
};

export default NewEventForm;
