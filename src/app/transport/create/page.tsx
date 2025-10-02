"use client"
import React from "react";
import { withAuth } from "../../../components/withAuth";
import CreateTransport from "../../../components/CreateTransport";


function CreateTransportPage() {
  // here we don’t pass onClose/onSave → page just renders the form
  return <CreateTransport />;
}

export default withAuth(CreateTransportPage);
