import { redirect } from "next/navigation";

import { fetchCvContent, getSessionToken } from "@/lib/backend";
import { LogoutButton } from "../logout-button";

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

export default async function CvPage() {
  const token = await getSessionToken();

  if (!token) {
    redirect("/login");
  }

  try {
    const { sections } = await fetchCvContent(token);

    return (
      <main className="mx-auto min-h-screen max-w-6xl px-6 py-10 sm:px-8 lg:px-12">
        <div className="rounded-[2.25rem] border border-white/70 bg-white/85 p-6 shadow-panel backdrop-blur sm:p-8 lg:p-10">
          <header className="flex flex-col gap-6 border-b border-ink/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-ink/45">
                Private CV
              </p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
                My professional history in one page.
              </h1>
            </div>
            <LogoutButton />
          </header>

          <div className="mt-10 space-y-10">
            {sections.map(({ category, items }) => (
              <section
                key={category.id}
                className="grid gap-4 lg:grid-cols-[220px_minmax(0,1fr)]"
              >
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-accent">
                    {category.kind}
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold text-ink">
                    {category.title}
                  </h2>
                  {category.summary ? (
                    <p className="mt-3 text-sm leading-6 text-ink/65">
                      {category.summary}
                    </p>
                  ) : null}
                </div>

                <div className="grid gap-4">
                  {items.map((item) => (
                    <article
                      key={item.id}
                      className="rounded-3xl border border-ink/10 bg-paper/70 p-5 transition hover:-translate-y-0.5 hover:border-ink/20"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h3 className="text-lg font-semibold text-ink">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-sm text-ink/60">
                            {[item.organization, item.location]
                              .filter(Boolean)
                              .join(" • ")}
                          </p>
                        </div>
                        <p className="rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-ink/50">
                          {formatDate(item.sortDate)}
                        </p>
                      </div>
                      {item.summary ? (
                        <p className="mt-4 text-sm leading-7 text-ink/70">
                          {item.summary}
                        </p>
                      ) : null}
                      {item.details ? (
                        <p className="mt-3 text-sm leading-7 text-ink/55">
                          {item.details}
                        </p>
                      ) : null}
                      {item.featured ? (
                        <div className="mt-4 inline-flex rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                          Featured
                        </div>
                      ) : null}
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
    );
  } catch {
    redirect("/login");
  }
}
