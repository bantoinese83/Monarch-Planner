"use client";

import { format } from "date-fns";
import clsx from "clsx";
import type { PlannerTask, TaskPriority, TaskStatus } from "@/types";
import { usePlanner } from "@/context/PlannerContext";

const statusOptions: TaskStatus[] = [
  "PLANNED",
  "IN_PROGRESS",
  "COMPLETE",
  "BLOCKED",
  "SKIPPED",
];

const priorityTone: Record<TaskPriority, string> = {
  LOW: "text-slate-300",
  MEDIUM: "text-monarch-200",
  HIGH: "text-monarch-400",
  CRITICAL: "text-red-400",
};

export const TaskCard = ({ task }: { task: PlannerTask }) => {
  const { updateTask, deleteTask } = usePlanner();

  const updateStatus = async (status: TaskStatus) => {
    await updateTask(task.id, { status });
  };

  const updatePriority = async (priority: TaskPriority) => {
    await updateTask(task.id, { priority });
  };

  const timeline =
    task.startsAt && task.endsAt
      ? `${format(new Date(task.startsAt), "HH:mm")}–${format(new Date(task.endsAt), "HH:mm")}`
      : "Flexible";

  return (
    <article className="rounded-2xl border border-white/10 bg-slate-900/40 p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-white">{task.title}</p>
          <p className="text-xs text-slate-400">{timeline}</p>
        </div>
        <button
          type="button"
          onClick={() => deleteTask(task.id)}
          className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300 transition hover:border-red-400 hover:text-red-300"
        >
          Remove
        </button>
      </div>
      {task.detail && (
        <p className="mt-3 text-sm text-slate-300">{task.detail}</p>
      )}
      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
        <select
          value={task.status}
          onChange={(event) => updateStatus(event.target.value as TaskStatus)}
          className={clsx(
            "rounded-full border border-white/10 bg-slate-900/60 px-3 py-1 uppercase tracking-[0.3em] text-white",
          )}
        >
          {statusOptions.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
        <select
          value={task.priority}
          onChange={(event) =>
            updatePriority(event.target.value as TaskPriority)
          }
          className={clsx(
            "rounded-full border border-white/10 bg-slate-900/60 px-3 py-1 uppercase tracking-[0.3em]",
            priorityTone[task.priority],
          )}
        >
          {(["LOW", "MEDIUM", "HIGH", "CRITICAL"] as TaskPriority[]).map(
            (priority) => (
              <option key={priority} value={priority}>
                {priority}
              </option>
            ),
          )}
        </select>
        <span className="rounded-full border border-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-slate-300">
          {task.category}
        </span>
      </div>
    </article>
  );
};
