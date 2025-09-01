"use client"
import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Container,
  Grid,
  Select,
  MenuItem,
  FormControl,
  Chip,
  Autocomplete,
  CircularProgress,
  Snackbar,
  Alert,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import {
  DirectionsBus as BusIcon,
  DirectionsCar as CarIcon,
  Train as TrainIcon,
  FlightTakeoff as FlightIcon,
  Person as PersonIcon,
} from '@mui/icons-material';
import { format } from 'date-fns';

interface Member {
  id: string;
  name: string;
  email: string;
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

const CreateTransport: React.FC<CreateTransportProps> = ({ onClose, onSave }) => {
  const [formData, setFormData] = useState<TransportFormData>({
    title: '',
    members: [],
    transports: [
      {
        modeOfTransport: '',
        transportName: '',
        departureTime: '',
        arrivalTime: '',
        date: new Date(),
        notes: '',
      },
    ],
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({
    open: false,
    message: '',
    severity: 'success',
  });

  // Mock member data
  const availableMembers: Member[] = [
    { id: '1', name: 'John Smith', email: 'john@example.com' },
    { id: '2', name: 'Sarah Johnson', email: 'sarah@example.com' },
    { id: '3', name: 'Mike Davis', email: 'mike@example.com' },
    { id: '4', name: 'Emily Brown', email: 'emily@example.com' },
    { id: '5', name: 'David Wilson', email: 'david@example.com' },
    { id: '6', name: 'Lisa Anderson', email: 'lisa@example.com' },
  ];

  const transportModes = [
    { value: 'bus', label: 'Bus', icon: <BusIcon /> },
    { value: 'cab', label: 'Cab', icon: <CarIcon /> },
    { value: 'train', label: 'Train', icon: <TrainIcon /> },
    { value: 'flight', label: 'Flight', icon: <FlightIcon /> },
  ];

  const handleInputChange = (field: keyof TransportFormData) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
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

  const handleMembersChange = (event: any, newValue: Member[]) => {
    setFormData((prev) => ({ ...prev, members: newValue }));
  };

  const handleTransportChange = (index: number, field: keyof TransportRequirement, value: any) => {
    setFormData((prev) => {
      const updated = [...prev.transports];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, transports: updated };
    });
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) newErrors.title = 'Title is required';
    formData.transports.forEach((t, i) => {
      if (!t.modeOfTransport) newErrors[`modeOfTransport-${i}`] = 'Mode of transport is required';
      if (!t.transportName.trim()) newErrors[`transportName-${i}`] = 'Transport name is required';
      if (!t.date) newErrors[`date-${i}`] = 'Date is required';
      if (!t.departureTime) newErrors[`departureTime-${i}`] = 'Departure time is required';
      if (!t.arrivalTime) newErrors[`arrivalTime-${i}`] = 'Arrival time is required';
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submitToApi = async (data: TransportFormData, isDraft: boolean) => {
    try {
      setSubmitting(true);

      const payload = {
        title: data.title,
        members: data.members,
        transports: data.transports.map((t) => ({
          ...t,
          date: t.date ? t.date.toISOString() : null,
        })),
        isDraft,
      };

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      if (onSave) onSave(data, isDraft);
      setSnackbar({
        open: true,
        message: isDraft ? 'Draft saved.' : 'Transport created successfully.',
        severity: 'success',
      });
    } catch (e: any) {
      setSnackbar({
        open: true,
        message: e?.message || 'Something went wrong.',
        severity: 'error',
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
      <Card elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: 2 }}>
        <Box sx={{ p: 3, pb: 1 }}>
          <Typography variant="h5" fontWeight="600" color="text.primary">
            New Transport
          </Typography>
        </Box>

        <CardContent sx={{ pt: 0 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {/* Title Name */}
            <Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Title Name
              </Typography>
              <TextField
                fullWidth
                placeholder="e.g. Mumbai to Delhi Trip"
                value={formData.title}
                onChange={handleInputChange('title')}
                error={!!errors.title}
                helperText={errors.title}
              />
            </Box>

            {/* Members */}
            <Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Members
              </Typography>
              <Autocomplete
                multiple
                options={availableMembers}
                getOptionLabel={(option) => option.name}
                value={formData.members}
                onChange={handleMembersChange}
                renderTags={(value, getTagProps) =>
                  value.map((option, index) => (
                    <Chip {...getTagProps({ index })} key={option.id} label={option.name} size="small" icon={<PersonIcon />} />
                  ))
                }
                renderInput={(params) => <TextField {...params} placeholder="Search and select members" />}
              />
            </Box>

            {/* Multiple Transport Requirements */}
            {formData.transports.map((transport, index) => (
              <Box key={index} sx={{ border: '1px solid #eee', borderRadius: 2, p: 2, mb: 2 }}>
                <Typography variant="h6" color="text.primary" sx={{ mb: 2 }}>
                  Transport Requirement {index + 1}
                </Typography>

                {/* Mode */}
                <FormControl fullWidth error={!!errors[`modeOfTransport-${index}`]}>
                  <Select
                    value={transport.modeOfTransport}
                    onChange={(e) => handleTransportChange(index, 'modeOfTransport', e.target.value)}
                    displayEmpty
                  >
                    <MenuItem value="" disabled>
                      <em>Select transport mode</em>
                    </MenuItem>
                    {transportModes.map((mode) => (
                      <MenuItem key={mode.value} value={mode.value}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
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
                  onChange={(e) => handleTransportChange(index, 'transportName', e.target.value)}
                  error={!!errors[`transportName-${index}`]}
                  helperText={errors[`transportName-${index}`]}
                />

                {/* Date */}
                <LocalizationProvider dateAdapter={AdapterDateFns}>
                  <DatePicker
                    value={transport.date}
                    onChange={(date) => handleTransportChange(index, 'date', date)}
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
                  <Grid container spacing={2} sx={{ mt: 1 }}>
                    <Grid item xs={6}>
                      <TimePicker
                        value={transport.departureTime ? new Date(`1970-01-01T${transport.departureTime}`) : null}
                        onChange={(time) =>
                          handleTransportChange(index, 'departureTime', time ? format(time, 'HH:mm') : '')
                        }
                        slotProps={{
                          textField: {
                            fullWidth: true,
                            placeholder: 'Departure Time',
                            error: !!errors[`departureTime-${index}`],
                            helperText: errors[`departureTime-${index}`],
                          },
                        }}
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <TimePicker
                        value={transport.arrivalTime ? new Date(`1970-01-01T${transport.arrivalTime}`) : null}
                        onChange={(time) =>
                          handleTransportChange(index, 'arrivalTime', time ? format(time, 'HH:mm') : '')
                        }
                        slotProps={{
                          textField: {
                            fullWidth: true,
                            placeholder: 'Arrival Time',
                            error: !!errors[`arrivalTime-${index}`],
                            helperText: errors[`arrivalTime-${index}`],
                          },
                        }}
                      />
                    </Grid>
                  </Grid>
                </LocalizationProvider>

                {/* Notes */}
                <TextField
                  fullWidth
                  multiline
                  rows={2}
                  placeholder="Notes..."
                  sx={{ mt: 2 }}
                  value={transport.notes}
                  onChange={(e) => handleTransportChange(index, 'notes', e.target.value)}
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
                    { modeOfTransport: '', transportName: '', departureTime: '', arrivalTime: '', date: new Date(), notes: '' },
                  ],
                }))
              }
              sx={{ mt: 1 }}
            >
              + Add Another Transport Requirement
            </Button>
          </Box>

          {/* Action Buttons */}
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 4 }}>
            <Button variant="outlined" onClick={handleSaveAsDraft} disabled={submitting}>
              {submitting ? (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CircularProgress size={16} />
                  Saving...
                </Box>
              ) : (
                'Save as Draft'
              )}
            </Button>

            <Button
              variant="contained"
              onClick={handleCreate}
              disabled={submitting}
              sx={{ backgroundColor: '#e91e63', '&:hover': { backgroundColor: '#d81b60' } }}
            >
              {submitting ? (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CircularProgress size={16} sx={{ color: 'white' }} />
                  Creating...
                </Box>
              ) : (
                'Create Transport'
              )}
            </Button>
          </Box>
        </CardContent>
      </Card>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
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

export default CreateTransport;
