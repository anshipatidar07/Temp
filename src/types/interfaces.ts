// wedworks-fe/src/types/interfaces.ts
export interface EventGuest {
  id: string;
  family_head_name: string;
  first_name: string;
  last_name: string;
  gender: string;
  side: string;
  phoneNo: string;
  whatsappNo: string;
  is_family_head: boolean;
  number_of_kids: number;
  rsvpStatus: RsvpStatus;
  guest_category: string;
  accomodation_status: AccomodationStatus;
  transport_status: TransportStatus;
  // events: Event[]; // You might need to define Event interface as well
  // rooms: Room[];
  // transports: Transport[];
}

export interface Transport {
  id: string;
  eventId: string;
  // event: Event; // If you need the full event object, define Event interface
  pickupAt: Date;
  transportId: string | null;
  transportMode: string;
  title: string;
  pickupPoint: string;
  dropPoint: string;
  serviceType: ServiceType;
  notes: string | null;
  guests: EventGuest[]; // This will be an array of EventGuest
}

export enum ServiceType {
  Pickup = 'Pickup',
  Drop = 'Drop',
}

export enum RsvpStatus {
  Confirmed = 'Confirmed',
  Declined = 'Declined',
  Pending = 'Pending',
}

export enum AccomodationStatus {
  Required = 'Required',
  Pending = 'Pending',
  NotRequired = 'NotRequired',
}

export enum TransportStatus {
  Arranged = 'Arranged',
  Pending = 'Pending',
  NotRequired = 'NotRequired',
}