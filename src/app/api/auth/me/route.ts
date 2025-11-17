import { NextRequest, NextResponse } from "next/server";
import { requireAuth, buildAuthResponse } from "@/lib/auth";
import { AppError } from "@/lib/errors";

export async function GET(request: NextRequest) {
  try {
    const { user, session } = await requireAuth(request);
    const response = await buildAuthResponse(user.id, session.id);
    return NextResponse.json(response);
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
