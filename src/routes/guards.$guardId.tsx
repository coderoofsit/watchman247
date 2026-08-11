import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { BadgeCheck, Bookmark, MapPin } from "lucide-react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StarRating } from "@/components/common/StarRating";
import { StatusBadge } from "@/components/common/StatusBadge";
import { guards, certifications, workHistory, reviews, gradeLabel, type Guard } from "@/data/mock";

export const Route = createFileRoute("/guards/$guardId")({
  loader: ({ params }) => {
    const guard = guards.find((g) => g.id === params.guardId);
    if (!guard) throw notFound();
    return { guard };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Guard not found — Watchman247" }, { name: "robots", content: "noindex" }] };
    const g = loaderData.guard;
    return {
      meta: [
        { title: `${g.name} · Guard ${g.id} — Watchman247` },
        { name: "description", content: `${g.name} is a Grade ${g.grade} Watchman247 security professional with ${g.experience} years of experience in ${g.location}.` },
        { property: "og:title", content: `${g.name} — Watchman247 Guard Profile` },
        { property: "og:description", content: g.about },
      ],
    };
  },
  component: GuardProfile,
});

function GuardProfile() {
  const { guard } = Route.useLoaderData() as { guard: Guard };

  return (
    <SiteLayout>
      <section className="border-b bg-secondary py-10">
        <div className="container-w grid gap-8 lg:grid-cols-[1fr_340px]">
          <div className="flex flex-col gap-6 sm:flex-row">
            <img
              src={guard.photo}
              alt={guard.name}
              width={800}
              height={800}
              className="h-40 w-40 rounded-2xl border object-cover object-top"
            />
            <div>
              <h1 className="flex items-center gap-2 text-3xl font-bold text-ink">
                {guard.name}
                <BadgeCheck className="h-6 w-6 text-primary" aria-label="Verified" />
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">Guard ID: {guard.id} · {gradeLabel[guard.grade]}</p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <StarRating value={guard.rating} reviews={guard.reviews} />
                <StatusBadge status={guard.availability} />
              </div>
              <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" aria-hidden="true" /> {guard.location}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border bg-card p-6 shadow-[var(--shadow-card)] lg:sticky lg:top-24 lg:self-start">
            <p className="text-sm text-muted-foreground">Hourly rate</p>
            <p className="font-display text-3xl font-extrabold text-ink">GHS {guard.rate}</p>
            <Button className="mt-5 w-full" size="lg" asChild>
              <Link to="/book" search={{ guard: guard.id }}>Book This Guard</Link>
            </Button>
            <Button
              variant="outline"
              className="mt-2 w-full"
              onClick={() => toast.success(`${guard.name} saved to your guards`)}
            >
              <Bookmark aria-hidden="true" /> Save Guard
            </Button>
            <p className="mt-4 text-center text-xs text-muted-foreground">Verified · Trained · Police cleared</p>
          </div>
        </div>
      </section>

      <section className="container-w py-12">
        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="certs">Certifications</TabsTrigger>
            <TabsTrigger value="experience">Experience</TabsTrigger>
            <TabsTrigger value="ratings">Ratings</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-6 grid gap-5 lg:grid-cols-2">
            <Panel title="About">{guard.about}</Panel>
            <Panel title="Availability">
              {guard.availability === "Available"
                ? "Currently accepting new assignments, including night shifts and weekend cover."
                : "Currently deployed. Bookings can be scheduled for future dates."}
            </Panel>
            <Panel title="Skills">
              <ul className="flex flex-wrap gap-2">
                {guard.specialties.map((s) => (
                  <li key={s} className="rounded-full bg-primary-soft px-3 py-1 text-xs font-medium text-primary">{s}</li>
                ))}
              </ul>
            </Panel>
            <Panel title="Languages">
              <ul className="flex flex-wrap gap-2">
                {guard.languages.map((s) => (
                  <li key={s} className="rounded-full border border-gold/30 bg-gold-soft px-3 py-1 text-xs font-medium text-gold-deep">{s}</li>
                ))}
              </ul>
            </Panel>
          </TabsContent>

          <TabsContent value="certs" className="mt-6 grid gap-4 sm:grid-cols-2">
            {certifications.map((c) => (
              <div key={c.name} className="rounded-2xl border bg-card p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-base font-bold text-ink">{c.name}</h3>
                  <StatusBadge status={c.status} />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{c.authority}</p>
                <p className="mt-1 text-xs text-muted-foreground">Expires: {c.expiry}</p>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="experience" className="mt-6">
            <ol className="relative space-y-6 border-l pl-6">
              {workHistory.map((w) => (
                <li key={w.role}>
                  <span className="absolute -left-[7px] mt-1.5 h-3.5 w-3.5 rounded-full border-2 border-primary bg-background" aria-hidden="true" />
                  <h3 className="font-display text-base font-bold text-ink">{w.role}</h3>
                  <p className="text-sm text-primary">{w.org}</p>
                  <p className="text-xs text-muted-foreground">{w.period}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{w.detail}</p>
                </li>
              ))}
            </ol>
          </TabsContent>

          <TabsContent value="ratings" className="mt-6 grid gap-6 lg:grid-cols-[300px_1fr]">
            <div className="rounded-2xl border bg-card p-6 text-center">
              <p className="font-display text-5xl font-extrabold text-ink">{guard.rating.toFixed(1)}</p>
              <div className="mt-2 flex justify-center"><StarRating value={guard.rating} showValue={false} size={18} /></div>
              <p className="mt-2 text-xs text-muted-foreground">{guard.reviews} client reviews</p>
              <div className="mt-5 space-y-2">
                {[5, 4, 3, 2, 1].map((s, i) => (
                  <div key={s} className="flex items-center gap-2">
                    <span className="w-4 text-xs text-muted-foreground">{s}</span>
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                      <span className="block h-full rounded-full bg-gold" style={{ width: `${[78, 16, 4, 1, 1][i]}%` }} />
                    </span>
                    <span className="w-8 text-right text-xs text-muted-foreground">{[78, 16, 4, 1, 1][i]}%</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              {reviews.map((r) => (
                <div key={r.name + r.date} className="rounded-2xl border bg-card p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-ink">{r.name}</p>
                      <p className="text-xs text-muted-foreground">{r.type} · {r.date}</p>
                    </div>
                    <StarRating value={r.rating} showValue={false} />
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">{r.text}</p>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </section>
    </SiteLayout>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border bg-card p-6">
      <h3 className="font-display text-base font-bold text-ink">{title}</h3>
      <div className="mt-3 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </div>
  );
}
