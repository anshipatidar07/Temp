// "use client";
// import React, { useState } from "react";
// import {
//   Search
// } from "lucide-react";

// interface GuestData {
//   familyHeadName: string;
//   firstName: string;
//   lastName: string;
//   gender: string;
//   side: string;
//   phoneNumber: string;
//   whatsappNumber: string;
//   isFamilyHead: string;
//   numberOfKids: number;
//   rsvpStatus: string;
//   guestCategory: string;
//   accommodationStatus: string;
// }

// interface Column<T> {
//   key: keyof T;
//   label: string;
//   render?: (value: any, row: T) => React.ReactNode;
// }

// interface DataTableProps<T> {
//   data: T[];
//   columns: Column<T>[];
//   currentPage: number;
//   totalPages: number;
//   rowsPerPage: number;
//   onPageChange: (page: number) => void;
//   onRowsPerPageChange: (rowsPerPage: number) => void;
// }

// function DataTable<T extends Record<string, any>>({
//   data,
//   columns,
//   currentPage,
//   totalPages,
//   rowsPerPage,
//   onPageChange,
//   onRowsPerPageChange,
// }: DataTableProps<T>) {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [sortConfig, setSortConfig] = useState<{ key: keyof T | null; direction: "asc" | "desc" }>({
//     key: null,
//     direction: "asc",
//   });

//   const filteredData = data.filter((row) =>
//     Object.values(row).some((value) =>
//       value?.toString().toLowerCase().includes(searchTerm.toLowerCase())
//     )
//   );

//   const sortedData = [...filteredData].sort((a, b) => {
//     if (!sortConfig.key) return 0;

//     const aValue = a[sortConfig.key];
//     const bValue = b[sortConfig.key];

//     if (sortConfig.direction === "asc") {
//       return aValue > bValue ? 1 : -1;
//     }
//     return aValue < bValue ? 1 : -1;
//   });

//   const paginatedData = sortedData.slice(
//     currentPage * rowsPerPage,
//     (currentPage + 1) * rowsPerPage
//   );

//   const handleSort = (key: keyof T) => {
//     setSortConfig({
//       key,
//       direction: sortConfig.key === key && sortConfig.direction === "asc" ? "desc" : "asc",
//     });
//   };

//   return (
//     <div className="bg-white shadow-sm rounded-lg">
//       {/* Search & Controls */}
//       <div className="p-4 border-b border-gray-200">
//         <div className="flex items-center justify-between mb-4">
//           <div className="relative flex-1 max-w-md">
//             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
//             <input
//               type="text"
//               placeholder="Search guests..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//             />
//           </div>
//           <div className="flex items-center gap-2 ml-4">
//             <span className="text-sm text-gray-600">Rows per page:</span>
//             <select
//               value={rowsPerPage}
//               onChange={(e) => onRowsPerPageChange(Number(e.target.value))}
//               className="border border-gray-300 rounded px-2 py-1 text-sm"
//             >
//               <option value={5}>5</option>
//               <option value={10}>10</option>
//               <option value={25}>25</option>
//               <option value={50}>50</option>
//             </select>
//           </div>
//         </div>
//         <div className="text-sm text-gray-600">
//           Showing {currentPage * rowsPerPage + 1} to {Math.min((currentPage + 1) * rowsPerPage, sortedData.length)} of {sortedData.length} entries
//         </div>
//       </div>

//       {/* Table */}
//       <div className="overflow-x-auto">
//         <table className="w-full">
//           <thead className="bg-gray-50 border-b border-gray-200">
//             <tr>
//               {columns.map((column) => (
//                 <th
//                   key={String(column.key)}
//                   className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
//                   onClick={() => handleSort(column.key)}
//                 >
//                   <div className="flex items-center gap-1">
//                     {column.label}
//                     {sortConfig.key === column.key && (
//                       <span className="text-blue-600">
//                         {sortConfig.direction === "asc" ? "↑" : "↓"}
//                       </span>
//                     )}
//                   </div>
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody className="bg-white divide-y divide-gray-200">
//             {paginatedData.map((row, index) => (
//               <tr key={index} className="hover:bg-gray-50">
//                 {columns.map((column) => (
//                   <td key={String(column.key)} className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
//                     {column.render ? column.render(row[column.key], row) : row[column.key] || "-"}
//                   </td>
//                 ))}
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Pagination */}
//       <div className="px-4 py-3 border-t border-gray-200 flex items-center justify-between">
//         <button
//           onClick={() => onPageChange(currentPage - 1)}
//           disabled={currentPage === 0}
//           className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//         >
//           Previous
//         </button>

//         <div className="flex items-center gap-2">
//           {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
//             let pageNum = i;
//             if (totalPages > 5 && currentPage > 2) {
//               pageNum = Math.max(0, Math.min(currentPage - 2 + i, totalPages - 1));
//             }
//             return (
//               <button
//                 key={pageNum}
//                 onClick={() => onPageChange(pageNum)}
//                 className={`px-3 py-1 text-sm rounded ${
//                   currentPage === pageNum ? "bg-blue-600 text-white" : "border border-gray-300 hover:bg-gray-50"
//                 }`}
//               >
//                 {pageNum + 1}
//               </button>
//             );
//           })}
//         </div>

//         <button
//           onClick={() => onPageChange(currentPage + 1)}
//           disabled={currentPage >= totalPages - 1}
//           className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//         >
//           Next
//         </button>
//       </div>
//     </div>
//   );
// }

// interface GuestListStepProps {
//   data: GuestData[] | null;
//   currentPage: number;
//   rowsPerPage: number;
//   onPageChange: (page: number) => void;
//   onRowsPerPageChange: (rowsPerPage: number) => void;
//   onReset: () => void;
// }

// const GuestListStep: React.FC<GuestListStepProps> = ({
//   data,
//   currentPage,
//   rowsPerPage,
//   onPageChange,
//   onRowsPerPageChange,
//   onReset
// }) => {
//   if (!data) return null;

//   const totalPages = Math.ceil(data.length / rowsPerPage);

//   const columns = [
//     { key: "familyHeadName", label: "Family Head" },
//     { key: "firstName", label: "First Name" },
//     { key: "lastName", label: "Last Name" },
//     {
//       key: "gender",
//       label: "Gender",
//       render: (value: string) => (
//         <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
//           value === "Male" ? "bg-blue-100 text-blue-800" :
//           value === "Female" ? "bg-pink-100 text-pink-800" :
//           "bg-gray-100 text-gray-800"
//         }`}>
//           {value || "-"}
//         </span>
//       )
//     },
//     { key: "side", label: "Side" },
//     { key: "phoneNumber", label: "Phone" },
//     { key: "whatsappNumber", label: "WhatsApp" },
//     { key: "isFamilyHead", label: "Family Head" },
//     { key: "numberOfKids", label: "Kids" },
//     { key: "rsvpStatus", label: "RSVP Status" },
//     { key: "guestCategory", label: "Category" },
//     { key: "accommodationStatus", label: "Accommodation" }
//   ];

//   return (
//     <div className="p-8">
//       <h2 className="text-2xl font-semibold mb-4">Guest List Review</h2>
//       <DataTable
//         data={data}
//         columns={columns}
//         currentPage={currentPage}
//         totalPages={totalPages}
//         rowsPerPage={rowsPerPage}
//         onPageChange={onPageChange}
//         onRowsPerPageChange={onRowsPerPageChange}
//       />
//     </div>
//   );
// };

// export default GuestListStep;

// "use client";
// import React, { useState } from "react";
// import {
//   Search
// } from "lucide-react";

// interface GuestData {
//   familyHeadName: string;
//   firstName: string;
//   lastName: string;
//   gender: string;
//   side: string;
//   phoneNumber: string;
//   whatsappNumber: string;
//   isFamilyHead: string;
//   numberOfKids: number;
//   rsvpStatus: string;
//   guestCategory: string;
//   accommodationStatus: string;
// }

// interface Column<T> {
//   key: keyof T;
//   label: string;
//   render?: (value: any, row: T) => React.ReactNode;
// }

// interface DataTableProps<T> {
//   data: T[];
//   columns: Column<T>[];
//   currentPage: number;
//   totalPages: number;
//   rowsPerPage: number;
//   onPageChange: (page: number) => void;
//   onRowsPerPageChange: (rowsPerPage: number) => void;
// }

// function DataTable<T extends Record<string, any>>({
//   data,
//   columns,
//   currentPage,
//   totalPages,
//   rowsPerPage,
//   onPageChange,
//   onRowsPerPageChange,
// }: DataTableProps<T>) {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [sortConfig, setSortConfig] = useState<{ key: keyof T | null; direction: "asc" | "desc" }>({
//     key: null,
//     direction: "asc",
//   });

//   const filteredData = data.filter((row) =>
//     Object.values(row).some((value) =>
//       value?.toString().toLowerCase().includes(searchTerm.toLowerCase())
//     )
//   );

//   const sortedData = [...filteredData].sort((a, b) => {
//     if (!sortConfig.key) return 0;

//     const aValue = a[sortConfig.key];
//     const bValue = b[sortConfig.key];

//     if (sortConfig.direction === "asc") {
//       return aValue > bValue ? 1 : -1;
//     }
//     return aValue < bValue ? 1 : -1;
//   });

//   const paginatedData = sortedData.slice(
//     currentPage * rowsPerPage,
//     (currentPage + 1) * rowsPerPage
//   );

//   const handleSort = (key: keyof T) => {
//     setSortConfig({
//       key,
//       direction: sortConfig.key === key && sortConfig.direction === "asc" ? "desc" : "asc",
//     });
//   };

//   return (
//     <div className="bg-white shadow-sm rounded-lg">
//       {/* Search & Controls */}
//       <div className="p-4 border-b border-gray-200">
//         <div className="flex items-center justify-between mb-4">
//           <div className="relative flex-1 max-w-md">
//             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
//             <input
//               type="text"
//               placeholder="Search guests..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//             />
//           </div>
//           <div className="flex items-center gap-2 ml-4">
//             <span className="text-sm text-gray-600">Rows per page:</span>
//             <select
//               value={rowsPerPage}
//               onChange={(e) => onRowsPerPageChange(Number(e.target.value))}
//               className="border border-gray-300 rounded px-2 py-1 text-sm"
//             >
//               <option value={5}>5</option>
//               <option value={10}>10</option>
//               <option value={25}>25</option>
//               <option value={50}>50</option>
//             </select>
//           </div>
//         </div>
//         <div className="text-sm text-gray-600">
//           Showing {currentPage * rowsPerPage + 1} to {Math.min((currentPage + 1) * rowsPerPage, sortedData.length)} of {sortedData.length} entries
//         </div>
//       </div>

//       {/* Table */}
//       <div className="overflow-x-auto">
//         <table className="w-full">
//           <thead className="bg-gray-50 border-b border-gray-200">
//             <tr>
//               {columns.map((column) => (
//                 <th
//                   key={String(column.key)}
//                   className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
//                   onClick={() => handleSort(column.key)}
//                 >
//                   <div className="flex items-center gap-1">
//                     {column.label}
//                     {sortConfig.key === column.key && (
//                       <span className="text-blue-600">
//                         {sortConfig.direction === "asc" ? "↑" : "↓"}
//                       </span>
//                     )}
//                   </div>
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody className="bg-white divide-y divide-gray-200">
//             {paginatedData.map((row, index) => (
//               <tr key={index} className="hover:bg-gray-50">
//                 {columns.map((column) => (
//                   <td key={String(column.key)} className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
//                     {column.render ? column.render(row[column.key], row) : row[column.key] || "-"}
//                   </td>
//                 ))}
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Pagination */}
//       <div className="px-4 py-3 border-t border-gray-200 flex items-center justify-between">
//         <button
//           onClick={() => onPageChange(currentPage - 1)}
//           disabled={currentPage === 0}
//           className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//         >
//           Previous
//         </button>

//         <div className="flex items-center gap-2">
//           {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
//             let pageNum = i;
//             if (totalPages > 5 && currentPage > 2) {
//               pageNum = Math.max(0, Math.min(currentPage - 2 + i, totalPages - 1));
//             }
//             return (
//               <button
//                 key={pageNum}
//                 onClick={() => onPageChange(pageNum)}
//                 className={`px-3 py-1 text-sm rounded ${
//                   currentPage === pageNum ? "bg-blue-600 text-white" : "border border-gray-300 hover:bg-gray-50"
//                 }`}
//               >
//                 {pageNum + 1}
//               </button>
//             );
//           })}
//         </div>

//         <button
//           onClick={() => onPageChange(currentPage + 1)}
//           disabled={currentPage >= totalPages - 1}
//           className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//         >
//           Next
//         </button>
//       </div>
//     </div>
//   );
// }

// interface GuestListStepProps {
//   data: GuestData[] | null;
//   currentPage: number;
//   rowsPerPage: number;
//   onPageChange: (page: number) => void;
//   onRowsPerPageChange: (rowsPerPage: number) => void;
//   onReset: () => void;
// }

// const GuestListStep: React.FC<GuestListStepProps> = ({
//   data,
//   currentPage,
//   rowsPerPage,
//   onPageChange,
//   onRowsPerPageChange,
//   onReset
// }) => {
//   if (!data) return null;

//   const totalPages = Math.ceil(data.length / rowsPerPage);

//   // FIX: Explicitly type the columns array to ensure type safety.
//   const columns: Column<GuestData>[] = [
//     { key: "familyHeadName", label: "Family Head" },
//     { key: "firstName", label: "First Name" },
//     { key: "lastName", label: "Last Name" },
//     {
//       key: "gender",
//       label: "Gender",
//       render: (value: string) => (
//         <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
//           value === "Male" ? "bg-blue-100 text-blue-800" :
//           value === "Female" ? "bg-pink-100 text-pink-800" :
//           "bg-gray-100 text-gray-800"
//         }`}>
//           {value || "-"}
//         </span>
//       )
//     },
//     { key: "side", label: "Side" },
//     { key: "phoneNumber", label: "Phone" },
//     { key: "whatsappNumber", label: "WhatsApp" },
//     { key: "isFamilyHead", label: "Family Head" },
//     { key: "numberOfKids", label: "Kids" },
//     { key: "rsvpStatus", label: "RSVP Status" },
//     { key: "guestCategory", label: "Category" },
//     { key: "accommodationStatus", label: "Accommodation" }
//   ];

//   return (
//     <div className="p-8">
//       <h2 className="text-2xl font-semibold mb-4">Guest List Review</h2>
//       <DataTable
//         data={data}
//         columns={columns}
//         currentPage={currentPage}
//         totalPages={totalPages}
//         rowsPerPage={rowsPerPage}
//         onPageChange={onPageChange}
//         onRowsPerPageChange={onRowsPerPageChange}
//       />
//     </div>
//   );
// };

// export default GuestListStep;

"use client";
import React, { useState } from "react";
import { Search } from "lucide-react";

interface GuestData {
  familyHeadName: string;
  firstName: string;
  lastName: string;
  gender: string;
  side: string;
  phoneNumber: string;
  whatsappNumber: string;
  isFamilyHead: string;
  numberOfKids: number;
  rsvpStatus: string;
  guestCategory: string;
  accommodationStatus: string;
}

interface Column<T, K extends keyof T = keyof T> {
  key: K;
  label: string;
  render?: (value: T[K], row: T) => React.ReactNode;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  currentPage: number;
  totalPages: number;
  rowsPerPage: number;
  onPageChange: (page: number) => void;
  onRowsPerPageChange: (rowsPerPage: number) => void;
}


function DataTable<T extends Record<string, unknown>>({
  data,
  columns,
  currentPage,
  totalPages,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
}: DataTableProps<T>) {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState<{ key: keyof T | null; direction: "asc" | "desc" }>({
    key: null,
    direction: "asc",
  });

  // Filter data
  const filteredData = data.filter((row) =>
    columns.some((column) => {
      const value = row[column.key];
      return value !== undefined && value !== null
        ? value.toString().toLowerCase().includes(searchTerm.toLowerCase())
        : false;
    })
  );

  // Sort data
  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortConfig.key) return 0;

    const aValue = a[sortConfig.key];
    const bValue = b[sortConfig.key];

    if (typeof aValue === "string" && typeof bValue === "string") {
      return sortConfig.direction === "asc"
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }

    if (typeof aValue === "number" && typeof bValue === "number") {
      return sortConfig.direction === "asc" ? aValue - bValue : bValue - aValue;
    }

    return 0;
  });

  // Pagination
  const paginatedData = sortedData.slice(currentPage * rowsPerPage, (currentPage + 1) * rowsPerPage);

  const handleSort = (key: keyof T) => {
    setSortConfig({
      key,
      direction: sortConfig.key === key && sortConfig.direction === "asc" ? "desc" : "asc",
    });
  };

  return (
    <div className="bg-white shadow-sm rounded-lg">
      {/* Search & Controls */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search guests..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center gap-2 ml-4">
            <span className="text-sm text-gray-600">Rows per page:</span>
            <select
              value={rowsPerPage}
              onChange={(e) => onRowsPerPageChange(Number(e.target.value))}
              className="border border-gray-300 rounded px-2 py-1 text-sm"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
          </div>
        </div>
        <div className="text-sm text-gray-600">
          Showing {currentPage * rowsPerPage + 1} to {Math.min((currentPage + 1) * rowsPerPage, sortedData.length)} of {sortedData.length} entries
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {columns.map((column) => (
                <th
                  key={String(column.key)}
                  className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort(column.key)}
                >
                  <div className="flex items-center gap-1">
                    {column.label}
                    {sortConfig.key === column.key && (
                      <span className="text-blue-600">
                        {sortConfig.direction === "asc" ? "↑" : "↓"}
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {paginatedData.map((row, index) => (
              <tr key={index} className="hover:bg-gray-50">
                {columns.map((column) => {
                  const cellValue = row[column.key]; 

                  return (
                    <td
                      key={String(column.key)}
                      className="px-4 py-3 whitespace-nowrap text-sm text-gray-900"
                    >
                      {column.render
                        ? column.render(cellValue, row)
                        : (cellValue != null ? String(cellValue) : "-")}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>

        </table>
      </div>

      {/* Pagination */}
      <div className="px-4 py-3 border-t border-gray-200 flex items-center justify-between">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 0}
          className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>

        <div className="flex items-center gap-2">
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            let pageNum = i;
            if (totalPages > 5 && currentPage > 2) {
              pageNum = Math.max(0, Math.min(currentPage - 2 + i, totalPages - 1));
            }
            return (
              <button
                key={pageNum}
                onClick={() => onPageChange(pageNum)}
                className={`px-3 py-1 text-sm rounded ${
                  currentPage === pageNum ? "bg-blue-600 text-white" : "border border-gray-300 hover:bg-gray-50"
                }`}
              >
                {pageNum + 1}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages - 1}
          className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
    </div>
  );
}

interface GuestListStepProps {
  data: Partial<GuestData>[] | null;
  currentPage: number;
  rowsPerPage: number;
  onPageChange: (page: number) => void;
  onRowsPerPageChange: (rows: number) => void;
  onReset: () => void;
}


const GuestListStep: React.FC<GuestListStepProps> = ({
  data,
  currentPage,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
  onReset
}) => {
  if (!data) return null;

  const totalPages = Math.ceil(data.length / rowsPerPage);
  const columns: Column<Partial<GuestData>>[] = [
  { key: "familyHeadName", label: "Family Head" },
  { key: "firstName", label: "First Name" },
  { key: "lastName", label: "Last Name" },
  {
    key: "gender",
    label: "Gender",
    render: (value) => (
      <span
        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
          value === "Male"
            ? "bg-blue-100 text-blue-800"
            : value === "Female"
            ? "bg-pink-100 text-pink-800"
            : "bg-gray-100 text-gray-800"
        }`}
      >
        {value ?? "-"}
      </span>
    ),
  },
  { key: "side", label: "Side" },
  { key: "phoneNumber", label: "Phone" },
  { key: "whatsappNumber", label: "WhatsApp" },
  { key: "isFamilyHead", label: "Family Head" },
  { key: "numberOfKids", label: "Kids" },
  { key: "rsvpStatus", label: "RSVP Status" },
  { key: "guestCategory", label: "Category" },
  { key: "accommodationStatus", label: "Accommodation" },
];

  // const columns: Column<GuestData>[] = [
  //   { key: "familyHeadName", label: "Family Head" },
  //   { key: "firstName", label: "First Name" },
  //   { key: "lastName", label: "Last Name" },
  //   {
  //     key: "gender",
  //     label: "Gender",
  //     render: (value) => (
  //       <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
  //         value === "Male" ? "bg-blue-100 text-blue-800" :
  //         value === "Female" ? "bg-pink-100 text-pink-800" :
  //         "bg-gray-100 text-gray-800"
  //       }`}>
  //         {value ?? "-"}
  //       </span>
  //     )
  //   },
  //   { key: "side", label: "Side" },
  //   { key: "phoneNumber", label: "Phone" },
  //   { key: "whatsappNumber", label: "WhatsApp" },
  //   { key: "isFamilyHead", label: "Family Head" },
  //   { key: "numberOfKids", label: "Kids" },
  //   { key: "rsvpStatus", label: "RSVP Status" },
  //   { key: "guestCategory", label: "Category" },
  //   { key: "accommodationStatus", label: "Accommodation" }
  // ];

  return (
    <div className="p-8">
      <h2 className="text-2xl font-semibold mb-4">Guest List Review</h2>
      <DataTable
        data={data}
        columns={columns}
        currentPage={currentPage}
        totalPages={totalPages}
        rowsPerPage={rowsPerPage}
        onPageChange={onPageChange}
        onRowsPerPageChange={onRowsPerPageChange}
      />
    </div>
  );
};

export default GuestListStep;
