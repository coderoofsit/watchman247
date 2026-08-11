import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { StatusBadge } from "@/components/common/StatusBadge";

export const Route = createFileRoute("/guard-register")({
  head: () => ({
    meta: [
      { title: "Become a Watchman247 Guard — Registration" },
      { name: "description", content: "Register as a Watchman247 security guard: online application, physical verification, training and certification." },
      { property: "og:title", content: "Become a Watchman247 Guard" },
      { property: "og:description", content: "Three-phase registration: apply online, verify documents, train and get certified." },
    ],
  }),
  component: GuardRegister,
});

const verificationItems = [
  { name: "National Identification Card", status: "Verified" },
  { name: "SSNIT Number", status: "Verified" },
  { name: "Educational Certificates", status: "Pending" },
  { name: "Mobile Money / Bank Details", status: "Verified" },
  { name: "Guarantor Details", status: "Required" },
  { name: "Next of Kin", status: "Pending" },
  { name: "Weight", status: "Verified" },
  { name: "Height", status: "Verified" },
  { name: "BMI", status: "Pending" },
];

const trainingSteps = [
  { name: "Interview", status: "Verified" },
  { name: "Medical Examination", status: "Verified" },
  { name: "Police Clearance", status: "Pending" },
  { name: "Criminal Background Check", status: "Pending" },
  { name: "Training", status: "Required" },
  { name: "Certification", status: "Required" },
  { name: "Guard Grade", status: "Required" },
  { name: "Final Approval", status: "Required" },
];

function GuardRegister() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Guard Registration"
        title="Build Your Career With Watchman247"
        description="Registration runs in three phases: online application, physical verification at our office, then training and certification."
      />

      <section className="container-w py-12" id="phases">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl border bg-card p-6 shadow-[var(--shadow-card)]">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">Phase 1</p>
            <h2 className="mt-1 font-display text-xl font-bold text-ink">Online Registration</h2>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-[color-mix(in_oklab,var(--success)_30%,white)] bg-[color-mix(in_oklab,var(--success)_8%,white)] p-6">
                <CheckCircle2 className="h-6 w-6 text-[var(--success)]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-lg font-bold text-ink">Application Submitted</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Thank you. The next step is physical verification at the Watchman247 office in Accra, where our
                  administration team confirms your documents and personal records.
                </p>
                <Button className="mt-5" variant="outline" onClick={() => setSubmitted(false)}>Edit Application</Button>
              </div>
            ) : (
              <form
                className="mt-6"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                  toast.success("Application submitted for review");
                }}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field id="g-name" label="Full Name" required />
                  <Field id="g-email" label="Email" type="email" required />
                  <Field id="g-phone" label="Phone" required />
                  <Field id="g-dob" label="Date of Birth" type="date" required />
                  <Field id="g-edu" label="Educational Level" required />
                  <Field id="g-nat" label="Nationality" required />
                  <Field id="g-addr" label="Residential Address" required />
                  <Field id="g-pw" label="Password" type="password" required />
                </div>
                <Button type="submit" size="lg" className="mt-6">Submit Application</Button>
              </form>
            )}
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border bg-card p-6 shadow-[var(--shadow-card)]">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">Phase 2</p>
              <h2 className="mt-1 font-display text-xl font-bold text-ink">Physical Verification</h2>
              <p className="mt-2 text-sm text-muted-foreground">Verified by Watchman247 administration at our office.</p>
              <ul className="mt-4 space-y-2">
                {verificationItems.map((v) => (
                  <li key={v.name} className="flex items-center justify-between gap-3 rounded-xl border p-3">
                    <span className="text-sm text-foreground">{v.name}</span>
                    <StatusBadge status={v.status} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border bg-card p-6 shadow-[var(--shadow-card)]">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">Phase 3</p>
              <h2 className="mt-1 font-display text-xl font-bold text-ink">Training & Certification</h2>
              <ol className="relative mt-5 space-y-5 border-l pl-6">
                {trainingSteps.map((t) => (
                  <li key={t.name}>
                    <span className="absolute -left-[7px] mt-1.5 h-3.5 w-3.5 rounded-full border-2 border-primary bg-background" aria-hidden="true" />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-medium text-ink">{t.name}</span>
                      <StatusBadge status={t.status} />
                    </div>
                  </li>
                ))}
              </ol>
              <Button variant="outline" className="mt-6 w-full" asChild>
                <Link to="/guard-portal">Go to Guard Portal</Link>
              </Button>
            </div>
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
