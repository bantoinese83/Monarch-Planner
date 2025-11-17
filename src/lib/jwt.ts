import { SignJWT, jwtVerify, type JWTPayload } from "jose";
import type { UserRole } from "@/types";
import { env } from "./env";

const secret = new TextEncoder().encode(env.jwtSecret);

interface AuthClaims extends JWTPayload {
  sub: string;
  sessionId: string;
  role: UserRole;
  timezone: string;
}

export const signAuthToken = async (claims: AuthClaims) => {
  return new SignJWT(claims)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${env.sessionTtlHours}h`)
    .sign(secret);
};

export const verifyAuthToken = async (token: string) => {
  const { payload } = await jwtVerify(token, secret);
  return payload as AuthClaims;
};
