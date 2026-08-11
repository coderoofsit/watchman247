import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Watchman247 — Talk to Our Security Team" },
      { name: "description", content: "Call, email or message the Watchman247 team about guard bookings, corporate contracts and support." },
      { property: "og:title", content: "Contact Watchman247" },
      { property: "og:description", content: "Let's talk about your security. Phone, email and office details." },
    ],
  }),
  component: ContactPage,
});

const cards = [
  { Icon: Phone, title: "Phone", lines: ["+233 30 000 2470", "24/7 support line"] },
  { Icon: Mail, title: "Email", lines: ["hello@watchman247.com", "support@watchman247.com"] },
  { Icon: MapPin, title: "Office", lines: ["12 Independence Avenue", "Ridge, Accra"] },
  { Icon: Clock, title: "Operating Hours", lines: ["Office: Mon–Fri, 8am–6pm", "Guard desk: 24/7"] },
];

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <SiteLayout>
      <PageHero eyebrow="Contact" title="Let's Talk About Your Security" description="Our team responds to booking and contract enquiries within one working hour." />

      <section className="container-w grid gap-8 py-12 lg:grid-cols-4">
        {cards.map(({ Icon, title, lines }) => (
          <div key={title} className="rounded-2xl border bg-card p-6 shadow-[var(--shadow-card)]">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-display text-base font-bold text-ink">{title}</h2>
            {lines.map((l) => <p key={l} className="mt-1 text-sm text-muted-foreground">{l}</p>)}
          </div>
        ))}
      </section>

      <section className="container-w grid gap-8 pb-20 lg:grid-cols-2">
        <form
          className="rounded-2xl border bg-card p-6 shadow-[var(--shadow-card)]"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
            toast.success("Message sent — our team will respond shortly.");
          }}
        >
          <h2 className="font-display text-xl font-bold text-ink">Send us a message</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field id="name" label="Full Name" required />
            <Field id="email" label="Email" type="email" required />
            <Field id="phone" label="Phone" />
            <Field id="subject" label="Subject" required />
          </div>
          <div className="mt-4">
            <Label htmlFor="message" className="mb-1.5 block text-xs font-semibold">Message</Label>
            <Textarea id="message" required rows={5} placeholder="Tell us what you need to protect." />
          </div>
          <Button type="submit" size="lg" className="mt-6">Send Message</Button>
          {sent && (
            <p className="mt-4 rounded-xl border border-[color-mix(in_oklab,var(--success)_30%,white)] bg-[color-mix(in_oklab,var(--success)_10%,white)] p-3 text-sm text-[var(--success)]">
              Thank you — your message has been received.
            </p>
          )}
        </form>

        <div className="overflow-hidden rounded-2xl border bg-secondary shadow-[var(--shadow-card)]">
          <div className="flex h-full min-h-[380px] flex-col items-center justify-center gap-3 p-8 text-center">
            <MapPin className="h-8 w-8 text-primary" aria-hidden="true" />
            <p className="font-display text-lg font-bold text-ink">Watchman247 Head Office</p>
            <p className="text-sm text-muted-foreground">12 Independence Avenue, Ridge, Accra</p>
            <p className="text-xs text-muted-foreground">Map placeholder</p>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function Field({ id, label, type = "text", required }: { id: string; label: string; type?: string; required?: boolean }) {
  return (
    <div>
      <Label htmlFor={id} className="mb-1.5 block text-xs font-semibold">{label}</Label>
      <Input id={id} type={type} required={required} />
    </div>
  );
}
