// 'use client';
// import { useRef } from 'react';
// import { Provider } from 'react-redux';
// import { makeStore } from './store';
// import { PersistGate } from 'redux-persist/integration/react';

// interface StoreProviderProps {
//   children: React.ReactNode;
//   session: any;
// }

// export const StoreProvider = ({ children, session }: StoreProviderProps) => {
//   const storeRef = useRef<ReturnType<typeof makeStore>>();

//   if (!storeRef.current) {
//     storeRef.current = makeStore();
//   }

//   return (
//     <Provider store={storeRef.current.store}>
//       <PersistGate loading={null} persistor={storeRef.current.persistor}>
//         {children}
//       </PersistGate>
//     </Provider>
//   );
// };

'use client';

import { useRef } from 'react';
import { Provider } from 'react-redux';
import { makeStore, AppStore } from './store'; // Assuming AppStore is exported from your store file
import { PersistGate } from 'redux-persist/integration/react';
import { Session } from 'next-auth';

interface StoreProviderProps {
  children: React.ReactNode;
  // FIX: Replaced the 'any' type with the specific 'Session | null' type.
  // This resolves the "Unexpected any" error by providing a precise type.
  session: Session | null;
}

export const StoreProvider = ({ children, session }: StoreProviderProps) => {
  // FIX: The type for the ref should be AppStore, which is the return type of makeStore
  const storeRef = useRef<AppStore>();

  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  // NOTE: The 'session' prop is currently unused here. Typically, you would
  // dispatch an action in a child component to update the Redux store with
  // the session information after the app initializes.

  return (
    <Provider store={storeRef.current.store}>
      <PersistGate loading={null} persistor={storeRef.current.persistor}>
        {children}
      </PersistGate>
    </Provider>
  );
};

