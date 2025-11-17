type RequiredEnvKey = "DATABASE_URL" | "JWT_SECRET";

const requiredKeys: RequiredEnvKey[] = ["DATABASE_URL", "JWT_SECRET"];

const missingKeys = requiredKeys.filter((key) => !process.env[key]);

if (missingKeys.length > 0) {
  console.warn(
    `Missing environment variables: ${missingKeys.join(
      ", ",
    )}. API routes will throw until these are configured.`,
  );
}

export const env = {
  databaseUrl: process.env.DATABASE_URL ?? "",
  jwtSecret: process.env.JWT_SECRET ?? "development-secret",
  sessionTtlHours: Number(process.env.SESSION_TTL_HOURS ?? 18),
};
