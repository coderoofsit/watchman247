import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Frequently Asked Questions — Watchman247" },
      { name: "description", content: "Answers about booking guards, verification, payments, refunds and Watchman247 security services." },
      { property: "og:title", content: "Watchman247 FAQ" },
      { property: "og:description", content: "Booking, guards, payments, verification, refunds and services explained." },
    ],
  }),
  component: FaqPage,
});

const faqs = [
  { cat: "Booking", q: "How far in advance should I book a guard?", a: "Single-guard bookings can be confirmed same day. Teams of five or more should be booked at least seven days ahead." },
  { cat: "Booking", q: "Can I change a booking after confirming?", a: "Yes. Open the booking in your client portal and use View Details to request a change up to 12 hours before the shift." },
  { cat: "Guards", q: "What does the guard grade mean?", a: "Grade A guards are senior officers with advanced certification, Grade B are experienced officers, and Grade C are recently certified guards." },
  { cat: "Guards", q: "Can I request the same guard again?", a: "Yes. Save the guard to your profile and select them directly at step four of the booking flow." },
  { cat: "Payments", q: "Which payment methods are supported?", a: "Mobile money, debit and credit cards, and bank transfer. Receipts appear in the Payments section of your portal." },
  { cat: "Payments", q: "When am I charged?", a: "Payment is taken at booking confirmation and held against the assignment." },
  { cat: "Verification", q: "How are guards verified?", a: "Every guard completes online registration, physical document verification, interview, medical examination, police clearance and academy training before activation." },
  { cat: "Verification", q: "Are background checks repeated?", a: "Police clearance is renewed every two years and certifications are reviewed annually." },
  { cat: "Refunds", q: "How do I request a refund?", a: "Open Refund Requests in your client portal, select the booking, give a reason and submit. Most requests are reviewed within 48 hours." },
  { cat: "Refunds", q: "When are refunds processed?", a: "Approved refunds are returned to the original payment method within five working days." },
  { cat: "Security Services", q: "Do you provide armed guards?", a: "Armed cover is arranged only through the Personal Protection service and requires additional documentation." },
  { cat: "Security Services", q: "Can you cover multiple sites?", a: "Yes. Corporate clients can run multi-site rotations from a single account." },
];

const categories = ["All", "Booking", "Guards", "Payments", "Verification", "Refunds", "Security Services"];

function FaqPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const list = faqs.filter(
    (f) => (cat === "All" || f.cat === cat) && (f.q + f.a).toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <SiteLayout>
      <PageHero eyebrow="Support" title="Frequently Asked Questions" description="Everything about booking, guards, payments, verification and refunds.">
        <div className="flex max-w-md items-center gap-2 rounded-2xl border bg-card p-2">
          <Search className="ml-2 h-4 w-4 text-muted-foreground" aria-hidden="true" />
          <Label htmlFor="faq-search" className="sr-only">Search frequently asked questions</Label>
          <Input id="faq-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search frequently asked questions" className="border-0 shadow-none focus-visible:ring-0" />
        </div>
      </PageHero>

      <section className="container-w py-12">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <Button key={c} size="sm" variant={cat === c ? "default" : "outline"} onClick={() => setCat(c)}>{c}</Button>
          ))}
        </div>
        {list.length === 0 ? (
          <p className="mt-10 rounded-2xl border border-dashed p-16 text-center text-sm text-muted-foreground">No answers matched your search.</p>
        ) : (
          <Accordion type="single" collapsible className="mt-8 max-w-3xl">
            {list.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger className="text-left text-sm font-semibold">{f.q}</AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}
      </section>
    </SiteLayout>
  );
}
