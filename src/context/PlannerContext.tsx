"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { formatISO, startOfDay } from "date-fns";
import toast from "react-hot-toast";
import type {
  PlannerPlan,
  TaskPayload,
  TaskUpdatePayload,
  UpsertPlanPayload,
} from "@/types";
import { usePersistedState } from "@/hooks/usePersistedState";
import { apiClient } from "@/lib/api";
import { useAuth } from "./AuthContext";

type PlannerContextValue = {
  selectedDate: string;
  plan?: PlannerPlan | null;
  loading: boolean;
  setSelectedDate: (isoDate: string) => void;
  refreshPlan: () => Promise<void>;
  upsertPlan: (payload: UpsertPlanPayload) => Promise<void>;
  addTask: (payload: TaskPayload) => Promise<void>;
  updateTask: (taskId: string, payload: TaskUpdatePayload) => Promise<void>;
  deleteTask: (taskId: string) => Promise<void>;
  logCheckpoint: (payload: {
    checkpoint: PlannerPlan["checkpoints"][number]["checkpoint"];
    energyScore?: number | null;
    moodScore?: number | null;
    reflection?: string | null;
  }) => Promise<void>;
};

const PlannerContext = createContext<PlannerContextValue | undefined>(
  undefined,
);
const DATE_STORAGE_KEY = "monarch.selectedDate";

export const PlannerProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { token } = useAuth();
  const today = formatISO(startOfDay(new Date()), { representation: "date" });
  const [selectedDate, setSelectedDate] = usePersistedState<string>(
    DATE_STORAGE_KEY,
    today,
  );
  const [plan, setPlan] = useState<PlannerPlan | null>();
  const [loading, setLoading] = useState(false);

  const fetchPlan = useCallback(async () => {
    if (!token) {
      setPlan(null);
      return;
    }
    setLoading(true);
    try {
      const data = await apiClient.getPlan(token, selectedDate);
      setPlan(data);
    } catch (error) {
      console.error(error);
      toast.error("Unable to load the plan");
    } finally {
      setLoading(false);
    }
  }, [selectedDate, token]);

  useEffect(() => {
    fetchPlan();
  }, [fetchPlan]);

  const ensurePlan = useCallback(() => {
    if (!plan) {
      throw new Error("Plan state missing");
    }
  }, [plan]);

  const call = useCallback(
    async <T,>(action: () => Promise<T>, optimisticMessage?: string) => {
      if (!token) {
        toast.error("Please sign in first");
        return;
      }
      const promise = action();
      if (optimisticMessage) {
        toast.promise(promise, {
          loading: "Saving...",
          success: optimisticMessage,
          error: "Something went wrong",
        });
      }
      const result = await promise;
      return result;
    },
    [token],
  );

  const upsertPlan = useCallback(
    async (payload: UpsertPlanPayload) => {
      await call(async () => {
        if (!token) return;
        const data = await apiClient.upsertPlan(token, payload);
        setPlan(data);
      }, "Plan updated");
    },
    [call, token],
  );

  const addTask = useCallback(
    async (payload: TaskPayload) => {
      await call(async () => {
        if (!token) return;
        const data = await apiClient.createTask(token, payload);
        setPlan(data);
      }, "Task added");
    },
    [call, token],
  );

  const updateTask = useCallback(
    async (taskId: string, payload: TaskUpdatePayload) => {
      ensurePlan();
      await call(async () => {
        if (!token) return;
        const data = await apiClient.updateTask(token, taskId, payload);
        setPlan(data);
      }, "Task updated");
    },
    [call, ensurePlan, token],
  );

  const deleteTask = useCallback(
    async (taskId: string) => {
      ensurePlan();
      await call(async () => {
        if (!token) return;
        const data = await apiClient.deleteTask(token, taskId);
        setPlan(data);
      }, "Task removed");
    },
    [call, ensurePlan, token],
  );

  const logCheckpoint = useCallback(
    async (payload: {
      checkpoint: PlannerPlan["checkpoints"][number]["checkpoint"];
      energyScore?: number | null;
      moodScore?: number | null;
      reflection?: string | null;
    }) => {
      ensurePlan();
      await call(async () => {
        if (!token || !plan) return;
        const data = await apiClient.logCheckpoint(token, {
          planId: plan.id,
          ...payload,
        });
        setPlan(data);
      }, "Checkpoint saved");
    },
    [call, ensurePlan, plan, token],
  );

  const value = useMemo(
    () => ({
      selectedDate,
      plan,
      loading,
      setSelectedDate,
      refreshPlan: fetchPlan,
      upsertPlan,
      addTask,
      updateTask,
      deleteTask,
      logCheckpoint,
    }),
    [
      selectedDate,
      plan,
      loading,
      fetchPlan,
      upsertPlan,
      addTask,
      updateTask,
      deleteTask,
      logCheckpoint,
      setSelectedDate,
    ],
  );

  return (
    <PlannerContext.Provider value={value}>{children}</PlannerContext.Provider>
  );
};

export const usePlanner = () => {
  const context = useContext(PlannerContext);
  if (!context) {
    throw new Error("usePlanner must be used within PlannerProvider");
  }
  return context;
};
