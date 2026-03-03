// Your eventSlice is the Redux state manager for events.
// It handles loading, errors, storing events, selecting one event, and CRUD operations (add/update/delete).
// This file defines a "slice" of your application's state specifically for events. Think of it as a self-contained module for managing event-related data.
// It defines the Event interface and EventState interface, specifying the structure of your event data and the overall state for this slice.
// initialState sets the default values for your event state (e.g., userEvents is an empty array, selectedEvent is null).
// createSlice generates the reducer logic and associated actions:
// Reducers: These are functions that take the current state and an action, and return a new state based on that action. For example, fetchEventsSuccess updates userEvents with the fetched data.
// Actions: These are simple functions that return an object describing what happened. For example, fetchEventsStart() signals that an event fetch has begun.
// It exports these actions (like fetchEventsStart, selectEvent) and the eventSlice.reducer to be used in the store.ts and in your components.
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define an interface for an Event (you might need to adjust this based on your actual event structure)
export interface Event {
  id: string;
  name: string;
  description?: string;
  startDate?: string;
  endDate?: string;
  isWedding :Boolean;

  // Add any other properties your event object has
}

interface EventState {
  userEvents: Event[];
  selectedEvent: Event | null;
  userRole: 'READ' | 'WRITE' | 'FULL' | null; // 👈 Add this
  loading: boolean;
  error: string | null;
}

const initialState: EventState = {
  userEvents: [],
  selectedEvent: null,
  userRole: null, // 👈 Initialize as null
  loading: false,
  error: null,
};

const eventSlice = createSlice({
  name: "event",
  initialState,
  reducers: {
    // Action to set loading state when fetching events
    fetchEventsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    // Action to set user events after successful fetch
fetchEventsSuccess: (state, action: PayloadAction<Event[]>) => {
          state.loading = false;
         state.userEvents = action.payload;
        // If events are fetched successfully and there are events, select the first one by default
        if (action.payload.length > 0) {
          state.selectedEvent = action.payload[0];
        } else {
          // If no events are found, set a default empty event
          state.selectedEvent = {
            id: '',
            name: '',
            description: '',
            startDate: '',
            endDate: '',
            isWedding: false,
          };
        }
        },
    // Action to handle errors during event fetch
    fetchEventsFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
      state.selectedEvent = null;
    },
    // Action to select a single event
    selectEvent: (state, action: PayloadAction<Event>) => {
      state.selectedEvent = action.payload;
    },
    setUserRole: (state, action: PayloadAction<'READ' | 'WRITE' | 'FULL' | null>) => {
      state.userRole = action.payload;
    },
    // Action to clear the selected event
    clearSelectedEvent: (state) => {
      state.selectedEvent = null;
      state.userRole = null; // 👈 Reset role
    },
    // Action to add a new event (optional, for create functionality)
    addEvent: (state, action: PayloadAction<Event>) => {
      state.userEvents.push(action.payload);
    },


    // Action to update an existing event (optional, for edit functionality)
    updateEvent: (state, action: PayloadAction<Event>) => {
      // console.log("🔥 updateEvent reducer called!");
      // console.log("➡ Payload received:", action.payload);
      // console.log("➡ Current state.userEvents:", state.userEvents);

      const index = state.userEvents.findIndex(
        (event) => event.id === action.payload.id
      );

      if (index === -1) {
        // console.log("❌ No matching event found for ID:", action.payload.id);
      } else {
        // console.log("✅ Event found at index:", index);
        // console.log("📝 Before update:", state.userEvents[index]);
      }

      if (index !== -1) {
        state.userEvents[index] = action.payload;
        // console.log("🆕 After update:", state.userEvents[index]);
      }

      // console.log("🎯 selectedEvent before:", state.selectedEvent);

      // 🔥🔥 MUST HAVE — This updates navbar immediately
      if (state.selectedEvent?.id === action.payload.id) {
        state.selectedEvent = action.payload;
        // console.log("🎯 selectedEvent updated:", state.selectedEvent);
      }
    },



    // Action to remove an event (optional, for delete functionality)
    removeEvent: (state, action: PayloadAction<string>) => {
      state.userEvents = state.userEvents.filter(
        (event) => event.id !== action.payload
      );
    },
  },
});

export const {
  fetchEventsStart,
  fetchEventsSuccess,
  fetchEventsFailure,
  selectEvent,
  clearSelectedEvent,
  addEvent,
  updateEvent,
  removeEvent,
  setUserRole
} = eventSlice.actions;

export default eventSlice.reducer;
