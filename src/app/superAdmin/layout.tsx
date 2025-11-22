import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import React, { ReactNode } from "react";
import EventlyNavbar from "./navbar/page";

export default function SuperAdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <EventlyNavbar />
      <div className="">{children}</div>
    </div>
  );
}


