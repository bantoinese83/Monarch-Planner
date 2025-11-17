import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { taskPayloadSchema } from "@/lib/validators";
import { serializePlan } from "@/lib/plan-mapper";
import { AppError } from "@/lib/errors";

const planInclude = {
  tasks: true,
  rituals: true,
  checkpoints: true,
} as const;

export async function POST(request: NextRequest) {
  try {
    const { user } = await requireAuth(request);
    const payload = taskPayloadSchema.parse(await request.json());

    const plan = await prisma.plan.findUnique({
      where: { id: payload.planId },
      include: { tasks: true },
    });

    if (!plan || plan.userId !== user.id) {
      throw new AppError("Plan not found", 404);
    }

    await prisma.planTask.create({
      data: {
        planId: plan.id,
        title: payload.title,
        detail: payload.detail,
        startsAt: payload.startsAt ? new Date(payload.startsAt) : undefined,
        endsAt: payload.endsAt ? new Date(payload.endsAt) : undefined,
        durationMin: payload.durationMin ?? undefined,
        priority: payload.priority ?? "MEDIUM",
        category: payload.category ?? "DEEP_WORK",
        order: plan.tasks.length,
      },
    });

    const freshPlan = await prisma.plan.findUniqueOrThrow({
      where: { id: plan.id },
      include: planInclude,
    });

    return NextResponse.json(serializePlan(freshPlan));
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }
    console.error(error);
    return NextResponse.json({ message: "Unexpected error" }, { status: 500 });
  }
}
