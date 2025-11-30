import React from "react";

export default function TransportGridSkeleton() {
  // Define the headers manually to match your actual columns
  const headers = [
    "Title",
    "Pickup Point",
    "Drop Point",
    "Pickup At",
    "Service Type",
    "Transport Mode",
    "Transport Id",
    "Notes",
    "Guests",
  ];

  // Create an array of 5 dummy rows for the skeleton
  const rows = Array.from({ length: 5 });

  return (
    <div className="w-full overflow-x-auto p-2">
      <table className="border-collapse border border-gray-400 w-full min-w-max">
        <thead>
          <tr>
            {headers.map((header, index) => (
              <th key={index} className="border p-2 bg-gray-100 text-left font-bold text-gray-700">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((_, rowIndex) => (
            <tr key={rowIndex}>
              {/* Title Column (Simulating a standard cell or merged cell look) */}
              <td className="border p-2 bg-gray-50 align-top">
                <div className="h-6 w-24 bg-gray-300 rounded animate-pulse" />
              </td>

              {/* Standard Input Columns */}
              <td className="border p-2">
                <div className="h-6 w-full min-w-[120px] bg-gray-200 rounded animate-pulse" />
              </td>
              <td className="border p-2">
                <div className="h-6 w-full min-w-[120px] bg-gray-200 rounded animate-pulse" />
              </td>

              {/* Date Column */}
              <td className="border p-2">
                <div className="h-6 w-32 bg-gray-200 rounded animate-pulse" />
              </td>

              {/* Service/Mode/Id/Notes Columns */}
              <td className="border p-2">
                <div className="h-6 w-20 bg-gray-200 rounded animate-pulse" />
              </td>
              <td className="border p-2">
                <div className="h-6 w-24 bg-gray-200 rounded animate-pulse" />
              </td>
              <td className="border p-2">
                <div className="h-6 w-16 bg-gray-200 rounded animate-pulse" />
              </td>
              <td className="border p-2">
                <div className="h-6 w-32 bg-gray-200 rounded animate-pulse" />
              </td>

              {/* Guests Column (Usually wider due to Autocomplete) */}
              <td className="border p-2">
                <div className="h-8 w-48 bg-gray-200 rounded animate-pulse" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}