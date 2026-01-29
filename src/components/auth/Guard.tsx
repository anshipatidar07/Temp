import React from "react";
import { useAccess } from "../../hooks/useAccess";

interface GuardProps {
  require: "WRITE" | "FULL";
  children: React.ReactNode;
  fallback?: React.ReactNode; // Optional: Show something else instead of hiding
}

export const Guard: React.FC<GuardProps> = ({ require, children, fallback = null }) => {
  const { canWrite, isFullAccess } = useAccess();

  // If WRITE is required, but user can't write -> Block
  if (require === "WRITE" && !canWrite) {
    return <>{fallback}</>;
  }

  // If FULL is required, but user isn't full -> Block
  if (require === "FULL" && !isFullAccess) {
    return <>{fallback}</>;
  }

  // Otherwise -> Show Content
  return <>{children}</>;
};