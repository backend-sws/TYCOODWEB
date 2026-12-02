"use client";

import { useEffect } from "react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="py-24 text-center">
      <h1 className="text-2xl font-bold tracking-tight text-foreground">
        Something went wrong
      </h1>
      <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
        An unexpected error occurred while rendering this route.
      </p>
      <div className="mt-6">
        <Button onClick={() => retry()}>Try again</Button>
      </div>
    </Container>
  );
}
