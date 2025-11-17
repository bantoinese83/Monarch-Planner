"use client";

import { usePlanner } from "@/context/PlannerContext";

export const PlannerEmptyState = () => {
  const { selectedDate, upsertPlan } = usePlanner();

  const createShell = () =>
    upsertPlan({
      planDate: selectedDate,
      status: "DRAFT",
      focusStatement: "Define one ruthless priority.",
    });

  return (
    <section className="glass-panel flex flex-col items-center gap-5 rounded-3xl p-10 text-center">
      <p className="text-xs uppercase tracking-[0.55em] text-monarch-300">
        Fresh Slate
      </p>
      <h2 className="text-2xl font-semibold text-white">
        No plan logged for this day
      </h2>
      <p className="max-w-xl text-sm text-slate-300">
        Monarch keeps you honest by forcing a daily intention. Create a shell
        plan to start tracking rituals, energy, and commitments.
      </p>
      <button
        type="button"
        onClick={createShell}
        className="rounded-full bg-monarch-500 px-6 py-2 text-xs font-semibold uppercase tracking-[0.4em] text-white shadow-glow transition hover:bg-monarch-400"
      >
        Draft plan
      </button>
    </section>
  );
};
