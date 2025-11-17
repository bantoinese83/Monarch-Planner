"use client";

import { useEffect } from "react";
import toast from "react-hot-toast";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    toast.error(error.message ?? "Something broke. Try again.");
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-950">
      <div className="glass-panel max-w-md rounded-3xl p-8 text-center">
        <p className="text-sm uppercase tracking-[0.26em] text-monarch-400">
          System Fault
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-white">
          We hit turbulence
        </h1>
        <p className="mt-3 text-sm text-slate-300">
          {error.message || "Something unexpected happened."}
        </p>
        <button
          className="mt-6 rounded-full bg-monarch-500 px-6 py-2 text-sm font-semibold text-white shadow-glow transition hover:bg-monarch-400"
          type="button"
          onClick={reset}
        >
          Retry
        </button>
      </div>
    </main>
  );
}
