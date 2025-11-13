// wedworks-fe/src/pages/transport-details/[token].tsx
import GuestTransportForm from "../../components/GuestTransportForm"; // Adjusted import path
import React from "react";
import { useRouter } from 'next/router';
import '../../app/globals.css'; // Use next/router for pages directory

const TransportDetailsPage: React.FC = () => {
  const router = useRouter();
  const { token } = router.query;

  if (!token || typeof token !== 'string') {
    // Optionally render a loading state or a specific error for missing token
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-red-600">Loading or invalid token.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <GuestTransportForm token={token} />
    </div>
  );
};

export default TransportDetailsPage;