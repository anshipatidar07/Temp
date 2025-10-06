// "use client";
// import React, { useState, useEffect, forwardRef } from "react";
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
//   Snackbar,
//   SelectChangeEvent,
// } from "@mui/material";
// import MuiAlert, { AlertProps } from '@mui/material/Alert';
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
// import { useSession } from "next-auth/react";
// import { useSelector } from "react-redux";
// import { RootState } from '../lib/store';

// const Alert = forwardRef<HTMLDivElement, AlertProps>(function Alert(props, ref) {
//     return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
// });

// // --- TYPE DEFINITIONS ---
// interface BackendGuest {
//   id: string;
//   first_name: string;
//   last_name: string;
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

// export const CreateTransportForm: React.FC<CreateTransportProps> = ({
//   onSave,
// }) => {
//   const API_BASE_URL = "http://localhost:5000";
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
//   const { data: session } = useSession();

//   useEffect(() => {
//     const fetchGuests = async () => {
//       if (!selectedEvent?.id || !session?.accessToken) {
//         setLoadingMembers(false);
//         return;
//       }
//       try {
//         setLoadingMembers(true);
//         const res = await fetch(
//           `${API_BASE_URL}/api/eventguest/by-event?eventId=${selectedEvent.id}`,
//           {
//             headers: {
//               "Content-Type": "application/json",
//               "Authorization": `Bearer ${session.accessToken}`,
//             },
//           }
//         );

//         if (!res.ok) {
//           const errorData = await res.json().catch(() => ({}));
//           throw new Error(
//             errorData.error ||
//               `Failed to fetch guests: ${res.status}`
//           );
//         }

//         const data = await res.json();
//         const guests: BackendGuest[] = data.guests || [];

//         if (!Array.isArray(guests)) {
//           throw new Error("Invalid guests data format received from API");
//         }
        
//         const mapped: Member[] = guests.map((g) => ({
//           id: g.id || '',
//           name: g.first_name || "Unknown",
//           surname: g.last_name || "",
//           email: g.email || "no-email@example.com",
//         }));
//         setAvailableMembers(mapped);

//       } catch (err: unknown) {
//         const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
//         setSnackbar({ open: true, message: `Failed to load guests: ${errorMessage}`, severity: "error" });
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

//   const handleInputChange = (field: keyof TransportFormData) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     setFormData((prev) => ({ ...prev, [field]: event.target.value }));
//   };

//   const handleMembersChange = (event: React.SyntheticEvent, newValue: Member[]) => {
//     setFormData((prev) => ({ ...prev, members: newValue }));
//   };
  
//   const handleTransportChange = (
//     index: number,
//     field: keyof TransportRequirement,
//     value: string | Date | null
//   ) => {
//     setFormData((prev) => {
//         const updatedTransports = [...prev.transports];
//         const transportToUpdate = updatedTransports[index];
//         if (transportToUpdate) {
//             (transportToUpdate as any)[field] = value;
//         }
//         return { ...prev, transports: updatedTransports };
//     });
//   };

//   const validateForm = (): boolean => {
//     const newErrors: Record<string, string> = {};
//     if (!formData.title.trim()) newErrors.title = "Title is required";
//     if (formData.members.length === 0) newErrors.members = "At least one member is required";

//     formData.transports.forEach((t, i) => {
//       if (!t.modeOfTransport) newErrors[`modeOfTransport-${i}`] = "Mode of transport is required";
//       if (!t.transportName.trim()) newErrors[`transportName-${i}`] = "Transport name is required";
//       if (!t.date) newErrors[`date-${i}`] = "Date is required";
//       if (!t.departureTime) newErrors[`departureTime-${i}`] = "Departure time is required";
//       if (!t.arrivalTime) newErrors[`arrivalTime-${i}`] = "Arrival time is required";
//     });

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const submitToApi = async (data: TransportFormData, isDraft: boolean) => {
//     if (!validateForm()) {
//         setSnackbar({ open: true, message: 'Please fill all required fields.', severity: 'error' });
//         return;
//     }
//     try {
//       setSubmitting(true);
//       const payloads = data.transports.map((t) => {
//         const datePart = t.date ? format(t.date, 'yyyy-MM-dd') : '';
//         const timePart = t.departureTime || '00:00';
//         const combinedPickupAt = datePart && timePart ? new Date(`${datePart}T${timePart}:00`).toISOString() : null;

//         return {
//           pickupAt: combinedPickupAt,
//           transportId: t.transportName,
//           transportMode: t.modeOfTransport,
//           title: data.title,
//           pickupPoint: "",
//           dropPoint: "",
//           serviceType: "Pickup",
//           notes: t.notes,
//           guests: data.members.map((m) => m.id),
//         };
//       });

//       for (const p of payloads) {
//         const res = await fetch(`${API_BASE_URL}/api/transport/create/${selectedEvent?.id}`, {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             "Authorization": `Bearer ${session?.accessToken || ""}`,
//           },
//           body: JSON.stringify(p),
//         });

//         if (!res.ok) {
//           const err = await res.json();
//           throw new Error(err.error || `API request failed: ${res.status}`);
//         }
//       }

//       if (onSave) onSave(data, isDraft);
//       setSnackbar({
//         open: true,
//         message: isDraft ? "Draft saved successfully!" : "Transport created successfully!",
//         severity: "success",
//       });
//     } catch (e: unknown) {
//       const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred';
//       setSnackbar({ open: true, message: errorMessage, severity: "error" });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleCreate = () => submitToApi(formData, false);
//   const handleSaveAsDraft = () => submitToApi(formData, true);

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

//             <Box>
//               <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
//                 Members
//               </Typography>
//               {loadingMembers ? (
//                 <Box sx={{ display: "flex", alignItems: "center", gap: 1, p: 2 }}>
//                   <CircularProgress size={20} />
//                   <Typography>Loading guests...</Typography>
//                 </Box>
//               ) : (
//                 <Autocomplete
//                   multiple
//                   options={availableMembers}
//                   getOptionLabel={(option) => `${option.name} ${option.surname || ""}`}
//                   value={formData.members}
//                   onChange={handleMembersChange}
//                   isOptionEqualToValue={(option, value) => option.id === value.id}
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
//                       placeholder={availableMembers.length > 0 ? "Search and select members" : "No guests available"}
//                       error={!!errors.members}
//                       helperText={errors.members}
//                     />
//                   )}
//                   disabled={availableMembers.length === 0}
//                 />
//               )}
//             </Box>

//             {formData.transports.map((transport, index) => (
//               <Box key={index} sx={{ border: "1px solid #eee", borderRadius: 2, p: 2, mb: 2 }}>
//                 <Typography variant="h6" color="text.primary" sx={{ mb: 2 }}>
//                   Transport Requirement {index + 1}
//                 </Typography>

//                 <FormControl fullWidth error={!!errors[`modeOfTransport-${index}`]}>
//                   <Select
//                     value={transport.modeOfTransport}
//                     onChange={(e) => handleTransportChange(index, "modeOfTransport", e.target.value)}
//                     displayEmpty
//                   >
//                     <MenuItem value="" disabled><em>Select transport mode</em></MenuItem>
//                     {transportModes.map((mode) => (
//                       <MenuItem key={mode.value} value={mode.value}>
//                         <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                           {mode.icon} {mode.label}
//                         </Box>
//                       </MenuItem>
//                     ))}
//                   </Select>
//                 </FormControl>

//                 <TextField
//                   fullWidth
//                   sx={{ mt: 2 }}
//                   placeholder="e.g. SpiceJet SG 123, Uber"
//                   value={transport.transportName}
//                   onChange={(e) => handleTransportChange(index, "transportName", e.target.value)}
//                   error={!!errors[`transportName-${index}`]}
//                   helperText={errors[`transportName-${index}`]}
//                 />

//                 <LocalizationProvider dateAdapter={AdapterDateFns}>
//                   <DatePicker
//                     value={transport.date}
//                     onChange={(date) => handleTransportChange(index, "date", date)}
//                     slotProps={{ textField: { fullWidth: true, sx: { mt: 2 }, error: !!errors[`date-${index}`], helperText: errors[`date-${index}`] } }}
//                   />
//                   <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
//                     <TimePicker
//                       value={transport.departureTime ? new Date(`1970-01-01T${transport.departureTime}`) : null}
//                       onChange={(time) => handleTransportChange(index, "departureTime", time ? format(time, "HH:mm") : "")}
//                       slotProps={{ textField: { fullWidth: true, placeholder: "Departure Time", error: !!errors[`departureTime-${index}`], helperText: errors[`departureTime-${index}`] } }}
//                     />
//                     <TimePicker
//                       value={transport.arrivalTime ? new Date(`1970-01-01T${transport.arrivalTime}`) : null}
//                       onChange={(time) => handleTransportChange(index, "arrivalTime", time ? format(time, "HH:mm") : "")}
//                       slotProps={{ textField: { fullWidth: true, placeholder: "Arrival Time", error: !!errors[`arrivalTime-${index}`], helperText: errors[`arrivalTime-${index}`] } }}
//                     />
//                   </Box>
//                 </LocalizationProvider>

//                 <TextField
//                   fullWidth multiline rows={2} placeholder="Notes..." sx={{ mt: 2 }}
//                   value={transport.notes}
//                   onChange={(e) => handleTransportChange(index, "notes", e.target.value)}
//                 />
//               </Box>
//             ))}

//             <Button
//               variant="outlined"
//               onClick={() =>
//                 setFormData((prev) => ({
//                   ...prev,
//                   transports: [...prev.transports, { modeOfTransport: "", transportName: "", departureTime: "", arrivalTime: "", date: new Date(), notes: "" }],
//                 }))
//               }
//               sx={{ mt: 1 }}
//             >
//               + Add Another Transport Requirement
//             </Button>
//           </Box>

//           <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2, mt: 4 }}>
//             <Button variant="outlined" onClick={handleSaveAsDraft} disabled={submitting || loadingMembers}>
//               {submitting ? <CircularProgress size={24} /> : "Save as Draft"}
//             </Button>
//             <Button
//               variant="contained"
//               onClick={handleCreate}
//               disabled={submitting || loadingMembers || availableMembers.length === 0}
//               sx={{ backgroundColor: "#e91e63", "&:hover": { backgroundColor: "#d81b60" } }}
//             >
//               {submitting ? <CircularProgress size={24} color="inherit" /> : "Create Transport"}
//             </Button>
//           </Box>
//         </CardContent>
//       </Card>
//       <Snackbar
//         open={snackbar.open}
//         autoHideDuration={6000}
//         onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
//       >
//         <Alert
//           onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
//           severity={snackbar.severity}
//           variant="filled"
//         >
//           {snackbar.message}
//         </Alert>
//       </Snackbar>
//     </Container>
//   );
// };

"use client";
import React, { useState, useEffect, forwardRef } from "react";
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
} from "@mui/material";
import MuiAlert, { AlertProps } from '@mui/material/Alert';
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
import { RootState } from '../lib/store';

const Alert = forwardRef<HTMLDivElement, AlertProps>(function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

// --- TYPE DEFINITIONS ---
interface BackendGuest {
  id: string;
  first_name: string;
  last_name: string;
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

export const CreateTransportForm: React.FC<CreateTransportProps> = ({
  onSave,
}) => {
  const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}`;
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
  }>({ open: false, message: "", severity: "success" });

  const selectedEvent = useSelector(
    (state: RootState) => state.event.selectedEvent
  );
  const { data: session } = useSession();

  useEffect(() => {
    const fetchGuests = async () => {
      if (!selectedEvent?.id || !session?.accessToken) {
        setLoadingMembers(false);
        return;
      }
      try {
        setLoadingMembers(true);
        const res = await fetch(
          `${API_BASE_URL}/api/eventguest/by-event?eventId=${selectedEvent.id}`,
          {
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${session.accessToken}`,
            },
          }
        );

        if (!res.ok) {
          const errorData = await res.json().catch(() => ({}));
          throw new Error(
            errorData.error || `Failed to fetch guests: ${res.status}`
          );
        }

        const data = await res.json();
        const guests: BackendGuest[] = data.guests || [];

        if (!Array.isArray(guests)) {
          throw new Error("Invalid guests data format received from API");
        }
        
        const mapped: Member[] = guests.map((g) => ({
          id: g.id || '',
          name: g.first_name || "Unknown",
          surname: g.last_name || "",
          email: g.email || "no-email@example.com",
        }));
        setAvailableMembers(mapped);

      } catch (err: unknown) {
        const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
        setSnackbar({ open: true, message: `Failed to load guests: ${errorMessage}`, severity: "error" });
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

  const handleInputChange = (field: keyof TransportFormData) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleMembersChange = (event: React.SyntheticEvent, newValue: Member[]) => {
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
            // FIX: This is the safe way to update a dynamic property, avoiding 'any'.
            updatedTransports[index] = {
                ...transportToUpdate,
                [field]: value,
            };
        }
        return { ...prev, transports: updatedTransports };
    });
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (formData.members.length === 0) newErrors.members = "At least one member is required";

    formData.transports.forEach((t, i) => {
      if (!t.modeOfTransport) newErrors[`modeOfTransport-${i}`] = "Mode of transport is required";
      if (!t.transportName.trim()) newErrors[`transportName-${i}`] = "Transport name is required";
      if (!t.date) newErrors[`date-${i}`] = "Date is required";
      if (!t.departureTime) newErrors[`departureTime-${i}`] = "Departure time is required";
      if (!t.arrivalTime) newErrors[`arrivalTime-${i}`] = "Arrival time is required";
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submitToApi = async (data: TransportFormData, isDraft: boolean) => {
    if (!validateForm()) {
        setSnackbar({ open: true, message: 'Please fill all required fields.', severity: 'error' });
        return;
    }
    try {
      setSubmitting(true);
      const payloads = data.transports.map((t) => {
        const datePart = t.date ? format(t.date, 'yyyy-MM-dd') : '';
        const timePart = t.departureTime || '00:00';
        const combinedPickupAt = datePart && timePart ? new Date(`${datePart}T${timePart}:00`).toISOString() : null;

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

      for (const p of payloads) {
        const res = await fetch(`${API_BASE_URL}/api/transport/create/${selectedEvent?.id}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${session?.accessToken || ""}`,
          },
          body: JSON.stringify(p),
        });

        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.error || `API request failed: ${res.status}`);
        }
      }

      if (onSave) onSave(data, isDraft);
      setSnackbar({
        open: true,
        message: isDraft ? "Draft saved successfully!" : "Transport created successfully!",
        severity: "success",
      });
    } catch (e: unknown) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred';
      setSnackbar({ open: true, message: errorMessage, severity: "error" });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCreate = () => submitToApi(formData, false);
  const handleSaveAsDraft = () => submitToApi(formData, true);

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
            <Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Members
              </Typography>
              {loadingMembers ? (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, p: 2 }}>
                  <CircularProgress size={20} />
                  <Typography>Loading guests...</Typography>
                </Box>
              ) : (
                <Autocomplete
                  multiple
                  options={availableMembers}
                  getOptionLabel={(option) => `${option.name} ${option.surname || ""}`.trim()}
                  value={formData.members}
                  onChange={handleMembersChange}
                  isOptionEqualToValue={(option, value) => option.id === value.id}
                  renderTags={(value, getTagProps) =>
                    value.map((option, index) => (
                      <Chip
                        {...getTagProps({ index })}
                        key={option.id}
                        label={`${option.name} ${option.surname || ""}`.trim()}
                        size="small"
                        icon={<PersonIcon />}
                      />
                    ))
                  }
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      placeholder={availableMembers.length > 0 ? "Search and select members" : "No guests available"}
                      error={!!errors.members}
                      helperText={errors.members}
                    />
                  )}
                  disabled={availableMembers.length === 0}
                />
              )}
            </Box>
            {formData.transports.map((transport, index) => (
              <Box key={index} sx={{ border: "1px solid #eee", borderRadius: 2, p: 2, mb: 2 }}>
                <Typography variant="h6" color="text.primary" sx={{ mb: 2 }}>
                  Transport Requirement {index + 1}
                </Typography>

                <FormControl fullWidth error={!!errors[`modeOfTransport-${index}`]}>
                  <Select
                    value={transport.modeOfTransport}
                    onChange={(e) => handleTransportChange(index, "modeOfTransport", e.target.value)}
                    displayEmpty
                  >
                    <MenuItem value="" disabled><em>Select transport mode</em></MenuItem>
                    {transportModes.map((mode) => (
                      <MenuItem key={mode.value} value={mode.value}>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                          {mode.icon} {mode.label}
                        </Box>
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <TextField
                  fullWidth sx={{ mt: 2 }} placeholder="e.g. SpiceJet SG 123, Uber"
                  value={transport.transportName}
                  onChange={(e) => handleTransportChange(index, "transportName", e.target.value)}
                  error={!!errors[`transportName-${index}`]}
                  helperText={errors[`transportName-${index}`]}
                />

                <LocalizationProvider dateAdapter={AdapterDateFns}>
                  <DatePicker
                    value={transport.date}
                    onChange={(date) => handleTransportChange(index, "date", date)}
                    slotProps={{ textField: { fullWidth: true, sx: { mt: 2 }, error: !!errors[`date-${index}`], helperText: errors[`date-${index}`] } }}
                  />
                  <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
                    <TimePicker
                      value={transport.departureTime ? new Date(`1970-01-01T${transport.departureTime}`) : null}
                      onChange={(time) => handleTransportChange(index, "departureTime", time ? format(time, "HH:mm") : "")}
                      slotProps={{ textField: { fullWidth: true, label: "Departure Time", error: !!errors[`departureTime-${index}`], helperText: errors[`departureTime-${index}`] } }}
                    />
                    <TimePicker
                      value={transport.arrivalTime ? new Date(`1970-01-01T${transport.arrivalTime}`) : null}
                      onChange={(time) => handleTransportChange(index, "arrivalTime", time ? format(time, "HH:mm") : "")}
                      slotProps={{ textField: { fullWidth: true, label: "Arrival Time", error: !!errors[`arrivalTime-${index}`], helperText: errors[`arrivalTime-${index}`] } }}
                    />
                  </Box>
                </LocalizationProvider>

                <TextField
                  fullWidth multiline rows={2} placeholder="Notes..." sx={{ mt: 2 }}
                  value={transport.notes}
                  onChange={(e) => handleTransportChange(index, "notes", e.target.value)}
                />
              </Box>
            ))}

            <Button
              variant="outlined"
              onClick={() =>
                setFormData((prev) => ({
                  ...prev,
                  transports: [...prev.transports, { modeOfTransport: "", transportName: "", departureTime: "", arrivalTime: "", date: new Date(), notes: "" }],
                }))
              }
              sx={{ mt: 1 }}
            >
              + Add Another Transport Requirement
            </Button>
          </Box>

          <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2, mt: 4 }}>
            <Button variant="outlined" onClick={handleSaveAsDraft} disabled={submitting || loadingMembers}>
              {submitting ? <CircularProgress size={24} /> : "Save as Draft"}
            </Button>
            <Button
              variant="contained"
              onClick={handleCreate}
              disabled={submitting || loadingMembers || availableMembers.length === 0}
              sx={{ backgroundColor: "#e91e63", "&:hover": { backgroundColor: "#d81b60" } }}
            >
              {submitting ? <CircularProgress size={24} color="inherit" /> : "Create Transport"}
            </Button>
          </Box>
        </CardContent>
      </Card>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
      >
        <Alert
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
          severity={snackbar.severity}
          variant="filled"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};