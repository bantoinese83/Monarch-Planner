import "dotenv/config";
import { startOfDay, addHours } from "date-fns";
import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/lib/auth";

const prisma = new PrismaClient();

const SEED_PLAN_DATE = startOfDay(new Date());

async function main() {
  const email = process.env.SEED_USER_EMAIL ?? "pilot@monarch.run";
  const password = process.env.SEED_USER_PASSWORD ?? "ChangeMe123!";
  const name = process.env.SEED_USER_NAME ?? "Pilot Monarch";

  const passwordHash = await hashPassword(password);

  const user = await prisma.user.upsert({
    where: { email },
    update: { name, passwordHash },
    create: {
      email,
      name,
      passwordHash,
      role: "OWNER",
      timezone: "America/Los_Angeles",
      avatarColor: "#ffd166",
    },
  });

  const plan = await prisma.plan.upsert({
    where: {
      userId_planDate: { userId: user.id, planDate: SEED_PLAN_DATE },
    },
    update: {},
    create: {
      userId: user.id,
      planDate: SEED_PLAN_DATE,
      focusStatement: "Ship the investor memo + unblock hiring funnel.",
      priorityTheme: "Capital + recruiting",
      blockers: "Board prep 2-4pm, travel in evening",
      energyTarget: 7,
      confidence: 6,
      status: "ACTIVE",
      rituals: {
        createMany: {
          data: [
            { label: "Morning priming", ritualType: "MORNING" },
            { label: "Noon stretch + water", ritualType: "RESET" },
            { label: "Shutdown ritual", ritualType: "EVENING" },
          ],
        },
      },
    },
    include: { tasks: true },
  });

  if (plan.tasks.length === 0) {
    await prisma.planTask.createMany({
      data: [
        {
          planId: plan.id,
          title: "Deep work: Investor memo v2",
          detail: "Tighten moat narrative, add metrics appendix.",
          startsAt: addHours(SEED_PLAN_DATE, 9),
          endsAt: addHours(SEED_PLAN_DATE, 11),
          priority: "CRITICAL",
          category: "STRATEGY",
          order: 0,
        },
        {
          planId: plan.id,
          title: "Pipeline sync with talent",
          detail: "Review Staff+ design candidates.",
          startsAt: addHours(SEED_PLAN_DATE, 12),
          endsAt: addHours(SEED_PLAN_DATE, 13),
          priority: "HIGH",
          category: "OPERATIONS",
          order: 1,
        },
        {
          planId: plan.id,
          title: "Product QA ride-along",
          detail: "Test the planner mobile surface.",
          startsAt: addHours(SEED_PLAN_DATE, 15),
          endsAt: addHours(SEED_PLAN_DATE, 16),
          priority: "MEDIUM",
          category: "DEEP_WORK",
          order: 2,
        },
      ],
    });
  }

  console.log("Seed completed. Use the credentials above to log in.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
