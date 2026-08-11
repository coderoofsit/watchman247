import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — Watchman247" },
      { name: "description", content: "The terms governing Watchman247 bookings, guard assignments, payments and cancellations." },
      { property: "og:title", content: "Watchman247 Terms of Service" },
      { property: "og:description", content: "Booking terms, guard conduct, payments, cancellations and liability." },
    ],
  }),
  component: TermsPage,
});

const sections = [
  ["Bookings", "A booking is confirmed once payment is authorised and a verified guard has been assigned to the shift."],
  ["Guard Conduct", "All guards operate under Watchman247 standing orders and are supervised by regional operations officers."],
  ["Payments", "Fees are quoted per shift and include supervision. Additional hours are billed at the agreed hourly rate."],
  ["Cancellations", "Cancellations made more than 24 hours before a shift are refunded in full; later cancellations incur a one-shift fee."],
  ["Liability", "Watchman247 maintains public liability cover for all assignments carried out under a confirmed booking."],
  ["Changes to Terms", "We may update these terms and will notify account holders of material changes by email."],
];

function TermsPage() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Legal" title="Terms of Service" description="Last updated 1 January 2026." />
      <section className="container-w max-w-3xl py-12">
        {sections.map(([title, body]) => (
          <div key={title} className="mt-8 first:mt-0">
            <h2 className="font-display text-lg font-bold text-ink">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
          </div>
        ))}
      </section>
    </SiteLayout>
  );
}
