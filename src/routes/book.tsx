import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, CreditCard, Smartphone, Building2, PartyPopper } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { StarRating } from "@/components/common/StarRating";
import { services, guards } from "@/data/mock";
import { cn } from "@/lib/utils";

type BookSearch = { service?: string | undefined; guard?: string | undefined };

export const Route = createFileRoute("/book")({
  validateSearch: (search: Record<string, unknown>): BookSearch => ({
    service: typeof search["service"] === "string" ? (search["service"] as string) : undefined,
    guard: typeof search["guard"] === "string" ? (search["guard"] as string) : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Book Security — Watchman247" },
      { name: "description", content: "Book a verified Watchman247 security guard in six simple steps: service, location, schedule, guard, review and payment." },
      { property: "og:title", content: "Book Security — Watchman247" },
      { property: "og:description", content: "Choose your service, schedule and verified guard, then confirm securely." },
    ],
  }),
  component: BookPage,
});

const steps = ["Service", "Location", "Schedule", "Guard", "Review", "Payment"];

function BookPage() {
  const search = Route.useSearch();
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [service, setService] = useState(search.service ?? services[0]!.slug);
  const [guardId, setGuardId] = useState(search.guard ?? guards[0]!.id);
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [region, setRegion] = useState("");
  const [landmark, setLandmark] = useState("");
  const [instructions, setInstructions] = useState("");
  const [date, setDate] = useState("2026-08-20");
  const [time, setTime] = useState("18:00");
  const [duration, setDuration] = useState(12);
  const [method, setMethod] = useState("momo");

  const guard = guards.find((g) => g.id === guardId) ?? guards[0]!;
  const svc = services.find((s) => s.slug === service) ?? services[0]!;
  const subtotal = guard.rate * duration;
  const fee = Math.round(subtotal * 0.05);
  const total = subtotal + fee;

  if (done) {
    return (
      <SiteLayout>
        <section className="container-w flex flex-col items-center py-24 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <PartyPopper className="h-7 w-7" aria-hidden="true" />
          </span>
          <h1 className="mt-6 text-3xl font-bold text-ink sm:text-4xl">Booking Confirmed</h1>
          <p className="mt-3 text-muted-foreground">A confirmation has been sent to your client portal.</p>
          <dl className="mt-8 w-full max-w-md space-y-3 rounded-2xl border bg-card p-6 text-left text-sm">
            <Row label="Booking ID" value="BK-20477" />
            <Row label="Guard" value={`${guard.name} (${guard.id})`} />
            <Row label="Service" value={svc.name} />
            <Row label="Date" value={date} />
            <Row label="Time" value={`${time} · ${duration} hours`} />
            <Row label="Location" value={address || "Accra, Greater Accra"} />
            <Row label="Total paid" value={`GHS ${total.toLocaleString()}`} />
          </dl>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button size="lg" asChild><Link to="/dashboard">View Booking</Link></Button>
            <Button size="lg" variant="outline" asChild><Link to="/">Return Home</Link></Button>
          </div>
        </section>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <section className="border-b bg-secondary py-8">
        <div className="container-w">
          <h1 className="text-2xl font-bold text-ink sm:text-3xl">Book Security</h1>
          <ol className="mt-6 flex flex-wrap gap-2">
            {steps.map((s, i) => (
              <li key={s} className="flex items-center gap-2">
                <span
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold",
                    i < step ? "bg-primary text-primary-foreground" : i === step ? "bg-ink text-background" : "border bg-card text-muted-foreground",
                  )}
                >
                  {i < step ? <Check className="h-4 w-4" aria-hidden="true" /> : i + 1}
                </span>
                <span className={cn("text-xs font-medium", i === step ? "text-ink" : "text-muted-foreground")}>{s}</span>
                {i < steps.length - 1 && <span className="mx-1 hidden h-px w-6 bg-border sm:block" aria-hidden="true" />}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-w grid gap-8 py-12 lg:grid-cols-[1fr_320px]">
        <div className="rounded-2xl border bg-card p-6 shadow-[var(--shadow-card)]">
          {step === 0 && (
            <Step title="Select Security Service">
              <div className="grid gap-3 sm:grid-cols-2">
                {services.map((s) => (
                  <button
                    key={s.slug}
                    type="button"
                    onClick={() => setService(s.slug)}
                    className={cn(
                      "rounded-xl border p-4 text-left transition-colors",
                      service === s.slug ? "border-primary bg-primary-soft" : "hover:border-primary/40",
                    )}
                  >
                    <span className="block text-sm font-bold text-ink">{s.name}</span>
                    <span className="mt-1 block text-xs text-muted-foreground">{s.short}</span>
                  </button>
                ))}
              </div>
            </Step>
          )}

          {step === 1 && (
            <Step title="Enter Location">
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField id="address" label="Address" value={address} onChange={setAddress} placeholder="12 Independence Avenue" />
                <FormField id="city" label="City" value={city} onChange={setCity} placeholder="Accra" />
                <FormField id="region" label="Region" value={region} onChange={setRegion} placeholder="Greater Accra" />
                <FormField id="landmark" label="Landmark" value={landmark} onChange={setLandmark} placeholder="Near Ridge Hospital" />
              </div>
              <div className="mt-4">
                <Label htmlFor="instructions" className="mb-1.5 block text-xs font-semibold">Special instructions</Label>
                <Textarea id="instructions" value={instructions} onChange={(e) => setInstructions(e.target.value)} placeholder="Gate code, reporting point, contact person…" />
              </div>
            </Step>
          )}

          {step === 2 && (
            <Step title="Schedule">
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <Label htmlFor="date" className="mb-1.5 block text-xs font-semibold">Date</Label>
                  <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
                </div>
                <div>
                  <Label htmlFor="time" className="mb-1.5 block text-xs font-semibold">Start time</Label>
                  <Input id="time" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
                </div>
                <div>
                  <Label htmlFor="duration" className="mb-1.5 block text-xs font-semibold">Duration (hours)</Label>
                  <Input id="duration" type="number" min={4} max={24} value={duration} onChange={(e) => setDuration(Number(e.target.value) || 4)} />
                </div>
              </div>
            </Step>
          )}

          {step === 3 && (
            <Step title="Select Guard">
              <div className="grid gap-3 sm:grid-cols-2">
                {guards.filter((g) => g.availability === "Available").slice(0, 6).map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGuardId(g.id)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl border p-3 text-left transition-colors",
                      guardId === g.id ? "border-primary bg-primary-soft" : "hover:border-primary/40",
                    )}
                  >
                    <img src={g.photo} alt="" className="h-12 w-12 rounded-lg object-cover object-top" />
                    <span>
                      <span className="block text-sm font-bold text-ink">{g.name}</span>
                      <span className="block text-xs text-muted-foreground">Grade {g.grade} · GHS {g.rate}/hr</span>
                      <StarRating value={g.rating} showValue={false} size={12} />
                    </span>
                  </button>
                ))}
              </div>
            </Step>
          )}

          {step === 4 && (
            <Step title="Review Booking">
              <dl className="space-y-3 text-sm">
                <Row label="Service" value={svc.name} />
                <Row label="Guard" value={`${guard.name} (${guard.id})`} />
                <Row label="Location" value={[address, city, region].filter(Boolean).join(", ") || "Not provided"} />
                <Row label="Date" value={date} />
                <Row label="Time" value={time} />
                <Row label="Duration" value={`${duration} hours`} />
              </dl>
            </Step>
          )}

          {step === 5 && (
            <Step title="Payment">
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { id: "momo", label: "Mobile Money", Icon: Smartphone },
                  { id: "card", label: "Card", Icon: CreditCard },
                  { id: "bank", label: "Bank Transfer", Icon: Building2 },
                ].map(({ id, label, Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setMethod(id)}
                    className={cn(
                      "rounded-xl border p-4 text-left transition-colors",
                      method === id ? "border-primary bg-primary-soft" : "hover:border-primary/40",
                    )}
                  >
                    <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                    <span className="mt-2 block text-sm font-semibold text-ink">{label}</span>
                  </button>
                ))}
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                Demo payment only — no real transaction is processed.
              </p>
            </Step>
          )}

          <div className="mt-8 flex justify-between border-t pt-6">
            <Button variant="outline" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
              Back
            </Button>
            {step < steps.length - 1 ? (
              <Button onClick={() => setStep((s) => s + 1)}>Continue</Button>
            ) : (
              <Button size="lg" onClick={() => setDone(true)}>Confirm &amp; Pay</Button>
            )}
          </div>
        </div>

        <aside className="rounded-2xl border bg-card p-6 shadow-[var(--shadow-card)] lg:sticky lg:top-24 lg:self-start">
          <h2 className="font-display text-base font-bold text-ink">Price breakdown</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <Row label="Subtotal" value={`GHS ${subtotal.toLocaleString()}`} />
            <Row label="Service fee" value={`GHS ${fee.toLocaleString()}`} />
          </dl>
          <div className="mt-4 flex items-center justify-between border-t pt-4">
            <span className="text-sm font-semibold text-ink">Total</span>
            <span className="font-display text-xl font-extrabold text-ink">GHS {total.toLocaleString()}</span>
          </div>
        </aside>
      </section>
    </SiteLayout>
  );
}

function Step({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-xl font-bold text-ink">{title}</h2>
      <div className="mt-5">{children}</div>
    </div>
  );
}

function FormField({ id, label, value, onChange, placeholder }: { id: string; label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <div>
      <Label htmlFor={id} className="mb-1.5 block text-xs font-semibold">{label}</Label>
      <Input id={id} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium text-foreground">{value}</dd>
    </div>
  );
}
