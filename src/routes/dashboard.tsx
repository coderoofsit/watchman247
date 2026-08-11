import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarCheck, CreditCard, ShieldCheck, Star } from "lucide-react";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatusBadge } from "@/components/common/StatusBadge";
import { StarRating } from "@/components/common/StarRating";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Client Portal — Watchman247" },
      { name: "description", content: "Manage your Watchman247 bookings, payments, complaints, refunds and guard ratings." },
      { property: "og:title", content: "Watchman247 Client Portal" },
      { property: "og:description", content: "Bookings, payments, complaints, refunds and ratings in one dashboard." },
    ],
  }),
  component: Dashboard,
});

const stats = [
  { Icon: CalendarCheck, label: "Active Bookings", value: "3" },
  { Icon: ShieldCheck, label: "Guards Assigned", value: "5" },
  { Icon: CreditCard, label: "Outstanding Balance", value: "GHS 0.00" },
  { Icon: Star, label: "Ratings Given", value: "12" },
];

const bookings = [
  { id: "W247-B1042", service: "Residential Guarding", guard: "Kwabena Mensah", date: "12 Jun 2025 · 18:00–06:00", status: "Active" },
  { id: "W247-B1039", service: "Event Security", guard: "Ama Boateng", date: "28 May 2025 · 16:00–23:00", status: "Completed" },
  { id: "W247-B1035", service: "Corporate Guarding", guard: "Yaw Owusu", date: "02 Jul 2025 · 08:00–18:00", status: "Pending" },
];

const payments = [
  { id: "PAY-8891", booking: "W247-B1042", amount: "GHS 1,440.00", method: "Mobile Money", status: "Paid" },
  { id: "PAY-8874", booking: "W247-B1039", amount: "GHS 980.00", method: "Card", status: "Paid" },
  { id: "PAY-8863", booking: "W247-B1035", amount: "GHS 2,100.00", method: "Bank Transfer", status: "Pending" },
];

function Dashboard() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Client Portal" title="Welcome back, Adjoa" description="A live view of your security cover, payments and service history.">
        <Button asChild size="lg"><Link to="/book">New Booking</Link></Button>
      </PageHero>

      <section className="container-w py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ Icon, label, value }) => (
            <div key={label} className="rounded-2xl border bg-card p-5 shadow-[var(--shadow-card)]">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-4 font-display text-2xl font-bold text-ink">{value}</p>
              <p className="text-xs text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>

        <Tabs defaultValue="bookings" className="mt-10">
          <TabsList className="flex flex-wrap">
            <TabsTrigger value="bookings">My Bookings</TabsTrigger>
            <TabsTrigger value="payments">Payments</TabsTrigger>
            <TabsTrigger value="complaints">Complaints</TabsTrigger>
            <TabsTrigger value="ratings">Ratings</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          <TabsContent value="bookings" className="mt-6 space-y-3">
            {bookings.map((b) => (
              <div key={b.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card p-5">
                <div>
                  <p className="font-display text-sm font-bold text-ink">{b.service}</p>
                  <p className="text-xs text-muted-foreground">{b.id} · {b.guard} · {b.date}</p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={b.status} />
                  <Button variant="outline" size="sm">View Details</Button>
                </div>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="payments" className="mt-6 space-y-3">
            {payments.map((p) => (
              <div key={p.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card p-5">
                <div>
                  <p className="font-display text-sm font-bold text-ink">{p.amount}</p>
                  <p className="text-xs text-muted-foreground">{p.id} · {p.booking} · {p.method}</p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={p.status} />
                  <Button variant="outline" size="sm">Receipt</Button>
                </div>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="complaints" className="mt-6">
            <div className="rounded-2xl border bg-card p-8 text-center">
              <p className="font-display text-base font-bold text-ink">No open complaints</p>
              <p className="mt-1 text-sm text-muted-foreground">Raise an issue about a shift and our operations team responds within 24 hours.</p>
              <Button className="mt-5">Submit a Complaint</Button>
            </div>
          </TabsContent>

          <TabsContent value="ratings" className="mt-6 space-y-3">
            {[
              { guard: "Kwabena Mensah", rating: 5, note: "Punctual, calm and highly professional." },
              { guard: "Ama Boateng", rating: 4, note: "Excellent crowd control at our event." },
            ].map((r) => (
              <div key={r.guard} className="rounded-2xl border bg-card p-5">
                <div className="flex items-center justify-between">
                  <p className="font-display text-sm font-bold text-ink">{r.guard}</p>
                  <StarRating rating={r.rating} />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{r.note}</p>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="profile" className="mt-6">
            <div className="rounded-2xl border bg-card p-6">
              <h2 className="font-display text-base font-bold text-ink">Account details</h2>
              <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                {[["Name", "Adjoa Danso"], ["Email", "adjoa@example.com"], ["Phone", "+233 24 000 1122"], ["Address", "East Legon, Accra"]].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-xs uppercase tracking-wide text-muted-foreground">{k}</dt>
                    <dd className="mt-1 text-sm font-medium text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
              <Button variant="outline" className="mt-6">Edit Profile</Button>
            </div>
          </TabsContent>
        </Tabs>
      </section>
    </SiteLayout>
  );
}
