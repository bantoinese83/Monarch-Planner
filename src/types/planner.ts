type PlanStatus = "DRAFT" | "ACTIVE" | "WRAPPED";
export type TaskStatus =
  | "DRAFT"
  | "PLANNED"
  | "IN_PROGRESS"
  | "COMPLETE"
  | "BLOCKED"
  | "SKIPPED";
export type TaskPriority = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
export type TaskCategory =
  | "DEEP_WORK"
  | "OPERATIONS"
  | "HEALTH"
  | "PERSONAL"
  | "STRATEGY";
export type CheckpointType = "MORNING" | "MIDDAY" | "EVENING";
type RitualType = "MORNING" | "RESET" | "EVENING";

export interface PlannerTask {
  id: string;
  title: string;
  detail?: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  category: TaskCategory;
  startsAt?: string | null;
  endsAt?: string | null;
  durationMin?: number | null;
  order: number;
}

interface PlannerCheckpoint {
  id: string;
  checkpoint: CheckpointType;
  energyScore?: number | null;
  moodScore?: number | null;
  reflection?: string | null;
  createdAt: string;
}

interface PlannerRitual {
  id: string;
  label: string;
  ritualType: RitualType;
  instructions?: string | null;
  completedAt?: string | null;
}

export interface PlannerPlan {
  id: string;
  planDate: string;
  focusStatement?: string | null;
  priorityTheme?: string | null;
  blockers?: string | null;
  summary?: string | null;
  energyTarget?: number | null;
  confidence?: number | null;
  status: PlanStatus;
  tasks: PlannerTask[];
  rituals: PlannerRitual[];
  checkpoints: PlannerCheckpoint[];
}

export interface UpsertPlanPayload {
  planDate: string;
  focusStatement?: string | null;
  priorityTheme?: string | null;
  blockers?: string | null;
  summary?: string | null;
  energyTarget?: number | null;
  confidence?: number | null;
  status?: PlanStatus;
}

export interface TaskPayload {
  planId: string;
  title: string;
  detail?: string | null;
  startsAt?: string | null;
  endsAt?: string | null;
  durationMin?: number | null;
  priority?: TaskPriority;
  category?: TaskCategory;
}

export interface TaskUpdatePayload extends Partial<TaskPayload> {
  status?: TaskStatus;
}
