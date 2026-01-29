// // src/app/transport/grid/TransportGrid.tsx

// "use client";
// import React, { useEffect, useState } from "react";
// import TransportGridSkeleton from "./../../../components/ui/skeletons/transport-grid-skeleton"
// import {
//   useReactTable,
//   getCoreRowModel,
//   flexRender,
//   Table,
//   Row,
//   CellContext,
// } from "@tanstack/react-table";
// import { format } from "date-fns";
// import Autocomplete from "@mui/material/Autocomplete";
// import TextField from "@mui/material/TextField";
// import { useNavbar } from "../../../contexts/NavbarContext";
// import { useSession } from "next-auth/react";
// import { useSelector } from "react-redux";
// import { RootState } from '../../../lib/store';

// export interface EventGuest {
//   id: string;
//   first_name: string;
//   last_name: string;
//   // other properties
// }

// export interface Transport {
//   id: string;
//   title: string;
//   pickupPoint: string;
//   dropPoint: string;
//   pickupAt: string;
//   serviceType: string;
//   transportMode: string;
//   transportId: string;
//   notes: string;
//   guests: EventGuest[];
//   // Add createdAt to your interface
//   createdAt?: string;
//   // other properties
// }

// // Define the type for the table metadata
// interface TransportTableMeta {
//   updateData: (rowIndex: number, columnId: string, value: string | EventGuest[]) => void;
//   updateGroupTitle: (oldTitle: string, newTitle: string) => void;
// }

// // The props are now directly typed in the function signature
// const DateCell = ({ getValue }: CellContext<Transport, string>) => {
//   const raw = getValue();
//   if (!raw) return null;

//   try {
//     const d = new Date(raw as string);
//     return <span>{format(d, "dd MMM yyyy, hh:mm a")}</span>;
//   } catch {
//     return <span>{String(raw)}</span>; // fallback
//   }
// };

// const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}`

// // The props are now directly typed in the function signature
// const EditableCell = ({ getValue, row, column, table }: CellContext<Transport, string>) => {
//   const initialValue = getValue();
//   const [value, setValue] = React.useState<string>(initialValue);
//   const [editing, setEditing] = React.useState(false);
//   const { meta } = table.options;

//   const saveValue = () => {
//     setEditing(false);
//     (meta as TransportTableMeta)?.updateData(row.index, column.id, value);
//   };

//   const cancelEdit = () => {
//     setValue(initialValue);
//     setEditing(false);
//   };

//   const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
//     if (e.key === "Enter") {
//       e.preventDefault();
//       saveValue();
//     } else if (e.key === "Escape") {
//       e.preventDefault();
//       cancelEdit();
//     }
//   };

//   return editing ? (
//     <input
//       value={value as string}
//       onChange={(e) => setValue(e.target.value)}
//       onBlur={saveValue}
//       onKeyDown={handleKeyDown}
//       autoFocus
//       className="border p-1 rounded w-full"
//     />
//   ) : (
//     <div
//       onClick={() => setEditing(true)}
//       className="cursor-pointer px-1 min-h-[24px]"
//     >
//       {String(value)}
//     </div>
//   );
// };

// const updateTransport = async (id: string, field: string, value: string | string[], selectedEventId: string | undefined, accessToken: string | undefined | null) => {
//   try {
//     const response = await fetch(`${API_BASE_URL}/api/transport/update/${id}`, {
//       method: "PUT",
//       headers: {
//         "Content-Type": "application/json",
//         "Authorization": `Bearer ${accessToken || ""}`,
//       },
//       body: JSON.stringify({ [field]: value }),
//     });

//     if (!response.ok) throw new Error("Failed to update transport");
//     return await response.json();
//   } catch (err) {
//     console.error("Update failed:", err);
//   }
// };

// interface EditableTitleCellProps {
//   row: Row<Transport>;
//   table: Table<Transport>;
//   rowSpan: number;
// }

// // Corrected line
// const EditableTitleCell = ({ row, table, rowSpan }: EditableTitleCellProps) => {
//   const [value, setValue] = React.useState(row.original.title);
//   const [editing, setEditing] = React.useState(false);
//   const { meta } = table.options;

//   const saveValue = () => {
//     setEditing(false);
//     const oldTitle = row.original.title;
//     (meta as TransportTableMeta)?.updateGroupTitle(oldTitle, value);
//   };

//   const cancelEdit = () => {
//     setValue(row.original.title);
//     setEditing(false);
//   };

//   const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
//     if (e.key === "Enter") {
//       e.preventDefault();
//       saveValue();
//     } else if (e.key === "Escape") {
//       e.preventDefault();
//       cancelEdit();
//     }
//   };

//   return editing ? (
//     <td rowSpan={rowSpan} className="border p-2 bg-gray-50 font-medium">
//       <input
//         value={value}
//         onChange={(e) => setValue(e.target.value)}
//         onBlur={saveValue}
//         onKeyDown={handleKeyDown}
//         autoFocus
//         className="border p-1 rounded w-full"
//       />
//     </td>
//   ) : (
//     <td
//       rowSpan={rowSpan}
//       className="border p-2 bg-gray-50 font-medium cursor-pointer"
//       onClick={() => setEditing(true)}
//     >
//       {value}
//     </td>
//   );
// };

// // The props are now directly typed in the function signature
// const GuestsCell = ({ row, table }: CellContext<Transport, EventGuest[]>) => {
//   const [allGuests, setAllGuests] = useState<EventGuest[]>([]);
//   const selectedEvent = useSelector(
//     (state: RootState) => state.event.selectedEvent
//   );
//   const { data: session } = useSession();

//   useEffect(() => {
//     const fetchGuests = async () => {
//       if (!selectedEvent?.id || !session?.accessToken) {
//         return;
//       }
//       try {
//         const res = await fetch(`${API_BASE_URL}/api/eventguest/event/${selectedEvent?.id}`,
//           {
//             method: "GET",
//             headers: {
//               "Content-Type": "application/json",
//               Authorization: `Bearer ${session?.accessToken || ""}`,
//             },
//           }
//         );

//         if (!res.ok) throw new Error("Failed to fetch guests");
//         const result: EventGuest[] | { guests: EventGuest[] } = await res.json();
//         setAllGuests(Array.isArray(result) ? result : result.guests || []);
//       } catch (err) {
//         console.error("Error fetching guests:", err);
//       }
//     };
//     fetchGuests();
//   }, [selectedEvent?.id, session?.accessToken]);

//   const selectedGuests: EventGuest[] = row.original.guests || [];

//   const handleChange = (_: React.SyntheticEvent, newValue: EventGuest[]) => {
//     (table.options.meta as TransportTableMeta)?.updateData(row.index, "guests", newValue);
//     updateTransport(row.original.id, "guests", newValue.map((g) => g.id), selectedEvent?.id, session?.accessToken);
//   };

//   return (
//     <Autocomplete
//       multiple
//       size="small"
//       options={allGuests}
//       value={selectedGuests}
//       onChange={handleChange}
//       getOptionLabel={(option: EventGuest) =>
//         `${option.first_name || ""} ${option.last_name || ""}`.trim()
//       }
//       renderInput={(params) => (
//         <TextField {...params} variant="outlined" placeholder="Select guests" />
//       )}
//       sx={{ minWidth: 200 }}
//     />
//   );
// };

// export default function TransportGrid() {
//   const [data, setData] = useState<Transport[]>([]);
//   const [loading, setLoading] = useState(true);
//   const { isMobile } = useNavbar();
//   const selectedEvent = useSelector(
//     (state: RootState) => state.event.selectedEvent
//   );
//   const { data: session } = useSession();

//   useEffect(() => {
//     const fetchTransports = async () => {
//       if (!selectedEvent?.id || !session?.accessToken) {
//         setLoading(false);
//         return;
//       }
//       try {
//         const response = await fetch(
//           `${API_BASE_URL}/api/transport/event/${selectedEvent?.id}`,
//           {
//             method: "GET",
//             headers: {
//               "Content-Type": "application/json",
//               Authorization: `Bearer ${session?.accessToken || ""}`,
//             },
//           }
//         );
//         if (!response.ok) throw new Error("Failed to fetch transports");
//         const result: Transport[] = await response.json();

//         const grouped = result.reduce((acc: { [key: string]: Transport[] }, item: Transport) => {
//           if (!acc[item.title]) acc[item.title] = [];
//           acc[item.title].push(item);
//           return acc;
//         }, {});

//         const sorted = Object.values(grouped)
//           .map((rows: Transport[]) =>
//             rows.sort(
//               (a, b) =>
//                 new Date(b.createdAt || b.pickupAt).getTime() -
//                 new Date(a.createdAt || a.pickupAt).getTime()
//             )
//           )
//           .flat();

//         setData(sorted);
//       } catch (err) {
//         console.error("Error fetching transports:", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchTransports();
//   }, [selectedEvent?.id, session?.accessToken]);

//   const columns = [
//     { accessorKey: "title", header: "Title" },
//     { accessorKey: "pickupPoint", header: "Pickup Point", cell: EditableCell },
//     { accessorKey: "dropPoint", header: "Drop Point", cell: EditableCell },
//     {
//       accessorKey: "pickupAt",
//       header: "Pickup At",
//       cell: DateCell,
//     },
//     { accessorKey: "serviceType", header: "Service Type", cell: EditableCell },
//     { accessorKey: "transportMode", header: "Transport Mode", cell: EditableCell },
//     { accessorKey: "transportId", header: "Transport Id", cell: EditableCell },
//     { accessorKey: "notes", header: "Notes", cell: EditableCell },
//     {
//       accessorKey: "guests",
//       header: "Guests",
//       cell: GuestsCell,
//     },
//   ];

//   const table = useReactTable<Transport>({
//     data,
//     columns,
//     getCoreRowModel: getCoreRowModel(),
//     meta: {
//       updateData: (rowIndex: number, columnId: string, value: string | EventGuest[]) => {
//         setData((old) =>
//           old.map((row, index) =>
//             index === rowIndex ? { ...old[rowIndex], [columnId]: value } : row
//           )
//         );
//         const row = data[rowIndex];
//         if (row?.id) {
//           let actualValueToSend: string | string[];

//           if (columnId === "guests") {
//             actualValueToSend = (value as EventGuest[]).map(guest => guest.id);
//           } else {
//             actualValueToSend = value as string;
//           }
//           updateTransport(row.id, columnId, actualValueToSend, selectedEvent?.id, session?.accessToken);
//         }
//       },
//       updateGroupTitle: (oldTitle: string, newTitle: string) => {
//         setData((old) =>
//           old.map((row) =>
//             row.title === oldTitle ? { ...row, title: newTitle } : row
//           )
//         );

//         const rowsToUpdate = data.filter((row) => row.title === oldTitle);
//         rowsToUpdate.forEach((row) => {
//           if (row?.id) {
//             updateTransport(row.id, "title", newTitle, selectedEvent?.id, session?.accessToken);
//           }
//         });
//       },
//     } as TransportTableMeta,
//   });

//   const mergedRowSpan: Record<number, number> = {};
//   data.forEach((row, idx) => {
//     if (idx === 0 || row.title !== data[idx - 1].title) {
//       let span = 1;
//       for (let j = idx + 1; j < data.length; j++) {
//         if (data[j].title === row.title) span++;
//         else break;
//       }
//       mergedRowSpan[idx] = span;
//     } else {
//       mergedRowSpan[idx] = 0;
//     }
//   });

//   if (loading) {
//     return <TransportGridSkeleton />;
//   }

//   return (
//     <>
//       {isMobile ? (
//         <div className="p-2 overflow-x-auto">
//           <table className="border-collapse border border-gray-400 w-full min-w-max">
//             <thead>
//               {table.getHeaderGroups().map((hg) => (
//                 <tr key={hg.id}>
//                   {hg.headers.map((header) => (
//                     <th key={header.id} className="border p-2 bg-gray-100">
//                       {flexRender(header.column.columnDef.header, header.getContext())}
//                     </th>
//                   ))}
//                 </tr>
//               ))}
//             </thead>
//             <tbody>
//               {table.getRowModel().rows.map((row) => {
//                 const rowIndex = row.index;
//                 return (
//                   <tr key={row.id}>
//                     {mergedRowSpan[rowIndex] > 0 && (
//                       <EditableTitleCell
//                         row={row}
//                         table={table}
//                         rowSpan={mergedRowSpan[rowIndex]}
//                       />
//                     )}
//                     {row.getVisibleCells().map((cell) => {
//                       if (cell.column.id === "title") return null;
//                       return (
//                         <td key={cell.id} className="border p-2">
//                           {flexRender(cell.column.columnDef.cell, cell.getContext())}
//                         </td>
//                       );
//                     })}
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//       ) : (
//         <div className="content-container">
//           <table className="border-collapse border border-gray-400 w-full">
//             <thead>
//               {table.getHeaderGroups().map((hg) => (
//                 <tr key={hg.id}>
//                   {hg.headers.map((header) => (
//                     <th key={header.id} className="border p-2 bg-gray-100">
//                       {flexRender(header.column.columnDef.header, header.getContext())}
//                     </th>
//                   ))}
//                 </tr>
//               ))}
//             </thead>
//             <tbody>
//               {table.getRowModel().rows.map((row) => {
//                 const rowIndex = row.index;
//                 return (
//                   <tr key={row.id}>
//                     {mergedRowSpan[rowIndex] > 0 && (
//                       <EditableTitleCell
//                         row={row}
//                         table={table}
//                         rowSpan={mergedRowSpan[rowIndex]}
//                       />
//                     )}
//                     {row.getVisibleCells().map((cell) => {
//                       if (cell.column.id === "title") return null;
//                       return (
//                         <td key={cell.id} className="border p-2">
//                           {flexRender(cell.column.columnDef.cell, cell.getContext())}
//                         </td>
//                       );
//                     })}
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </>
//   );
// }
// src/app/transport/grid/TransportGrid.tsx

// "use client";
// import React, { useEffect, useState } from "react";
// import TransportGridSkeleton from "./../../../components/ui/skeletons/transport-grid-skeleton"
// import {
//   useReactTable,
//   getCoreRowModel,
//   flexRender,
//   Table,
//   Row,
//   CellContext,
// } from "@tanstack/react-table";
// import { format } from "date-fns";
// import Autocomplete from "@mui/material/Autocomplete";
// import TextField from "@mui/material/TextField";
// import { useNavbar } from "../../../contexts/NavbarContext";
// import { useSession } from "next-auth/react";
// import { useSelector } from "react-redux";
// import { RootState } from '../../../lib/store';
// import { TimePicker } from "@mui/x-date-pickers/TimePicker";
// import { DatePicker } from "@mui/x-date-pickers/DatePicker";
//  import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
// import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
// import { renderTimeViewClock } from "@mui/x-date-pickers/timeViewRenderers";
// import { isValid } from "date-fns";

// export interface EventGuest {
//   id: string;
//   first_name: string;
//   last_name: string;
//   // other properties
// }

// // ✅ UPDATED: Interface to match new schema
// export interface Transport {
//   id: string;
//   title: string;
//   pickupPoint: string;
//   dropPoint: string;
  
//   // New Fields
//   date: string;       // ISO String
//   pickupTime: string; // "HH:mm"
//   dropTime: string;   // "HH:mm"
  
//   serviceType: string;
//   transportMode: string;
//   transportId: string;
//   notes: string;
//   guests: EventGuest[];
//   createdAt?: string;
// }

// // Define the type for the table metadata
// interface TransportTableMeta {
//   updateData: (rowIndex: number, columnId: string, value: string | EventGuest[]) => void;
//   updateGroupTitle: (oldTitle: string, newTitle: string) => void;
// }

// // ✅ UPDATED: DateCell to only show Date (time is now separate)
// const DateCell = ({ getValue }: CellContext<Transport, string>) => {
//   const raw = getValue();
//   if (!raw) return null;

//   try {
//     const d = new Date(raw as string);
//     // Changed format to show only date, as time is now in a separate column
//     return <span>{format(d, "dd MMM yyyy")}</span>;
//   } catch {
//     return <span>{String(raw)}</span>; // fallback
//   }
// };

// const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}`

// const EditableCell = ({ getValue, row, column, table }: CellContext<Transport, string>) => {
//   const initialValue = getValue();
//   // ✅ FIX: Use ?? "" to default to empty string if initialValue is null
//   const [value, setValue] = React.useState<string>(initialValue ?? "");
//   const [editing, setEditing] = React.useState(false);
//   const { meta } = table.options;

//   // ✅ FIX: specific useEffect to update local state when API data finishes loading
//   React.useEffect(() => {
//     setValue(initialValue ?? "");
//   }, [initialValue]);

//   const saveValue = () => {
//     setEditing(false);
//     (meta as TransportTableMeta)?.updateData(row.index, column.id, value);
//   };

//   const cancelEdit = () => {
//     setValue(initialValue ?? "");
//     setEditing(false);
//   };

//   const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
//     if (e.key === "Enter") {
//       e.preventDefault();
//       saveValue();
//     } else if (e.key === "Escape") {
//       e.preventDefault();
//       cancelEdit();
//     }
//   };

//   return editing ? (
//     <input
//       value={value} // ✅ This is now guaranteed to be a string
//       onChange={(e) => setValue(e.target.value)}
//       onBlur={saveValue}
//       onKeyDown={handleKeyDown}
//       autoFocus
//       className="border p-1 rounded w-full"
//     />
//   ) : (
//     <div
//       onClick={() => setEditing(true)}
//       className="cursor-pointer px-1 min-h-[24px]"
//     >
//       {/* ✅ Display empty string if null to prevent crashing */}
//       {String(value || "")} 
//     </div>
//   );
// };

// const updateTransport = async (id: string, field: string, value: string | string[], selectedEventId: string | undefined, accessToken: string | undefined | null) => {
//   try {
//     const response = await fetch(`${API_BASE_URL}/api/transport/update/${id}`, {
//       method: "PUT",
//       headers: {
//         "Content-Type": "application/json",
//         "Authorization": `Bearer ${accessToken || ""}`,
//       },
//       body: JSON.stringify({ [field]: value }),
//     });

//     if (!response.ok) throw new Error("Failed to update transport");
//     return await response.json();
//   } catch (err) {
//     console.error("Update failed:", err);
//   }
// };

// interface EditableTitleCellProps {
//   row: Row<Transport>;
//   table: Table<Transport>;
//   rowSpan: number;
// }

// const EditableTitleCell = ({ row, table, rowSpan }: EditableTitleCellProps) => {
//   const [value, setValue] = React.useState(row.original.title);
//   const [editing, setEditing] = React.useState(false);
//   const { meta } = table.options;

//   const saveValue = () => {
//     setEditing(false);
//     const oldTitle = row.original.title;
//     (meta as TransportTableMeta)?.updateGroupTitle(oldTitle, value);
//   };

//   const cancelEdit = () => {
//     setValue(row.original.title);
//     setEditing(false);
//   };

//   const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
//     if (e.key === "Enter") {
//       e.preventDefault();
//       saveValue();
//     } else if (e.key === "Escape") {
//       e.preventDefault();
//       cancelEdit();
//     }
//   };

//   return editing ? (
//     <td rowSpan={rowSpan} className="border p-2 bg-gray-50 font-medium">
//       <input
//         value={value}
//         onChange={(e) => setValue(e.target.value)}
//         onBlur={saveValue}
//         onKeyDown={handleKeyDown}
//         autoFocus
//         className="border p-1 rounded w-full"
//       />
//     </td>
//   ) : (
//     <td
//       rowSpan={rowSpan}
//       className="border p-2 bg-gray-50 font-medium cursor-pointer"
//       onClick={() => setEditing(true)}
//     >
//       {value}
//     </td>
//   );
// };

// const GuestsCell = ({ row, table }: CellContext<Transport, EventGuest[]>) => {
//   const [allGuests, setAllGuests] = useState<EventGuest[]>([]);
//   const selectedEvent = useSelector(
//     (state: RootState) => state.event.selectedEvent
//   );
//   const { data: session } = useSession();

//   useEffect(() => {
//     const fetchGuests = async () => {
//       if (!selectedEvent?.id || !session?.accessToken) {
//         return;
//       }
//       try {
//         const res = await fetch(`${API_BASE_URL}/api/eventguest/event/${selectedEvent?.id}`,
//           {
//             method: "GET",
//             headers: {
//               "Content-Type": "application/json",
//               Authorization: `Bearer ${session?.accessToken || ""}`,
//             },
//           }
//         );

//         if (!res.ok) throw new Error("Failed to fetch guests");
//         const result: EventGuest[] | { guests: EventGuest[] } = await res.json();
//         setAllGuests(Array.isArray(result) ? result : result.guests || []);
//       } catch (err) {
//         console.error("Error fetching guests:", err);
//       }
//     };
//     fetchGuests();
//   }, [selectedEvent?.id, session?.accessToken]);

//   const selectedGuests: EventGuest[] = row.original.guests || [];

//   const handleChange = (_: React.SyntheticEvent, newValue: EventGuest[]) => {
//     (table.options.meta as TransportTableMeta)?.updateData(row.index, "guests", newValue);
//     updateTransport(row.original.id, "guests", newValue.map((g) => g.id), selectedEvent?.id, session?.accessToken);
//   };

//   return (
//     <Autocomplete
//       multiple
//       size="small"
//       options={allGuests}
//       value={selectedGuests}
//       onChange={handleChange}
//       getOptionLabel={(option: EventGuest) =>
//         `${option.first_name || ""} ${option.last_name || ""}`.trim()
//       }
//       renderInput={(params) => (
//         <TextField {...params} variant="outlined" placeholder="Select guests" />
//       )}
//       sx={{ minWidth: 200 }}
//     />
//   );
// };

// const TimePickerCell = ({ getValue, row, column, table }: CellContext<Transport, string>) => {
//   // Ensure initialValue is never null/undefined
//   const initialValue = getValue() || ""; 
//   const [editing, setEditing] = React.useState(false);
//   const { meta } = table.options;

//   // ✅ ROBUST PARSER: Handles empty strings, nulls, and bad formats safely
//   const parseTime = (timeStr: string | null): Date | null => {
//     if (!timeStr || typeof timeStr !== 'string') return null;
    
//     const parts = timeStr.split(':');
//     // strict check: must have 2 parts (HH and mm)
//     if (parts.length !== 2) return null; 

//     const hours = Number(parts[0]);
//     const minutes = Number(parts[1]);

//     // strict check: parts must be valid numbers
//     if (isNaN(hours) || isNaN(minutes)) return null;

//     const d = new Date();
//     d.setHours(hours, minutes, 0, 0);
    
//     // Final check: is the resulting date valid?
//     return isValid(d) ? d : null;
//   };

//   const handleChange = (newValue: Date | null) => {
//     // Only save if newValue is a valid date
//     const timeString = (newValue && isValid(newValue)) ? format(newValue, "HH:mm") : "";
//     (meta as TransportTableMeta)?.updateData(row.index, column.id, timeString);
//     setEditing(false);
//   };

//   if (editing) {
//     return (
//       <div className="w-full min-w-[120px]">
//         <LocalizationProvider dateAdapter={AdapterDateFns}>
//           <TimePicker
//             value={parseTime(initialValue)}
//             onChange={handleChange}
//             // onClose={() => setEditing(false)}
          
//             slotProps={{
//               textField: {
//                 fullWidth: true,
//                 autoFocus: true,
//                 size: "small",
//                 onKeyDown: (e) => {
//                   if (e.key === 'Escape') setEditing(false);
//                 }
//               }
//             }}
//           />
//         </LocalizationProvider>
//       </div>
//     );
//   }

//   // ✅ SAFE VIEW RENDER
//   const dateObj = parseTime(initialValue);

//   return (
//     <div
//       onClick={() => setEditing(true)}
//       className="cursor-pointer px-1 min-h-[24px] hover:bg-gray-50 flex items-center"
//     >
//       {dateObj 
//         ? format(dateObj, "hh:mm a") // Safe to format now
//         : <span className="text-gray-300 text-sm">--:--</span>
//       }
//     </div>
//   );
// };

// const DatePickerCell = ({ getValue, row, column, table }: CellContext<Transport, string>) => {
//   const initialValue = getValue();
//   const [editing, setEditing] = React.useState(false);
//   const { meta } = table.options;

//   // Helper to safely parse ISO string to Date object
//   const parseDate = (dateStr: string | null): Date | null => {
//     if (!dateStr) return null;
//     const d = new Date(dateStr);
//     return isValid(d) ? d : null;
//   };

//   const handleChange = (newValue: Date | null) => {
//     // Only save if it's a valid date
//     if (newValue && isValid(newValue)) {
//       // Convert back to ISO string for the backend
//       (meta as TransportTableMeta)?.updateData(row.index, column.id, newValue.toISOString());
//     }
//     setEditing(false);
//   };

//   if (editing) {
//     return (
//       <div className="w-full min-w-[140px]">
//         <LocalizationProvider dateAdapter={AdapterDateFns}>
//           <DatePicker
//             value={parseDate(initialValue)}
//             onChange={handleChange}
//             slotProps={{
//               textField: {
//                 fullWidth: true,
//                 autoFocus: true,
//                 size: "small",
//                 // Close edit mode on Escape
//                 onKeyDown: (e) => {
//                   if (e.key === 'Escape') setEditing(false);
//                 }
//               }
//             }}
//             // Close edit mode when the calendar popover closes (optional, depends on UX preference)
//             onClose={() => setEditing(false)}
//           />
//         </LocalizationProvider>
//       </div>
//     );
//   }

//   // View Mode
//   const dateObj = parseDate(initialValue);

//   return (
//     <div
//       onClick={() => setEditing(true)}
//       className="cursor-pointer px-1 min-h-[24px] hover:bg-gray-50 flex items-center"
//     >
//       {dateObj 
//         ? format(dateObj, "dd MMM yyyy") 
//         : <span className="text-gray-300 text-sm">Select Date</span>
//       }
//     </div>
//   );
// };

// export default function TransportGrid() {
//   const [data, setData] = useState<Transport[]>([]);
//   const [loading, setLoading] = useState(true);
//   const { isMobile } = useNavbar();
//   const selectedEvent = useSelector(
//     (state: RootState) => state.event.selectedEvent
//   );
//   const { data: session } = useSession();

//   useEffect(() => {
//     const fetchTransports = async () => {
//       if (!selectedEvent?.id || !session?.accessToken) {
//         setLoading(false);
//         return;
//       }
//       try {
//         const response = await fetch(
//           `${API_BASE_URL}/api/transport/event/${selectedEvent?.id}`,
//           {
//             method: "GET",
//             headers: {
//               "Content-Type": "application/json",
//               Authorization: `Bearer ${session?.accessToken || ""}`,
//             },
//           }
//         );
//         if (!response.ok) throw new Error("Failed to fetch transports");
//         const result: Transport[] = await response.json();

//         const grouped = result.reduce((acc: { [key: string]: Transport[] }, item: Transport) => {
//           if (!acc[item.title]) acc[item.title] = [];
//           acc[item.title].push(item);
//           return acc;
//         }, {});

//         const sorted = Object.values(grouped)
//           .map((rows: Transport[]) =>
//             rows.sort(
//               (a, b) =>
//                 // ✅ UPDATED: Sort by createdAt or date instead of pickupAt
//                 new Date(b.createdAt || b.date).getTime() -
//                 new Date(a.createdAt || a.date).getTime()
//             )
//           )
//           .flat();

//         setData(sorted);
//       } catch (err) {
//         console.error("Error fetching transports:", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchTransports();
//   }, [selectedEvent?.id, session?.accessToken]);

//   // ✅ UPDATED: Columns definition
//   const columns = [
//     { accessorKey: "title", header: "Title" },
//     { accessorKey: "pickupPoint", header: "Pickup Point", cell: EditableCell },
//     { accessorKey: "dropPoint", header: "Drop Point", cell: EditableCell },
    
//     // --- Replaced pickupAt with Date and PickupTime ---
//     {
//       accessorKey: "date",
//       header: "Date",
//       cell: DatePickerCell, 
//     },
//     // ✅ UPDATED: Use TimePickerCell here
//     { 
//       accessorKey: "pickupTime", 
//       header: "Pickup Time", 
//       cell: TimePickerCell 
//     },
    
//     // ✅ UPDATED: Use TimePickerCell here
//     { 
//       accessorKey: "dropTime", 
//       header: "Drop Time", 
//       cell: TimePickerCell 
//     },
//     // --------------------------------------------------

//     { accessorKey: "serviceType", header: "Service Type", cell: EditableCell },
//     { accessorKey: "transportMode", header: "Transport Mode", cell: EditableCell },
//     { accessorKey: "transportId", header: "Transport Id", cell: EditableCell },
//     { accessorKey: "notes", header: "Notes", cell: EditableCell },
//     {
//       accessorKey: "guests",
//       header: "Guests",
//       cell: GuestsCell,
//     },
//   ];

//   const table = useReactTable<Transport>({
//     data,
//     columns,
//     getCoreRowModel: getCoreRowModel(),
//     meta: {
//       updateData: (rowIndex: number, columnId: string, value: string | EventGuest[]) => {
//         setData((old) =>
//           old.map((row, index) =>
//             index === rowIndex ? { ...old[rowIndex], [columnId]: value } : row
//           )
//         );
//         const row = data[rowIndex];
//         if (row?.id) {
//           let actualValueToSend: string | string[];

//           if (columnId === "guests") {
//             actualValueToSend = (value as EventGuest[]).map(guest => guest.id);
//           } else {
//             actualValueToSend = value as string;
//           }
//           // Note: If you edit 'date' via generic input, you might need to handle ISO string conversion here
//           // But since EditableCell treats it as string, standard ISO text input works for basic use.
//           updateTransport(row.id, columnId, actualValueToSend, selectedEvent?.id, session?.accessToken);
//         }
//       },
//       updateGroupTitle: (oldTitle: string, newTitle: string) => {
//         setData((old) =>
//           old.map((row) =>
//             row.title === oldTitle ? { ...row, title: newTitle } : row
//           )
//         );

//         const rowsToUpdate = data.filter((row) => row.title === oldTitle);
//         rowsToUpdate.forEach((row) => {
//           if (row?.id) {
//             updateTransport(row.id, "title", newTitle, selectedEvent?.id, session?.accessToken);
//           }
//         });
//       },
//     } as TransportTableMeta,
//   });

//   const mergedRowSpan: Record<number, number> = {};
//   data.forEach((row, idx) => {
//     if (idx === 0 || row.title !== data[idx - 1].title) {
//       let span = 1;
//       for (let j = idx + 1; j < data.length; j++) {
//         if (data[j].title === row.title) span++;
//         else break;
//       }
//       mergedRowSpan[idx] = span;
//     } else {
//       mergedRowSpan[idx] = 0;
//     }
//   });

//   if (loading) {
//     return <TransportGridSkeleton />;
//   }

//   return (
//     <>
//       {isMobile ? (
//         <div className="p-2 overflow-x-auto">
//           <table className="border-collapse border border-gray-400 w-full min-w-max">
//             <thead>
//               {table.getHeaderGroups().map((hg) => (
//                 <tr key={hg.id}>
//                   {hg.headers.map((header) => (
//                     <th key={header.id} className="border p-2 bg-gray-100">
//                       {flexRender(header.column.columnDef.header, header.getContext())}
//                     </th>
//                   ))}
//                 </tr>
//               ))}
//             </thead>
//             <tbody>
//               {table.getRowModel().rows.map((row) => {
//                 const rowIndex = row.index;
//                 return (
//                   <tr key={row.id}>
//                     {mergedRowSpan[rowIndex] > 0 && (
//                       <EditableTitleCell
//                         row={row}
//                         table={table}
//                         rowSpan={mergedRowSpan[rowIndex]}
//                       />
//                     )}
//                     {row.getVisibleCells().map((cell) => {
//                       if (cell.column.id === "title") return null;
//                       return (
//                         <td key={cell.id} className="border p-2">
//                           {flexRender(cell.column.columnDef.cell, cell.getContext())}
//                         </td>
//                       );
//                     })}
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//       ) : (
//         <div className="content-container">
//           <table className="border-collapse border border-gray-400 w-full">
//             <thead>
//               {table.getHeaderGroups().map((hg) => (
//                 <tr key={hg.id}>
//                   {hg.headers.map((header) => (
//                     <th key={header.id} className="border p-2 bg-gray-100">
//                       {flexRender(header.column.columnDef.header, header.getContext())}
//                     </th>
//                   ))}
//                 </tr>
//               ))}
//             </thead>
//             <tbody>
//               {table.getRowModel().rows.map((row) => {
//                 const rowIndex = row.index;
//                 return (
//                   <tr key={row.id}>
//                     {mergedRowSpan[rowIndex] > 0 && (
//                       <EditableTitleCell
//                         row={row}
//                         table={table}
//                         rowSpan={mergedRowSpan[rowIndex]}
//                       />
//                     )}
//                     {row.getVisibleCells().map((cell) => {
//                       if (cell.column.id === "title") return null;
//                       return (
//                         <td key={cell.id} className="border p-2">
//                           {flexRender(cell.column.columnDef.cell, cell.getContext())}
//                         </td>
//                       );
//                     })}
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </>
//   );
// }

"use client";
import React, { useEffect, useState } from "react";
import TransportGridSkeleton from "./../../../components/ui/skeletons/transport-grid-skeleton"
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  Table,
  Row,
  CellContext,
} from "@tanstack/react-table";
import { format } from "date-fns";
import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import { useNavbar } from "../../../contexts/NavbarContext";
import { useSession } from "next-auth/react";
import { useSelector } from "react-redux";
import { RootState } from '../../../lib/store';
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
 import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { renderTimeViewClock } from "@mui/x-date-pickers/timeViewRenderers";
import { isValid } from "date-fns";
// ✅ IMPORT SECURITY HOOK
import { useAccess } from "../../../hooks/useAccess";

export interface EventGuest {
  id: string;
  first_name: string;
  last_name: string;
  // other properties
}

export interface Transport {
  id: string;
  title: string;
  pickupPoint: string;
  dropPoint: string;
  date: string;       
  pickupTime: string; 
  dropTime: string;   
  serviceType: string;
  transportMode: string;
  transportId: string;
  notes: string;
  guests: EventGuest[];
  createdAt?: string;
}

// ✅ UPDATED META INTERFACE
interface TransportTableMeta {
  updateData: (rowIndex: number, columnId: string, value: string | EventGuest[]) => void;
  updateGroupTitle: (oldTitle: string, newTitle: string) => void;
  canWrite: boolean; // ✅ Added permission flag
}

const DateCell = ({ getValue }: CellContext<Transport, string>) => {
  const raw = getValue();
  if (!raw) return null;

  try {
    const d = new Date(raw as string);
    return <span>{format(d, "dd MMM yyyy")}</span>;
  } catch {
    return <span>{String(raw)}</span>; 
  }
};

const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}`

// ✅ SECURED EDITABLE CELL
const EditableCell = ({ getValue, row, column, table }: CellContext<Transport, string>) => {
  const initialValue = getValue();
  const [value, setValue] = React.useState<string>(initialValue ?? "");
  const [editing, setEditing] = React.useState(false);
  
  // Access permission from table meta
  const { meta } = table.options;
  const canWrite = (meta as TransportTableMeta)?.canWrite;

  React.useEffect(() => {
    setValue(initialValue ?? "");
  }, [initialValue]);

  const saveValue = () => {
    setEditing(false);
    (meta as TransportTableMeta)?.updateData(row.index, column.id, value);
  };

  const cancelEdit = () => {
    setValue(initialValue ?? "");
    setEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      saveValue();
    } else if (e.key === "Escape") {
      e.preventDefault();
      cancelEdit();
    }
  };

  return editing ? (
    <input
      value={value} 
      onChange={(e) => setValue(e.target.value)}
      onBlur={saveValue}
      onKeyDown={handleKeyDown}
      autoFocus
      className="border p-1 rounded w-full"
    />
  ) : (
    <div
      // ✅ Lock click if Read Only
      onClick={() => canWrite && setEditing(true)}
      className={`px-1 min-h-[24px] ${canWrite ? "cursor-pointer hover:bg-gray-50" : "cursor-default text-gray-700"}`}
    >
      {String(value || "")} 
    </div>
  );
};

const updateTransport = async (id: string, field: string, value: string | string[], selectedEventId: string | undefined, accessToken: string | undefined | null) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/transport/update/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${accessToken || ""}`,
      },
      body: JSON.stringify({ [field]: value }),
    });

    if (!response.ok) throw new Error("Failed to update transport");
    return await response.json();
  } catch (err) {
    console.error("Update failed:", err);
  }
};

interface EditableTitleCellProps {
  row: Row<Transport>;
  table: Table<Transport>;
  rowSpan: number;
}

// ✅ SECURED TITLE CELL
const EditableTitleCell = ({ row, table, rowSpan }: EditableTitleCellProps) => {
  const [value, setValue] = React.useState(row.original.title);
  const [editing, setEditing] = React.useState(false);
  
  const { meta } = table.options;
  const canWrite = (meta as TransportTableMeta)?.canWrite;

  const saveValue = () => {
    setEditing(false);
    const oldTitle = row.original.title;
    (meta as TransportTableMeta)?.updateGroupTitle(oldTitle, value);
  };

  const cancelEdit = () => {
    setValue(row.original.title);
    setEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      saveValue();
    } else if (e.key === "Escape") {
      e.preventDefault();
      cancelEdit();
    }
  };

  return editing ? (
    <td rowSpan={rowSpan} className="border p-2 bg-gray-50 font-medium">
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={saveValue}
        onKeyDown={handleKeyDown}
        autoFocus
        className="border p-1 rounded w-full"
      />
    </td>
  ) : (
    <td
      rowSpan={rowSpan}
      className={`border p-2 bg-gray-50 font-medium ${canWrite ? "cursor-pointer hover:bg-gray-100" : "cursor-default"}`}
      onClick={() => canWrite && setEditing(true)}
    >
      {value}
    </td>
  );
};

// ✅ SECURED GUESTS CELL
const GuestsCell = ({ row, table }: CellContext<Transport, EventGuest[]>) => {
  const [allGuests, setAllGuests] = useState<EventGuest[]>([]);
  const selectedEvent = useSelector(
    (state: RootState) => state.event.selectedEvent
  );
  const { data: session } = useSession();
  
  const canWrite = (table.options.meta as TransportTableMeta)?.canWrite;

  useEffect(() => {
    const fetchGuests = async () => {
      if (!selectedEvent?.id || !session?.accessToken) {
        return;
      }
      try {
        const res = await fetch(`${API_BASE_URL}/api/eventguest/event/${selectedEvent?.id}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${session?.accessToken || ""}`,
            },
          }
        );

        if (!res.ok) throw new Error("Failed to fetch guests");
        const result: EventGuest[] | { guests: EventGuest[] } = await res.json();
        setAllGuests(Array.isArray(result) ? result : result.guests || []);
      } catch (err) {
        console.error("Error fetching guests:", err);
      }
    };
    fetchGuests();
  }, [selectedEvent?.id, session?.accessToken]);

  const selectedGuests: EventGuest[] = row.original.guests || [];

  const handleChange = (_: React.SyntheticEvent, newValue: EventGuest[]) => {
    if (!canWrite) return;
    (table.options.meta as TransportTableMeta)?.updateData(row.index, "guests", newValue);
    updateTransport(row.original.id, "guests", newValue.map((g) => g.id), selectedEvent?.id, session?.accessToken);
  };

  return (
    <Autocomplete
      multiple
      size="small"
      readOnly={!canWrite} // ✅ READ ONLY MODE
      options={allGuests}
      value={selectedGuests}
      onChange={handleChange}
      getOptionLabel={(option: EventGuest) =>
        `${option.first_name || ""} ${option.last_name || ""}`.trim()
      }
      renderInput={(params) => (
        <TextField 
            {...params} 
            variant="outlined" 
            placeholder={canWrite ? "Select guests" : ""} 
            sx={{
                "& .MuiInputBase-root": {
                    backgroundColor: canWrite ? "transparent" : "#f9fafb",
                }
            }}
        />
      )}
      sx={{ minWidth: 200 }}
    />
  );
};

// ✅ SECURED TIME PICKER
const TimePickerCell = ({ getValue, row, column, table }: CellContext<Transport, string>) => {
  const initialValue = getValue() || ""; 
  const [editing, setEditing] = React.useState(false);
  
  const { meta } = table.options;
  const canWrite = (meta as TransportTableMeta)?.canWrite;

  const parseTime = (timeStr: string | null): Date | null => {
    if (!timeStr || typeof timeStr !== 'string') return null;
    
    const parts = timeStr.split(':');
    if (parts.length !== 2) return null; 

    const hours = Number(parts[0]);
    const minutes = Number(parts[1]);

    if (isNaN(hours) || isNaN(minutes)) return null;

    const d = new Date();
    d.setHours(hours, minutes, 0, 0);
    return isValid(d) ? d : null;
  };

  const handleChange = (newValue: Date | null) => {
    const timeString = (newValue && isValid(newValue)) ? format(newValue, "HH:mm") : "";
    (meta as TransportTableMeta)?.updateData(row.index, column.id, timeString);
    setEditing(false);
  };

  if (editing) {
    return (
      <div className="w-full min-w-[120px]">
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <TimePicker
            value={parseTime(initialValue)}
            onChange={handleChange}
            slotProps={{
              textField: {
                fullWidth: true,
                autoFocus: true,
                size: "small",
                onKeyDown: (e) => {
                  if (e.key === 'Escape') setEditing(false);
                }
              }
            }}
          />
        </LocalizationProvider>
      </div>
    );
  }

  const dateObj = parseTime(initialValue);

  return (
    <div
      // ✅ Lock click
      onClick={() => canWrite && setEditing(true)}
      className={`px-1 min-h-[24px] flex items-center ${canWrite ? "cursor-pointer hover:bg-gray-50" : "cursor-default text-gray-700"}`}
    >
      {dateObj 
        ? format(dateObj, "hh:mm a") 
        : <span className="text-gray-300 text-sm">--:--</span>
      }
    </div>
  );
};

// ✅ SECURED DATE PICKER
const DatePickerCell = ({ getValue, row, column, table }: CellContext<Transport, string>) => {
  const initialValue = getValue();
  const [editing, setEditing] = React.useState(false);
  
  const { meta } = table.options;
  const canWrite = (meta as TransportTableMeta)?.canWrite;

  const parseDate = (dateStr: string | null): Date | null => {
    if (!dateStr) return null;
    const d = new Date(dateStr);
    return isValid(d) ? d : null;
  };

  const handleChange = (newValue: Date | null) => {
    if (newValue && isValid(newValue)) {
      (meta as TransportTableMeta)?.updateData(row.index, column.id, newValue.toISOString());
    }
    setEditing(false);
  };

  if (editing) {
    return (
      <div className="w-full min-w-[140px]">
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <DatePicker
            value={parseDate(initialValue)}
            onChange={handleChange}
            slotProps={{
              textField: {
                fullWidth: true,
                autoFocus: true,
                size: "small",
                onKeyDown: (e) => {
                  if (e.key === 'Escape') setEditing(false);
                }
              }
            }}
            onClose={() => setEditing(false)}
          />
        </LocalizationProvider>
      </div>
    );
  }

  const dateObj = parseDate(initialValue);

  return (
    <div
      // ✅ Lock click
      onClick={() => canWrite && setEditing(true)}
      className={`px-1 min-h-[24px] flex items-center ${canWrite ? "cursor-pointer hover:bg-gray-50" : "cursor-default text-gray-700"}`}
    >
      {dateObj 
        ? format(dateObj, "dd MMM yyyy") 
        : <span className="text-gray-300 text-sm">Select Date</span>
      }
    </div>
  );
};

export default function TransportGrid() {
  // ✅ GET PERMISSION
  const { canWrite } = useAccess();

  const [data, setData] = useState<Transport[]>([]);
  const [loading, setLoading] = useState(true);
  const { isMobile } = useNavbar();
  const selectedEvent = useSelector(
    (state: RootState) => state.event.selectedEvent
  );
  const { data: session } = useSession();

  useEffect(() => {
    const fetchTransports = async () => {
      if (!selectedEvent?.id || !session?.accessToken) {
        setLoading(false);
        return;
      }
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/transport/event/${selectedEvent?.id}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${session?.accessToken || ""}`,
            },
          }
        );
        if (!response.ok) throw new Error("Failed to fetch transports");
        const result: Transport[] = await response.json();

        const grouped = result.reduce((acc: { [key: string]: Transport[] }, item: Transport) => {
          if (!acc[item.title]) acc[item.title] = [];
          acc[item.title].push(item);
          return acc;
        }, {});

        const sorted = Object.values(grouped)
          .map((rows: Transport[]) =>
            rows.sort(
              (a, b) =>
                new Date(b.createdAt || b.date).getTime() -
                new Date(a.createdAt || a.date).getTime()
            )
          )
          .flat();

        setData(sorted);
      } catch (err) {
        console.error("Error fetching transports:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTransports();
  }, [selectedEvent?.id, session?.accessToken]);

  const columns = [
    { accessorKey: "title", header: "Title" },
    { accessorKey: "pickupPoint", header: "Pickup Point", cell: EditableCell },
    { accessorKey: "dropPoint", header: "Drop Point", cell: EditableCell },
    
    {
      accessorKey: "date",
      header: "Date",
      cell: DatePickerCell, 
    },
    { 
      accessorKey: "pickupTime", 
      header: "Pickup Time", 
      cell: TimePickerCell 
    },
    { 
      accessorKey: "dropTime", 
      header: "Drop Time", 
      cell: TimePickerCell 
    },

    { accessorKey: "serviceType", header: "Service Type", cell: EditableCell },
    { accessorKey: "transportMode", header: "Transport Mode", cell: EditableCell },
    { accessorKey: "transportId", header: "Transport Id", cell: EditableCell },
    { accessorKey: "notes", header: "Notes", cell: EditableCell },
    {
      accessorKey: "guests",
      header: "Guests",
      cell: GuestsCell,
    },
  ];

  const table = useReactTable<Transport>({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    meta: {
      canWrite, // ✅ Pass permission to table meta
      updateData: (rowIndex: number, columnId: string, value: string | EventGuest[]) => {
        setData((old) =>
          old.map((row, index) =>
            index === rowIndex ? { ...old[rowIndex], [columnId]: value } : row
          )
        );
        const row = data[rowIndex];
        if (row?.id) {
          let actualValueToSend: string | string[];

          if (columnId === "guests") {
            actualValueToSend = (value as EventGuest[]).map(guest => guest.id);
          } else {
            actualValueToSend = value as string;
          }
          updateTransport(row.id, columnId, actualValueToSend, selectedEvent?.id, session?.accessToken);
        }
      },
      updateGroupTitle: (oldTitle: string, newTitle: string) => {
        setData((old) =>
          old.map((row) =>
            row.title === oldTitle ? { ...row, title: newTitle } : row
          )
        );

        const rowsToUpdate = data.filter((row) => row.title === oldTitle);
        rowsToUpdate.forEach((row) => {
          if (row?.id) {
            updateTransport(row.id, "title", newTitle, selectedEvent?.id, session?.accessToken);
          }
        });
      },
    } as TransportTableMeta,
  });

  const mergedRowSpan: Record<number, number> = {};
  data.forEach((row, idx) => {
    if (idx === 0 || row.title !== data[idx - 1].title) {
      let span = 1;
      for (let j = idx + 1; j < data.length; j++) {
        if (data[j].title === row.title) span++;
        else break;
      }
      mergedRowSpan[idx] = span;
    } else {
      mergedRowSpan[idx] = 0;
    }
  });

  if (loading) {
    return <TransportGridSkeleton />;
  }

  return (
    <>
      {isMobile ? (
        <div className="p-2 overflow-x-auto">
          <table className="border-collapse border border-gray-400 w-full min-w-max">
            <thead>
              {table.getHeaderGroups().map((hg) => (
                <tr key={hg.id}>
                  {hg.headers.map((header) => (
                    <th key={header.id} className="border p-2 bg-gray-100">
                      {flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.map((row) => {
                const rowIndex = row.index;
                return (
                  <tr key={row.id}>
                    {mergedRowSpan[rowIndex] > 0 && (
                      <EditableTitleCell
                        row={row}
                        table={table}
                        rowSpan={mergedRowSpan[rowIndex]}
                      />
                    )}
                    {row.getVisibleCells().map((cell) => {
                      if (cell.column.id === "title") return null;
                      return (
                        <td key={cell.id} className="border p-2">
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="content-container">
          <table className="border-collapse border border-gray-400 w-full">
            <thead>
              {table.getHeaderGroups().map((hg) => (
                <tr key={hg.id}>
                  {hg.headers.map((header) => (
                    <th key={header.id} className="border p-2 bg-gray-100">
                      {flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.map((row) => {
                const rowIndex = row.index;
                return (
                  <tr key={row.id}>
                    {mergedRowSpan[rowIndex] > 0 && (
                      <EditableTitleCell
                        row={row}
                        table={table}
                        rowSpan={mergedRowSpan[rowIndex]}
                      />
                    )}
                    {row.getVisibleCells().map((cell) => {
                      if (cell.column.id === "title") return null;
                      return (
                        <td key={cell.id} className="border p-2">
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}