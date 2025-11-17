"use client";

import { usePlanner } from "@/context/PlannerContext";
import { TaskCard } from "./TaskCard";

export const TaskList = () => {
  const { plan } = usePlanner();

  if (!plan) {
    return null;
  }

  const sorted = [...plan.tasks].sort((a, b) =>
    (a.startsAt ?? "").localeCompare(b.startsAt ?? ""),
  );

  if (sorted.length === 0) {
    return (
      <div className="rounded-3xl border border-white/5 bg-slate-950/40 p-6 text-center text-sm text-slate-300">
        No tasks scheduled yet. Use the composer above to create your first
        block.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {sorted.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
};
