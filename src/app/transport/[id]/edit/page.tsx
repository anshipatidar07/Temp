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
//   FormControl,
//   Select,
//   MenuItem,
//   Chip,
//   Autocomplete,
//   CircularProgress,
//   Snackbar,
//   Alert,
// } from "@mui/material";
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
// import { useParams, useRouter } from "next/navigation";
// import { withAuth } from "../../../../components/withAuth";
// import { useSession } from "next-auth/react";
// import { useSelector } from "react-redux";
// import { RootState } from "../../../../lib/store";
// import { EditTransportSkeleton } from "@/components/ui/skeletons/transport-id-edit-skeleton";

// // --- TYPE DEFINITIONS ---

// interface BackendGuest {
//   _id: string;
//   id?: string;
//   first_name: string;
//   last_name: string;
//   email: string;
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
//   departureTime: string; // Stores "HH:mm" string
//   arrivalTime: string;   // Stores "HH:mm" string
//   date: Date | null;
//   notes: string;
//   pickupPoint: string;
//   dropPoint: string;
// }

// interface TransportFormData {
//   title: string;
//   members: Member[];
//   transport: TransportRequirement;
// }

// const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}`;

// const EditTransport: React.FC = () => {
//   const params = useParams<{ id: string }>();
//   const id = params?.id;

//   const router = useRouter();
//   const { data: session } = useSession();
//   const { selectedEvent } = useSelector((state: RootState) => state.event);

//   const [formData, setFormData] = useState<TransportFormData | null>(null);
//   const [availableMembers, setAvailableMembers] = useState<Member[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [loadingMembers, setLoadingMembers] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [snackbar, setSnackbar] = useState<{
//     open: boolean;
//     message: string;
//     severity: "success" | "error" | "warning";
//   }>({ open: false, message: "", severity: "success" });

//   // Helper to safely parse string "HH:mm" into a Date object for MUI TimePicker
//   // 
//   const timeStringToDate = (timeStr: string) => {
//     if (!timeStr) return null;
//     const [hours, minutes] = timeStr.split(':');
//     const d = new Date();
//     d.setHours(Number(hours), Number(minutes), 0, 0);
//     return d;
//   };

//   // Fetch transport details for editing
//   useEffect(() => {
//     const fetchTransport = async () => {
//       if (!id || !session?.accessToken) {
//         setLoading(false);
//         return;
//       }
//       try {
//         const res = await fetch(`${API_BASE_URL}/api/transport/single/${id}`, {
//           headers: {
//             Authorization: `Bearer ${session.accessToken}`,
//           },
//         });
//         if (!res.ok) throw new Error("Failed to fetch transport");
//         const data = await res.json();

//         // ✅ FIX 1: Use the separate 'date' field from backend
//         const transportDate = data.date ? new Date(data.date) : null;

//         setFormData({
//           title: data.title,
//           members: data.guests.map((g: BackendGuest) => ({
//             id: g._id || g.id || "",
//             name: g.first_name,
//             surname: g.last_name,
//             email: g.email,
//           })),
//           transport: {
//             modeOfTransport: data.transportMode,
//             transportName: data.transportId || "",
            
//             // ✅ FIX 2: Use separate time strings directly. DO NOT use format() here.
//             departureTime: data.pickupTime || "", 
//             arrivalTime: data.dropTime || "",     
            
//             date: transportDate,
//             notes: data.notes || "",
//             pickupPoint: data.pickupPoint || "",
//             dropPoint: data.dropPoint || "",
//           },
//         });

//       } catch (err: unknown) {
//         const errorMessage =
//           err instanceof Error ? err.message : "An unknown error occurred";
//         console.error("Error fetching transport:", err);
//         setSnackbar({
//           open: true,
//           message: errorMessage || "Error loading transport details",
//           severity: "error",
//         });
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (id) fetchTransport();
//   }, [id, session?.accessToken]);

//   // Fetch members
//   useEffect(() => {
//     const fetchGuests = async () => {
//       if (!selectedEvent?.id || !session?.accessToken) {
//         setLoadingMembers(false);
//         return;
//       }
//       try {
//         const res = await fetch(
//           `${API_BASE_URL}/api/eventguest/event/${selectedEvent.id}`,
//           {
//             headers: {
//               Authorization: `Bearer ${session.accessToken}`,
//             },
//           }
//         );
//         if (!res.ok) throw new Error("Failed to fetch members");
//         const data = await res.json();

//         const guests = data.data || data.guests || data;
        
//         const mapped: Member[] = guests.map((g: BackendGuest) => ({
//           id: g._id || g.id || "",
//           name: g.first_name,
//           surname: g.last_name,
//           email: g.email,
//         }));

//         setAvailableMembers(mapped);
//       } catch (err: unknown) {
//         console.error("Error fetching members:", err);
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

//   const handleSave = async () => {
//     if (!formData || !selectedEvent?.id || !session?.accessToken) return;
//     if (formData.members.length === 0) {
//       setSnackbar({
//         open: true,
//         message: "At least one guest must be selected",
//         severity: "warning",
//       });
//       return;
//     }
//     try {
//       setSubmitting(true);

//       const payload = {
//         eventId: selectedEvent.id,
//         // ✅ FIX 3: Send separate fields
//         date: formData.transport.date?.toISOString(),
//         pickupTime: formData.transport.departureTime, 
//         dropTime: formData.transport.arrivalTime,
        
//         transportId: formData.transport.transportName,
//         transportMode: formData.transport.modeOfTransport,
//         title: formData.title,
//         pickupPoint: formData.transport.pickupPoint,
//         dropPoint: formData.transport.dropPoint,
//         notes: formData.transport.notes,
//         guests: formData.members.map((m) => m.id),
//       };

//       const res = await fetch(`${API_BASE_URL}/api/transport/update/${id}`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${session.accessToken}`,
//         },
//         body: JSON.stringify(payload),
//       });

//       if (!res.ok) throw new Error("Failed to update transport");

//       setSnackbar({
//         open: true,
//         message: "Transport updated successfully!",
//         severity: "success",
//       });

//       router.push(`/transport/list`); 
//     } catch (err: unknown) {
//       const errorMessage =
//         err instanceof Error ? err.message : "An unknown error occurred";
//       console.error("Error updating transport:", err);
//       setSnackbar({
//         open: true,
//         message: errorMessage || "Error updating transport",
//         severity: "error",
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   if (loading || !formData) {
//     return (
//       <EditTransportSkeleton/>
//     );
//   }

//   return (
//     <Container maxWidth="md" sx={{ py: 4 }}>
//       <Card>
//         <CardContent>
//           <Typography variant="h5" fontWeight="600" mb={2}>
//             Edit Transport Details
//           </Typography>

//           {/* Title (Locked) */}
//           <TextField
//             fullWidth
//             label="Title"
//             sx={{ mb: 2 }}
//             value={formData.title}
//             InputProps={{ readOnly: true }}
//           />

//           {/* Members */}
//           <Autocomplete
//             multiple
//             options={availableMembers}
//             isOptionEqualToValue={(option, value) => option.id === value.id}
//             getOptionLabel={(option) =>
//               `${option.name} ${option.surname || ""}`
//             }
//             value={formData.members}
//             onChange={(e, newValue: Member[]) =>
//               setFormData((prev) => prev && { ...prev, members: newValue })
//             }
//             renderTags={(value, getTagProps) =>
//               value.map((option, index) => (
//                 <Chip
//                   {...getTagProps({ index })}
//                   key={option.id}
//                   label={`${option.name} ${option.surname || ""}`}
//                   size="small"
//                   icon={<PersonIcon />}
//                 />
//               ))
//             }
//             renderInput={(params) => (
//               <TextField
//                 {...params}
//                 label="Members"
//                 placeholder="Select members"
//               />
//             )}
//             sx={{ mb: 3 }}
//           />

//           {/* Mode */}
//           <FormControl fullWidth sx={{ mb: 2 }}>
//             <Select
//               value={formData.transport.modeOfTransport}
//               onChange={(e) =>
//                 setFormData(
//                   (prev) =>
//                     prev && {
//                       ...prev,
//                       transport: {
//                         ...prev.transport,
//                         modeOfTransport: e.target.value,
//                       },
//                     }
//                 )
//               }
//               displayEmpty
//             >
//               <MenuItem value="" disabled>
//                 Select transport mode
//               </MenuItem>
//               {transportModes.map((mode) => (
//                 <MenuItem key={mode.value} value={mode.value}>
//                   <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                     {mode.icon}
//                     {mode.label}
//                   </Box>
//                 </MenuItem>
//               ))}
//             </Select>
//           </FormControl>

//           {/* Transport Name */}
//           <TextField
//             fullWidth
//             label="Transport Name"
//             sx={{ mb: 2 }}
//             value={formData.transport.transportName}
//             onChange={(e) =>
//               setFormData(
//                 (prev) =>
//                   prev && {
//                     ...prev,
//                     transport: {
//                       ...prev.transport,
//                       transportName: e.target.value,
//                     },
//                   }
//               )
//             }
//           />

//           {/* Date */}
//           <LocalizationProvider dateAdapter={AdapterDateFns}>
//             <DatePicker
//               value={formData.transport.date}
//               onChange={(date) =>
//                 setFormData(
//                   (prev) =>
//                     prev && { ...prev, transport: { ...prev.transport, date } }
//                 )
//               }
//               slotProps={{ textField: { fullWidth: true, sx: { mb: 2 } } }}
//             />
//           </LocalizationProvider>

//           {/* Departure / Arrival Times */}
//           <LocalizationProvider dateAdapter={AdapterDateFns}>
//             <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
//               <TimePicker
//                 // ✅ FIX 4: Convert state string "HH:mm" to Date object for MUI
//                 value={timeStringToDate(formData.transport.departureTime)}
//                 onChange={(time) =>
//                   setFormData(
//                     (prev) =>
//                       prev && {
//                         ...prev,
//                         transport: {
//                           ...prev.transport,
//                           // ✅ Convert Date object back to "HH:mm" string for state
//                           departureTime: time ? format(time, "HH:mm") : "",
//                         },
//                       }
//                   )
//                 }
//                 slotProps={{
//                   textField: { fullWidth: true, label: "Departure" },
//                 }}
//               />
//               <TimePicker
//                  // ✅ FIX 5: Convert state string "HH:mm" to Date object for MUI
//                 value={timeStringToDate(formData.transport.arrivalTime)}
//                 onChange={(time) =>
//                   setFormData(
//                     (prev) =>
//                       prev && {
//                         ...prev,
//                         transport: {
//                           ...prev.transport,
//                           // ✅ Convert Date object back to "HH:mm" string for state
//                           arrivalTime: time ? format(time, "HH:mm") : "",
//                         },
//                       }
//                   )
//                 }
//                 slotProps={{ textField: { fullWidth: true, label: "Arrival" } }}
//               />
//             </Box>
//           </LocalizationProvider>

//           {/* Notes */}
//           <TextField
//             fullWidth
//             multiline
//             rows={3}
//             label="Notes"
//             value={formData.transport.notes}
//             onChange={(e) =>
//               setFormData(
//                 (prev) =>
//                   prev && {
//                     ...prev,
//                     transport: { ...prev.transport, notes: e.target.value },
//                   }
//               )
//             }
//           />

//           {/* Action Buttons */}
//           <Box
//             sx={{ display: "flex", justifyContent: "flex-end", mt: 3, gap: 2 }}
//           >
//             <Button
//               variant="outlined"
//               color="secondary"
//               onClick={() => router.push("/transport/list")}
//             >
//               Discard
//             </Button>
//             <Button
//               variant="contained"
//               onClick={handleSave}
//               disabled={submitting || loadingMembers}
//               sx={{
//                 backgroundColor: "#e91e63",
//                 "&:hover": { backgroundColor: "#d81b60" },
//               }}
//             >
//               {submitting ? "Saving..." : "Save Changes"}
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

// export default withAuth(EditTransport);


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
  FormControl,
  Select,
  MenuItem,
  Chip,
  Autocomplete,
  Snackbar,
  Alert,
  CircularProgress,
} from "@mui/material";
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
import { useParams, useRouter } from "next/navigation";
import { withAuth } from "../../../../components/withAuth";
import { useSession } from "next-auth/react";
import { useSelector } from "react-redux";
import { RootState } from "../../../../lib/store";
import { EditTransportSkeleton } from "@/components/ui/skeletons/transport-id-edit-skeleton";

// --- TYPE DEFINITIONS ---

interface BackendGuest {
  _id: string;
  id?: string;
  first_name: string;
  last_name: string;
  email: string;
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
  departureTime: string; // Stores "HH:mm" string (Mapped to pickupTime)
  arrivalTime: string;   // Stores "HH:mm" string (Mapped to dropTime)
  date: Date | null;
  notes: string;
  pickupPoint: string;
  dropPoint: string;
}

interface TransportFormData {
  title: string;
  members: Member[];
  transport: TransportRequirement;
}

const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}`;

const EditTransport: React.FC = () => {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const router = useRouter();
  const { data: session } = useSession();
  const { selectedEvent } = useSelector((state: RootState) => state.event);

  const [formData, setFormData] = useState<TransportFormData | null>(null);
  const [availableMembers, setAvailableMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMembers, setLoadingMembers] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error" | "warning";
  }>({ open: false, message: "", severity: "success" });

  // --- HELPER: Convert "HH:mm" String to Date object for MUI TimePicker ---
  const timeStringToDate = (timeStr: string) => {
    if (!timeStr) return null;
    const [hours, minutes] = timeStr.split(':');
    const d = new Date();
    d.setHours(Number(hours), Number(minutes), 0, 0);
    return d;
  };

  // Fetch transport details for editing
  useEffect(() => {
    const fetchTransport = async () => {
      if (!id || !session?.accessToken) {
        setLoading(false);
        return;
      }
      try {
        const res = await fetch(`${API_BASE_URL}/api/transport/single/${id}`, {
          headers: {
            Authorization: `Bearer ${session.accessToken}`,
          },
        });
        if (!res.ok) throw new Error("Failed to fetch transport");
        const data = await res.json();

        // 1. Parse the new 'date' field (DateTime)
        const transportDate = data.date ? new Date(data.date) : null;

        setFormData({
          title: data.title,
          members: data.guests.map((g: BackendGuest) => ({
            id: g._id || g.id || "",
            name: g.first_name,
            surname: g.last_name,
            email: g.email,
          })),
          transport: {
            modeOfTransport: data.transportMode,
            transportName: data.transportId || "",
            
            // 2. Map new fields 'pickupTime' and 'dropTime' (Strings)
            departureTime: data.pickupTime || "", 
            arrivalTime: data.dropTime || "",     
            
            date: transportDate,
            notes: data.notes || "",
            pickupPoint: data.pickupPoint || "",
            dropPoint: data.dropPoint || "",
          },
        });

      } catch (err: unknown) {
        const errorMessage =
          err instanceof Error ? err.message : "An unknown error occurred";
        console.error("Error fetching transport:", err);
        setSnackbar({
          open: true,
          message: errorMessage || "Error loading transport details",
          severity: "error",
        });
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchTransport();
  }, [id, session?.accessToken]);

  // Fetch members
  useEffect(() => {
    const fetchGuests = async () => {
      if (!selectedEvent?.id || !session?.accessToken) {
        setLoadingMembers(false);
        return;
      }
      try {
        const res = await fetch(
          `${API_BASE_URL}/api/eventguest/event/${selectedEvent.id}`,
          {
            headers: {
              Authorization: `Bearer ${session.accessToken}`,
            },
          }
        );
        if (!res.ok) throw new Error("Failed to fetch members");
        const data = await res.json();

        const guests = data.data || data.guests || data;
        
        const mapped: Member[] = guests.map((g: BackendGuest) => ({
          id: g._id || g.id || "",
          name: g.first_name,
          surname: g.last_name,
          email: g.email,
        }));

        setAvailableMembers(mapped);
      } catch (err: unknown) {
        console.error("Error fetching members:", err);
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

  const handleSave = async () => {
    if (!formData || !selectedEvent?.id || !session?.accessToken) return;
    if (formData.members.length === 0) {
      setSnackbar({
        open: true,
        message: "At least one guest must be selected",
        severity: "warning",
      });
      return;
    }
    try {
      setSubmitting(true);

      const payload = {
        eventId: selectedEvent.id,
        
        // --- NEW SCHEMA MAPPING ---
        // 1. Send 'date' as ISO string
        date: formData.transport.date?.toISOString(),
        
        // 2. Send times as "HH:mm" strings directly
        pickupTime: formData.transport.departureTime, 
        dropTime: formData.transport.arrivalTime,
        // --------------------------

        transportId: formData.transport.transportName,
        transportMode: formData.transport.modeOfTransport,
        title: formData.title,
        pickupPoint: formData.transport.pickupPoint,
        dropPoint: formData.transport.dropPoint,
        notes: formData.transport.notes,
        guests: formData.members.map((m) => m.id),
      };

      const res = await fetch(`${API_BASE_URL}/api/transport/update/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.accessToken}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to update transport");

      setSnackbar({
        open: true,
        message: "Transport updated successfully!",
        severity: "success",
      });

      router.push(`/transport/list`); 
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : "An unknown error occurred";
      console.error("Error updating transport:", err);
      setSnackbar({
        open: true,
        message: errorMessage || "Error updating transport",
        severity: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || !formData) {
    return <EditTransportSkeleton />;
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Card>
        <CardContent>
          <Typography variant="h5" fontWeight="600" mb={2}>
            Edit Transport Details
          </Typography>

          {/* Title (Locked) */}
          <TextField
            fullWidth
            label="Title"
            sx={{ mb: 2 }}
            value={formData.title}
            InputProps={{ readOnly: true }}
          />

          {/* Members */}
          <Autocomplete
            multiple
            options={availableMembers}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            getOptionLabel={(option) =>
              `${option.name} ${option.surname || ""}`
            }
            value={formData.members}
            onChange={(e, newValue: Member[]) =>
              setFormData((prev) => prev && { ...prev, members: newValue })
            }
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
                label="Members"
                placeholder="Select members"
              />
            )}
            sx={{ mb: 3 }}
          />

          {/* Mode */}
          <FormControl fullWidth sx={{ mb: 2 }}>
            <Select
              value={formData.transport.modeOfTransport}
              onChange={(e) =>
                setFormData(
                  (prev) =>
                    prev && {
                      ...prev,
                      transport: {
                        ...prev.transport,
                        modeOfTransport: e.target.value,
                      },
                    }
                )
              }
              displayEmpty
            >
              <MenuItem value="" disabled>
                Select transport mode
              </MenuItem>
              {transportModes.map((mode) => (
                <MenuItem key={mode.value} value={mode.value}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    {mode.icon}
                    {mode.label}
                  </Box>
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Transport Name */}
          <TextField
            fullWidth
            label="Transport Name"
            sx={{ mb: 2 }}
            value={formData.transport.transportName}
            onChange={(e) =>
              setFormData(
                (prev) =>
                  prev && {
                    ...prev,
                    transport: {
                      ...prev.transport,
                      transportName: e.target.value,
                    },
                  }
              )
            }
          />

          {/* Date */}
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DatePicker
              label="Date"
              value={formData.transport.date}
              onChange={(date) =>
                setFormData(
                  (prev) =>
                    prev && { ...prev, transport: { ...prev.transport, date } }
                )
              }
              slotProps={{ textField: { fullWidth: true, sx: { mb: 2 } } }}
            />
          </LocalizationProvider>

          {/* Departure / Arrival Times */}
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
              <TimePicker
                label="Pickup Time"
                // Convert stored "HH:mm" string -> Date object for MUI
                value={timeStringToDate(formData.transport.departureTime)}
                // Convert Date object -> "HH:mm" string for State
                onChange={(time) =>
                  setFormData(
                    (prev) =>
                      prev && {
                        ...prev,
                        transport: {
                          ...prev.transport,
                          departureTime: time ? format(time, "HH:mm") : "",
                        },
                      }
                  )
                }
                slotProps={{
                  textField: { fullWidth: true },
                }}
              />
              <TimePicker
                label="Drop Time"
                value={timeStringToDate(formData.transport.arrivalTime)}
                onChange={(time) =>
                  setFormData(
                    (prev) =>
                      prev && {
                        ...prev,
                        transport: {
                          ...prev.transport,
                          arrivalTime: time ? format(time, "HH:mm") : "",
                        },
                      }
                  )
                }
                slotProps={{ textField: { fullWidth: true } }}
              />
            </Box>
          </LocalizationProvider>

          {/* Pickup and Drop Points */}
          <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
            <TextField
                fullWidth
                label="Pickup Point"
                value={formData.transport.pickupPoint}
                onChange={(e) =>
                    setFormData(
                        (prev) =>
                            prev && {
                                ...prev,
                                transport: {
                                    ...prev.transport,
                                    pickupPoint: e.target.value,
                                },
                            }
                    )
                }
            />
             <TextField
                fullWidth
                label="Drop Point"
                value={formData.transport.dropPoint}
                onChange={(e) =>
                    setFormData(
                        (prev) =>
                            prev && {
                                ...prev,
                                transport: {
                                    ...prev.transport,
                                    dropPoint: e.target.value,
                                },
                            }
                    )
                }
            />
          </Box>

          {/* Notes */}
          <TextField
            fullWidth
            multiline
            rows={3}
            label="Notes"
            value={formData.transport.notes}
            onChange={(e) =>
              setFormData(
                (prev) =>
                  prev && {
                    ...prev,
                    transport: { ...prev.transport, notes: e.target.value },
                  }
              )
            }
          />

          {/* Action Buttons */}
          <Box
            sx={{ display: "flex", justifyContent: "flex-end", mt: 3, gap: 2 }}
          >
            <Button
              variant="outlined"
              color="secondary"
              onClick={() => router.push("/transport/list")}
            >
              Discard
            </Button>
            <Button
              variant="contained"
              onClick={handleSave}
              disabled={submitting || loadingMembers}
              sx={{
                backgroundColor: "#e91e63",
                "&:hover": { backgroundColor: "#d81b60" },
              }}
            >
              {submitting ? "Saving..." : "Save Changes"}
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

export default withAuth(EditTransport);