// // 'use client';

// // import { useSession } from 'next-auth/react';
// // import React, { useEffect, useState } from 'react';
// // import { useDispatch, useSelector } from 'react-redux';
// // import { RootState, AppDispatch } from '../lib/store';
// // import { fetchEventsStart, fetchEventsSuccess, fetchEventsFailure, selectEvent, Event } from '../lib/features/event/eventSlice';
// // import { useRouter } from 'next/navigation'; 

// // // ✅ MUI imports
// // import Snackbar from '@mui/material/Snackbar';
// // import MuiAlert, { AlertProps } from '@mui/material/Alert';

// // const Alert = React.forwardRef<HTMLDivElement, AlertProps>(function Alert(props, ref) {
// //   return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
// // });

// // const EventList: React.FC = () => {
// //   const dispatch: AppDispatch = useDispatch();
// //   const { userEvents, selectedEvent, loading, error } = useSelector((state: RootState) => state.event);
// //   const router = useRouter();
// //   const { data: session } = useSession();

// //   // Snackbar state
// //   const [openSnackbar, setOpenSnackbar] = useState(false);

// //   useEffect(() => {
// //     const fetchUserEvents = async () => {
// //       if (!session?.accessToken) {
// //         console.warn('No access token found, cannot fetch events.');
// //         dispatch(fetchEventsFailure('Authentication required.'));
// //         return;
// //       }

// //       dispatch(fetchEventsStart());
// //       try {
// //         const response = await fetch(`http://localhost:5000/api/events?adminId=${session.user.adminId}`, {
// //           method: 'GET',
// //           headers: {
// //             'Content-Type': 'application/json',
// //             'Authorization': `Bearer ${session.accessToken}`,
// //           },
// //         });

// //         if (!response.ok) {
// //           const errorData = await response.json();
// //           throw new Error(errorData.error || 'Failed to fetch events');
// //         }

// //         const data = await response.json();
// // console.log("Event data is ", data);
// // dispatch(fetchEventsSuccess(data.events));
// // } catch (err: any) {
// //   dispatch(fetchEventsFailure(err.message || 'Failed to fetch events'));
// // }

// //     };

// //     if (session) {
// //       fetchUserEvents();
// //     }
// //   }, [dispatch, session]);

// //   // 👇 Handle redirect when no events found
// //   useEffect(() => {
// //   if (!loading && userEvents.length === 0) {
// //     const timer = setTimeout(() => {
// //       setOpenSnackbar(true); // show popup
// //     }, 1500);

// //     return () => clearTimeout(timer);
// //   } else if (!loading && userEvents.length > 0 && !selectedEvent) {
// //     // If events are loaded and no event is selected, select the first one.
// //     // This handles cases where userEvents might be loaded but selectedEvent isn't initialized.
// //     dispatch(selectEvent(userEvents[0]));
// //   }
// // }, [loading, userEvents, selectedEvent, dispatch]);


// //   const handleSnackbarClose = (_event?: React.SyntheticEvent | Event, reason?: string) => {
// //     if (reason === 'clickaway') return;
// //     setOpenSnackbar(false);
// //     router.push("/event/create"); // redirect after closing
// //   };

// //   const handleSelectEvent = async (event: Event) => {
// //     dispatch(selectEvent(event));
// //     console.log('The event name: ', event.name);
// //     router.push('/dashboard');
// //   };

// //   if (loading) {
// //     return <div>Loading events...</div>;
// //   }

// //   if (error) {
// //     return <div>Error: {error}</div>;
// //   }

// //   return (
// //     <div className='p-20 ml-20'>
// //       <h1>Your Events</h1>
// //       {userEvents.length === 0 ? (
// //         <p>No events created yet.</p>
// //       ) : (
// //         <ul>
// //           {userEvents.map((event) => (
// //             <li
// //               key={event.id}
// //               onClick={() => handleSelectEvent(event)}
// //               style={{
// //                 cursor: 'pointer',
// //                 padding: '10px',
// //                 margin: '5px 0',
// //                 border: `1px solid ${selectedEvent?.id === event.id ? 'blue' : '#ccc'}`,
// //                 borderRadius: '5px',
// //                 backgroundColor: selectedEvent?.id === event.id ? '#e6f7ff' : 'white',
// //               }}
// //             >
// //               <strong>{event.name}</strong> - {event.description || 'No description'}
// //             </li>
// //           ))}
// //         </ul>
// //       )}

// //       {/* ✅ Material UI Snackbar + Alert */}
// //       <Snackbar
// //         open={openSnackbar}
// //         autoHideDuration={4000} // auto close in 4 sec
// //         onClose={handleSnackbarClose}
// //         anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
// //       >
// //         <Alert onClose={handleSnackbarClose} severity="info" sx={{ width: '100%' }}>
// //           No events found. Redirecting to create event page...
// //         </Alert>
// //       </Snackbar>
// //     </div>
// //   );
// // };

// // export default EventList;

// "use client";

// import React, { useEffect, useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { RootState, AppDispatch } from '../lib/store';
// import { fetchEventsStart, fetchEventsSuccess, fetchEventsFailure, selectEvent, Event } from '../lib/features/event/eventSlice';
// import { useRouter } from 'next/navigation'; 
// import { useSession } from 'next-auth/react';

// // MUI imports
// import Snackbar from '@mui/material/Snackbar';
// import MuiAlert, { AlertProps } from '@mui/material/Alert';

// const Alert = React.forwardRef<HTMLDivElement, AlertProps>(function Alert(props, ref) {
//   return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
// });

// const EventList: React.FC = () => {
//   const dispatch: AppDispatch = useDispatch();
//   const { userEvents, selectedEvent, loading, error } = useSelector((state: RootState) => state.event);
//   const router = useRouter();
//   const { data: session } = useSession();

//   // Snackbar state
//   const [openSnackbar, setOpenSnackbar] = useState(false);

//   useEffect(() => {
//     const fetchUserEvents = async () => {
//       if (!session?.accessToken || !session.user.adminId) {
//         console.warn('No access token or adminId found, cannot fetch events.');
//         dispatch(fetchEventsFailure('Authentication required.'));
//         return;
//       }

//       dispatch(fetchEventsStart());
//       try {
//         const response = await fetch(`http://localhost:5000/api/events?adminId=${session.user.adminId}`, {
//           method: 'GET',
//           headers: {
//             'Content-Type': 'application/json',
//             'Authorization': `Bearer ${session.accessToken}`,
//           },
//         });

//         if (!response.ok) {
//           const errorData = await response.json();
//           throw new Error(errorData.error || 'Failed to fetch events');
//         }

//         const data = await response.json();
//         console.log("Event data is ", data);
//         dispatch(fetchEventsSuccess(data.events));
//       // FIX: Used 'unknown' for type-safe error handling
//       } catch (err: unknown) {
//         const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
//         dispatch(fetchEventsFailure(errorMessage));
//       }
//     };

//     if (session) {
//       fetchUserEvents();
//     }
//   }, [dispatch, session]);

//   // Handle redirect when no events found
//   useEffect(() => {
//     if (!loading && userEvents.length === 0) {
//       const timer = setTimeout(() => {
//         setOpenSnackbar(true); // show popup
//       }, 1500);

//       return () => clearTimeout(timer);
//     } else if (!loading && userEvents.length > 0 && !selectedEvent) {
//       // If events are loaded and no event is selected, select the first one.
//       dispatch(selectEvent(userEvents[0]));
//     }
//   }, [loading, userEvents, selectedEvent, dispatch, router]);


//   const handleSnackbarClose = (_event?: React.SyntheticEvent | Event, reason?: string) => {
//     if (reason === 'clickaway') return;
//     setOpenSnackbar(false);
//     router.push("/event/create"); // redirect after closing
//   };

//   const handleSelectEvent = async (event: Event) => {
//     dispatch(selectEvent(event));
//     console.log('The event name: ', event.name);
//     router.push('/dashboard');
//   };

//   if (loading) {
//     return <div>Loading events...</div>;
//   }

//   if (error) {
//     return <div>Error: {error}</div>;
//   }

//   return (
//     <div className='p-20 ml-20'>
//       <h1>Your Events</h1>
//       {userEvents.length === 0 ? (
//         <p>No events created yet.</p>
//       ) : (
//         <ul>
//           {userEvents.map((event) => (
//             <li
//               key={event.id}
//               onClick={() => handleSelectEvent(event)}
//               style={{
//                 cursor: 'pointer',
//                 padding: '10px',
//                 margin: '5px 0',
//                 border: `1px solid ${selectedEvent?.id === event.id ? 'blue' : '#ccc'}`,
//                 borderRadius: '5px',
//                 backgroundColor: selectedEvent?.id === event.id ? '#e6f7ff' : 'white',
//               }}
//             >
//               <strong>{event.name}</strong> - {event.description || 'No description'}
//             </li>
//           ))}
//         </ul>
//       )}

//       {/* Material UI Snackbar + Alert */}
//       <Snackbar
//         open={openSnackbar}
//         autoHideDuration={4000} // auto close in 4 sec
//         onClose={handleSnackbarClose}
//         anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
//       >
//         <Alert onClose={handleSnackbarClose} severity="info" sx={{ width: '100%' }}>
//           No events found. Redirecting to create event page...
//         </Alert>
//       </Snackbar>
//     </div>
//   );
// };

// export default EventList;
"use client";

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../lib/store';
import { fetchEventsStart, fetchEventsSuccess, fetchEventsFailure, selectEvent, Event } from '../lib/features/event/eventSlice';
import { useRouter } from 'next/navigation'; 
import { useSession } from 'next-auth/react';

// MUI imports
import Snackbar from '@mui/material/Snackbar';
import MuiAlert, { AlertProps } from '@mui/material/Alert';

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const EventList: React.FC = () => {
  const dispatch: AppDispatch = useDispatch();
  const { userEvents, selectedEvent, loading, error } = useSelector((state: RootState) => state.event);
  const router = useRouter();
  const { data: session } = useSession();

  // Snackbar state
  const [openSnackbar, setOpenSnackbar] = useState(false);

  useEffect(() => {
    const fetchUserEvents = async () => {
      if (!session?.accessToken || !session.user.adminId) {
        console.warn('No access token or adminId found, cannot fetch events.');
        dispatch(fetchEventsFailure('Authentication required.'));
        return;
      }

      dispatch(fetchEventsStart());
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/events?adminId=${session.user.adminId}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.accessToken}`,
          },
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Failed to fetch events');
        }

        const data = await response.json();
        console.log("Event data is ", data);
        dispatch(fetchEventsSuccess(data.events));
      // FIX: Used 'unknown' for type-safe error handling
      } catch (err: unknown) {
        const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
        dispatch(fetchEventsFailure(errorMessage));
      }
    };

    if (session) {
      fetchUserEvents();
    }
  }, [dispatch, session]);

  // Handle redirect when no events found
  useEffect(() => {
    if (!loading && userEvents.length === 0) {
      const timer = setTimeout(() => {
        setOpenSnackbar(true); // show popup
      }, 1500);

      return () => clearTimeout(timer);
    } else if (!loading && userEvents.length > 0 && !selectedEvent) {
      // If events are loaded and no event is selected, select the first one.
      dispatch(selectEvent(userEvents[0]));
    }
  }, [loading, userEvents, selectedEvent, dispatch, router]);


  // FIX: Corrected the function signature to match MUI's expected type for onClose.
  // This resolves the type conflict with the imported 'Event' from the Redux slice.
  const handleSnackbarClose = (_event: React.SyntheticEvent | globalThis.Event, reason?: string) => {
    if (reason === 'clickaway') return;
    setOpenSnackbar(false);
    router.push("/event/create"); // redirect after closing
  };

  const handleSelectEvent = async (event: Event) => {
    dispatch(selectEvent(event));
    console.log('The event name: ', event.name);
    router.push('/dashboard');
  };

  if (loading) {
    return <div>Loading events...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className='p-20 ml-20'>
      <h1>Your Events</h1>
      {userEvents.length === 0 ? (
        <p>No events created yet.</p>
      ) : (
        <ul>
          {userEvents.map((event) => (
            <li
              key={event.id}
              onClick={() => handleSelectEvent(event)}
              style={{
                cursor: 'pointer',
                padding: '10px',
                margin: '5px 0',
                border: `1px solid ${selectedEvent?.id === event.id ? 'blue' : '#ccc'}`,
                borderRadius: '5px',
                backgroundColor: selectedEvent?.id === event.id ? '#e6f7ff' : 'white',
              }}
            >
              <strong>{event.name}</strong> - {event.description || 'No description'}
            </li>
          ))}
        </ul>
      )}

      {/* Material UI Snackbar + Alert */}
      <Snackbar
        open={openSnackbar}
        autoHideDuration={4000} // auto close in 4 sec
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert onClose={handleSnackbarClose} severity="info" sx={{ width: '100%' }}>
          No events found. Redirecting to create event page...
        </Alert>
      </Snackbar>
    </div>
  );
};

export default EventList;

