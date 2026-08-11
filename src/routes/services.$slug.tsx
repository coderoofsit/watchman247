import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { services, sectorImages, type Service } from "@/data/mock";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = services.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Service unavailable — Watchman247" }, { name: "robots", content: "noindex" }] };
    }
    const s = loaderData.service;
    return {
      meta: [
        { title: `${s.name} — Watchman247` },
        { name: "description", content: s.short },
        { property: "og:title", content: `${s.name} — Watchman247` },
        { property: "og:description", content: s.short },
      ],
    };
  },
  component: ServiceDetail,
});

const heroFor: Record<string, string> = {
  "residential-security": sectorImages.home,
  "corporate-security": sectorImages.business,
  "event-security": sectorImages.events,
  "retail-security": sectorImages.business,
  "personal-protection": sectorImages.org,
  "construction-security": sectorImages.org,
};

function ServiceDetail() {
  const { service } = Route.useLoaderData() as { service: Service };

  return (
    <SiteLayout>
      <div className="border-b bg-secondary">
        <nav className="container-w flex items-center gap-2 py-4 text-xs text-muted-foreground" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-primary">Home</Link>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <Link to="/services" className="hover:text-primary">Services</Link>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <span className="font-medium text-foreground">{service.name}</span>
        </nav>
      </div>

      <section className="container-w grid gap-10 py-12 lg:grid-cols-[1.15fr_0.85fr] lg:py-16">
        <div>
          <span className="gold-rule" />
          <h1 className="mt-4 text-4xl font-bold text-ink sm:text-5xl">{service.name}</h1>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">{service.overview}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <Link to="/book" search={{ service: service.slug }}>Book This Service</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/find-a-guard">Browse Guards</Link>
            </Button>
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl border shadow-[var(--shadow-card)]">
          <img
            src={heroFor[service.slug] ?? sectorImages.business}
            alt={service.name}
            loading="lazy"
            width={800}
            height={1000}
            className="h-[320px] w-full object-cover lg:h-[380px]"
          />
        </div>
      </section>

      <section className="border-y bg-secondary py-16">
        <div className="container-w grid gap-8 lg:grid-cols-3">
          <div className="rounded-2xl border bg-card p-6">
            <h2 className="font-display text-lg font-bold text-ink">Who This Service Is For</h2>
            <ul className="mt-4 space-y-2.5">
              {service.audience.map((a) => (
                <li key={a} className="flex gap-2.5 text-sm text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border bg-card p-6">
            <h2 className="font-display text-lg font-bold text-ink">Key Benefits</h2>
            <ul className="mt-4 space-y-2.5">
              {service.benefits.map((a) => (
                <li key={a} className="flex gap-2.5 text-sm text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border bg-card p-6">
            <h2 className="font-display text-lg font-bold text-ink">What You Can Expect</h2>
            <ul className="mt-4 space-y-2.5">
              {service.expect.map((a) => (
                <li key={a} className="flex gap-2.5 text-sm text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-w grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink">How Booking Works</h2>
            <ol className="mt-6 space-y-4">
              {["Select this service and your location", "Choose date, start time and duration", "Pick a recommended verified guard", "Review the price breakdown and confirm payment"].map(
                (step, i) => (
                  <li key={step} className="flex gap-4 rounded-2xl border bg-card p-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
                      {i + 1}
                    </span>
                    <span className="text-sm text-muted-foreground">{step}</span>
                  </li>
                ),
              )}
            </ol>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-ink">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="mt-6">
              {service.faqs.map((f) => (
                <AccordionItem key={f.q} value={f.q}>
                  <AccordionTrigger className="text-left text-sm font-semibold">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <section className="border-t bg-primary-soft py-14">
        <div className="container-w flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink">Ready to book {service.name.toLowerCase()}?</h2>
            <p className="mt-2 text-sm text-muted-foreground">From GHS {service.rate} per hour with a verified guard.</p>
          </div>
          <Button size="lg" asChild>
            <Link to="/book" search={{ service: service.slug }}>Book This Service</Link>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
}
