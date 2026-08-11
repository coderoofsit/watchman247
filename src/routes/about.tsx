import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, Eye, Handshake, Lightbulb, ScrollText, ShieldCheck, Target, Users } from "lucide-react";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/ui/button";
import { LogoMark } from "@/components/brand/Logo";
import heroImage from "@/assets/hero-guard.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Watchman247 — Modern Security for a Changing World" },
      {
        name: "description",
        content:
          "Watchman247 is a technology-driven security company connecting clients with verified, trained and graded security professionals.",
      },
      { property: "og:title", content: "About Watchman247" },
      { property: "og:description", content: "Modern security for a changing world — verified guards, transparent profiles, accountable service." },
    ],
  }),
  component: AboutPage,
});

const values = [
  { icon: ScrollText, title: "Integrity", text: "We verify every claim a guard makes before they appear on the platform." },
  { icon: ShieldCheck, title: "Professionalism", text: "Uniformed, briefed and accountable on every single shift." },
  { icon: Award, title: "Reliability", text: "Guards arrive on time, and supervisors escalate within minutes." },
  { icon: Users, title: "Safety", text: "Our guards protect people first, property second." },
  { icon: Handshake, title: "Accountability", text: "Ratings, complaints and refunds are handled transparently." },
  { icon: Lightbulb, title: "Innovation", text: "Shift monitoring, digital reporting and smart scheduling as standard." },
];

function AboutPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="About Us"
        title="Modern Security for a Changing World"
        description="Watchman247 brings structure, verification and technology to private security — so clients know exactly who is on duty, and guards are recognised for the quality of their work."
      />

      <section className="py-20">
        <div className="container-w grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="overflow-hidden rounded-3xl border shadow-[var(--shadow-card)]">
            <img src={heroImage} alt="Watchman247 guard on duty" loading="lazy" width={1200} height={1400} className="h-[420px] w-full object-cover object-top" />
          </div>
          <div>
            <SectionHeading
              eyebrow="Who We Are"
              title="A security company built on verification"
              description="Watchman247 operates a managed marketplace of security professionals. Every guard is registered, physically verified, trained, graded and continually assessed. Clients book directly, track shifts and rate performance — all in one platform."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border bg-card p-5">
                <Target className="h-5 w-5 text-primary" aria-hidden="true" />
                <h3 className="mt-3 text-sm font-bold text-ink">Our Mission</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  To make professional, verified security accessible to every home, business and event
                  through transparent technology.
                </p>
              </div>
              <div className="rounded-2xl border bg-card p-5">
                <Eye className="h-5 w-5 text-primary" aria-hidden="true" />
                <h3 className="mt-3 text-sm font-bold text-ink">Our Vision</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  To become the most trusted security platform in the region, where every guard is known,
                  graded and accountable.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y bg-secondary py-20">
        <div className="container-w">
          <SectionHeading align="center" eyebrow="Our Values" title="What We Stand For" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(({ icon: Icon, title, text }) => (
              <div key={title} className="lift rounded-2xl border bg-card p-6 shadow-[var(--shadow-card)]">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-soft text-gold-deep">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-w grid gap-10 lg:grid-cols-3">
          {[
            {
              title: "Why Watchman247",
              text: "Traditional security contracts hide the guard behind the agency. We do the opposite — you see the profile, the grade, the certifications and the rating before you commit.",
            },
            {
              title: "Technology & Security",
              text: "Shift check-ins, patrol logs, incident notes and duty reports are captured digitally and visible in your dashboard, not buried in a monthly PDF.",
            },
            {
              title: "Our Commitment",
              text: "If a guard underperforms, you can file a complaint, request a refund and request a replacement — with a documented resolution trail.",
            },
          ].map((b) => (
            <div key={b.title} className="rounded-2xl border-l-4 border-l-primary bg-card p-6 shadow-[var(--shadow-card)]">
              <h3 className="font-display text-lg font-bold text-ink">{b.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-16">
        <LogoMark className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 opacity-10" />
        <div className="container-w relative flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-background sm:text-3xl">
              Find Your Security Professional
            </h2>
            <p className="mt-2 text-sm text-background/60">Browse verified guards and book in minutes.</p>
          </div>
          <div className="flex gap-3">
            <Button size="lg" asChild>
              <Link to="/find-a-guard">Find a Guard</Link>
            </Button>
            <Button size="lg" variant="gold" asChild>
              <Link to="/book">Book Security</Link>
            </Button>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
