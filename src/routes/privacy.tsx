import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Watchman247" },
      { name: "description", content: "How Watchman247 collects, uses and protects client and guard personal data." },
      { property: "og:title", content: "Watchman247 Privacy Policy" },
      { property: "og:description", content: "Our commitments on data collection, use, retention and your rights." },
    ],
  }),
  component: PrivacyPage,
});

const sections = [
  ["Information We Collect", "We collect account details, booking information, payment records and guard verification documents needed to deliver security services."],
  ["How We Use Information", "Information is used to match guards to assignments, process payments, maintain safety records and improve service quality."],
  ["Data Sharing", "We share data only with assigned guards, payment processors and regulators where legally required. We never sell personal data."],
  ["Data Retention", "Booking and duty records are retained for seven years to meet insurance and regulatory obligations."],
  ["Your Rights", "You may request access, correction or deletion of your personal data by contacting our support team."],
  ["Security", "Access to client and guard records is restricted, logged and reviewed regularly."],
];

function PrivacyPage() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Legal" title="Privacy Policy" description="Last updated 1 January 2026." />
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
