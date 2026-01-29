// "use client";
// import React, { useState, useEffect } from "react";
// import { CreateTransportSkeleton } from "./ui/skeletons/create-transport-skeleton";

// import {
//   Box,
//   Card,
//   CardContent,
//   TextField,
//   Button,
//   Typography,
//   Container,
//   Select,
//   MenuItem,
//   FormControl,
//   Chip,
//   Autocomplete,
//   CircularProgress,
// } from "@mui/material";
// import { withAuth } from "../components/withAuth";
// import { DatePicker } from "@mui/x-date-pickers/DatePicker";
// import { TimePicker } from "@mui/x-date-pickers/TimePicker";
// import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
// import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
// import {
//   DirectionsBus as BusIcon,
//   DirectionsCar as CarIcon,
//   Train as TrainIcon,
//   FlightTakeoff as FlightIcon,
//   Person as PersonIcon,
//   Delete as DeleteIcon,
// } from "@mui/icons-material";
// import { format } from "date-fns";
// import { useSession } from "next-auth/react";
// import { useSelector } from "react-redux";
// import { RootState } from "../lib/store";
// import { useRouter } from "next/navigation";
// import CustomSnackbar from "../components/CustomSnackbar"; 

// // --- TYPE DEFINITIONS ---

// interface BackendGuest {
//   _id?: string;
//   id?: string;
//   first_name?: string;
//   last_name?: string;
//   email?: string;
// }

// interface Member {
//   id: string;
//   name: string;
//   email: string;
//   surname?: string;
// }

// interface TransportRequirement {
//   modeOfTransport: string;
//   transportName: string;
//   departureTime: string; // Stores "HH:mm"
//   arrivalTime: string;   // Stores "HH:mm"
//   date: Date | null;
//   notes: string;
//   pickupPoint: string;
//   dropPoint: string;
// }

// interface TransportFormData {
//   title: string;
//   members: Member[];
//   transports: TransportRequirement[];
// }

// interface CreateTransportProps {
//   onClose?: () => void;
//   onSave?: (data: TransportFormData, isDraft: boolean) => void;
// }

// const CreateTransport: React.FC<CreateTransportProps> = ({ onSave }) => {
//   const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}`;

//   const [formData, setFormData] = useState<TransportFormData>({
//     title: "",
//     members: [],
//     transports: [
//       {
//         modeOfTransport: "",
//         transportName: "",
//         departureTime: "",
//         arrivalTime: "",
//         date: new Date(),
//         notes: "",
//         pickupPoint: "",
//         dropPoint: "",
//       },
//     ],
//   });

//   const [availableMembers, setAvailableMembers] = useState<Member[]>([]);
//   const [loadingMembers, setLoadingMembers] = useState(true);
//   const [errors, setErrors] = useState<Record<string, string>>({});
//   const [submitting, setSubmitting] = useState(false);

//   const [snackbar, setSnackbar] = useState<{
//     open: boolean;
//     message: string;
//     severity: "success" | "error" | "warning";
//   }>({
//     open: false,
//     message: "",
//     severity: "success",
//   });

//   const selectedEvent = useSelector(
//     (state: RootState) => state.event.selectedEvent
//   );
//   const { data: session } = useSession();
//   const router = useRouter();

//   // Helper to parse "HH:mm" string back to Date for MUI TimePicker
//   const parseTimeString = (timeStr: string) => {
//     if (!timeStr) return null;
//     const [hours, minutes] = timeStr.split(":");
//     const date = new Date();
//     date.setHours(parseInt(hours, 10));
//     date.setMinutes(parseInt(minutes, 10));
//     date.setSeconds(0);
//     return date;
//   };

//   // Fetch guests (members) for this event
//   useEffect(() => {
//     const fetchGuests = async () => {
//       if (!selectedEvent?.id || !session?.accessToken) {
//         setLoadingMembers(false);
//         return;
//       }
//       try {
//         setLoadingMembers(true);

//         const res = await fetch(
//           `${API_BASE_URL}/api/eventguest/event/${selectedEvent.id}`,
//           {
//             method: "GET",
//             headers: {
//               "Content-Type": "application/json",
//               Authorization: `Bearer ${session.accessToken}`,
//             },
//           }
//         );

//         if (!res.ok) {
//           const errorData = await res.json().catch(() => ({}));
//           throw new Error(
//             errorData.error ||
//               `Failed to fetch guests: ${res.status} ${res.statusText}`
//           );
//         }

//         const data = await res.json();
//         let guests = data;
//         if (data.data) guests = data.data;
//         if (data.guests) guests = data.guests;

//         if (!Array.isArray(guests)) {
//           console.error("Unexpected guests data format:", guests);
//           throw new Error("Invalid guests data format received from API");
//         }

//         const mapped: Member[] = guests.map((g: BackendGuest) => ({
//           id: g._id || g.id || "",
//           name: g.first_name || "Unknown Name",
//           surname: g.last_name || "Unknown Name",
//           email: g.email || "Unknown email",
//         }));

//         setAvailableMembers(mapped);

//         if (mapped.length === 0) {
//           setSnackbar({
//             open: true,
//             message: "No guests found for this event. Please add guests first.",
//             severity: "warning",
//           });
//         }
//       } catch (err: unknown) {
//         const errorMessage =
//           err instanceof Error ? err.message : "An unknown error occurred";
//         console.error("Error fetching guests:", err);
//         setSnackbar({
//           open: true,
//           message: `Failed to load guests: ${errorMessage}`,
//           severity: "error",
//         });
//         setAvailableMembers([]);
//       } finally {
//         setLoadingMembers(false);
//       }
//     };

//     fetchGuests();
//   }, [selectedEvent?.id, session?.accessToken]);

//   const transportModes = [
//     { value: "bus", label: "Bus", icon: <BusIcon /> },
//     { value: "cab", label: "Cab", icon: <CarIcon /> },
//     { value: "train", label: "Train", icon: <TrainIcon /> },
//     { value: "flight", label: "Flight", icon: <FlightIcon /> },
//   ];

//   const handleInputChange =
//     (field: keyof TransportFormData) =>
//     (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//       const value = event.target.value;
//       setFormData((prev) => ({ ...prev, [field]: value }));
//       if (errors[field]) {
//         setErrors((prev) => {
//           const newErrors = { ...prev };
//           delete newErrors[field];
//           return newErrors;
//         });
//       }
//     };

//   const handleMembersChange = (
//     event: React.SyntheticEvent,
//     newValue: Member[]
//   ) => {
//     setFormData((prev) => ({ ...prev, members: newValue }));
//   };

//   const handleTransportChange = (
//     index: number,
//     field: keyof TransportRequirement,
//     value: string | Date | null
//   ) => {
//     setFormData((prev) => {
//       const updatedTransports = [...prev.transports];
//       const transportToUpdate = updatedTransports[index];
//       if (transportToUpdate) {
//         updatedTransports[index] = {
//           ...transportToUpdate,
//           [field]: value,
//         } as TransportRequirement;
//       }
//       return { ...prev, transports: updatedTransports };
//     });
//   };

//   const handleDeleteTransport = (index: number) => {
//     setFormData((prev) => ({
//       ...prev,
//       transports: prev.transports.filter((_, i) => i !== index),
//     }));
//     setErrors((prev) => {
//       const newErrors = { ...prev };
//       Object.keys(newErrors).forEach((key) => {
//         if (key.endsWith(`-${index}`)) {
//           delete newErrors[key];
//         }
//       });
//       return newErrors;
//     });
//   };

//   const validateForm = (): boolean => {
//     const newErrors: Record<string, string> = {};

//     if (!formData.title.trim()) newErrors.title = "Title is required";
//     if (formData.members.length === 0)
//       newErrors.members = "At least one member is required";

//     formData.transports.forEach((t, i) => {
//       if (!t.modeOfTransport)
//         newErrors[`modeOfTransport-${i}`] = "Mode of transport is required";
//       if (!t.transportName.trim())
//         newErrors[`transportName-${i}`] = "Transport name is required";
//       if (!t.date) newErrors[`date-${i}`] = "Date is required";
//       if (!t.departureTime)
//         newErrors[`departureTime-${i}`] = "Departure time is required";
//       if (!t.arrivalTime)
//         newErrors[`arrivalTime-${i}`] = "Arrival time is required";
//       if (!t.pickupPoint.trim())
//         newErrors[`pickupPoint-${i}`] = "Pickup Point is required";
//       if (!t.dropPoint.trim())
//         newErrors[`dropPoint-${i}`] = "Drop Point is required";
//     });

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const submitToApi = async (data: TransportFormData, isDraft: boolean) => {
//     try {
//       setSubmitting(true);

//       const payloads = data.transports.map((t) => {
//         // ✅ CHANGED: Send date, pickupTime, and dropTime as separate fields
//         return {
//           date: t.date ? t.date.toISOString() : null, // Send full ISO date
//           pickupTime: t.departureTime, // Send "HH:mm" string directly
//           dropTime: t.arrivalTime,     // Send "HH:mm" string directly
          
//           transportId: t.transportName,
//           transportMode: t.modeOfTransport,
//           title: data.title,
//           pickupPoint: t.pickupPoint,
//           dropPoint: t.dropPoint,
//           serviceType: "Pickup",
//           notes: t.notes,
//           guests: data.members.map((m) => m.id),
//         };
//       });

//       console.log("Submitting transport payloads:", payloads);

//       for (const p of payloads) {
//         const res = await fetch(
//           `${API_BASE_URL}/api/transport/create/${selectedEvent?.id}`,
//           {
//             method: "POST",
//             headers: {
//               "Content-Type": "application/json",
//               Authorization: `Bearer ${session?.accessToken || ""}`,
//             },
//             body: JSON.stringify(p),
//           }
//         );

//         if (!res.ok) {
//           const err = await res.json();
//           throw new Error(
//             err.error || `API request failed: ${res.status} ${res.statusText}`
//           );
//         }
//       }

//       if (onSave) onSave(data, isDraft);
//       setSnackbar({
//         open: true,
//         message: isDraft
//           ? "Draft saved successfully!"
//           : "Transport created successfully!",
//         severity: "success",
//       });
//       if (!isDraft) {
//         setTimeout(() => {
//           router.push("/transport/list");
//         }, 750);
//       }
//     } catch (e: unknown) {
//       console.error("Backend Error submitting transport:", e);

//       setSnackbar({
//         open: true,
//         message: "Sorry, something went wrong. Please try again.",
//         severity: "error",
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleCreate = async () => {
//     if (validateForm()) {
//       await submitToApi(formData, false);
//     }
//   };

//   const handleSaveAsDraft = async () => {
//     await submitToApi(formData, true);
//   };

//   return (
//     <Container maxWidth="md" sx={{ py: 4 }}>
//       <Card elevation={0} sx={{ border: "1px solid #e0e0e0", borderRadius: 2 }}>
//         <Box sx={{ p: 3, pb: 1 }}>
//           <Typography variant="h5" fontWeight="600" color="text.primary">
//             New Transport
//           </Typography>
//         </Box>

//         <CardContent sx={{ pt: 0 }}>
//           <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
//             {/* Title Name */}
//             <Box>
//               <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
//                 Title
//               </Typography>
//               <TextField
//                 fullWidth
//                 placeholder="e.g. Mumbai to Delhi Trip"
//                 value={formData.title}
//                 onChange={handleInputChange("title")}
//                 error={!!errors.title}
//                 helperText={errors.title}
//               />
//             </Box>

//             {/* Members */}
//             <Box>
//               <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
//                 Members
//               </Typography>
//               {loadingMembers ? (
//                 <Box
//                   sx={{ display: "flex", alignItems: "center", gap: 1, p: 2 }}
//                 >
//                   <CircularProgress size={20} />
//                   <Typography>Loading guests...</Typography>
//                 </Box>
//               ) : (
//                 <Autocomplete
//   multiple
//   id="members-autocomplete" // Good practice to include an ID
//   options={availableMembers}
  
//   // ✅ CRITICAL FIX: Tell MUI how to compare your objects
//   isOptionEqualToValue={(option, value) => option.id === value.id}
  
//   getOptionLabel={(option) =>
//     `${option.name} ${option.surname || ""}`
//   }
//   value={formData.members}
//   onChange={handleMembersChange}
//   renderTags={(value, getTagProps) =>
//     value.map((option, index) => {
//       // Extract key from getTagProps to avoid React key warnings/conflicts
//       const { key, ...tagProps } = getTagProps({ index });
//       return (
//         <Chip
//           key={option.id} // Use your unique ID as key
//           {...tagProps}   // Spread the rest of the props (onDelete, etc.)
//           label={`${option.name} ${option.surname || ""}`}
//           size="small"
//           icon={<PersonIcon />}
//         />
//       );
//     })
//   }
//   renderInput={(params) => (
//     <TextField
//       {...params}
//       placeholder={
//         availableMembers.length > 0
//           ? "Search and select members"
//           : "No guests available for this event"
//       }
//       error={!!errors.members}
//       helperText={errors.members}
//     />
//   )}
//   disabled={availableMembers.length === 0}
// />
//               )}
//               {availableMembers.length === 0 && !loadingMembers && (
//                 <Typography
//                   variant="caption"
//                   color="warning.main"
//                   sx={{ mt: 1, display: "block" }}
//                 >
//                   No guests found for this event. Please add guests to the event
//                   first.
//                 </Typography>
//               )}
//             </Box>

//             {/* Multiple Transport Requirements */}
//             {formData.transports.map((transport, index) => (
//               <Box
//                 key={index}
//                 sx={{ border: "1px solid #eee", borderRadius: 2, p: 2, mb: 2 }}
//               >
//                 <Box
//                   sx={{
//                     display: "flex",
//                     justifyContent: "space-between",
//                     alignItems: "center",
//                     mb: 2,
//                   }}
//                 >
//                   <Typography variant="h6" color="text.primary">
//                     Transport Requirement {index + 1}
//                   </Typography>
//                   {index > 0 && (
//                     <Button
//                       variant="outlined"
//                       color="error"
//                       onClick={() => handleDeleteTransport(index)}
//                       startIcon={<DeleteIcon />}
//                     >
//                       Delete
//                     </Button>
//                   )}
//                 </Box>

//                 {/* Mode */}
//                 <FormControl
//                   fullWidth
//                   error={!!errors[`modeOfTransport-${index}`]}
//                 >
//                   <Select
//                     value={transport.modeOfTransport}
//                     onChange={(e) =>
//                       handleTransportChange(
//                         index,
//                         "modeOfTransport",
//                         e.target.value
//                       )
//                     }
//                     displayEmpty
//                   >
//                     <MenuItem value="" disabled>
//                       <em>Select transport mode</em>
//                     </MenuItem>
//                     {transportModes.map((mode) => (
//                       <MenuItem key={mode.value} value={mode.value}>
//                         <Box
//                           sx={{ display: "flex", alignItems: "center", gap: 1 }}
//                         >
//                           {mode.icon}
//                           {mode.label}
//                         </Box>
//                       </MenuItem>
//                     ))}
//                   </Select>
//                   {errors[`modeOfTransport-${index}`] && (
//                     <Typography variant="caption" color="error">
//                       {errors[`modeOfTransport-${index}`]}
//                     </Typography>
//                   )}
//                 </FormControl>

//                 <TextField
//                   fullWidth
//                   sx={{ mt: 2 }}
//                   placeholder="Enter Departure Point"
//                   value={transport.pickupPoint}
//                   onChange={(e) =>
//                     handleTransportChange(index, "pickupPoint", e.target.value)
//                   }
//                   error={!!errors[`pickupPoint-${index}`]}
//                   helperText={errors[`pickupPoint-${index}`]}
//                 />

//                 <TextField
//                   fullWidth
//                   sx={{ mt: 2 }}
//                   placeholder="Enter Arrival Point"
//                   value={transport.dropPoint}
//                   onChange={(e) =>
//                     handleTransportChange(index, "dropPoint", e.target.value)
//                   }
//                   error={!!errors[`dropPoint-${index}`]}
//                   helperText={errors[`dropPoint-${index}`]}
//                 />

//                 {/* Transport Name */}
//                 <TextField
//                   fullWidth
//                   sx={{ mt: 2 }}
//                   placeholder="e.g. SpiceJet SG 123, Uber"
//                   value={transport.transportName}
//                   onChange={(e) =>
//                     handleTransportChange(
//                       index,
//                       "transportName",
//                       e.target.value
//                     )
//                   }
//                   error={!!errors[`transportName-${index}`]}
//                   helperText={errors[`transportName-${index}`]}
//                 />

//                 {/* Date */}
//                 <LocalizationProvider dateAdapter={AdapterDateFns}>
//                   <DatePicker
//                     value={transport.date}
//                     onChange={(date) =>
//                       handleTransportChange(index, "date", date)
//                     }
//                     slotProps={{
//                       textField: {
//                         fullWidth: true,
//                         sx: { mt: 2 },
//                         error: !!errors[`date-${index}`],
//                         helperText: errors[`date-${index}`],
//                       },
//                     }}
//                   />
//                 </LocalizationProvider>

//                 {/* Timing */}
//                 <LocalizationProvider dateAdapter={AdapterDateFns}>
//                   <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
//                     <Box sx={{ flex: 1 }}>
//                       <TimePicker
//                         // ✅ FIX: Use helper to parse string "HH:mm" -> Date
//                         value={parseTimeString(transport.departureTime)}
//                         onChange={(time) =>
//                           handleTransportChange(
//                             index,
//                             "departureTime",
//                             time ? format(time, "HH:mm") : ""
//                           )
//                         }
//                         slotProps={{
//                           textField: {
//                             fullWidth: true,
//                             placeholder: "Departure Time",
//                             error: !!errors[`departureTime-${index}`],
//                             helperText: errors[`departureTime-${index}`],
//                           },
//                         }}
//                       />
//                     </Box>
//                     <Box sx={{ flex: 1 }}>
//                       <TimePicker
//                         // ✅ FIX: Use helper to parse string "HH:mm" -> Date
//                         value={parseTimeString(transport.arrivalTime)}
//                         onChange={(time) =>
//                           handleTransportChange(
//                             index,
//                             "arrivalTime",
//                             time ? format(time, "HH:mm") : ""
//                           )
//                         }
//                         slotProps={{
//                           textField: {
//                             fullWidth: true,
//                             placeholder: "Arrival Time",
//                             error: !!errors[`arrivalTime-${index}`],
//                             helperText: errors[`arrivalTime-${index}`],
//                           },
//                         }}
//                       />
//                     </Box>
//                   </Box>
//                 </LocalizationProvider>

//                 {/* Notes */}
//                 <TextField
//                   fullWidth
//                   multiline
//                   rows={2}
//                   placeholder="Notes..."
//                   sx={{ mt: 2 }}
//                   value={transport.notes}
//                   onChange={(e) =>
//                     handleTransportChange(index, "notes", e.target.value)
//                   }
//                 />
//               </Box>
//             ))}

//             {/* Add another transport button */}
//             <Button
//               variant="outlined"
//               onClick={() =>
//                 setFormData((prev) => ({
//                   ...prev,
//                   transports: [
//                     ...prev.transports,
//                     {
//                       modeOfTransport: "",
//                       transportName: "",
//                       departureTime: "",
//                       arrivalTime: "",
//                       date: new Date(),
//                       notes: "",
//                       pickupPoint: "",
//                       dropPoint: "",
//                     },
//                   ],
//                 }))
//               }
//               sx={{ mt: 1 }}
//             >
//               + Add Another Transport Requirement
//             </Button>
//           </Box>

//           {/* Action Buttons */}
//           <Box
//             sx={{ display: "flex", justifyContent: "flex-end", gap: 2, mt: 4 }}
//           >
//             <Button
//               variant="contained"
//               onClick={handleCreate}
//               disabled={
//                 submitting || loadingMembers || availableMembers.length === 0
//               }
//               sx={{
//                 backgroundColor: "#e91e63",
//                 "&:hover": { backgroundColor: "#d81b60" },
//               }}
//             >
//               {submitting ? (
//                 <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                   <CircularProgress size={16} sx={{ color: "white" }} />
//                   Creating...
//                 </Box>
//               ) : (
//                 "Create Transport"
//               )}
//             </Button>
//           </Box>
//         </CardContent>
//       </Card>

//       {/* ✅ Replaced standard Snackbar with CustomSnackbar */}
//       <CustomSnackbar
//         open={snackbar.open}
//         message={snackbar.message}
//         severity={
//           snackbar.severity === "warning"
//             ? "warning"
//             : snackbar.severity === "error"
//             ? "error"
//             : "success"
//         }
//         onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
//       />
//     </Container>
//   );
// };

// export default withAuth(CreateTransport);
"use client";
import React, { useState, useEffect } from "react";
import { CreateTransportSkeleton } from "./ui/skeletons/create-transport-skeleton";

import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Container,
  Select,
  MenuItem,
  FormControl,
  Chip,
  Autocomplete,
  CircularProgress,
  Alert, // ✅ Import Alert
} from "@mui/material";
import { withAuth } from "../components/withAuth";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import {
  DirectionsBus as BusIcon,
  DirectionsCar as CarIcon,
  Train as TrainIcon,
  FlightTakeoff as FlightIcon,
  Person as PersonIcon,
  Delete as DeleteIcon,
} from "@mui/icons-material";
import { format } from "date-fns";
import { useSession } from "next-auth/react";
import { useSelector } from "react-redux";
import { RootState } from "../lib/store";
import { useRouter } from "next/navigation";
import CustomSnackbar from "../components/CustomSnackbar";
import { useAccess } from "../hooks/useAccess"; // ✅ Import RBAC Hook

// --- TYPE DEFINITIONS ---

interface BackendGuest {
  _id?: string;
  id?: string;
  first_name?: string;
  last_name?: string;
  email?: string;
}

interface Member {
  id: string;
  name: string;
  email: string;
  surname?: string;
}

interface TransportRequirement {
  modeOfTransport: string;
  transportName: string;
  departureTime: string; // Stores "HH:mm"
  arrivalTime: string;   // Stores "HH:mm"
  date: Date | null;
  notes: string;
  pickupPoint: string;
  dropPoint: string;
}

interface TransportFormData {
  title: string;
  members: Member[];
  transports: TransportRequirement[];
}

interface CreateTransportProps {
  onClose?: () => void;
  onSave?: (data: TransportFormData, isDraft: boolean) => void;
}

const CreateTransport: React.FC<CreateTransportProps> = ({ onSave }) => {
  const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}`;

  // ✅ RBAC Logic
  const { role } = useAccess();
  const isReadOnly = role === "READ";

  const [formData, setFormData] = useState<TransportFormData>({
    title: "",
    members: [],
    transports: [
      {
        modeOfTransport: "",
        transportName: "",
        departureTime: "",
        arrivalTime: "",
        date: new Date(),
        notes: "",
        pickupPoint: "",
        dropPoint: "",
      },
    ],
  });

  const [availableMembers, setAvailableMembers] = useState<Member[]>([]);
  const [loadingMembers, setLoadingMembers] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error" | "warning";
  }>({
    open: false,
    message: "",
    severity: "success",
  });

  const selectedEvent = useSelector(
    (state: RootState) => state.event.selectedEvent
  );
  const { data: session } = useSession();
  const router = useRouter();

  // Helper to parse "HH:mm" string back to Date for MUI TimePicker
  const parseTimeString = (timeStr: string) => {
    if (!timeStr) return null;
    const [hours, minutes] = timeStr.split(":");
    const date = new Date();
    date.setHours(parseInt(hours, 10));
    date.setMinutes(parseInt(minutes, 10));
    date.setSeconds(0);
    return date;
  };

  // Fetch guests (members) for this event
  useEffect(() => {
    const fetchGuests = async () => {
      if (!selectedEvent?.id || !session?.accessToken) {
        setLoadingMembers(false);
        return;
      }
      try {
        setLoadingMembers(true);

        const res = await fetch(
          `${API_BASE_URL}/api/eventguest/event/${selectedEvent.id}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${session.accessToken}`,
            },
          }
        );

        if (!res.ok) {
          const errorData = await res.json().catch(() => ({}));
          throw new Error(
            errorData.error ||
              `Failed to fetch guests: ${res.status} ${res.statusText}`
          );
        }

        const data = await res.json();
        let guests = data;
        if (data.data) guests = data.data;
        if (data.guests) guests = data.guests;

        if (!Array.isArray(guests)) {
          console.error("Unexpected guests data format:", guests);
          throw new Error("Invalid guests data format received from API");
        }

        const mapped: Member[] = guests.map((g: BackendGuest) => ({
          id: g._id || g.id || "",
          name: g.first_name || "Unknown Name",
          surname: g.last_name || "Unknown Name",
          email: g.email || "Unknown email",
        }));

        setAvailableMembers(mapped);

        if (mapped.length === 0) {
          setSnackbar({
            open: true,
            message: "No guests found for this event. Please add guests first.",
            severity: "warning",
          });
        }
      } catch (err: unknown) {
        const errorMessage =
          err instanceof Error ? err.message : "An unknown error occurred";
        console.error("Error fetching guests:", err);
        setSnackbar({
          open: true,
          message: `Failed to load guests: ${errorMessage}`,
          severity: "error",
        });
        setAvailableMembers([]);
      } finally {
        setLoadingMembers(false);
      }
    };

    fetchGuests();
  }, [selectedEvent?.id, session?.accessToken]);

  const transportModes = [
    { value: "bus", label: "Bus", icon: <BusIcon /> },
    { value: "cab", label: "Cab", icon: <CarIcon /> },
    { value: "train", label: "Train", icon: <TrainIcon /> },
    { value: "flight", label: "Flight", icon: <FlightIcon /> },
  ];

  const handleInputChange =
    (field: keyof TransportFormData) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.target.value;
      setFormData((prev) => ({ ...prev, [field]: value }));
      if (errors[field]) {
        setErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors[field];
          return newErrors;
        });
      }
    };

  const handleMembersChange = (
    event: React.SyntheticEvent,
    newValue: Member[]
  ) => {
    setFormData((prev) => ({ ...prev, members: newValue }));
  };

  const handleTransportChange = (
    index: number,
    field: keyof TransportRequirement,
    value: string | Date | null
  ) => {
    setFormData((prev) => {
      const updatedTransports = [...prev.transports];
      const transportToUpdate = updatedTransports[index];
      if (transportToUpdate) {
        updatedTransports[index] = {
          ...transportToUpdate,
          [field]: value,
        } as TransportRequirement;
      }
      return { ...prev, transports: updatedTransports };
    });
  };

  const handleDeleteTransport = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      transports: prev.transports.filter((_, i) => i !== index),
    }));
    setErrors((prev) => {
      const newErrors = { ...prev };
      Object.keys(newErrors).forEach((key) => {
        if (key.endsWith(`-${index}`)) {
          delete newErrors[key];
        }
      });
      return newErrors;
    });
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (formData.members.length === 0)
      newErrors.members = "At least one member is required";

    formData.transports.forEach((t, i) => {
      if (!t.modeOfTransport)
        newErrors[`modeOfTransport-${i}`] = "Mode of transport is required";
      if (!t.transportName.trim())
        newErrors[`transportName-${i}`] = "Transport name is required";
      if (!t.date) newErrors[`date-${i}`] = "Date is required";
      if (!t.departureTime)
        newErrors[`departureTime-${i}`] = "Departure time is required";
      if (!t.arrivalTime)
        newErrors[`arrivalTime-${i}`] = "Arrival time is required";
      if (!t.pickupPoint.trim())
        newErrors[`pickupPoint-${i}`] = "Pickup Point is required";
      if (!t.dropPoint.trim())
        newErrors[`dropPoint-${i}`] = "Drop Point is required";
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submitToApi = async (data: TransportFormData, isDraft: boolean) => {
    // ✅ RBAC Guard
    if (isReadOnly) return;

    try {
      setSubmitting(true);

      const payloads = data.transports.map((t) => {
        return {
          date: t.date ? t.date.toISOString() : null, 
          pickupTime: t.departureTime, 
          dropTime: t.arrivalTime,     
          
          transportId: t.transportName,
          transportMode: t.modeOfTransport,
          title: data.title,
          pickupPoint: t.pickupPoint,
          dropPoint: t.dropPoint,
          serviceType: "Pickup",
          notes: t.notes,
          guests: data.members.map((m) => m.id),
        };
      });

      console.log("Submitting transport payloads:", payloads);

      for (const p of payloads) {
        const res = await fetch(
          `${API_BASE_URL}/api/transport/create/${selectedEvent?.id}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${session?.accessToken || ""}`,
            },
            body: JSON.stringify(p),
          }
        );

        if (!res.ok) {
          const err = await res.json();
          throw new Error(
            err.error || `API request failed: ${res.status} ${res.statusText}`
          );
        }
      }

      if (onSave) onSave(data, isDraft);
      setSnackbar({
        open: true,
        message: isDraft
          ? "Draft saved successfully!"
          : "Transport created successfully!",
        severity: "success",
      });
      if (!isDraft) {
        setTimeout(() => {
          router.push("/transport/list");
        }, 750);
      }
    } catch (e: unknown) {
      console.error("Backend Error submitting transport:", e);

      setSnackbar({
        open: true,
        message: "Sorry, something went wrong. Please try again.",
        severity: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCreate = async () => {
    if (validateForm()) {
      await submitToApi(formData, false);
    }
  };

  const handleSaveAsDraft = async () => {
    await submitToApi(formData, true);
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      {/* ✅ RBAC Alert */}
      {isReadOnly && (
        <Box sx={{ mb: 3 }}>
          <Alert severity="warning">
            Read Only Access: You do not have permission to create transport schedules.
          </Alert>
        </Box>
      )}

      <Card elevation={0} sx={{ border: "1px solid #e0e0e0", borderRadius: 2 }}>
        <Box sx={{ p: 3, pb: 1 }}>
          <Typography variant="h5" fontWeight="600" color="text.primary">
            New Transport
          </Typography>
        </Box>

        <CardContent sx={{ pt: 0 }}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {/* Title Name */}
            <Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Title
              </Typography>
              <TextField
                fullWidth
                placeholder="e.g. Mumbai to Delhi Trip"
                value={formData.title}
                onChange={handleInputChange("title")}
                error={!!errors.title}
                helperText={errors.title}
                disabled={isReadOnly} // ✅ Disabled
              />
            </Box>

            {/* Members */}
            <Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Members
              </Typography>
              {loadingMembers ? (
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: 1, p: 2 }}
                >
                  <CircularProgress size={20} />
                  <Typography>Loading guests...</Typography>
                </Box>
              ) : (
                <Autocomplete
                  multiple
                  id="members-autocomplete" 
                  options={availableMembers}
                  
                  isOptionEqualToValue={(option, value) => option.id === value.id}
                  
                  getOptionLabel={(option) =>
                    `${option.name} ${option.surname || ""}`
                  }
                  value={formData.members}
                  onChange={handleMembersChange}
                  disabled={availableMembers.length === 0 || isReadOnly} // ✅ Disabled
                  renderTags={(value, getTagProps) =>
                    value.map((option, index) => {
                      const { key, ...tagProps } = getTagProps({ index });
                      return (
                        <Chip
                          key={option.id} 
                          {...tagProps}  
                          label={`${option.name} ${option.surname || ""}`}
                          size="small"
                          icon={<PersonIcon />}
                        />
                      );
                    })
                  }
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      placeholder={
                        availableMembers.length > 0
                          ? "Search and select members"
                          : "No guests available for this event"
                      }
                      error={!!errors.members}
                      helperText={errors.members}
                    />
                  )}
                />
              )}
              {availableMembers.length === 0 && !loadingMembers && (
                <Typography
                  variant="caption"
                  color="warning.main"
                  sx={{ mt: 1, display: "block" }}
                >
                  No guests found for this event. Please add guests to the event
                  first.
                </Typography>
              )}
            </Box>

            {/* Multiple Transport Requirements */}
            {formData.transports.map((transport, index) => (
              <Box
                key={index}
                sx={{ border: "1px solid #eee", borderRadius: 2, p: 2, mb: 2 }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 2,
                  }}
                >
                  <Typography variant="h6" color="text.primary">
                    Transport Requirement {index + 1}
                  </Typography>
                  {index > 0 && (
                    <Button
                      variant="outlined"
                      color="error"
                      onClick={() => handleDeleteTransport(index)}
                      startIcon={<DeleteIcon />}
                      disabled={isReadOnly} // ✅ Disabled
                    >
                      Delete
                    </Button>
                  )}
                </Box>

                {/* Mode */}
                <FormControl
                  fullWidth
                  error={!!errors[`modeOfTransport-${index}`]}
                >
                  <Select
                    value={transport.modeOfTransport}
                    disabled={isReadOnly} // ✅ Disabled
                    onChange={(e) =>
                      handleTransportChange(
                        index,
                        "modeOfTransport",
                        e.target.value
                      )
                    }
                    displayEmpty
                  >
                    <MenuItem value="" disabled>
                      <em>Select transport mode</em>
                    </MenuItem>
                    {transportModes.map((mode) => (
                      <MenuItem key={mode.value} value={mode.value}>
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 1 }}
                        >
                          {mode.icon}
                          {mode.label}
                        </Box>
                      </MenuItem>
                    ))}
                  </Select>
                  {errors[`modeOfTransport-${index}`] && (
                    <Typography variant="caption" color="error">
                      {errors[`modeOfTransport-${index}`]}
                    </Typography>
                  )}
                </FormControl>

                <TextField
                  fullWidth
                  sx={{ mt: 2 }}
                  placeholder="Enter Departure Point"
                  value={transport.pickupPoint}
                  onChange={(e) =>
                    handleTransportChange(index, "pickupPoint", e.target.value)
                  }
                  error={!!errors[`pickupPoint-${index}`]}
                  helperText={errors[`pickupPoint-${index}`]}
                  disabled={isReadOnly} // ✅ Disabled
                />

                <TextField
                  fullWidth
                  sx={{ mt: 2 }}
                  placeholder="Enter Arrival Point"
                  value={transport.dropPoint}
                  onChange={(e) =>
                    handleTransportChange(index, "dropPoint", e.target.value)
                  }
                  error={!!errors[`dropPoint-${index}`]}
                  helperText={errors[`dropPoint-${index}`]}
                  disabled={isReadOnly} // ✅ Disabled
                />

                {/* Transport Name */}
                <TextField
                  fullWidth
                  sx={{ mt: 2 }}
                  placeholder="e.g. SpiceJet SG 123, Uber"
                  value={transport.transportName}
                  onChange={(e) =>
                    handleTransportChange(
                      index,
                      "transportName",
                      e.target.value
                    )
                  }
                  error={!!errors[`transportName-${index}`]}
                  helperText={errors[`transportName-${index}`]}
                  disabled={isReadOnly} // ✅ Disabled
                />

                {/* Date */}
                <LocalizationProvider dateAdapter={AdapterDateFns}>
                  <DatePicker
                    value={transport.date}
                    disabled={isReadOnly} // ✅ Disabled
                    onChange={(date) =>
                      handleTransportChange(index, "date", date)
                    }
                    slotProps={{
                      textField: {
                        fullWidth: true,
                        sx: { mt: 2 },
                        error: !!errors[`date-${index}`],
                        helperText: errors[`date-${index}`],
                      },
                    }}
                  />
                </LocalizationProvider>

                {/* Timing */}
                <LocalizationProvider dateAdapter={AdapterDateFns}>
                  <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
                    <Box sx={{ flex: 1 }}>
                      <TimePicker
                        value={parseTimeString(transport.departureTime)}
                        disabled={isReadOnly} // ✅ Disabled
                        onChange={(time) =>
                          handleTransportChange(
                            index,
                            "departureTime",
                            time ? format(time, "HH:mm") : ""
                          )
                        }
                        slotProps={{
                          textField: {
                            fullWidth: true,
                            placeholder: "Departure Time",
                            error: !!errors[`departureTime-${index}`],
                            helperText: errors[`departureTime-${index}`],
                          },
                        }}
                      />
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <TimePicker
                        value={parseTimeString(transport.arrivalTime)}
                        disabled={isReadOnly} // ✅ Disabled
                        onChange={(time) =>
                          handleTransportChange(
                            index,
                            "arrivalTime",
                            time ? format(time, "HH:mm") : ""
                          )
                        }
                        slotProps={{
                          textField: {
                            fullWidth: true,
                            placeholder: "Arrival Time",
                            error: !!errors[`arrivalTime-${index}`],
                            helperText: errors[`arrivalTime-${index}`],
                          },
                        }}
                      />
                    </Box>
                  </Box>
                </LocalizationProvider>

                {/* Notes */}
                <TextField
                  fullWidth
                  multiline
                  rows={2}
                  placeholder="Notes..."
                  sx={{ mt: 2 }}
                  value={transport.notes}
                  onChange={(e) =>
                    handleTransportChange(index, "notes", e.target.value)
                  }
                  disabled={isReadOnly} // ✅ Disabled
                />
              </Box>
            ))}

            {/* Add another transport button */}
            <Button
              variant="outlined"
              onClick={() =>
                setFormData((prev) => ({
                  ...prev,
                  transports: [
                    ...prev.transports,
                    {
                      modeOfTransport: "",
                      transportName: "",
                      departureTime: "",
                      arrivalTime: "",
                      date: new Date(),
                      notes: "",
                      pickupPoint: "",
                      dropPoint: "",
                    },
                  ],
                }))
              }
              sx={{ mt: 1 }}
              disabled={isReadOnly} // ✅ Disabled
            >
              + Add Another Transport Requirement
            </Button>
          </Box>

          {/* Action Buttons */}
          <Box
            sx={{ display: "flex", justifyContent: "flex-end", gap: 2, mt: 4 }}
          >
            <Button
              variant="contained"
              onClick={handleCreate}
              disabled={
                submitting || loadingMembers || availableMembers.length === 0 || isReadOnly // ✅ Disabled
              }
              sx={{
                backgroundColor: "#e91e63",
                "&:hover": { backgroundColor: "#d81b60" },
              }}
            >
              {submitting ? (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <CircularProgress size={16} sx={{ color: "white" }} />
                  Creating...
                </Box>
              ) : (
                "Create Transport"
              )}
            </Button>
          </Box>
        </CardContent>
      </Card>

      <CustomSnackbar
        open={snackbar.open}
        message={snackbar.message}
        severity={
          snackbar.severity === "warning"
            ? "warning"
            : snackbar.severity === "error"
            ? "error"
            : "success"
        }
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
      />
    </Container>
  );
};

export default withAuth(CreateTransport);