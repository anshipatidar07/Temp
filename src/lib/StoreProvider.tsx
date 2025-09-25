'use client';
import { useRef } from 'react';
import { Provider } from 'react-redux';
import { makeStore } from './store';
import { PersistGate } from 'redux-persist/integration/react';

interface StoreProviderProps {
  children: React.ReactNode;
  session: any;
}

export const StoreProvider = ({ children, session }: StoreProviderProps) => {
  const storeRef = useRef<ReturnType<typeof makeStore>>();

  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  return (
    <Provider store={storeRef.current.store}>
      <PersistGate loading={null} persistor={storeRef.current.persistor}>
        {children}
      </PersistGate>
    </Provider>
  );
};
