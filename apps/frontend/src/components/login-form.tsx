"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

type LoginFormProps = {
  from: string;
};

export function LoginForm({ from }: LoginFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError(null);
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);

    const response = await fetch("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({
        email: String(formData.get("email") ?? ""),
        password: String(formData.get("password") ?? ""),
      }),
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      const result = (await response.json()) as { error?: string };
      setError(result.error ?? "Unable to sign in.");
      setIsSubmitting(false);
      return;
    }

    router.replace(from);
    router.refresh();
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl items-center px-6 py-12 sm:px-8 lg:px-12">
      <section className="grid w-full gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[2rem] border border-ink/10 bg-ink p-8 text-paper shadow-panel">
          <p className="text-sm uppercase tracking-[0.24em] text-paper/60">
            Login required
          </p>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight">
            Enter the private CV space.
          </h1>
          <p className="mt-4 max-w-lg text-base leading-7 text-paper/75">
            Use the frontend account created in Payload admin to unlock the CV
            page.
          </p>
        </div>

        <div className="rounded-[2rem] border border-white/70 bg-white/85 p-8 shadow-panel backdrop-blur">
          <form
            onSubmit={(event) => void handleSubmit(event)}
            className="space-y-6"
          >
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-ink"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="mt-2 w-full rounded-2xl border border-ink/10 bg-paper/60 px-4 py-3 text-ink outline-none transition placeholder:text-ink/35 focus:border-accent focus:bg-white"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-ink"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="mt-2 w-full rounded-2xl border border-ink/10 bg-paper/60 px-4 py-3 text-ink outline-none transition placeholder:text-ink/35 focus:border-accent focus:bg-white"
                placeholder="••••••••"
              />
            </div>
            {error ? (
              <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </p>
            ) : null}
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper transition hover:bg-ink/90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Signing in..." : "Sign in"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
