import { addHours } from "date-fns";
import bcrypt from "bcryptjs";
import crypto from "node:crypto";
import { AppError } from "./errors";
import { prisma } from "./prisma";
import { env } from "./env";
import { signAuthToken, verifyAuthToken } from "./jwt";
import type { AuthUser } from "@/types";

const SALT_ROUNDS = 12;

export const hashPassword = async (password: string) => {
  return bcrypt.hash(password, SALT_ROUNDS);
};

export const verifyPassword = async (password: string, hash: string) => {
  return bcrypt.compare(password, hash);
};

const mapUser = (user: {
  id: string;
  email: string;
  name: string | null;
  timezone: string;
  role: string;
  avatarColor: string;
}): AuthUser => ({
  id: user.id,
  email: user.email,
  name: user.name,
  timezone: user.timezone,
  role: user.role as AuthUser["role"],
  avatarColor: user.avatarColor,
});

export const createSession = async (userId: string) => {
  const expiresAt = addHours(new Date(), env.sessionTtlHours);
  const session = await prisma.session.create({
    data: { userId, token: crypto.randomUUID(), expiresAt },
  });

  return session;
};

export const buildAuthResponse = async (userId: string, sessionId: string) => {
  const [user, session] = await Promise.all([
    prisma.user.findUniqueOrThrow({ where: { id: userId } }),
    prisma.session.findUniqueOrThrow({ where: { id: sessionId } }),
  ]);
  const token = await signAuthToken({
    sub: user.id,
    sessionId,
    role: user.role,
    timezone: user.timezone,
  });

  return {
    user: mapUser(user),
    session: { token, expiresAt: session.expiresAt.toISOString() },
  };
};

const extractToken = (request: Request) => {
  const header = request.headers.get("authorization") ?? "";
  const [, token] = header.split(" ");
  return token;
};

export const requireAuth = async (request: Request) => {
  const token = extractToken(request);
  if (!token) {
    throw new AppError("Missing bearer token", 401);
  }

  const claims = await verifyAuthToken(token).catch(() => {
    throw new AppError("Invalid or expired token", 401);
  });

  const session = await prisma.session.findUnique({
    where: { id: claims.sessionId },
    include: { user: true },
  });

  if (!session || session.revoked || session.expiresAt < new Date()) {
    throw new AppError("Session expired", 401);
  }

  return {
    claims,
    session,
    user: mapUser(session.user),
  };
};
