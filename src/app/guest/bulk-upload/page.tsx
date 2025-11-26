 

// Types
interface GuestData {
  familyHeadName: string;
  firstName: string;
  lastName: string;
  gender: string;
  side: string;
  phoneNumber: string;
  whatsappNumber: string;
  isFamilyHead: string;
  numberOfKids: number;
  rsvpStatus: string;
  guestCategory: string;
  accommodationStatus: string;
}

interface ValidationError {
  type: 'error' | 'warning';
  title: string;
  message: string;
  field?: string;
  count?: number;
}


import EventGuestUpload from '../../../components/EventGuestUpload';

export default function Page() {
  return <EventGuestUpload />;
}