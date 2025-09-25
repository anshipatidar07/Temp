"use client";
import React, { useEffect } from "react";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // 🔹 Redirect if session exists
  useEffect(() => {
    if (status === "authenticated" && session?.accessToken) {
      router.push("/event-selection");
    }
  }, [status, session, router]);

  const handleGoogleSignIn = () => {
    signIn("google", { prompt: "select_account" });
  };

  if (status === "loading") {
    // optional loading spinner while session is being checked
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  // 🔹 If already authenticated, nothing to show (redirect happens in useEffect)
  if (status === "authenticated") {
    return null;
  }

  // 🔹 Only show button if not authenticated
  return (
    <div className="min-h-screen flex items-center justify-center">
      <button
        type="button"
        onClick={handleGoogleSignIn}
        className="px-4 py-2 bg-blue-600 text-white rounded-md"
      >
        Sign in with Google
      </button>
    </div>
  );
}
