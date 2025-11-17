"use client";

import { useState } from "react";
import { usePlanner } from "@/context/PlannerContext";
import type { CheckpointType, PlannerPlan } from "@/types";

const checkpointCopy: Record<CheckpointType, { label: string; hint: string }> =
  {
    MORNING: {
      label: "Morning systems check",
      hint: "Intent + baseline energy",
    },
    MIDDAY: { label: "Midday recalibration", hint: "Where are you stuck?" },
    EVENING: {
      label: "Evening debrief",
      hint: "What did you ship? What needs triage?",
    },
  };

const ScoreField = ({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) => (
  <label className="flex flex-col gap-2 text-xs text-slate-200">
    {label}
    <input
      type="number"
      min={0}
      max={10}
      value={value}
      onChange={(event) => onChange(Number(event.target.value))}
      className="w-full rounded-xl border border-white/10 bg-slate-900/40 px-3 py-2 text-white outline-none focus:border-monarch-400"
    />
  </label>
);

const CheckpointCard = ({
  checkpoint,
  record,
  onSave,
}: {
  checkpoint: CheckpointType;
  record?: PlannerPlan["checkpoints"][number];
  onSave: (payload: {
    checkpoint: CheckpointType;
    energyScore?: number | null;
    moodScore?: number | null;
    reflection?: string | null;
  }) => Promise<void>;
}) => {
  const [energy, setEnergy] = useState(record?.energyScore ?? 5);
  const [mood, setMood] = useState(record?.moodScore ?? 5);
  const [note, setNote] = useState(record?.reflection ?? "");

  const save = async () => {
    await onSave({
      checkpoint,
      energyScore: energy,
      moodScore: mood,
      reflection: note,
    });
  };

  return (
    <div className="rounded-2xl border border-white/5 bg-slate-900/30 p-4">
      <p className="text-xs uppercase tracking-[0.3em] text-monarch-300">
        {checkpointCopy[checkpoint].label}
      </p>
      <p className="text-xs text-slate-400">
        {checkpointCopy[checkpoint].hint}
      </p>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <ScoreField label="Energy" value={energy} onChange={setEnergy} />
        <ScoreField label="Mood" value={mood} onChange={setMood} />
      </div>
      <textarea
        className="mt-3 h-24 w-full rounded-xl border border-white/10 bg-slate-900/30 px-3 py-2 text-sm text-white outline-none focus:border-monarch-400"
        placeholder="Reflection"
        value={note}
        onChange={(event) => setNote(event.target.value)}
      />
      <button
        type="button"
        onClick={save}
        className="mt-3 rounded-full border border-monarch-500 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-monarch-200 transition hover:bg-monarch-500/10"
      >
        Log checkpoint
      </button>
    </div>
  );
};

export const CheckpointsPanel = () => {
  const { plan, logCheckpoint } = usePlanner();
  if (!plan) return null;

  return (
    <article className="glass-panel rounded-3xl p-6">
      <p className="text-xs uppercase tracking-[0.4em] text-monarch-300">
        Telemetry
      </p>
      <h2 className="mt-2 text-xl font-semibold text-white">
        Energy check-ins
      </h2>
      <div className="mt-4 space-y-4">
        {(["MORNING", "MIDDAY", "EVENING"] as CheckpointType[]).map(
          (checkpoint) => {
            const record = plan.checkpoints.find(
              (entry) => entry.checkpoint === checkpoint,
            );
            return (
              <CheckpointCard
                key={`${plan.id}-${checkpoint}-${record?.id ?? "empty"}`}
                checkpoint={checkpoint}
                record={record}
                onSave={logCheckpoint}
              />
            );
          },
        )}
      </div>
    </article>
  );
};
