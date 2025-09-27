//  "use client";
// import React, { useEffect, useState } from "react";
// import {
//   useReactTable,
//   getCoreRowModel,
//   flexRender,
// } from "@tanstack/react-table";
// import { format } from "date-fns";
// import Autocomplete from "@mui/material/Autocomplete";
// import TextField from "@mui/material/TextField";
// import { useNavbar } from "../../../contexts/NavbarContext";
// import { Transport, EventGuest, ServiceType } from "@/types/interfaces"; // Import your interfaces here
// import { useSession } from "next-auth/react"; // Import useSession
// import { useSelector } from "react-redux";
// import { RootState } from '../../../lib/store'; // Import RootState


// const DateCell = ({ getValue }) => {
//   const raw = getValue();
//   if (!raw) return null;

//   try {
//     const d = new Date(raw);
//     return <span>{format(d, "dd MMM yyyy, hh:mm a")}</span>;
//   } catch {
//     return <span>{raw}</span>; // fallback
//   }
// };

// const API_BASE_URL = "http://localhost:5000"; // 🔹 change this to your actual API
// const EVENT_ID = "439b828d-cf3d-4b13-a19f-015fe3fbbb68"; // 🔹 replace with dynamic event id

// const EditableCell = ({ getValue, row, column, table }) => {
//   const initialValue = getValue();
//   const [value, setValue] = React.useState(initialValue);
//   const [editing, setEditing] = React.useState(false);

//   const saveValue = () => {
//     setEditing(false);
//     table.options.meta?.updateData(row.index, column.id, value);
//   };

//   const cancelEdit = () => {
//     setValue(initialValue);
//     setEditing(false);
//   };

//   const handleKeyDown = (e) => {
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
//       value={value}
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
//       {value}
//     </div>
//   );
// };

// const updateTransport = async (id, field, value) => {
//   const selectedEvent = useSelector(
//       (state: RootState) => state.event.selectedEvent
//     );
//     const { data: session } = useSession(); // Get session data

//   try {
//     const response = await fetch(`${API_BASE_URL}/api/transport/update/${selectedEvent?.id}`, {
//       method: "PUT",
//       headers: {
//         "Content-Type": "application/json",
//          Authorization: `Bearer ${session?.accessToken || ""}`, // safer null check
//       },
//       body: JSON.stringify({ [field]: value }),
//     });

//     if (!response.ok) throw new Error("Failed to update transport");
//     return await response.json();
//   } catch (err) {
//     console.error("Update failed:", err);
//   }
// };

// const EditableTitleCell = ({ row, table, rowSpan }) => {
//   const [value, setValue] = React.useState(row.original.title);
//   const [editing, setEditing] = React.useState(false);

//   const saveValue = () => {
//     setEditing(false);
//     const oldTitle = row.original.title;
//     table.options.meta?.updateGroupTitle(oldTitle, value);
//   };

//   const cancelEdit = () => {
//     setValue(row.original.title);
//     setEditing(false);
//   };

//   const handleKeyDown = (e) => {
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

// // Guests Cell with MUI Autocomplete (multi-select)
// const GuestsCell = ({ row, table }) => {
//   const [allGuests, setAllGuests] = useState<EventGuest[]>([]);

//   useEffect(() => {
//   const selectedEvent = useSelector(
//       (state: RootState) => state.event.selectedEvent
//     );
//     const { data: session } = useSession(); // Get session data

//   const fetchGuests = async () => {
//     try {
//       const res = await fetch(`${API_BASE_URL}/api/eventguest/event/${selectedEvent?.id}`,
//         {
//             method: "GET",
//             headers: {
//               "Content-Type": "application/json",
//               Authorization: `Bearer ${session?.accessToken || ""}`, // safer null check
//             },
//           }
//       );
      
//       if (!res.ok) throw new Error("Failed to fetch guests");
//       const result = await res.json();

//       // Ensure result is an array
//       setAllGuests(Array.isArray(result) ? result : result.guests || []);
//     } catch (err) {
//       console.error("Error fetching guests:", err);
//     }
//   };
//   fetchGuests();
//   // console.log("Is the navbar open?", drawerOpen);
// }, [ ]); 

//   const selectedGuests :EventGuest[] = row.original.guests || [];

//   const handleChange = (_: any, newValue: any[]) => {
//     table.options.meta?.updateData(row.index, "guests", newValue);
//     updateTransport(row.original.id, "guests", newValue.map((g) => g.id));
//   };

//   return (
//     <Autocomplete
//       multiple
//       size="small"
//       options={allGuests}
//       value={selectedGuests}
//       onChange={handleChange}
//       getOptionLabel={(option) =>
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
//   const [data, setData] = useState<Transport[]>([]); // Use Transport[]
//   const [loading, setLoading] = useState(true);
//   const { drawerOpen, isMobile } = useNavbar(); // Use the hook
//   const selectedEvent = useSelector(
//       (state: RootState) => state.event.selectedEvent
//     );
//     const { data: session } = useSession(); // Get session data

//   // Fetch API data
//   useEffect(() => {
//     const fetchTransports = async () => {
//       try {
//         const response = await fetch(
//           `${API_BASE_URL}/api/transport/event/${selectedEvent?.id}`,
//             {
//             method: "GET",
//             headers: {
//               "Content-Type": "application/json",
//               Authorization: `Bearer ${session?.accessToken || ""}`, // safer null check
//             },
//           }
//         );
//         if (!response.ok) throw new Error("Failed to fetch transports");
//         const result = await response.json();

//         console.log("Transport data received:", result);
//         // Group transports by title, then sort each group by createdAt
//         const grouped = result.reduce((acc: { [key: string]: Transport[] }, item: Transport) => {
//           if (!acc[item.title]) acc[item.title] = [];
//           acc[item.title].push(item);
//           return acc;
//         }, {});

//         // Sort transports by createdAt/pickupAt (newest first)
//         const sorted = Object.values(grouped)
//            .map((rows: Transport[]) =>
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
//      console.log("Is the navbar open?", drawerOpen);
//   }, [drawerOpen]);

//    console.log("TransportGrid - isMobile:", isMobile, "drawerOpen:", drawerOpen);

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
//       cell: (props) => <GuestsCell {...props} />,
//     },
//   ];

//   const table = useReactTable({
//     data,
//     columns,
//     getCoreRowModel: getCoreRowModel(),
//     meta: {
//       updateData: (rowIndex, columnId, value) => {
//         setData((old) =>
//           old.map((row, index) =>
//             index === rowIndex ? { ...row, [columnId]: value } : row
//           )
//         );

//         const row = data[rowIndex];
//         if (row?.id) {
//           updateTransport(row.id, columnId, value);
//         }
//       },
//       updateGroupTitle: (oldTitle, newTitle) => {
//         setData((old) =>
//           old.map((row) =>
//             row.title === oldTitle ? { ...row, title: newTitle } : row
//           )
//         );

//         // send PUT for all rows with same title
//         const rowsToUpdate = data.filter((row) => row.title === oldTitle);
//         rowsToUpdate.forEach((row) => {
//           if (row?.id) {
//             updateTransport(row.id, "title", newTitle);
//           }
//         });
//       },
//     },
//   });

//   // Pre-calc rowspan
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

//   if (loading) return <p>Loading transports...</p>;

//   if (loading) return <p>Loading transports...</p>;

// return (
//   <>
//     {isMobile ? (
//       <div className="p-2 overflow-x-auto">
//   <table className="border-collapse border border-gray-400 w-full min-w-max">
//     <thead>
//       {table.getHeaderGroups().map((hg) => (
//         <tr key={hg.id}>
//           {hg.headers.map((header) => (
//             <th key={header.id} className="border p-2 bg-gray-100">
//               {flexRender(header.column.columnDef.header, header.getContext())}
//             </th>
//           ))}
//         </tr>
//       ))}
//     </thead>
//     <tbody>
//       {table.getRowModel().rows.map((row) => {
//         const rowIndex = row.index;
//         return (
//           <tr key={row.id}>
//             {mergedRowSpan[rowIndex] > 0 && (
//               <EditableTitleCell
//                 row={row}
//                 table={table}
//                 rowSpan={mergedRowSpan[rowIndex]}
//               />
//             )}
//             {row.getVisibleCells().map((cell) => {
//               if (cell.column.id === "title") return null;
//               return (
//                 <td key={cell.id} className="border p-2">
//                   {flexRender(cell.column.columnDef.cell, cell.getContext())}
//                 </td>
//               );
//             })}
//           </tr>
//         );
//       })}
//     </tbody>
//   </table>
// </div>

//     ) : (
//       // ------------------- DESKTOP VIEW -------------------
//       <div className="content-container">
//         <table className="border-collapse border border-gray-400 w-full">
//           <thead>
//             {table.getHeaderGroups().map((hg) => (
//               <tr key={hg.id}>
//                 {hg.headers.map((header) => (
//                   <th key={header.id} className="border p-2 bg-gray-100">
//                     {flexRender(header.column.columnDef.header, header.getContext())}
//                   </th>
//                 ))}
//               </tr>
//             ))}
//           </thead>
//           <tbody>
//             {table.getRowModel().rows.map((row) => {
//               const rowIndex = row.index;
//               return (
//                 <tr key={row.id}>
//                   {mergedRowSpan[rowIndex] > 0 && (
//                     <EditableTitleCell
//                       row={row}
//                       table={table}
//                       rowSpan={mergedRowSpan[rowIndex]}
//                     />
//                   )}
//                   {row.getVisibleCells().map((cell) => {
//                     if (cell.column.id === "title") return null;
//                     return (
//                       <td key={cell.id} className="border p-2">
//                         {flexRender(cell.column.columnDef.cell, cell.getContext())}
//                       </td>
//                     );
//                   })}
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>
//       </div>
//     )}
//   </>
// );

// }

 
"use client";
import React, { useEffect, useState } from "react";
 
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  Column,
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
  pickupAt: string;
  serviceType: string;
  transportMode: string;
  transportId: string;
  notes: string;
  guests: EventGuest[];
  // Add createdAt to your interface
  createdAt?: string; 
  // other properties
}

// Define the type for the table metadata
interface TransportTableMeta {
  updateData: (rowIndex: number, columnId: string, value: any) => void;
  updateGroupTitle: (oldTitle: string, newTitle: string) => void;
}

interface DateCellProps extends CellContext<Transport, unknown> {}

const DateCell = ({ getValue }: DateCellProps) => {
  const raw = getValue();
  if (!raw) return null;

  try {
    const d = new Date(raw as string);
    return <span>{format(d, "dd MMM yyyy, hh:mm a")}</span>;
  } catch {
    return <span>{String(raw)}</span>; // fallback
  }
};

const API_BASE_URL = "http://localhost:5000";
 
interface EditableCellProps extends CellContext<Transport, unknown> {}

const EditableCell = ({ getValue, row, column, table }: EditableCellProps) => {
  const initialValue = getValue();
  const [value, setValue] = React.useState<any>(initialValue);
  const [editing, setEditing] = React.useState(false);
  const { meta } = table.options;

  const saveValue = () => {
    setEditing(false);
    meta?.updateData(row.index, column.id, value);
  };

  const cancelEdit = () => {
    setValue(initialValue);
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
      value={value as string}
      onChange={(e) => setValue(e.target.value)}
      onBlur={saveValue}
      onKeyDown={handleKeyDown}
      autoFocus
      className="border p-1 rounded w-full"
    />
  ) : (
    <div
      onClick={() => setEditing(true)}
      className="cursor-pointer px-1 min-h-[24px]"
    >
      {String(value)}
    </div>
  );
};

const updateTransport = async (id: string, field: string, value: any, selectedEventId: string | undefined, accessToken: string | undefined | null) => {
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

const EditableTitleCell = ({ row, table, rowSpan }: EditableTitleCellProps) => {
  const [value, setValue] = React.useState(row.original.title);
  const [editing, setEditing] = React.useState(false);
  const { meta } = table.options;

  const saveValue = () => {
    setEditing(false);
    const oldTitle = row.original.title;
    meta?.updateGroupTitle(oldTitle, value);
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
      className="border p-2 bg-gray-50 font-medium cursor-pointer"
      onClick={() => setEditing(true)}
    >
      {value}
    </td>
  );
};

interface GuestsCellProps extends CellContext<Transport, unknown> {}

const GuestsCell = ({ row, table }: GuestsCellProps) => {
  const [allGuests, setAllGuests] = useState<EventGuest[]>([]);
  const selectedEvent = useSelector(
    (state: RootState) => state.event.selectedEvent
  );
  const { data: session } = useSession();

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
              Authorization: `Bearer ${session?.accessToken || ""}`,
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
    table.options.meta?.updateData(row.index, "guests", newValue);
    updateTransport(row.original.id, "guests", newValue.map((g) => g.id), selectedEvent?.id, session?.accessToken);
  };

  return (
    <Autocomplete
      multiple
      size="small"
      options={allGuests}
      value={selectedGuests}
      onChange={handleChange}
      getOptionLabel={(option: EventGuest) =>
        `${option.first_name || ""} ${option.last_name || ""}`.trim()
      }
      renderInput={(params) => (
        <TextField {...params} variant="outlined" placeholder="Select guests" />
      )}
      sx={{ minWidth: 200 }}
    />
  );
};

export default function TransportGrid() {
  const [data, setData] = useState<Transport[]>([]);
  const [loading, setLoading] = useState(true);
  const { drawerOpen, isMobile } = useNavbar();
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
                new Date(b.createdAt || b.pickupAt).getTime() -
                new Date(a.createdAt || a.pickupAt).getTime()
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
      accessorKey: "pickupAt",
      header: "Pickup At",
      cell: DateCell,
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
      updateData: (rowIndex: number, columnId: string, value: any) => {
        setData((old) =>
          old.map((row, index) =>
            index === rowIndex ? { ...old[rowIndex], [columnId]: value } : row
          )
        );
        const row = data[rowIndex];
        if (row?.id) {
          updateTransport(row.id, columnId, value, selectedEvent?.id, session?.accessToken);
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

  if (loading) return <p>Loading transports...</p>;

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