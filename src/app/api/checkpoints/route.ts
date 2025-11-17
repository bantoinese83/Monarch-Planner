import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { checkpointSchema } from "@/lib/validators";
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
    const payload = checkpointSchema.parse(await request.json());

    const plan = await prisma.plan.findUnique({
      where: { id: payload.planId },
    });
    if (!plan || plan.userId !== user.id) {
      throw new AppError("Plan not found", 404);
    }

    await prisma.planCheckpoint.upsert({
      where: {
        planId_checkpoint: {
          planId: plan.id,
          checkpoint: payload.checkpoint,
        },
      },
      update: {
        energyScore: payload.energyScore ?? undefined,
        moodScore: payload.moodScore ?? undefined,
        reflection: payload.reflection ?? undefined,
      },
      create: {
        planId: plan.id,
        checkpoint: payload.checkpoint,
        energyScore: payload.energyScore,
        moodScore: payload.moodScore,
        reflection: payload.reflection,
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
