"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { LoginPayload } from "@/types";
import { loginSchema } from "@/lib/validators";
import { useAuth } from "@/context/AuthContext";

export const LoginPanel = () => {
  const { login, authenticating } = useAuth();
  const form = useForm<LoginPayload>({
    defaultValues: { email: "", password: "" },
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (payload: LoginPayload) => {
    await login(payload);
  };

  return (
    <section className="glass-panel w-full max-w-md rounded-3xl p-8">
      <p className="text-xs uppercase tracking-[0.4em] text-monarch-300">
        Monarch Core
      </p>
      <h1 className="mt-3 text-2xl font-semibold text-white">
        Sign in to unlock your runway
      </h1>
      <p className="mt-2 text-sm text-slate-300">
        Use the credentials from `prisma/seed.ts` to explore the production
        workflow.
      </p>

      <form
        className="mt-8 flex flex-col gap-4"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <label className="text-sm font-medium text-slate-200">
          Email
          <input
            type="email"
            placeholder="pilot@monarch.run"
            className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-900/30 px-4 py-3 text-base text-white outline-none transition focus:border-monarch-400"
            {...form.register("email")}
          />
        </label>
        {form.formState.errors.email && (
          <p className="text-xs text-red-400">
            {form.formState.errors.email.message}
          </p>
        )}

        <label className="text-sm font-medium text-slate-200">
          Password
          <input
            type="password"
            placeholder="••••••••"
            className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-900/30 px-4 py-3 text-base text-white outline-none transition focus:border-monarch-400"
            {...form.register("password")}
          />
        </label>
        {form.formState.errors.password && (
          <p className="text-xs text-red-400">
            {form.formState.errors.password.message}
          </p>
        )}

        <button
          className="mt-4 rounded-2xl bg-monarch-500 px-4 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white shadow-glow transition hover:bg-monarch-400 disabled:opacity-60"
          type="submit"
          disabled={authenticating}
        >
          {authenticating ? "Authenticating…" : "Launch"}
        </button>
      </form>
    </section>
  );
};
