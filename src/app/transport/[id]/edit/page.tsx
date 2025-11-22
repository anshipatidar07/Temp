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
// import { withAuth } from '../../../../components/withAuth';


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
//   transport: TransportRequirement; // Only one
// }

// const API_BASE_URL = "http://localhost:5000";
// const EVENT_ID = "689dcd5186e367fbada3f4ad";

// const EditTransport: React.FC = () => {
//   const { id } = useParams();
//   const router = useRouter();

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

//   // Fetch transport details for editing
//   useEffect(() => {
//     const fetchTransport = async () => {
//       try {
//         const res = await fetch(`${API_BASE_URL}/api/transport/single/${id}`);
//         if (!res.ok) throw new Error("Failed to fetch transport");
//         const data = await res.json();

//         setFormData({
//           title: data.title,
//           members: data.guests.map((g: any) => ({
//             id: g._id,
//             name: g.first_name,
//             surname: g.last_name,
//             email: g.email,
//           })),
//           transport: {
//             modeOfTransport: data.transportMode,
//             transportName: data.transportId || "",
//             departureTime: data.arrival,
//             arrivalTime: data.destination,
//             date: new Date(data.date),
//             notes: data.notes || "",
//           },
//         });
//       } catch (err: any) {
//         console.error("Error fetching transport:", err);
//         setSnackbar({
//           open: true,
//           message: err.message || "Error loading transport details",
//           severity: "error",
//         });
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (id) fetchTransport();
//   }, [id]);

//   // Fetch members
//   useEffect(() => {
//     const fetchGuests = async () => {
//       try {
//         const res = await fetch(
//           `${API_BASE_URL}/api/eventguest/by-event?eventId=${EVENT_ID}`
//         );
//         if (!res.ok) throw new Error("Failed to fetch members");
//         const data = await res.json();

//         const guests = data.data || data.guests || data;
//         const mapped: Member[] = guests.map((g: any) => ({
//           id: g._id,
//           name: g.first_name,
//           surname: g.last_name,
//           email: g.email,
//         }));

//         setAvailableMembers(mapped);
//       } catch (err: any) {
//         console.error("Error fetching members:", err);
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

//   const handleSave = async () => {
//     if (!formData) return;
//     try {
//       setSubmitting(true);

//       const payload = {
//         eventId: EVENT_ID,
//         date: formData.transport.date?.toISOString(),
//         transportId: formData.transport.transportName,
//         transportMode: formData.transport.modeOfTransport,
//         title: formData.title,
//         arrival: formData.transport.departureTime,
//         destination: formData.transport.arrivalTime,
//         notes: formData.transport.notes,
//         guests: formData.members.map((m) => m.id),
//         isDraft: false,
//       };

//       const res = await fetch(`${API_BASE_URL}/api/transport/update/${id}`, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       if (!res.ok) throw new Error("Failed to update transport");

//       setSnackbar({
//         open: true,
//         message: "Transport updated successfully!",
//         severity: "success",
//       });

//       router.push(`/transport/${id}`);
//     } catch (err: any) {
//       console.error("Error updating transport:", err);
//       setSnackbar({
//         open: true,
//         message: err.message || "Error updating transport",
//         severity: "error",
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   if (loading || !formData) {
//     return (
//       <Box sx={{ display: "flex", justifyContent: "center", p: 6 }}>
//         <CircularProgress />
//       </Box>
//     );
//   }

//   return (
//     <Container maxWidth="md" sx={{ py: 4 }}>
//       <Card>
//         <CardContent>
//           <Typography variant="h5" fontWeight="600" mb={2}>
//             Edit Transport Details
//           </Typography>

//         {/* Title (Locked) */}
// <TextField
//   fullWidth
//   label="Title"
//   sx={{ mb: 2 }}
//   value={formData.title}
//   InputProps={{ readOnly: true }}
// />

//           {/* Members */}
//           <Autocomplete
//             multiple
//             options={availableMembers}
//             getOptionLabel={(option) =>
//               `${option.name} ${option.surname || ""}`
//             }
//             value={formData.members}
//             onChange={(e, newValue) =>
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
//               <TextField {...params} label="Members" placeholder="Select members" />
//             )}
//             sx={{ mb: 3 }}
//           />

//           {/* Mode */}
//           <FormControl fullWidth sx={{ mb: 2 }}>
//             <Select
//               value={formData.transport.modeOfTransport}
//               onChange={(e) =>
//                 setFormData((prev) =>
//                   prev && {
//                     ...prev,
//                     transport: {
//                       ...prev.transport,
//                       modeOfTransport: e.target.value,
//                     },
//                   }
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
//               setFormData((prev) =>
//                 prev && {
//                   ...prev,
//                   transport: {
//                     ...prev.transport,
//                     transportName: e.target.value,
//                   },
//                 }
//               )
//             }
//           />

//           {/* Date */}
//           <LocalizationProvider dateAdapter={AdapterDateFns}>
//             <DatePicker
//               value={formData.transport.date}
//               onChange={(date) =>
//                 setFormData((prev) =>
//                   prev && { ...prev, transport: { ...prev.transport, date } }
//                 )
//               }
//               slotProps={{ textField: { fullWidth: true, sx: { mb: 2 } } }}
//             />
//           </LocalizationProvider>

//           {/* Departure / Arrival Times */}
//           <LocalizationProvider dateAdapter={AdapterDateFns}>
//             <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
//               <TimePicker
//                 value={
//                   formData.transport.departureTime
//                     ? new Date(`1970-01-01T${formData.transport.departureTime}`)
//                     : null
//                 }
//                 onChange={(time) =>
//                   setFormData((prev) =>
//                     prev && {
//                       ...prev,
//                       transport: {
//                         ...prev.transport,
//                         departureTime: time ? format(time, "HH:mm") : "",
//                       },
//                     }
//                   )
//                 }
//                 slotProps={{ textField: { fullWidth: true, label: "Departure" } }}
//               />
//               <TimePicker
//                 value={
//                   formData.transport.arrivalTime
//                     ? new Date(`1970-01-01T${formData.transport.arrivalTime}`)
//                     : null
//                 }
//                 onChange={(time) =>
//                   setFormData((prev) =>
//                     prev && {
//                       ...prev,
//                       transport: {
//                         ...prev.transport,
//                         arrivalTime: time ? format(time, "HH:mm") : "",
//                       },
//                     }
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
//               setFormData((prev) =>
//                 prev && {
//                   ...prev,
//                   transport: { ...prev.transport, notes: e.target.value },
//                 }
//               )
//             }
//           />

//           {/* Action Buttons */}
// <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 3, gap: 2 }}>
//   <Button
//     variant="outlined"
//     color="secondary"
//     onClick={() => router.push("/transport/list")}
//   >
//     Discard
//   </Button>
//   <Button
//     variant="contained"
//     onClick={handleSave}
//     disabled={submitting}
//     sx={{
//       backgroundColor: "#e91e63",
//       "&:hover": { backgroundColor: "#d81b60" },
//     }}
//   >
//     {submitting ? "Saving..." : "Save Changes"}
//   </Button>
// </Box>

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
  CircularProgress,
  Snackbar,
  Alert,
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
import { withAuth } from '../../../../components/withAuth';
import { useSession } from "next-auth/react";
import { useSelector } from "react-redux";
import { RootState } from "../../../../lib/store";

// --- TYPE DEFINITIONS ---

// Describes the structure of guest data from the backend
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
  departureTime: string;
  arrivalTime: string;
  date: Date | null;
  notes: string;
}

interface TransportFormData {
  title: string;
  members: Member[];
  transport: TransportRequirement; // Only one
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
                "Authorization": `Bearer ${session.accessToken}`,
            }
        });
        if (!res.ok) throw new Error("Failed to fetch transport");
        const data = await res.json();

        setFormData({
          title: data.title,
          // FIX: Used BackendGuest interface to prevent 'any' type error
          members: data.guests.map((g: BackendGuest) => ({
            id: g._id,
            name: g.first_name,
            surname: g.last_name,
            email: g.email,
          })),
          transport: {
            modeOfTransport: data.transportMode,
            transportName: data.transportId || "",
            // NOTE: The original code mapped departureTime to arrival and vice versa. This might need review based on your backend logic.
            departureTime: data.arrival,
            arrivalTime: data.destination,
            date: new Date(data.date),
            notes: data.notes || "",
          },
        });
      // FIX: Used 'unknown' for type-safe error handling
      } catch (err: unknown) {
        const errorMessage = err instanceof Error ? err.message : "An unknown error occurred";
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
          `${API_BASE_URL}/api/eventguest/event/${selectedEvent.id}`, {
            headers: {
                "Authorization": `Bearer ${session.accessToken}`,
            }
          }
        );
        if (!res.ok) throw new Error("Failed to fetch members");
        const data = await res.json();

        const guests = data.data || data.guests || data;
        // FIX: Used BackendGuest interface to prevent 'any' type error
        const mapped: Member[] = guests.map((g: BackendGuest) => ({
          id: g._id,
          name: g.first_name,
          surname: g.last_name,
          email: g.email,
        }));

        setAvailableMembers(mapped);
      // FIX: Used 'unknown' for type-safe error handling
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
    try {
      setSubmitting(true);

      const payload = {
        eventId: selectedEvent.id,
        date: formData.transport.date?.toISOString(),
        transportId: formData.transport.transportName,
        transportMode: formData.transport.modeOfTransport,
        title: formData.title,
        arrival: formData.transport.departureTime,
        destination: formData.transport.arrivalTime,
        notes: formData.transport.notes,
        guests: formData.members.map((m) => m.id),
        isDraft: false,
      };

      const res = await fetch(`${API_BASE_URL}/api/transport/update/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${session.accessToken}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to update transport");

      setSnackbar({
        open: true,
        message: "Transport updated successfully!",
        severity: "success",
      });

      router.push(`/transport/list`); // Redirect to list page on success
    // FIX: Used 'unknown' for type-safe error handling
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred";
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
    return (
      <Box sx={{ display: "flex", justifyContent: "center", p: 6 }}>
        <CircularProgress />
      </Box>
    );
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
            getOptionLabel={(option) =>
              `${option.name} ${option.surname || ""}`
            }
            value={formData.members}
            // FIX: Correctly typed the 'newValue' parameter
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
              <TextField {...params} label="Members" placeholder="Select members" />
            )}
            sx={{ mb: 3 }}
          />

          {/* Mode */}
          <FormControl fullWidth sx={{ mb: 2 }}>
            <Select
              value={formData.transport.modeOfTransport}
              onChange={(e) =>
                setFormData((prev) =>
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
              setFormData((prev) =>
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
              value={formData.transport.date}
              onChange={(date) =>
                setFormData((prev) =>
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
                value={
                  formData.transport.departureTime
                    ? new Date(`1970-01-01T${formData.transport.departureTime}`)
                    : null
                }
                onChange={(time) =>
                  setFormData((prev) =>
                    prev && {
                      ...prev,
                      transport: {
                        ...prev.transport,
                        departureTime: time ? format(time, "HH:mm") : "",
                      },
                    }
                  )
                }
                slotProps={{ textField: { fullWidth: true, label: "Departure" } }}
              />
              <TimePicker
                value={
                  formData.transport.arrivalTime
                    ? new Date(`1970-01-01T${formData.transport.arrivalTime}`)
                    : null
                }
                onChange={(time) =>
                  setFormData((prev) =>
                    prev && {
                      ...prev,
                      transport: {
                        ...prev.transport,
                        arrivalTime: time ? format(time, "HH:mm") : "",
                      },
                    }
                  )
                }
                slotProps={{ textField: { fullWidth: true, label: "Arrival" } }}
              />
            </Box>
          </LocalizationProvider>

          {/* Notes */}
          <TextField
            fullWidth
            multiline
            rows={3}
            label="Notes"
            value={formData.transport.notes}
            onChange={(e) =>
              setFormData((prev) =>
                prev && {
                  ...prev,
                  transport: { ...prev.transport, notes: e.target.value },
                }
              )
            }
          />

          {/* Action Buttons */}
          <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 3, gap: 2 }}>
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
              // FIX: Added loadingMembers to disabled check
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
