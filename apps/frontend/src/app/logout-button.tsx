"use client";

import { useRouter } from "next/navigation";

export function LogoutButton() {
  const router = useRouter();

  return (
    <button
      className="rounded-full border border-ink/15 px-5 py-2 text-sm font-semibold text-ink transition hover:border-ink/30"
      onClick={async () => {
        await fetch("/api/auth/logout", { method: "POST" });
        router.replace("/login");
        router.refresh();
      }}
      type="button"
    >
      Log out
    </button>
  );
}
