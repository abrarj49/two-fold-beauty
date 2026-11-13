"use client";

import { useEffect } from "react";
import Button from "@/components/ui/Button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global Error Caught:", error);
  }, [error]);

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6 py-32 bg-[#FBF1EE]">
      <span className="text-xs uppercase tracking-[0.3em] text-[#C8A49F] font-sans font-medium mb-3">
        Experience Interruption
      </span>

      <h1 className="font-serif text-3xl sm:text-5xl font-light text-[#4D0E13] tracking-tight max-w-md mb-4">
        A Moment of Serenity
      </h1>

      <p className="text-xs sm:text-sm text-[#2A0A0D]/75 font-sans max-w-md mb-8 leading-relaxed font-light">
        We encountered a momentary delay connecting to our salon services. Please allow us to restore your experience.
      </p>

      <div className="flex items-center gap-4">
        <Button onClick={() => reset()} variant="primary" size="md">
          <span>Try Again</span>
        </Button>
        <Button href="/" variant="outline" size="md">
          <span>Return Home</span>
        </Button>
      </div>
    </div>
  );
}

