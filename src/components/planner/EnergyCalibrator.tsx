"use client";

import { usePlanner } from "@/context/PlannerContext";

const Slider = ({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) => (
  <label className="flex flex-col gap-3 text-sm text-slate-200">
    <div className="flex items-center justify-between">
      <span>{label}</span>
      <span className="text-xs font-semibold uppercase tracking-[0.3em] text-monarch-200">
        {value}/10
      </span>
    </div>
    <input
      type="range"
      min={1}
      max={10}
      value={value}
      onChange={(event) => onChange(Number(event.target.value))}
      className="accent-monarch-400"
    />
  </label>
);

export const EnergyCalibrator = () => {
  const { plan, selectedDate, upsertPlan } = usePlanner();
  const energy = plan?.energyTarget ?? 5;
  const confidence = plan?.confidence ?? 5;

  const update = (field: "energyTarget" | "confidence", value: number) =>
    upsertPlan({
      planDate: selectedDate,
      [field]: value,
      status: plan?.status ?? "ACTIVE",
    });

  return (
    <article className="glass-panel rounded-3xl p-6">
      <p className="text-xs uppercase tracking-[0.4em] text-monarch-300">
        Vitals
      </p>
      <h2 className="mt-2 text-xl font-semibold text-white">
        Energy + Confidence
      </h2>
      <div className="mt-6 space-y-4">
        <Slider
          label="Energy budget"
          value={energy}
          onChange={(value) => update("energyTarget", value)}
        />
        <Slider
          label="Confidence"
          value={confidence}
          onChange={(value) => update("confidence", value)}
        />
      </div>
    </article>
  );
};
