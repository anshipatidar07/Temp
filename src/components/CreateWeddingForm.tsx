"use client"
import React, { useState, useEffect, forwardRef } from 'react';
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  IconButton,
  Stepper,
  Step,
  StepButton,
  Container,
  Grid,
  InputAdornment,
  CircularProgress,
  Snackbar
} from '@mui/material';
import MuiAlert, { AlertProps } from '@mui/material/Alert';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { 
  Close as CloseIcon, 
  ArrowBack as ArrowBackIcon,
  AccessTime as TimeIcon 
} from '@mui/icons-material';
import { format, differenceInDays, addDays } from 'date-fns';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { useDispatch } from 'react-redux';
import { addEvent, selectEvent } from '../lib/features/event/eventSlice';
import { AppDispatch } from '../lib/store';

const Alert = forwardRef<HTMLDivElement, AlertProps>(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

interface WeddingFormData {
  weddingName: string;
  primaryContact: string;
  contactDetails: string;
  startDate: Date | null;
  endDate: Date | null;
  ceremonyTime: string;
  receptionTime: string;
  eventDuration: string;
  checkInTime: string;
  checkOutTime: string;
  specialRequirements: string;
}

interface CreateWeddingProps {
  onClose?: () => void;
  onSave?: (data: WeddingFormData, isDraft: boolean) => void;
}

export const CreateWeddingForm: React.FC<CreateWeddingProps> = ({ onClose, onSave }) => {
    const router = useRouter();
    const { data: session } = useSession();
    const dispatch: AppDispatch = useDispatch();

  const [currentPage, setCurrentPage] = useState<1 | 2>(1);
  const [formData, setFormData] = useState<WeddingFormData>({
    weddingName: '',
    primaryContact: '',
    contactDetails: '',
    startDate: new Date(),
    endDate: addDays(new Date(), 1),
    ceremonyTime: '',
    receptionTime: '',
    eventDuration: '2 days',
    checkInTime: '',
    checkOutTime: '',
    specialRequirements: '',
  });

  const [errors, setErrors] = useState<Partial<WeddingFormData>>({});
  const [submitting, setSubmitting] = useState(false);
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({ open: false, message: '', severity: 'success' });

  const steps = ['', ''];
  const activeStep = currentPage - 1;

  useEffect(() => {
    if (formData.startDate && formData.endDate) {
      const days = differenceInDays(formData.endDate, formData.startDate) + 1;
      let duration = '';
      if (days === 1) {
        duration = '1 day';
      } else if (days <= 7) {
        duration = `${days} days`;
      } else {
        const weeks = Math.floor(days / 7);
        const remainingDays = days % 7;
        if (remainingDays === 0) {
          duration = weeks === 1 ? '1 week' : `${weeks} weeks`;
        } else {
          duration = `${weeks} week${weeks > 1 ? 's' : ''} ${remainingDays} day${remainingDays > 1 ? 's' : ''}`;
        }
      }
      setFormData(prev => ({ ...prev, eventDuration: duration }));
    }
  }, [formData.startDate, formData.endDate]);

  const handleDateChange = (field: 'startDate' | 'endDate') => (date: Date | null) => {
    setFormData(prev => {
      const newData: WeddingFormData = { ...prev, [field]: date };
      if (field === 'startDate' && date && prev.endDate && date > prev.endDate) {
        newData.endDate = addDays(date, 1);
      }
      if (field === 'endDate' && date && prev.startDate && date < prev.startDate) {
        newData.startDate = addDays(date, -1);
      }
      return newData;
    });
    // FIX: Clear the specific error by removing its key from the errors object
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleInputChange = (field: keyof WeddingFormData) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const value = event.target.value;
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const validatePage1 = (): boolean => {
    const newErrors: Partial<WeddingFormData> = {};
    if (!formData.weddingName.trim()) newErrors.weddingName = 'Wedding name is required';
    if (!formData.primaryContact.trim()) newErrors.primaryContact = 'Primary contact person is required';
    if (!formData.contactDetails.trim()) {
      newErrors.contactDetails = 'Phone number is required';
    } else {
      const phoneRegex = /^\+?\d{10,15}$/;
      if (!phoneRegex.test(formData.contactDetails.trim())) {
        newErrors.contactDetails = 'Please enter a valid phone number';
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePage2 = (): boolean => {
    const newErrors: Partial<WeddingFormData> = {};
    if (!formData.startDate) newErrors.startDate = 'Start date is required';
    if (!formData.endDate) newErrors.endDate = 'End date is required';
    if (formData.startDate && formData.endDate && formData.startDate > formData.endDate) {
      newErrors.endDate = 'End date must be after start date';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

   const submitToApi = async (data: WeddingFormData, isDraft: boolean) => {
    try {
      setSubmitting(true);
      const token = session?.accessToken;
      if (!token) {
        setSnackbar({ open: true, message: 'Authentication token not found. Please log in again.', severity: 'error' });
       setSubmitting(false);
        return;
      }

      const payload = {
        name: data.weddingName,
        primaryContact: data.primaryContact,
        contactDetails: data.contactDetails,
        startDate: data.startDate?.toISOString(),
        endDate: data.endDate?.toISOString(),
        ceremonyTime: data.ceremonyTime || null,
        receptionTime: data.receptionTime || null,
        eventDuration: data.eventDuration,
        checkInTime: data.checkInTime || null,
        checkOutTime: data.checkOutTime || null,
        description: data.specialRequirements || '',
        isDraft,
        adminId: session?.user?.adminId,
      };

      const res = await fetch('http://localhost:5000/api/events/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errText = await res.text().catch(() => 'An unknown error occurred');
        throw new Error(errText || `Request failed with status ${res.status}`);
      }

       const result = await res.json();
      if (onSave) onSave(data, isDraft);
      setSnackbar({ open: true, message: isDraft ? 'Draft saved.' : 'Event created successfully.', severity: 'success' });

      if (!isDraft) {
        dispatch(addEvent(result.event));
         dispatch(selectEvent(result.event)); 
        router.push('/dashboard');
      }
    } catch (e: unknown) {
      const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
      setSnackbar({ open: true, message: errorMessage, severity: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleNext = async () => {
    if (currentPage === 1) {
      if (validatePage1()) setCurrentPage(2);
    } else {
      if (validatePage2()) {
        await submitToApi(formData, false);
      }
    }
  };

  const handleBack = () => {
    if (currentPage === 2) setCurrentPage(1);
  };

  const handleSaveAsDraft = async () => {
    await submitToApi(formData, true);
  };

  const renderPage1 = () => (
    <>
      <Typography variant="h6" fontWeight="500" sx={{ mb: 3, color: 'text.primary' }}>
        Wedding Details
      </Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {/* Wedding Name */}
        <Box>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Wedding Name</Typography>
          <TextField fullWidth placeholder="e.g. Sarah & David" value={formData.weddingName} onChange={handleInputChange('weddingName')} error={!!errors.weddingName} helperText={errors.weddingName} />
        </Box>
        {/* Primary Contact */}
        <Box>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Primary Contact Person</Typography>
          <TextField fullWidth placeholder="e.g. Emily Carter" value={formData.primaryContact} onChange={handleInputChange('primaryContact')} error={!!errors.primaryContact} helperText={errors.primaryContact} />
        </Box>
        {/* Phone Number */}
        <Box>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Phone Number</Typography>
          <TextField fullWidth placeholder="e.g. +91 9876543210" value={formData.contactDetails} onChange={handleInputChange('contactDetails')} error={!!errors.contactDetails} helperText={errors.contactDetails} />
        </Box>
      </Box>
    </>
  );

  const renderPage2 = () => (
    <>
      <Typography variant="h6" fontWeight="500" sx={{ mb: 3, color: 'text.primary' }}>Event Timeline</Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {/* Date & Time */}
        <Box>
          <Typography variant="body1" fontWeight="500" sx={{ mb: 2, color: 'text.primary' }}>Date & Time</Typography>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <DatePicker label="Start Date" value={formData.startDate} onChange={handleDateChange('startDate')} slotProps={{ textField: { fullWidth: true, error: !!errors.startDate, helperText: errors.startDate } }} />
              </Grid>
              <Grid item xs={6}>
                <DatePicker label="End Date" value={formData.endDate} onChange={handleDateChange('endDate')} minDate={formData.startDate || undefined} slotProps={{ textField: { fullWidth: true, error: !!errors.endDate, helperText: errors.endDate } }} />
              </Grid>
            </Grid>
          </LocalizationProvider>
        </Box>
        {/* Event Duration */}
        <Box>
          <TextField label="Event Duration" fullWidth value={formData.eventDuration} InputProps={{ readOnly: true }} />
        </Box>
        {/* Additional Settings */}
        <Box>
            <Typography variant="body1" fontWeight="500" sx={{ mb: 2, color: 'text.primary' }}>Additional Settings (Optional)</Typography>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
                <Grid container spacing={2}>
                    <Grid item xs={6}>
                        <TimePicker label="Check-in Time" value={formData.checkInTime ? new Date(`1970-01-01T${formData.checkInTime}`) : null} onChange={(time) => setFormData(prev => ({...prev, checkInTime: time ? format(time, 'HH:mm') : ''}))} slotProps={{ textField: { fullWidth: true } }} />
                    </Grid>
                    <Grid item xs={6}>
                        <TimePicker label="Check-out Time" value={formData.checkOutTime ? new Date(`1970-01-01T${formData.checkOutTime}`) : null} onChange={(time) => setFormData(prev => ({...prev, checkOutTime: time ? format(time, 'HH:mm') : ''}))} slotProps={{ textField: { fullWidth: true } }} />
                    </Grid>
                </Grid>
            </LocalizationProvider>
        </Box>
        {/* Description */}
        <Box>
          <TextField label="Description" fullWidth multiline rows={4} placeholder="Enter any description..." value={formData.specialRequirements} onChange={handleInputChange('specialRequirements')} />
        </Box>
      </Box>
    </>
  );

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Card elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: 2 }}>
        <Box sx={{ p: 3, pb: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h5" fontWeight="600" color="text.primary">Create Wedding</Typography>
            <IconButton onClick={onClose} size="small" disabled={submitting}><CloseIcon /></IconButton>
        </Box>
        <CardContent sx={{ pt: 0 }}>
          <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4 }}>
            {steps.map((label, index) => (<Step key={index}><StepButton disabled={submitting} /></Step>))}
          </Stepper>
          
          {currentPage === 1 ? renderPage1() : renderPage2()}

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
            {currentPage === 2 && (<Button variant="outlined" onClick={handleBack} disabled={submitting}>Back</Button>)}
            <Box sx={{ display: 'flex', gap: 2, ml: 'auto' }}>
              <Button variant="outlined" onClick={handleSaveAsDraft} disabled={submitting}>
                {submitting ? <CircularProgress size={24} /> : 'Save as Draft'}
              </Button>
              <Button variant="contained" onClick={handleNext} disabled={submitting}>
                {submitting ? <CircularProgress size={24} color="inherit" /> : (currentPage === 1 ? 'Next' : 'Create')}
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
      <Snackbar open={snackbar.open} autoHideDuration={6000} onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}>
        <Alert onClose={() => setSnackbar(prev => ({ ...prev, open: false }))} severity={snackbar.severity} variant="filled">
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};