import { z } from "zod";

const isoDate = z
  .string()
  .refine(
    (value) => !Number.isNaN(Date.parse(value)),
    "Provide a valid ISO date string",
  );

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const planQuerySchema = z.object({
  date: isoDate,
});

export const upsertPlanSchema = z.object({
  planDate: isoDate,
  focusStatement: z.string().max(280).optional().nullable(),
  priorityTheme: z.string().max(120).optional().nullable(),
  blockers: z.string().max(400).optional().nullable(),
  summary: z.string().max(800).optional().nullable(),
  energyTarget: z.number().min(1).max(10).optional().nullable(),
  confidence: z.number().min(1).max(10).optional().nullable(),
  status: z.enum(["DRAFT", "ACTIVE", "WRAPPED"]).optional(),
});

export const taskPayloadSchema = z.object({
  planId: z.string().uuid(),
  title: z.string().min(1).max(160),
  detail: z.string().max(600).optional().nullable(),
  startsAt: isoDate.optional().nullable(),
  endsAt: isoDate.optional().nullable(),
  durationMin: z.number().min(5).max(600).optional().nullable(),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]).optional(),
  category: z
    .enum(["DEEP_WORK", "OPERATIONS", "HEALTH", "PERSONAL", "STRATEGY"])
    .optional(),
});

export const taskUpdateSchema = taskPayloadSchema.partial().extend({
  status: z
    .enum(["DRAFT", "PLANNED", "IN_PROGRESS", "COMPLETE", "BLOCKED", "SKIPPED"])
    .optional(),
});

export const checkpointSchema = z.object({
  planId: z.string().uuid(),
  checkpoint: z.enum(["MORNING", "MIDDAY", "EVENING"]),
  energyScore: z.number().min(0).max(10).optional().nullable(),
  moodScore: z.number().min(0).max(10).optional().nullable(),
  reflection: z.string().max(600).optional().nullable(),
});
