"use client"
import React, { useState, useEffect } from 'react';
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
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  InputAdornment,
} from '@mui/material';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { 
  Close as CloseIcon, 
  ArrowBack as ArrowBackIcon,
  CalendarToday as CalendarIcon,
  AccessTime as TimeIcon 
} from '@mui/icons-material';
import { format, differenceInDays, addDays } from 'date-fns';

interface eventFormData {
  eventName: string;
  primaryContact: string;
  contactDetails: string;
  startDate: Date | null;
  endDate: Date | null;
  ceremonyTime: string;
  receptionTime: string;
  eventDuration: string;
  checkInTime: Date | null;        
  checkOutTime: Date | null;       
  specialRequirements: string;
}

interface CreateeventProps {
  onClose?: () => void;
  onSave?: (data: eventFormData, isDraft: boolean) => void;
}

const Createevent: React.FC<CreateeventProps> = ({ onClose, onSave }) => {
  const [currentPage, setCurrentPage] = useState<1 | 2>(1);
  const [formData, setFormData] = useState<eventFormData>({
    eventName: '',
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

  const [errors, setErrors] = useState<Partial<eventFormData>>({});

  const steps = ['', ''];
  const activeStep = currentPage - 1;

  // Calculate event duration when dates change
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

      setFormData(prev => ({
        ...prev,
        eventDuration: duration
      }));
    }
  }, [formData.startDate, formData.endDate]);

  const handleDateChange = (field: 'startDate' | 'endDate') => (date: Date | null) => {
    setFormData(prev => {
      const newData = {
        ...prev,
        [field]: date
      };

      // Auto-adjust end date if start date is changed and end date is before start date
      if (field === 'startDate' && date && prev.endDate && date > prev.endDate) {
        newData.endDate = addDays(date, 1);
      }

      // Auto-adjust start date if end date is changed and start date is after end date
      if (field === 'endDate' && date && prev.startDate && date < prev.startDate) {
        newData.startDate = addDays(date, -1);
      }

      return newData;
    });

    // Clear error when user selects a date
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleInputChange = (field: keyof eventFormData) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | { target: { value: string } }
  ) => {
    const value = event.target.value;
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validatePage1 = (): boolean => {
    const newErrors: Partial<eventFormData> = {};

    if (!formData.eventName.trim()) {
      newErrors.eventName = 'event name is required';
    }

    if (!formData.primaryContact.trim()) {
      newErrors.primaryContact = 'Primary contact person is required';
    }

    if (!formData.contactDetails.trim()) {
      newErrors.contactDetails = 'Contact details are required';
    } 
//     else {
//       const phoneRegex = /^[6-9]\d{9}$/;  // Indian 10-digit mobile numbers
// if (!phoneRegex.test(formData.contactDetails.trim())) {
//   newErrors.contactDetails = 'Please enter a valid phone number';
// }

//     }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePage2 = (): boolean => {
    const newErrors: Partial<eventFormData> = {};

    if (!formData.startDate) {
      newErrors.startDate = 'Start date is required';
    }

    if (!formData.endDate) {
      newErrors.endDate = 'End date is required';
    }

    if (formData.startDate && formData.endDate && formData.startDate > formData.endDate) {
      newErrors.endDate = 'End date must be after start date';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (currentPage === 1) {
      if (validatePage1()) {
        setCurrentPage(2);
      }
    } else {
      if (validatePage2()) {
        if (onSave) {
          onSave(formData, false);
        }
      }
    }
  };

  const handleBack = () => {
    if (currentPage === 2) {
      setCurrentPage(1);
    }
  };

  const handleSaveAsDraft = () => {
    if (onSave) {
      onSave(formData, true);
    }
  };

  const renderPage1 = () => (
    <>
      <Typography variant="h6" fontWeight="500" sx={{ mb: 3, color: 'text.primary' }}>
        Event Details
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <Box>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Event Name
          </Typography>
          <TextField
            fullWidth
            placeholder="e.g. Sarah & David"
            value={formData.eventName}
            onChange={handleInputChange('eventName')}
            error={!!errors.eventName}
            helperText={errors.eventName}
            variant="outlined"
            sx={{
              '& .MuiOutlinedInput-root': {
                backgroundColor: '#f5f5f5',
                '& fieldset': {
                  borderColor: '#e0e0e0',
                },
                '&:hover fieldset': {
                  borderColor: '#bdbdbd',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#e91e63',
                },
              },
            }}
          />
        </Box>

        <Box>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Primary Contact Person
          </Typography>
          <TextField
            fullWidth
            placeholder="e.g. Emily Carter"
            value={formData.primaryContact}
            onChange={handleInputChange('primaryContact')}
            error={!!errors.primaryContact}
            helperText={errors.primaryContact}
            variant="outlined"
            sx={{
              '& .MuiOutlinedInput-root': {
                backgroundColor: '#f5f5f5',
                '& fieldset': {
                  borderColor: '#e0e0e0',
                },
                '&:hover fieldset': {
                  borderColor: '#bdbdbd',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#e91e63',
                },
              },
            }}
          />
        </Box>

        <Box>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Contact Details
          </Typography>
          <TextField
            fullWidth
placeholder="e.g. 9876543210"
            value={formData.contactDetails}
            onChange={handleInputChange('contactDetails')}
            error={!!errors.contactDetails}
            helperText={errors.contactDetails}
            variant="outlined"
            sx={{
              '& .MuiOutlinedInput-root': {
                backgroundColor: '#f5f5f5',
                '& fieldset': {
                  borderColor: '#e0e0e0',
                },
                '&:hover fieldset': {
                  borderColor: '#bdbdbd',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#e91e63',
                },
              },
            }}
          />
        </Box>
      </Box>
    </>
  );

  const renderPage2 = () => (
    <>
      <Typography variant="h6" fontWeight="500" sx={{ mb: 3, color: 'text.primary' }}>
        Event Timeline
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {/* Date & Time Section */}
        <Box>
          <Typography variant="body1" fontWeight="500" sx={{ mb: 2, color: 'text.primary' }}>
            Date & Time
          </Typography>
          
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  Start Date
                </Typography>
                <DatePicker
                  value={formData.startDate}
                  onChange={handleDateChange('startDate')}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      error: !!errors.startDate,
                      helperText: errors.startDate,
                      sx: {
                        '& .MuiOutlinedInput-root': {
                          backgroundColor: '#f5f5f5',
                          '& fieldset': { borderColor: '#e0e0e0' },
                          '&:hover fieldset': { borderColor: '#bdbdbd' },
                          '&.Mui-focused fieldset': { borderColor: '#e91e63' },
                        },
                      }
                    }
                  }}
                />
              </Grid>
              <Grid item xs={6}>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  End Date
                </Typography>
                <DatePicker
                  value={formData.endDate}
                  onChange={handleDateChange('endDate')}
                  minDate={formData.startDate || undefined}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      error: !!errors.endDate,
                      helperText: errors.endDate,
                      sx: {
                        '& .MuiOutlinedInput-root': {
                          backgroundColor: '#f5f5f5',
                          '& fieldset': { borderColor: '#e0e0e0' },
                          '&:hover fieldset': { borderColor: '#bdbdbd' },
                          '&.Mui-focused fieldset': { borderColor: '#e91e63' },
                        },
                      }
                    }
                  }}
                />
              </Grid>
            </Grid>
          </LocalizationProvider>
        </Box>

        {/* event Timing Section */}
        <Box>

          <Box sx={{ }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              Event Duration
            </Typography>
            <TextField
              fullWidth
              value={formData.eventDuration}
              InputProps={{
                readOnly: true,
                endAdornment: (
                  <InputAdornment position="end">
                    <TimeIcon sx={{ color: 'text.secondary' }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                backgroundColor: '#f9f9f9',
                '& .MuiOutlinedInput-root': {
                  backgroundColor: '#f9f9f9',
                  '& fieldset': { borderColor: '#e0e0e0' },
                  '&:hover fieldset': { borderColor: '#e0e0e0' },
                  '&.Mui-focused fieldset': { borderColor: '#e0e0e0' },
                },
                '& .MuiInputBase-input': {
                  color: 'text.secondary',
                  cursor: 'default',
                },
              }}
            />
            <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
              Duration is automatically calculated based on selected dates
            </Typography>
          </Box>
        </Box>

        {/* Additional Settings Section */}
        <Box>
          <Typography variant="body1" fontWeight="500" sx={{ mb: 2, color: 'text.primary' }}>
            Additional Settings (Optional)
          </Typography>
          
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Check-in Time
              </Typography>
              <TextField
                fullWidth
                placeholder="Select Time"
                value={formData.checkInTime}
                onChange={handleInputChange('checkInTime')}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <TimeIcon sx={{ color: 'text.secondary' }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: '#f5f5f5',
                    '& fieldset': { borderColor: '#e0e0e0' },
                    '&:hover fieldset': { borderColor: '#bdbdbd' },
                    '&.Mui-focused fieldset': { borderColor: '#e91e63' },
                  },
                }}
              />
            </Grid>
            <Grid item xs={6}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Check-out Time
              </Typography>
              <TextField
                fullWidth
                placeholder="Select Time"
                value={formData.checkOutTime}
                onChange={handleInputChange('checkOutTime')}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <TimeIcon sx={{ color: 'text.secondary' }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: '#f5f5f5',
                    '& fieldset': { borderColor: '#e0e0e0' },
                    '&:hover fieldset': { borderColor: '#bdbdbd' },
                    '&.Mui-focused fieldset': { borderColor: '#e91e63' },
                  },
                }}
              />
            </Grid>
          </Grid>
        </Box>

        {/* Special Requirements Section */}
        <Box>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Description
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={4}
            placeholder="Enter any description..."
            value={formData.specialRequirements}
            onChange={handleInputChange('specialRequirements')}
            sx={{
              '& .MuiOutlinedInput-root': {
                backgroundColor: '#f5f5f5',
                '& fieldset': { borderColor: '#e0e0e0' },
                '&:hover fieldset': { borderColor: '#bdbdbd' },
                '&.Mui-focused fieldset': { borderColor: '#e91e63' },
              },
            }}
          />
        </Box>
      </Box>
    </>
  );

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Card elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: 2 }}>
        <Box sx={{ p: 3, pb: 1 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              {currentPage === 2 && (
                <IconButton onClick={handleBack} size="small">
                  <ArrowBackIcon />
                </IconButton>
              )}
              <Typography variant="h5" fontWeight="600" color="text.primary">
                Create event
              </Typography>
            </Box>
            <IconButton onClick={onClose} size="small">
              <CloseIcon />
            </IconButton>
          </Box>

          {/* Progress Stepper */}
          <Box sx={{ mb: 4 }}>
            <Stepper activeStep={activeStep} alternativeLabel>
              {steps.map((_, index) => (
                <Step key={index}>
                  <StepButton
                    sx={{
                      '& .MuiStepIcon-root': {
                        width: 12,
                        height: 12,
                        '&.Mui-active': {
                          color: '#e91e63',
                        },
                        '&.Mui-completed': {
                          color: '#e0e0e0',
                        },
                      },
                    }}
                  />
                </Step>
              ))}
            </Stepper>
          </Box>
        </Box>

        <CardContent sx={{ pt: 0 }}>
          {currentPage === 1 ? renderPage1() : renderPage2()}

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
            <Box>
              {currentPage === 2 && (
                <Button
                  variant="outlined"
                  onClick={handleBack}
                  sx={{
                    color: 'text.secondary',
                    borderColor: '#e0e0e0',
                    textTransform: 'none',
                    px: 3,
                    py: 1,
                    '&:hover': {
                      borderColor: '#bdbdbd',
                      backgroundColor: 'transparent',
                    },
                  }}
                >
                  Back
                </Button>
              )}
            </Box>
            
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                variant="outlined"
                onClick={handleSaveAsDraft}
                sx={{
                  color: 'text.secondary',
                  borderColor: '#e0e0e0',
                  textTransform: 'none',
                  px: 3,
                  py: 1,
                  '&:hover': {
                    borderColor: '#bdbdbd',
                    backgroundColor: 'transparent',
                  },
                }}
              >
                Save as Draft
              </Button>
              <Button
                variant="contained"
                onClick={handleNext}
                sx={{
                  backgroundColor: '#e91e63',
                  textTransform: 'none',
                  px: 4,
                  py: 1,
                  '&:hover': {
                    backgroundColor: '#d81b60',
                  },
                }}
              >
                {currentPage === 1 ? 'Next' : 'Next'}
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
};

export default Createevent;