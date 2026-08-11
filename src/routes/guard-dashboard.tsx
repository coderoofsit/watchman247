import { createFileRoute } from "@tanstack/react-router";
import { Banknote, CalendarClock, ShieldCheck, Star } from "lucide-react";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatusBadge } from "@/components/common/StatusBadge";
import { StarRating } from "@/components/common/StarRating";
import { useState } from "react";

export const Route = createFileRoute("/guard-dashboard")({
  head: () => ({
    meta: [
      { title: "Guard Dashboard — Watchman247" },
      { name: "description", content: "Guards track assignments, availability, earnings, ratings and certification status." },
      { property: "og:title", content: "Watchman247 Guard Dashboard" },
      { property: "og:description", content: "Assignments, availability, earnings and performance for Watchman247 guards." },
    ],
  }),
  component: GuardDashboard,
});

const assignments = [
  { client: "Ridge Corporate Tower", date: "12 Jun 2025 · 18:00–06:00", location: "Ridge, Accra", status: "Active" },
  { client: "Danso Residence", date: "15 Jun 2025 · 19:00–07:00", location: "East Legon, Accra", status: "Pending" },
  { client: "Accra Tech Summit", date: "01 Jun 2025 · 08:00–20:00", location: "Airport City", status: "Completed" },
];

const earnings = [
  { month: "Jan", value: 55 }, { month: "Feb", value: 68 }, { month: "Mar", value: 61 },
  { month: "Apr", value: 79 }, { month: "May", value: 88 }, { month: "Jun", value: 72 },
];

function GuardDashboard() {
  const [available, setAvailable] = useState(true);

  return (
    <SiteLayout>
      <PageHero eyebrow="Guard Portal" title="Good evening, Kwabena" description="Guard ID W247-1024 · Grade A · Accra region">
        <div className="flex items-center gap-3 rounded-2xl border bg-card px-4 py-3">
          <Switch id="availability" checked={available} onCheckedChange={setAvailable} />
          <label htmlFor="availability" className="text-sm font-semibold text-ink">
            {available ? "Available for assignments" : "Unavailable"}
          </label>
        </div>
      </PageHero>

      <section className="container-w py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { Icon: CalendarClock, label: "Upcoming Shifts", value: "2" },
            { Icon: ShieldCheck, label: "Completed Assignments", value: "148" },
            { Icon: Banknote, label: "Earnings This Month", value: "GHS 3,240" },
            { Icon: Star, label: "Average Rating", value: "4.9" },
          ].map(({ Icon, label, value }) => (
            <div key={label} className="rounded-2xl border bg-card p-5 shadow-[var(--shadow-card)]">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-4 font-display text-2xl font-bold text-ink">{value}</p>
              <p className="text-xs text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>

        <Tabs defaultValue="assignments" className="mt-10">
          <TabsList className="flex flex-wrap">
            <TabsTrigger value="assignments">Assignments</TabsTrigger>
            <TabsTrigger value="earnings">Earnings</TabsTrigger>
            <TabsTrigger value="ratings">Ratings</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          <TabsContent value="assignments" className="mt-6 space-y-3">
            {assignments.map((a) => (
              <div key={a.client} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card p-5">
                <div>
                  <p className="font-display text-sm font-bold text-ink">{a.client}</p>
                  <p className="text-xs text-muted-foreground">{a.date} · {a.location}</p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={a.status} />
                  <Button variant="outline" size="sm">Duty Report</Button>
                </div>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="earnings" className="mt-6">
            <div className="rounded-2xl border bg-card p-6">
              <h2 className="font-display text-base font-bold text-ink">Earnings trend</h2>
              <div className="mt-6 flex h-48 items-end gap-4">
                {earnings.map((e) => (
                  <div key={e.month} className="flex flex-1 flex-col items-center gap-2">
                    <div className="w-full rounded-t-lg bg-primary" style={{ height: `${e.value}%` }} aria-hidden="true" />
                    <span className="text-xs text-muted-foreground">{e.month}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-muted-foreground">Payouts are released weekly to your registered mobile money account.</p>
            </div>
          </TabsContent>

          <TabsContent value="ratings" className="mt-6 space-y-3">
            {[
              { client: "Ridge Corporate Tower", rating: 5, note: "Reliable and alert on every night shift." },
              { client: "Danso Residence", rating: 5, note: "Very professional and courteous." },
            ].map((r) => (
              <div key={r.client} className="rounded-2xl border bg-card p-5">
                <div className="flex items-center justify-between">
                  <p className="font-display text-sm font-bold text-ink">{r.client}</p>
                  <StarRating rating={r.rating} />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{r.note}</p>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="profile" className="mt-6">
            <div className="rounded-2xl border bg-card p-6">
              <h2 className="font-display text-base font-bold text-ink">Certification status</h2>
              <ul className="mt-4 space-y-2">
                {[["Police Clearance", "Verified"], ["Medical Examination", "Verified"], ["Academy Training", "Verified"], ["Grade Review 2026", "Pending"]].map(([name, status]) => (
                  <li key={name} className="flex items-center justify-between rounded-xl border p-3">
                    <span className="text-sm text-foreground">{name}</span>
                    <StatusBadge status={status as string} />
                  </li>
                ))}
              </ul>
            </div>
          </TabsContent>
        </Tabs>
      </section>
    </SiteLayout>
  );
}
