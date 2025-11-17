import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { taskUpdateSchema } from "@/lib/validators";
import { serializePlan } from "@/lib/plan-mapper";
import { AppError } from "@/lib/errors";

const planInclude = {
  tasks: true,
  rituals: true,
  checkpoints: true,
} as const;

const assertOwnership = async (taskId: string, userId: string) => {
  const task = await prisma.planTask.findUnique({
    where: { id: taskId },
    include: { plan: true },
  });
  if (!task || task.plan.userId !== userId) {
    throw new AppError("Task not found", 404);
  }
  return task.planId;
};

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ taskId: string }> },
) {
  try {
    const { taskId } = await context.params;
    const { user } = await requireAuth(request);
    const payload = taskUpdateSchema.parse(await request.json());
    const planId = await assertOwnership(taskId, user.id);

    await prisma.planTask.update({
      where: { id: taskId },
      data: {
        title: payload.title ?? undefined,
        detail: payload.detail ?? undefined,
        status: payload.status ?? undefined,
        priority: payload.priority ?? undefined,
        category: payload.category ?? undefined,
        startsAt: payload.startsAt ? new Date(payload.startsAt) : undefined,
        endsAt: payload.endsAt ? new Date(payload.endsAt) : undefined,
        durationMin: payload.durationMin ?? undefined,
      },
    });

    const plan = await prisma.plan.findUniqueOrThrow({
      where: { id: planId },
      include: planInclude,
    });

    return NextResponse.json(serializePlan(plan));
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

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ taskId: string }> },
) {
  try {
    const { taskId } = await context.params;
    const { user } = await requireAuth(request);
    const planId = await assertOwnership(taskId, user.id);
    await prisma.planTask.delete({ where: { id: taskId } });

    const plan = await prisma.plan.findUniqueOrThrow({
      where: { id: planId },
      include: planInclude,
    });

    return NextResponse.json(serializePlan(plan));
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
