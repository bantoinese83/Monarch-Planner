"use client";

import { addDays, format, parseISO, startOfDay, formatISO } from "date-fns";
import { useMemo } from "react";
import { usePlanner } from "@/context/PlannerContext";
import { useAuth } from "@/context/AuthContext";

export const PlannerHeader = () => {
  const { selectedDate, setSelectedDate, plan } = usePlanner();
  const { user } = useAuth();

  const date = useMemo(() => parseISO(selectedDate), [selectedDate]);

  const updateDate = (delta: number) => {
    const next = addDays(date, delta);
    setSelectedDate(formatISO(startOfDay(next), { representation: "date" }));
  };

  return (
    <header className="glass-panel flex flex-col gap-6 rounded-3xl p-6 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.4em] text-monarch-300">
          Monarch Day Ops
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-white">
          {format(date, "EEEE, MMM d")}
        </h1>
        <p className="text-sm text-slate-300">
          {user?.name ?? "Operator"} · {user?.timezone ?? "UTC"}
        </p>
      </div>
      <div className="flex flex-col gap-3 md:items-end">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => updateDate(-1)}
            className="rounded-2xl border border-white/10 px-4 py-2 text-sm text-white transition hover:border-monarch-400"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={() => updateDate(1)}
            className="rounded-2xl border border-white/10 px-4 py-2 text-sm text-white transition hover:border-monarch-400"
          >
            Next
          </button>
        </div>
        {plan && (
          <div className="flex gap-6 text-xs font-semibold uppercase tracking-[0.3em] text-monarch-200">
            <span>Status · {plan.status}</span>
            <span>Tasks · {plan.tasks.length}</span>
            <span>Check-ins · {plan.checkpoints.length}</span>
          </div>
        )}
      </div>
    </header>
  );
};
