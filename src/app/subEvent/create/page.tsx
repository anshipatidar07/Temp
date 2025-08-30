"use client";

import React, { useState } from "react";

const NewEventForm: React.FC = () => {
    const [eventName, setEventName] = useState("Reception");
    const [venue, setVenue] = useState("The Grand Ballroom");
    const [date, setDate] = useState("08/12/2024");
    const [time, setTime] = useState("7:00 PM");
    const [dressCode, setDressCode] = useState("Formal");
    const [notes, setNotes] = useState("");

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
            <div className="w-full max-w-lg bg-white rounded-xl shadow-md p-6 relative">
                {/* Header */}
                <div className="flex justify-between items-center border-b pb-3 mb-4">
                    <h2 className="text-xl font-semibold text-gray-800">New Event</h2>
                    <button className="text-gray-500 hover:text-gray-700">✕</button>
                </div>

                {/* Form */}
                <form className="space-y-4">
                    {/* Event Name & Venue */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm font-medium text-black">
                                Event Name
                            </label>
                            <input
                                type="text"
                                placeholder="Reception"
                                onChange={(e) => setEventName(e.target.value)}
                                className="w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-gray-600 focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-black">Venue</label>
                            <input
                                type="text"
                                placeholder="The Grand Ballroom"
                                onChange={(e) => setVenue(e.target.value)}
                                className="w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-gray-600 focus:outline-none"
                            />
                        </div>
                    </div>

                    {/* Date & Time */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm font-medium text-black">Date</label>
                            <input
                                type="text"
                                placeholder="08/12/2024"
                                onChange={(e) => setDate(e.target.value)}
                                className="w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-gray-600 focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-black">Time</label>
                            <input
                                type="text"
                                placeholder="7:00 PM"
                                onChange={(e) => setTime(e.target.value)}
                                className="w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-gray-600 focus:outline-none"
                            />
                        </div>
                    </div>

                    {/* Dress Code */}
                    <div>
                        <label className="text-sm font-medium text-black">
                            Dress Code
                        </label>
                        <input
                            type="text"
                            placeholder="Formal"
                            onChange={(e) => setDressCode(e.target.value)}
                            className="w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-gray-600 focus:outline-none"
                        />
                    </div>

                    {/* Notes */}
                    <div>
                        <label className="text-sm font-medium text-black">
                            Notes for Event Manager
                        </label>
                        <textarea

                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            className="w-full px-3 py-2 mt-1 rounded-md bg-gray-100 text-gray-600 focus:outline-none h-24"
                        />
                    </div>

                    {/* Button */}
                    <button
                        type="submit"
                        className="w-full py-3 rounded-md text-white font-medium bg-pink-500 hover:bg-pink-600"
                    >
                        Create Event
                    </button>
                </form>
            </div>
        </div>
    );
};

export default NewEventForm;
