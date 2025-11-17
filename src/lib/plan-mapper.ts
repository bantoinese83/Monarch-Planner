import type {
  Plan,
  PlanCheckpoint,
  PlanRitual,
  PlanTask,
} from "@prisma/client";
import type { PlannerPlan } from "@/types";

type RichPlan = Plan & {
  tasks: PlanTask[];
  rituals: PlanRitual[];
  checkpoints: PlanCheckpoint[];
};

export const serializePlan = (plan: RichPlan): PlannerPlan => ({
  id: plan.id,
  planDate: plan.planDate.toISOString(),
  focusStatement: plan.focusStatement,
  priorityTheme: plan.priorityTheme,
  blockers: plan.blockers,
  summary: plan.summary,
  energyTarget: plan.energyTarget,
  confidence: plan.confidence,
  status: plan.status,
  tasks: plan.tasks
    .sort((a, b) => a.order - b.order)
    .map((task) => ({
      id: task.id,
      title: task.title,
      detail: task.detail,
      status: task.status,
      priority: task.priority,
      category: task.category,
      startsAt: task.startsAt?.toISOString() ?? null,
      endsAt: task.endsAt?.toISOString() ?? null,
      durationMin: task.durationMin,
      order: task.order,
    })),
  rituals: plan.rituals.map((ritual) => ({
    id: ritual.id,
    label: ritual.label,
    ritualType: ritual.ritualType,
    instructions: ritual.instructions,
    completedAt: ritual.completedAt?.toISOString() ?? null,
  })),
  checkpoints: plan.checkpoints.map((checkpoint) => ({
    id: checkpoint.id,
    checkpoint: checkpoint.checkpoint,
    energyScore: checkpoint.energyScore,
    moodScore: checkpoint.moodScore,
    reflection: checkpoint.reflection,
    createdAt: checkpoint.createdAt.toISOString(),
  })),
});
