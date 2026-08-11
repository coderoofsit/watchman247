import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, HardHat, Home, ShieldCheck, ShoppingBag, Ticket, UserCheck } from "lucide-react";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { services } from "@/data/mock";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Security Services — Watchman247" },
      {
        name: "description",
        content:
          "Residential, corporate, event, retail, personal protection and construction site security from verified Watchman247 guards.",
      },
      { property: "og:title", content: "Professional Security Solutions — Watchman247" },
      { property: "og:description", content: "Six specialist security services delivered by verified, graded guards." },
    ],
  }),
  component: ServicesPage,
});

const icons: Record<string, typeof Home> = { Home, Building2, Ticket, ShoppingBag, UserCheck, HardHat };

function ServicesPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Services"
        title="Professional Security Solutions"
        description="Every service is delivered by verified, graded Watchman247 guards with documented reporting and supervisor oversight."
      >
        <div className="flex flex-wrap gap-3">
          <Button size="lg" asChild>
            <Link to="/book">Book Security</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link to="/find-a-guard">Find a Guard</Link>
          </Button>
        </div>
      </PageHero>

      <section className="py-16 sm:py-20">
        <div className="container-w grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = icons[s.icon] ?? ShieldCheck;
            return (
              <article key={s.slug} className="lift flex flex-col rounded-2xl border bg-card p-6 shadow-[var(--shadow-card)]">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-5 font-display text-lg font-bold text-ink">{s.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.short}</p>
                <ul className="mt-4 space-y-1.5">
                  {s.benefits.slice(0, 3).map((b) => (
                    <li key={b} className="flex gap-2 text-xs text-muted-foreground">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-sm font-semibold text-ink">
                  From GHS {s.rate}
                  <span className="font-normal text-muted-foreground"> / hour</span>
                </p>
                <div className="mt-5 flex gap-2 border-t pt-4">
                  <Button variant="outline" size="sm" className="flex-1" asChild>
                    <Link to="/services/$slug" params={{ slug: s.slug }}>
                      Learn More <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button size="sm" className="flex-1" asChild>
                    <Link to="/book" search={{ service: s.slug }}>
                      Book
                    </Link>
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </SiteLayout>
  );
}
