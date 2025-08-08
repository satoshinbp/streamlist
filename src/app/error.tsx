"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button.tsx";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-start gap-4">
      <div className="flex flex-col items-start gap-2">
        <h1>Something went wrong!</h1>
        <h2>Something went wrong!</h2>
        <h3>Something went wrong!</h3>
        <h4>Something went wrong!</h4>
        <h5>Something went wrong!</h5>
        <h6>Something went wrong!</h6>
        <p>Something went wrong!</p>
      </div>
      <Button onClick={() => reset()}>Try again</Button>
    </div>
  );
}
