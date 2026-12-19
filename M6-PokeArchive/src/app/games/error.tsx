"use client";
import { useRouter } from "next/navigation";
import { startTransition } from "react";
export default function GamesError({ reset }: { reset: () => void }) {
  const router = useRouter();
  return (
    <section role="alert">
      <h1>Couldn’t load this page</h1>
      <button
        className="button cursor-pointer"
        onClick={() =>
          startTransition(() => {
            router.refresh();
            reset();
          })
        }
      >
        Try again
      </button>
    </section>
  );
}
