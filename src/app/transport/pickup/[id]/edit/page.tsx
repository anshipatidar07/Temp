// pickup/[id]/view/page.tsx
"use client"
import EditPickupDropPage from "@/app/transport/pickup-drop/edit/EditPickupDropPage";

export default function Page() {
    return <EditPickupDropPage fixedDirection="PICKUP" />;
  }