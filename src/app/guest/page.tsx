"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Box, 
  Button, 
  TextField, 
  InputAdornment, 
  Select, 
  MenuItem, 
  FormControl,
  Paper,
  Typography,
  Switch,
  useMediaQuery,
  useTheme,
  Chip,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';

// Placeholder data types
interface Guest {
  _id: string; 
  name: string;
  side: string;
  attending: boolean;
}

// Reusable Card Container Component
interface CardContainerProps {
  children: React.ReactNode;
  padding?: { xs: number; md: number };
  marginBottom?: { xs: number; md: number };
  sx?: any;
}

const CardContainer: React.FC<CardContainerProps> = ({ 
  children, 
  padding = { xs: 2, md: 3 }, 
  marginBottom = { xs: 3, md: 4 },
  sx = {}
}) => {
  return (
    <Paper 
      elevation={1}
      sx={{ 
        p: padding, 
        mb: marginBottom,
        ...sx
      }}
    >
      {children}
    </Paper>
  );
};

// Search Bar Component
interface SearchBarProps {
  searchQuery: string;
  filterAttending: string | null;
  filterAll: string | null;
  onSearchChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onFilterAttendingChange: (value: string | null) => void;
  onFilterAllChange: (value: string | null) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({
  searchQuery,
  filterAttending,
  filterAll,
  onSearchChange,
  onFilterAttendingChange,
  onFilterAllChange
}) => {
  return (
    <CardContainer
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        gap: { xs: 2, md: 2 },
        alignItems: { xs: 'stretch', md: 'center' }
      }}
    >
      <TextField
        fullWidth
        placeholder="Search guests"
        value={searchQuery}
        onChange={onSearchChange}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: '#6B7280' }} />
            </InputAdornment>
          ),
        }}
        sx={{
          flex: 1,
          '& .MuiOutlinedInput-root': {
            backgroundColor: 'var(--custom-grey)',
            border: 'none',
            '& fieldset': { border: 'none' },
            '&:hover fieldset': { border: 'none' },
            '&.Mui-focused fieldset': { border: 'none' },
          },
        }}
      />

      {/* Filters */}
      <Box 
        sx={{ 
          display: 'flex',
          width: { xs: '100%', md: 'auto' },
          gap: { xs: 1.5, md: 2 },
          alignItems: 'center'
        }}
      >
        <FormControl fullWidth sx={{ flexGrow: { xs: 1, md: 0 }, minWidth: { xs: 0, md: 140 } }}>
          <Select
            value={filterAttending || 'All'}
            onChange={(e) => onFilterAttendingChange(e.target.value === 'All' ? null : e.target.value)}
            displayEmpty
            size="small"
            sx={{
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: '#E2E8F0',
              },
            }}
          >
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="Attending">Attending</MenuItem>
            <MenuItem value="Not Attending">Not Attending</MenuItem>
          </Select>
        </FormControl>

        <FormControl fullWidth sx={{ flexGrow: { xs: 1, md: 0 }, minWidth: { xs: 0, md: 140 } }}>
          <Select
            value={filterAll || 'All'}
            onChange={(e) => onFilterAllChange(e.target.value === 'All' ? null : e.target.value)}
            displayEmpty
            size="small"
            sx={{
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: '#E2E8F0',
              },
            }}
          >
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="Bride's side">Bride's side</MenuItem>
            <MenuItem value="Groom's side">Groom's side</MenuItem>
          </Select>
        </FormControl>
      </Box>
    </CardContainer>
  );
};

// Guest List Component
interface GuestListProps {
  guests: Guest[];
  loading: boolean;
  error: string | null;
  onToggleAttending: (guestId: string) => void;
}

const GuestList: React.FC<GuestListProps> = ({
  guests,
  loading,
  error,
  onToggleAttending
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <CardContainer padding={{ xs: 0, md: 0 }} marginBottom={{ xs: 0, md: 0 }}>
      {/* Desktop Header */}
      {!isMobile && (
        <Box 
          sx={{ 
            display: 'flex', 
            backgroundColor: 'var(--custom-grey)', 
            py: 2, 
            px: 3, 
            borderBottom: '1px solid #E2E8F0' 
          }}
        >
          <Typography variant="subtitle1" sx={{ flex: 1.5, fontWeight: 'bold', color: '#4A5568' }}>
            Name
          </Typography>
          <Typography variant="subtitle1" sx={{ flex: 1, fontWeight: 'bold', color: '#4A5568' }}>
            Side
          </Typography>
          <Typography variant="subtitle1" sx={{ flex: 0.5, fontWeight: 'bold', color: '#4A5568' }}>
            Attending
          </Typography>
        </Box>
      )}

      <Box
        sx={{
          height: { xs: 'calc(100vh - 280px)', md: 'calc(100vh - 280px)' },
          overflowY: 'auto',
          '&::-webkit-scrollbar': {
            width: '8px',
          },
          '&::-webkit-scrollbar-track': {
            background: '#f1f1f1',
            borderRadius: '4px',
          },
          '&::-webkit-scrollbar-thumb': {
            background: '#c1c1c1',
            borderRadius: '4px',
            '&:hover': {
              background: '#a8a8a8',
            },
          },
        }}
      >
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <Box sx={{ 
              width: 24, 
              height: 24, 
              border: '2px solid #e0e0e0', 
              borderTop: '2px solid #666', 
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
              '@keyframes spin': {
                '0%': { transform: 'rotate(0deg)' },
                '100%': { transform: 'rotate(360deg)' },
              },
            }} />
          </Box>
        ) : error ? (
          <Typography color="error" sx={{ textAlign: 'center', py: 4 }}>
            {error}
          </Typography>
        ) : guests.length === 0 ? (
          <Typography sx={{ textAlign: 'center', py: 4, color: 'text.secondary' }}>
            No guests found matching your criteria.
          </Typography>
        ) : (
          <Box>
            {guests.map((guest) => (
              <Box
                key={guest._id}
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', md: 'row' },
                  alignItems: { xs: 'flex-start', md: 'center' },
                  p: { xs: 2, md: 2 },
                  borderBottom: '1px solid #E2E8F0',
                  '&:last-child': { borderBottom: 'none' },
                  gap: { xs: 1, md: 0 }
                }}
              >
                {isMobile ? (
                  <>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {guest.name}
                      </Typography>
                      <Switch
                        checked={guest.attending}
                        onChange={() => onToggleAttending(guest._id)}
                        sx={{
                          '& .MuiSwitch-switchBase.Mui-checked': {
                            color: 'var(--custom-pink)',
                            '& + .MuiSwitch-track': {
                              backgroundColor: 'var(--custom-pink)',
                            },
                          },
                        }}
                      />
                    </Box>
                    <Chip 
                      label={guest.side} 
                      size="small" 
                      sx={{ 
                        backgroundColor: 'var(--custom-grey)',
                        color: '#6B7280',
                        fontSize: '0.75rem'
                      }} 
                    />
                  </>
                ) : (
                  <>
                    <Box sx={{ flex: 1.5 }}>
                      <Typography variant="body1">{guest.name}</Typography>
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="body2" color="text.secondary">
                        {guest.side}
                      </Typography>
                    </Box>
                    <Box sx={{ flex: 0.5 }}>
                      <Switch
                        checked={guest.attending}
                        onChange={() => onToggleAttending(guest._id)}
                        sx={{
                          '& .MuiSwitch-switchBase.Mui-checked': {
                            color: 'var(--custom-pink)',
                            '& + .MuiSwitch-track': {
                              backgroundColor: 'var(--custom-pink)',
                            },
                          },
                        }}
                      />
                    </Box>
                  </>
                )}
              </Box>
            ))}
          </Box>
        )}
      </Box>
    </CardContainer>
  );
};

const GuestPage = () => {
  const router = useRouter();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  // Dummy guest data to match the image
  const [guests, setGuests] = useState<Guest[]>([
    { _id: '1', name: 'Sophia Carter', side: "Bride's side", attending: true },
    { _id: '2', name: 'Ethan Bennett', side: "Groom's side", attending: false },
    { _id: '3', name: 'Olivia Harper', side: "Bride's side", attending: true },
    { _id: '4', name: 'Noah Thompson', side: "Groom's side", attending: true },
    { _id: '5', name: 'Isabella Hayes', side: "Bride's side", attending: false },
    { _id: '6', name: 'Liam Foster', side: "Groom's side", attending: false },
    { _id: '7', name: 'Ava Mitchell', side: "Bride's side", attending: true },
    { _id: '8', name: 'Mason Brooks', side: "Groom's side", attending: true },
    { _id: '9', name: 'Charlotte Reed', side: "Bride's side", attending: false },
    { _id: '10', name: 'James Parker', side: "Groom's side", attending: true },
    { _id: '11', name: 'Amelia Collins', side: "Bride's side", attending: true },
    { _id: '12', name: 'Lucas Rivera', side: "Groom's side", attending: false },
    { _id: '13', name: 'Mia Turner', side: "Bride's side", attending: true },
    { _id: '14', name: 'Elijah Cooper', side: "Groom's side", attending: false },
    { _id: '15', name: 'Harper Phillips', side: "Bride's side", attending: true },
    { _id: '16', name: 'Benjamin Ward', side: "Groom's side", attending: true },
    { _id: '17', name: 'Evelyn Hughes', side: "Bride's side", attending: false },
    { _id: '18', name: 'Alexander Torres', side: "Groom's side", attending: true },
    { _id: '19', name: 'Abigail Peterson', side: "Bride's side", attending: true },
    { _id: '20', name: 'William Gray', side: "Groom's side", attending: false },
    { _id: '21', name: 'Emily Ramirez', side: "Bride's side", attending: false },
    { _id: '22', name: 'Michael James', side: "Groom's side", attending: true },
    { _id: '23', name: 'Elizabeth Cook', side: "Bride's side", attending: true },
    { _id: '24', name: 'Daniel Murphy', side: "Groom's side", attending: false },
    { _id: '25', name: 'Sofia Rogers', side: "Bride's side", attending: true },
    { _id: '26', name: 'Henry Morgan', side: "Groom's side", attending: true },
    { _id: '27', name: 'Avery Bailey', side: "Bride's side", attending: false },
    { _id: '28', name: 'Jackson Kelly', side: "Groom's side", attending: true },
    { _id: '29', name: 'Ella Sanders', side: "Bride's side", attending: true },
    { _id: '30', name: 'Sebastian Price', side: "Groom's side", attending: false },
    { _id: '31', name: 'Scarlett Bennett', side: "Bride's side", attending: true },
    { _id: '32', name: 'Logan Ross', side: "Groom's side", attending: false },
    { _id: '33', name: 'Victoria Diaz', side: "Bride's side", attending: true },
    { _id: '34', name: 'Joseph Jenkins', side: "Groom's side", attending: true },
    { _id: '35', name: 'Grace Perry', side: "Bride's side", attending: false },
    { _id: '36', name: 'David Russell', side: "Groom's side", attending: true },
    { _id: '37', name: 'Aria Howard', side: "Bride's side", attending: true },
    { _id: '38', name: 'Carter Diaz', side: "Groom's side", attending: false },
    { _id: '39', name: 'Luna Bryant', side: "Bride's side", attending: true },
    { _id: '40', name: 'Mateo Griffin', side: "Groom's side", attending: true },
    { _id: '41', name: 'Chloe Simmons', side: "Bride's side", attending: false },
    { _id: '42', name: 'Levi Hayes', side: "Groom's side", attending: true },
    { _id: '43', name: 'Penelope Ward', side: "Bride's side", attending: true },
    { _id: '44', name: 'Wyatt Patterson', side: "Groom's side", attending: false },
    { _id: '45', name: 'Layla Hughes', side: "Bride's side", attending: false },
    { _id: '46', name: 'Jack Flores', side: "Groom's side", attending: true },
    { _id: '47', name: 'Nora Cox', side: "Bride's side", attending: true },
    { _id: '48', name: 'Luke Ramirez', side: "Groom's side", attending: false },
    { _id: '49', name: 'Zoey Alexander', side: "Bride's side", attending: true },
    { _id: '50', name: 'Hudson Bryant', side: "Groom's side", attending: true },
  ]);
  
  const [loading] = useState<boolean>(false);
  const [error] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterAttending, setFilterAttending] = useState<string | null>(null);
  const [filterAll, setFilterAll] = useState<string | null>(null);
  
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const handleToggleAttending = (guestId: string) => {
    setGuests(guests.map((guest) => {
      return guest._id === guestId ? { ...guest, attending: !guest.attending } : guest;
    }));
  };

  const filteredGuests = guests.filter(guest => {
    const matchesSearch = guest.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesAttending = filterAttending === null || (filterAttending === 'Attending' ? guest.attending : !guest.attending);
    const matchesAll = filterAll === null || guest.side.toLowerCase().includes(filterAll.toLowerCase());
    return matchesSearch && matchesAttending && matchesAll;
  });

  return (
    <Box 
      sx={{ 
        marginLeft: { xs: 0, md: 'var(--drawer-width, 240px)' },
        paddingBottom: { xs: 'var(--bottom-nav-height, 56px)', md: 0 },
        minHeight: '100vh',
      }}
    >
      <Box 
        sx={{ 
          p: { xs: 2, md: 3 }, 
          backgroundColor: 'var(--custom-grey)', 
          minHeight: '100vh' 
        }}
      >
        {/* Header */}
        <Box 
          sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            mb: { xs: 3, md: 4 }
          }}
        >
          <Typography 
            variant="h4" 
            sx={{ 
              fontWeight: 'bold',
              fontSize: { xs: '1.75rem', md: '2.125rem' }
            }}
          >
            Guests
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            sx={{
              backgroundColor: 'var(--custom-pink)',
              '&:hover': { backgroundColor: '#D63B7D' },
              textTransform: 'none',
              px: { xs: 2, md: 3 },
              py: 1,
              minWidth: 'auto',
              flexShrink: 0
            }}
          >
            Add Guest
          </Button>
        </Box>

        {/* Search Bar Component */}
        <SearchBar
          searchQuery={searchQuery}
          filterAttending={filterAttending}
          filterAll={filterAll}
          onSearchChange={handleSearchChange}
          onFilterAttendingChange={setFilterAttending}
          onFilterAllChange={setFilterAll}
        />

        {/* Guest List Component */}
        <GuestList
          guests={filteredGuests}
          loading={loading}
          error={error}
          onToggleAttending={handleToggleAttending}
        />
      </Box>
    </Box>
  );
};

export default GuestPage;