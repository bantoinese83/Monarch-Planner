import { NextRequest, NextResponse } from "next/server";
import { loginSchema } from "@/lib/validators";
import { prisma } from "@/lib/prisma";
import { verifyPassword, createSession, buildAuthResponse } from "@/lib/auth";
import { AppError } from "@/lib/errors";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const payload = loginSchema.parse(body);
    const user = await prisma.user.findUnique({
      where: { email: payload.email },
    });

    if (!user) {
      throw new AppError("Invalid credentials", 401);
    }

    const valid = await verifyPassword(payload.password, user.passwordHash);
    if (!valid) {
      throw new AppError("Invalid credentials", 401);
    }

    const session = await createSession(user.id);
    const response = await buildAuthResponse(user.id, session.id);

    return NextResponse.json(response, { status: 200 });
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
