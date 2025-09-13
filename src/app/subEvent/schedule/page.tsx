"use client";

import React from "react";
import { ArrowLeft, Utensils, Sun, Music } from "lucide-react";
import { useRouter } from "next/navigation";

const Schedule: React.FC = () => {
    const router = useRouter();
    
    const events = [
        {
            id: 1,
            title: "Welcome Dinner",
            date: "Friday, August 23rd",
            icon: <Utensils className="w-6 h-6 text-pink-500" />,
        },
        {
            id: 2,
            title: "Wedding Ceremony",
            date: "Saturday, August 24th",
            icon: <Sun className="w-6 h-6 text-pink-500" />,
        },
        {
            id: 3,
            title: "Reception",
            date: "Saturday, August 24th",
            icon: <Music className="w-6 h-6 text-pink-500" />,
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex justify-center items-start p-4 sm:p-6 md:p-8" style={{ paddingLeft: 'calc(var(--drawer-width, 0px) + 1rem)' }}>
            <div className="w-full max-w-4xl bg-white rounded-xl shadow p-6 sm:p-8">
                {/* Header */}
                <div className="flex items-center gap-2 mb-6">
                    <ArrowLeft className="w-6 h-6 text-gray-600" />
                    <h2 className="text-2xl font-semibold text-gray-800">Schedule</h2>
                </div>

                {/* Event List */}
                <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
                    {events.map((event) => (
                        <div
                            key={event.id}
                            className="flex items-center gap-4 p-5 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                        >
                            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-pink-100">
                                {event.icon}
                            </div>
                            <div>
                                <h3 className="text-base font-semibold text-gray-800">
                                    {event.title}
                                </h3>
                                <p className="text-sm text-gray-500">{event.date}</p>
                            </div>
                        </div>
                    ))}
                </div>
                
                {/* Add Event Button */}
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
        </div>
    );
};

export default Schedule;
