"use client";

import dynamic from "next/dynamic";
import { LoginPanel } from "@/components/auth/LoginPanel";
import { useAuth } from "@/context/AuthContext";
import { usePlanner } from "@/context/PlannerContext";
import { PlannerHeader } from "./PlannerHeader";
import { StrategyColumn } from "./StrategyColumn";
import { TaskColumn } from "./TaskColumn";
import { PlannerEmptyState } from "./PlannerZeroState";

const PlannerSkeleton = dynamic(() => import("./PlannerSkeleton"), {
  ssr: false,
  loading: () => (
    <div className="grid gap-6 md:grid-cols-planner">
      <div className="glass-panel h-[520px] rounded-3xl" />
      <div className="glass-panel h-[520px] rounded-3xl" />
    </div>
  ),
});

const PlannerView = () => {
  const { user, authenticating } = useAuth();
  const { plan, loading } = usePlanner();

  if (!user && !authenticating) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6 py-12">
        <LoginPanel />
      </div>
    );
  }

  if (!user) {
    return <PlannerSkeleton />;
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-10">
      <PlannerHeader />
      {loading && <PlannerSkeleton />}
      {!loading && !plan && <PlannerEmptyState />}
      {!loading && plan && (
        <section className="grid gap-6 md:grid-cols-planner">
          <StrategyColumn />
          <TaskColumn />
        </section>
      )}
    </div>
  );
};

export default PlannerView;
