"use client"
import React from "react";
import { withAuth } from "../../../components/withAuth";
import CreateWedding from "../../../components/CreateEvent";

function CreateEventPage() {
  return <CreateWedding />;
}

export default withAuth(CreateEventPage);