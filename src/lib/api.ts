import type {
  LoginPayload,
  LoginResponse,
  PlannerPlan,
  TaskPayload,
  TaskUpdatePayload,
  UpsertPlanPayload,
} from "@/types";

const baseUrl = process.env.NEXT_PUBLIC_API_BASE ?? "";

const resolveUrl = (path: string) => {
  if (baseUrl) {
    return `${baseUrl}${path}`;
  }
  return path;
};

const handle = async <T>(path: string, init?: RequestInit) => {
  const response = await fetch(resolveUrl(path), init);
  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw new Error(data?.message ?? "Request failed");
  }
  return (await response.json()) as T;
};

export const apiClient = {
  login: (payload: LoginPayload) =>
    handle<LoginResponse>("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),
  me: (token: string) =>
    handle<LoginResponse>("/api/auth/me", {
      headers: { Authorization: `Bearer ${token}` },
    }),
  getPlan: (token: string, date: string) =>
    handle<PlannerPlan | null>(`/api/plans?date=${encodeURIComponent(date)}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  upsertPlan: (token: string, payload: UpsertPlanPayload) =>
    handle<PlannerPlan>("/api/plans", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    }),
  createTask: (token: string, payload: TaskPayload) =>
    handle<PlannerPlan>("/api/tasks", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    }),
  updateTask: (token: string, taskId: string, payload: TaskUpdatePayload) =>
    handle<PlannerPlan>(`/api/tasks/${taskId}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    }),
  deleteTask: (token: string, taskId: string) =>
    handle<PlannerPlan>(`/api/tasks/${taskId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    }),
  logCheckpoint: (
    token: string,
    payload: {
      planId: string;
      checkpoint: string;
      energyScore?: number | null;
      moodScore?: number | null;
      reflection?: string | null;
    },
  ) =>
    handle<PlannerPlan>("/api/checkpoints", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    }),
};
