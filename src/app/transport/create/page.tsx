// "use client";
// import React, { useState, useEffect } from "react";
// import {
//   Box,
//   Card,
//   CardContent,
//   TextField,
//   Button,
//   Typography,
//   Container,
//   Grid,
//   Select,
//   MenuItem,
//   FormControl,
//   Chip,
//   Autocomplete,
//   CircularProgress,
//   Snackbar,
//   Alert,
// } from "@mui/material";
// import { withAuth } from "../../../components/withAuth";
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
// } from "@mui/icons-material";
// import { format } from "date-fns";
// import { useSession } from "next-auth/react"; // Import useSession
// import { useSelector } from "react-redux";
// import { RootState } from '../../../lib/store'; // Import RootState

// interface Member {
//   id: string;
//   name: string;
//   email: string;
//   surname?: string; // add this
// }

// interface TransportRequirement {
//   modeOfTransport: string;
//   transportName: string;
//   departureTime: string;
//   arrivalTime: string;
//   date: Date | null;
//   notes: string;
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

// const CreateTransport: React.FC<CreateTransportProps> = ({
//   onClose,
//   onSave,
// }) => {
//   // Constants - these should be moved to environment variables
//    const API_BASE_URL = "http://localhost:5000";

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
//   const { data: session } = useSession(); // Get session data

//   // Fetch guests (members) for this event
//   useEffect(() => {
//     const fetchGuests = async () => {
//       try {
//         setLoadingMembers(true);
 
//         const res = await fetch(
//           `${API_BASE_URL}/api/eventguest/event/${selectedEvent?.id}`,
//           {
//             method: "GET",
//             headers: {
//               "Content-Type": "application/json",
//               Authorization: `Bearer ${session?.accessToken || ""}`, // safer null check
//             },
//           }
//         );
//         console.log("response: ", res);

//         if (!res.ok) {
//           const errorData = await res.json().catch(() => ({}));
//           throw new Error(
//             errorData.error ||
//               `Failed to fetch guests: ${res.status} ${res.statusText}`
//           );
//         }

//         const data = await res.json();
//         console.log("Guests data received:", data);

//         // Handle different response formats
//         let guests = data;
//         if (data.data) guests = data.data; // If wrapped in data property
//         if (data.guests) guests = data.guests; // If wrapped in guests property

//         if (!Array.isArray(guests)) {
//           console.error("Unexpected guests data format:", guests);
//           throw new Error("Invalid guests data format received from API");
//         }

//         // Map the guests to Member interface
//         const mapped: Member[] = guests.map((g: any) => ({
//           id: g._id || g.id,
//           name: g.first_name || "Unknown Name",
//           surname: g.last_name || "Unkown name",
//           email: g.email || "Unknown email",
//         }));

//         console.log("Mapped members:", mapped);
//         setAvailableMembers(mapped);

//         if (mapped.length === 0) {
//           setSnackbar({
//             open: true,
//             message: "No guests found for this event. Please add guests first.",
//             severity: "warning",
//           });
//         }
//       } catch (err: any) {
//         console.error("Error fetching guests:", err);
//         setSnackbar({
//           open: true,
//           message: `Failed to load guests: ${err.message}`,
//           severity: "error",
//         });

//         // Fallback to empty array if API fails
//         setAvailableMembers([]);
//       } finally {
//         setLoadingMembers(false);
//       }
//     };

//     fetchGuests();
//   }, []);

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

//   const handleMembersChange = (event: any, newValue: Member[]) => {
//     setFormData((prev) => ({ ...prev, members: newValue }));
//   };

//   const handleTransportChange = (
//     index: number,
//     field: keyof TransportRequirement,
//     value: any
//   ) => {
//     setFormData((prev) => {
//       const updated = [...prev.transports];
//       updated[index] = { ...updated[index], [field]: value };
//       return { ...prev, transports: updated };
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
//     });

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const submitToApi = async (data: TransportFormData, isDraft: boolean) => {
//     try {
//       setSubmitting(true);

//       // Flatten into payloads for backend API
//       const payloads = data.transports.map((t) => {
//           // Combine date (t.date) and departure time (t.departureTime) for pickupAt
//          const datePart = t.date ? format(t.date, 'yyyy-MM-dd') : '';
//           const timePart = t.departureTime || '00:00'; // Default to midnight if not provided
//           const combinedPickupAt = datePart && timePart
//              ? new Date(`${datePart}T${timePart}:00`).toISOString() // Ensure ISO format for backend
//              : null;
  
//            return {
//              // eventId is passed via URL params, so it's removed from the body payload
//              pickupAt: combinedPickupAt, // This will be the departure date and time
//              transportId: t.transportName,
//             transportMode: t.modeOfTransport,
//              title: data.title,
//              // Removed 'arrival' and 'destination' from payload as they were time strings
//              // and didn't directly map to the 'pickupPoint'/'dropPoint' location fields in backend.
//              pickupPoint: "", // Default empty as no UI for this yet
//              dropPoint: "",   // Default empty as no UI for this yet
//             serviceType: "Pickup", // Default from schema.prisma
//             notes: t.notes,
//             guests: data.members.map((m) => m.id), // Mongoose will automatically convert string IDs to ObjectIds
//             // isDraft is a frontend-only flag, removed from backend payload
//            };
//         });

//       console.log("Submitting transport payloads:", payloads);

//       // Call API for each transport requirement
//       for (const p of payloads) {
//         const res = await fetch(`${API_BASE_URL}/api/transport/create/${selectedEvent?.id}`, {
//           method: "POST",
//         headers: {
//               "Content-Type": "application/json",
//               Authorization: `Bearer ${session?.accessToken || ""}`, // safer null check
//             },
//           body: JSON.stringify(p),
//         });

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
//     } catch (e: any) {
//       console.error("Error submitting transport:", e);
//       setSnackbar({
//         open: true,
//         message: e?.message || "Something went wrong while creating transport.",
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
//                   multiple
//                   options={availableMembers}
//                   getOptionLabel={(option) =>
//                     `${option.name} ${option.surname || ""}`
//                   }
//                   value={formData.members}
//                   onChange={handleMembersChange}
//                   renderTags={(value, getTagProps) =>
//                     value.map((option, index) => (
//                       <Chip
//                         {...getTagProps({ index })}
//                         key={option.id}
//                         label={`${option.name} ${option.surname || ""}`}
//                         size="small"
//                         icon={<PersonIcon />}
//                       />
//                     ))
//                   }
//                   renderInput={(params) => (
//                     <TextField
//                       {...params}
//                       placeholder={
//                         availableMembers.length > 0
//                           ? "Search and select members"
//                           : "No guests available for this event"
//                       }
//                       error={!!errors.members}
//                       helperText={errors.members}
//                     />
//                   )}
//                   disabled={availableMembers.length === 0}
//                 />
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
//                 <Typography variant="h6" color="text.primary" sx={{ mb: 2 }}>
//                   Transport Requirement {index + 1}
//                 </Typography>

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
//                         value={
//                           transport.departureTime
//                             ? new Date(`1970-01-01T${transport.departureTime}`)
//                             : null
//                         }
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
//                         value={
//                           transport.arrivalTime
//                             ? new Date(`1970-01-01T${transport.arrivalTime}`)
//                             : null
//                         }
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
//               variant="outlined"
//               onClick={handleSaveAsDraft}
//               disabled={submitting || loadingMembers}
//             >
//               {submitting ? (
//                 <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                   <CircularProgress size={16} />
//                   Saving...
//                 </Box>
//               ) : (
//                 "Save as Draft"
//               )}
//             </Button>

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

//       <Snackbar
//         open={snackbar.open}
//         autoHideDuration={6000}
//         onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
//         anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
//       >
//         <Alert
//           severity={snackbar.severity}
//           onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
//           variant="filled"
//         >
//           {snackbar.message}
//         </Alert>
//       </Snackbar>
//     </Container>
//   );
// };

// export default withAuth(CreateTransport);
"use client";
import React, { useState, useEffect } from "react";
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
  Snackbar,
  Alert,
} from "@mui/material";
import { withAuth } from "../../../components/withAuth";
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
} from "@mui/icons-material";
import { format } from "date-fns";
import { useSession } from "next-auth/react";
import { useSelector } from "react-redux";
import { RootState } from '../../../lib/store';

// --- TYPE DEFINITIONS ---

// Describes the guest data structure coming from the backend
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
  departureTime: string;
  arrivalTime: string;
  date: Date | null;
  notes: string;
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

const CreateTransport: React.FC<CreateTransportProps> = ({
  onSave,
}) => {
  const API_BASE_URL = "http://localhost:5000";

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

        // FIX: Used the BackendGuest interface to avoid using 'any'
        const mapped: Member[] = guests.map((g: BackendGuest) => ({
          id: g._id || g.id || '',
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
      // FIX: Use 'unknown' for type-safe error handling
      } catch (err: unknown) {
        const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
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
  // FIX: Added missing dependencies to the dependency array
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

  // FIX: Added correct type for the Autocomplete event
  const handleMembersChange = (event: React.SyntheticEvent, newValue: Member[]) => {
    setFormData((prev) => ({ ...prev, members: newValue }));
  };

  // FIX: Typed the 'value' parameter to avoid using 'any'
  const handleTransportChange = (
    index: number,
    field: keyof TransportRequirement,
    value: string | Date | null
  ) => {
    setFormData((prev) => {
      const updatedTransports = [...prev.transports];
      const transportToUpdate = updatedTransports[index];
      if (transportToUpdate) {
        // The spread operator with a dynamic key can be tricky for TypeScript.
        // A type assertion is a clean way to handle this known limitation.
        updatedTransports[index] = {
            ...transportToUpdate,
            [field]: value,
        } as TransportRequirement;
      }
      return { ...prev, transports: updatedTransports };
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
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submitToApi = async (data: TransportFormData, isDraft: boolean) => {
    try {
      setSubmitting(true);

      const payloads = data.transports.map((t) => {
          const datePart = t.date ? format(t.date, 'yyyy-MM-dd') : '';
          const timePart = t.departureTime || '00:00';
          const combinedPickupAt = datePart && timePart
            ? new Date(`${datePart}T${timePart}:00`).toISOString()
            : null;

          return {
            pickupAt: combinedPickupAt,
            transportId: t.transportName,
            transportMode: t.modeOfTransport,
            title: data.title,
            pickupPoint: "",
            dropPoint: "",
            serviceType: "Pickup",
            notes: t.notes,
            guests: data.members.map((m) => m.id),
          };
      });

      console.log("Submitting transport payloads:", payloads);

      for (const p of payloads) {
        const res = await fetch(`${API_BASE_URL}/api/transport/create/${selectedEvent?.id}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session?.accessToken || ""}`,
          },
          body: JSON.stringify(p),
        });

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
    // FIX: Use 'unknown' for type-safe error handling
    } catch (e: unknown) {
        const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred';
        console.error("Error submitting transport:", e);
        setSnackbar({
        open: true,
        message: errorMessage || "Something went wrong while creating transport.",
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
                  options={availableMembers}
                  getOptionLabel={(option) =>
                    `${option.name} ${option.surname || ""}`
                  }
                  value={formData.members}
                  onChange={handleMembersChange}
                  renderTags={(value, getTagProps) =>
                    value.map((option, index) => (
                      <Chip
                        {...getTagProps({ index })}
                        key={option.id}
                        label={`${option.name} ${option.surname || ""}`}
                        size="small"
                        icon={<PersonIcon />}
                      />
                    ))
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
                  disabled={availableMembers.length === 0}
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
                <Typography variant="h6" color="text.primary" sx={{ mb: 2 }}>
                  Transport Requirement {index + 1}
                </Typography>

                {/* Mode */}
                <FormControl
                  fullWidth
                  error={!!errors[`modeOfTransport-${index}`]}
                >
                  <Select
                    value={transport.modeOfTransport}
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
                />

                {/* Date */}
                <LocalizationProvider dateAdapter={AdapterDateFns}>
                  <DatePicker
                    value={transport.date}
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
                        value={
                          transport.departureTime
                            ? new Date(`1970-01-01T${transport.departureTime}`)
                            : null
                        }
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
                        value={
                          transport.arrivalTime
                            ? new Date(`1970-01-01T${transport.arrivalTime}`)
                            : null
                        }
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
                    },
                  ],
                }))
              }
              sx={{ mt: 1 }}
            >
              + Add Another Transport Requirement
            </Button>
          </Box>

          {/* Action Buttons */}
          <Box
            sx={{ display: "flex", justifyContent: "flex-end", gap: 2, mt: 4 }}
          >
            <Button
              variant="outlined"
              onClick={handleSaveAsDraft}
              disabled={submitting || loadingMembers}
            >
              {submitting ? (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <CircularProgress size={16} />
                  Saving...
                </Box>
              ) : (
                "Save as Draft"
              )}
            </Button>

            <Button
              variant="contained"
              onClick={handleCreate}
              disabled={
                submitting || loadingMembers || availableMembers.length === 0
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

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
          variant="filled"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default withAuth(CreateTransport);
