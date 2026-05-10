"use client"

import { ErrorMessage } from "@/components/ui/error-message";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-xl px-4 py-32 flex flex-col items-center gap-6">
      <ErrorMessage 
        title="Post unavailable" 
        message="We couldn't load the article you were looking for. It might have been moved or deleted." 
      />
      <div className="flex gap-4">
        <Button onClick={reset} variant="outline">Try Again</Button>
        <Link href="/">
          <Button>Back to Home</Button>
        </Link>
      </div>
    </div>
  );
}
