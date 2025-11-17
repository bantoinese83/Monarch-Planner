import { NextRequest, NextResponse } from "next/server";
import { startOfDay } from "date-fns";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { planQuerySchema, upsertPlanSchema } from "@/lib/validators";
import { serializePlan } from "@/lib/plan-mapper";
import { AppError } from "@/lib/errors";

const planInclude = {
  tasks: true,
  rituals: true,
  checkpoints: true,
} as const;

export async function GET(request: NextRequest) {
  try {
    const { user } = await requireAuth(request);
    const query = planQuerySchema.parse({
      date: request.nextUrl.searchParams.get("date"),
    });
    const plan = await prisma.plan.findUnique({
      where: {
        userId_planDate: {
          userId: user.id,
          planDate: startOfDay(new Date(query.date)),
        },
      },
      include: planInclude,
    });

    return NextResponse.json(plan ? serializePlan(plan) : null);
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

export async function POST(request: NextRequest) {
  try {
    const { user } = await requireAuth(request);
    const body = await request.json();
    const payload = upsertPlanSchema.parse(body);
    const planDate = startOfDay(new Date(payload.planDate));

    const plan = await prisma.plan.upsert({
      where: {
        userId_planDate: {
          userId: user.id,
          planDate,
        },
      },
      update: {
        focusStatement: payload.focusStatement ?? undefined,
        priorityTheme: payload.priorityTheme ?? undefined,
        blockers: payload.blockers ?? undefined,
        summary: payload.summary ?? undefined,
        energyTarget: payload.energyTarget ?? undefined,
        confidence: payload.confidence ?? undefined,
        status: payload.status ?? undefined,
      },
      create: {
        userId: user.id,
        planDate,
        focusStatement: payload.focusStatement,
        priorityTheme: payload.priorityTheme,
        blockers: payload.blockers,
        summary: payload.summary,
        energyTarget: payload.energyTarget,
        confidence: payload.confidence,
        status: payload.status ?? "DRAFT",
      },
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
