export type UserRole = "OWNER" | "MEMBER";

export interface AuthUser {
  id: string;
  email: string;
  name?: string | null;
  role: UserRole;
  timezone: string;
  avatarColor: string;
}

interface SessionToken {
  token: string;
  expiresAt: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: AuthUser;
  session: SessionToken;
}
