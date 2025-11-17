"use client";

import { useState } from "react";
import type { PlannerPlan, UpsertPlanPayload } from "@/types";
import { usePlanner } from "@/context/PlannerContext";

const InsightsCard = ({
  plan,
  selectedDate,
  upsertPlan,
}: {
  plan: PlannerPlan;
  selectedDate: string;
  upsertPlan: (payload: UpsertPlanPayload) => Promise<void>;
}) => {
  const [summary, setSummary] = useState(plan.summary ?? "");
  const done = plan.tasks.filter((task) => task.status === "COMPLETE").length;
  const active = plan.tasks.filter(
    (task) => task.status === "IN_PROGRESS",
  ).length;

  const persist = () =>
    upsertPlan({
      planDate: selectedDate,
      summary,
      status:
        done === plan.tasks.length && plan.tasks.length > 0
          ? "WRAPPED"
          : plan.status,
    });

  return (
    <article className="glass-panel rounded-3xl p-6">
      <div className="flex flex-wrap gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-monarch-300">
            Completion
          </p>
          <p className="text-3xl font-semibold text-white">
            {plan.tasks.length === 0
              ? "0"
              : Math.round((done / plan.tasks.length) * 100)}
            %
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-monarch-300">
            Active
          </p>
          <p className="text-3xl font-semibold text-white">{active}</p>
        </div>
      </div>
      <textarea
        className="mt-6 h-32 w-full rounded-2xl border border-white/10 bg-slate-900/40 px-4 py-3 text-base text-white outline-none focus:border-monarch-400"
        placeholder="End-of-day summary"
        value={summary}
        onChange={(event) => setSummary(event.target.value)}
        onBlur={persist}
      />
    </article>
  );
};

export const PlanInsights = () => {
  const planner = usePlanner();
  if (!planner.plan) return null;

  return (
    <InsightsCard
      key={planner.plan.id}
      plan={planner.plan}
      selectedDate={planner.selectedDate}
      upsertPlan={planner.upsertPlan}
    />
  );
};
