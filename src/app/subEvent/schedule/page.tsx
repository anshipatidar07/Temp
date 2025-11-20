 "use client"
import React from "react";
import { withAuth } from "../../../components/withAuth";
import ScheduleEvents from "@/components/ScheduleEvents";

function  Page() {
  return <ScheduleEvents/>;
}

export default withAuth( Page);