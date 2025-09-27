/// basically a function to check ifthe user is authenticated or not mostly for the protected frontend routes 
'use client';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { ComponentType, useEffect } from 'react';

export const withAuth = <P extends object>(WrappedComponent: ComponentType<P>) => {
  const ComponentWithAuth = (props: P) => {
    const { data: session, status } = useSession();
    const router = useRouter();

    useEffect(() => {
      if (status === 'loading') return;
      if (!session) {
        router.push('/home');
      }
    }, [session, status, router]);

    if (status === 'loading' || !session) {
      return <div>Loading or redirecting...</div>;
    }

    return <WrappedComponent {...props} />;
  };

  ComponentWithAuth.displayName = `withAuth(${WrappedComponent.displayName || WrappedComponent.name || 'Component'})`;

  return ComponentWithAuth;
};