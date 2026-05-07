import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl items-center px-6 py-12 sm:px-8 lg:px-12">
      <section className="grid w-full gap-10 lg:grid-cols-[1.3fr_0.9fr] lg:items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center rounded-full border border-ink/10 bg-white/70 px-4 py-2 text-sm tracking-wide text-ink/70 shadow-sm backdrop-blur">
            Payload CMS + Next.js CV Demo
          </div>
          <div className="space-y-5">
            <h1 className="max-w-3xl text-5xl leading-tight font-semibold tracking-tight text-ink sm:text-6xl">
              A private CV experience that opens only after login.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-ink/70 sm:text-xl">
              The backend stores logical CV blocks as categories and dated
              articles, while the frontend assembles them into a single-page
              profile once the user signs in.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/login"
              className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper transition hover:bg-ink/90"
            >
              Log in to view CV
            </Link>
            <a
              href="#stack"
              className="rounded-full border border-ink/15 bg-white/70 px-6 py-3 text-sm font-semibold text-ink transition hover:border-ink/25"
            >
              See the stack
            </a>
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-panel backdrop-blur">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-ink/50">
                Status
              </span>
              <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                Protected
              </span>
            </div>
            <div className="rounded-3xl bg-ink p-6 text-paper">
              <p className="text-sm uppercase tracking-[0.24em] text-paper/60">
                Preview
              </p>
              <p className="mt-4 text-2xl leading-snug font-semibold">
                Admin-managed content, authenticated frontend, one page CV
                output.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ["Backend", "Payload CMS admin + API"],
                ["Database", "Supabase PostgreSQL"],
                ["Frontend", "Next.js + Tailwind"],
                ["Hosting", "Vercel monorepo"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-ink/10 bg-paper/70 p-4"
                >
                  <div className="text-xs uppercase tracking-[0.2em] text-ink/45">
                    {label}
                  </div>
                  <div className="mt-2 text-sm font-medium text-ink">
                    {value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div id="stack" className="sr-only" />
    </main>
  );
}
