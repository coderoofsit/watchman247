import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarCheck, CreditCard, Search, ShieldCheck, Star, UserCheck } from "lucide-react";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How Watchman247 Works — Book a Verified Guard" },
      {
        name: "description",
        content: "From choosing your security need to rating your guard — see how booking security on Watchman247 works.",
      },
      { property: "og:title", content: "How Watchman247 Works" },
      { property: "og:description", content: "Four steps from security need to protected premises." },
    ],
  }),
  component: HowItWorks,
});

const clientSteps = [
  { icon: ShieldCheck, title: "Choose Your Security Need", text: "Select residential, corporate, event, retail, personal or construction cover." },
  { icon: Search, title: "Browse Verified Guards", text: "Filter by grade, rating, experience, certification, availability and location." },
  { icon: CalendarCheck, title: "Book Your Guard", text: "Set the date, start time and duration, then review the full price breakdown." },
  { icon: CreditCard, title: "Pay Securely", text: "Mobile money, card or bank transfer with an instant receipt in your portal." },
  { icon: UserCheck, title: "Stay Protected", text: "Track shift check-ins and read duty reports from your dashboard." },
  { icon: Star, title: "Rate & Review", text: "Rate the guard after each assignment — ratings feed directly into grading." },
];

const guardSteps = [
  "Register online with your personal and educational details",
  "Attend physical verification with ID, SSNIT and certificates",
  "Complete interview, medical examination and police clearance",
  "Pass Watchman247 Academy training and certification",
  "Receive your guard grade and platform approval",
  "Start accepting assignments and earning",
];

function HowItWorks() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="How It Works"
        title="Security, Booked Properly"
        description="Watchman247 replaces phone calls and paperwork with a transparent, trackable booking process for clients and a structured career path for guards."
      />

      <section className="py-16 sm:py-20">
        <div className="container-w">
          <h2 className="font-display text-2xl font-bold text-ink">For Clients</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {clientSteps.map(({ icon: Icon, title, text }, i) => (
              <div key={title} className="lift rounded-2xl border bg-card p-6 shadow-[var(--shadow-card)]">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-2xl font-extrabold text-muted">0{i + 1}</span>
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <Link to="/book">Book Security</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/find-a-guard">Find a Guard</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-t bg-ink py-16 sm:py-20">
        <div className="container-w">
          <h2 className="font-display text-2xl font-bold text-background">For Guards</h2>
          <ol className="mt-8 space-y-3">
            {guardSteps.map((s, i) => (
              <li key={s} className="flex items-center gap-4 rounded-2xl border border-background/10 bg-background/5 p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold text-sm font-bold text-ink">
                  {i + 1}
                </span>
                <span className="text-sm text-background/85">{s}</span>
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <Button size="lg" asChild>
              <Link to="/guard-register">Become a Watchman247 Guard</Link>
            </Button>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
