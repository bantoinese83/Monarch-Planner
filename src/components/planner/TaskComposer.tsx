"use client";

import { useState } from "react";
import { formatISO, parseISO, setHours, setMinutes } from "date-fns";
import { usePlanner } from "@/context/PlannerContext";
import type { TaskCategory, TaskPriority } from "@/types";

const priorities: TaskPriority[] = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];
const categories: TaskCategory[] = [
  "DEEP_WORK",
  "OPERATIONS",
  "HEALTH",
  "PERSONAL",
  "STRATEGY",
];

const toISO = (date: string, time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  const base = parseISO(date);
  return formatISO(setMinutes(setHours(base, hours ?? 0), minutes ?? 0));
};

export const TaskComposer = () => {
  const { selectedDate, plan, addTask } = usePlanner();
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("11:00");
  const [priority, setPriority] = useState<TaskPriority>("MEDIUM");
  const [category, setCategory] = useState<TaskCategory>("DEEP_WORK");

  if (!plan) {
    return null;
  }

  const submit = async () => {
    if (!title.trim()) return;
    await addTask({
      planId: plan.id,
      title,
      detail,
      startsAt: toISO(selectedDate, startTime),
      endsAt: toISO(selectedDate, endTime),
      priority,
      category,
    });
    setTitle("");
    setDetail("");
  };

  return (
    <div className="rounded-3xl border border-white/5 bg-slate-950/40 p-5">
      <p className="text-xs uppercase tracking-[0.3em] text-monarch-300">
        Capture
      </p>
      <h3 className="text-lg font-semibold text-white">Add a tactical block</h3>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-slate-200">
          Title
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Deep work sprint"
            className="rounded-xl border border-white/10 bg-slate-900/40 px-3 py-2 text-white outline-none focus:border-monarch-400"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-slate-200">
          Notes
          <input
            value={detail}
            onChange={(event) => setDetail(event.target.value)}
            placeholder="Outline investor memo"
            className="rounded-xl border border-white/10 bg-slate-900/40 px-3 py-2 text-white outline-none focus:border-monarch-400"
          />
        </label>
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-slate-200">
          Start
          <input
            type="time"
            value={startTime}
            onChange={(event) => setStartTime(event.target.value)}
            className="rounded-xl border border-white/10 bg-slate-900/40 px-3 py-2 text-white outline-none focus:border-monarch-400"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-slate-200">
          End
          <input
            type="time"
            value={endTime}
            onChange={(event) => setEndTime(event.target.value)}
            className="rounded-xl border border-white/10 bg-slate-900/40 px-3 py-2 text-white outline-none focus:border-monarch-400"
          />
        </label>
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-slate-200">
          Priority
          <select
            value={priority}
            onChange={(event) =>
              setPriority(event.target.value as TaskPriority)
            }
            className="rounded-xl border border-white/10 bg-slate-900/40 px-3 py-2 text-white outline-none focus:border-monarch-400"
          >
            {priorities.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-2 text-sm text-slate-200">
          Category
          <select
            value={category}
            onChange={(event) =>
              setCategory(event.target.value as TaskCategory)
            }
            className="rounded-xl border border-white/10 bg-slate-900/40 px-3 py-2 text-white outline-none focus:border-monarch-400"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>
      <button
        type="button"
        onClick={submit}
        className="mt-5 w-full rounded-2xl bg-monarch-500 px-4 py-3 text-xs font-semibold uppercase tracking-[0.4em] text-white shadow-glow transition hover:bg-monarch-400"
      >
        Queue task
      </button>
    </div>
  );
};
