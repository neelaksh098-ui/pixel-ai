"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";
import Button from "@/components/ui/Button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Pixel encountered an error:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-space-950 px-6 text-center">
      <div className="glass mb-6 flex h-14 w-14 items-center justify-center rounded-2xl">
        <AlertTriangle size={26} className="text-aurora-magenta" />
      </div>
      <h1 className="font-display text-2xl font-medium text-white">Something went wrong</h1>
      <p className="mt-2 max-w-sm text-sm text-white/50">
        Pixel hit an unexpected error. You can try again — your chats are safe.
      </p>
      <Button onClick={reset} className="mt-6">
        Try again
      </Button>
    </div>
  );
}
