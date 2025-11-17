"use client";

import { useState } from "react";
import type { PlannerPlan, UpsertPlanPayload } from "@/types";
import { usePlanner } from "@/context/PlannerContext";

type FocusFields = {
  focusStatement?: string | null;
  priorityTheme?: string | null;
  blockers?: string | null;
};

const FocusComposerInner = ({
  plan,
  selectedDate,
  upsertPlan,
}: {
  plan: PlannerPlan;
  selectedDate: string;
  upsertPlan: (payload: UpsertPlanPayload) => Promise<void>;
}) => {
  const [draft, setDraft] = useState<FocusFields>({
    focusStatement: plan.focusStatement ?? "",
    priorityTheme: plan.priorityTheme ?? "",
    blockers: plan.blockers ?? "",
  });

  const persist = async (field: keyof FocusFields, value: string) => {
    await upsertPlan({
      planDate: selectedDate,
      [field]: value || null,
    });
  };

  return (
    <article className="glass-panel rounded-3xl p-6">
      <p className="text-xs uppercase tracking-[0.4em] text-monarch-300">
        Mission
      </p>
      <h2 className="mt-2 text-xl font-semibold text-white">
        Focus declaration
      </h2>

      <label className="mt-6 flex flex-col gap-2 text-sm text-slate-200">
        Focus statement
        <textarea
          value={draft.focusStatement ?? ""}
          onChange={(event) =>
            setDraft((prev) => ({
              ...prev,
              focusStatement: event.target.value,
            }))
          }
          onBlur={(event) => persist("focusStatement", event.target.value)}
          placeholder="What outcome defines a successful day?"
          className="min-h-[96px] rounded-2xl border border-white/10 bg-slate-900/40 px-4 py-3 text-base text-white outline-none transition focus:border-monarch-400"
        />
      </label>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-slate-200">
          Priority theme
          <input
            value={draft.priorityTheme ?? ""}
            onChange={(event) =>
              setDraft((prev) => ({
                ...prev,
                priorityTheme: event.target.value,
              }))
            }
            onBlur={(event) => persist("priorityTheme", event.target.value)}
            placeholder="Fundraising, hiring, launch…"
            className="rounded-2xl border border-white/10 bg-slate-900/40 px-4 py-3 text-base text-white outline-none transition focus:border-monarch-400"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-slate-200">
          Blockers
          <input
            value={draft.blockers ?? ""}
            onChange={(event) =>
              setDraft((prev) => ({ ...prev, blockers: event.target.value }))
            }
            onBlur={(event) => persist("blockers", event.target.value)}
            placeholder="Meetings, travel, context switches"
            className="rounded-2xl border border-white/10 bg-slate-900/40 px-4 py-3 text-base text-white outline-none transition focus:border-monarch-400"
          />
        </label>
      </div>
    </article>
  );
};

export const FocusComposer = () => {
  const planner = usePlanner();
  if (!planner.plan) return null;

  return (
    <FocusComposerInner
      key={`${planner.plan.id}-${planner.selectedDate}`}
      plan={planner.plan}
      selectedDate={planner.selectedDate}
      upsertPlan={planner.upsertPlan}
    />
  );
};
