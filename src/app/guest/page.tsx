// app/guest/page.tsx
"use client";

import { Suspense } from "react";
import GuestPage from './guest_page';

export default function GuestPageWrapper() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <GuestPage />
    </Suspense>
  );
}
