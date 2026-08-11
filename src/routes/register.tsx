import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Create a Client Account — Watchman247" },
      { name: "description", content: "Register a Watchman247 client account to book verified security guards for your home, business or event." },
      { property: "og:title", content: "Create a Client Account — Watchman247" },
      { property: "og:description", content: "Register in minutes and book verified security professionals." },
    ],
  }),
  component: RegisterPage,
});

function RegisterPage() {
  const navigate = useNavigate();
  const [pw, setPw] = useState("");
  const [confirm, setConfirm] = useState("");
  const [agree, setAgree] = useState(false);
  const [touched, setTouched] = useState(false);
  const mismatch = touched && confirm.length > 0 && pw !== confirm;

  return (
    <SiteLayout>
      <section className="container-w flex justify-center py-16">
        <form
          className="w-full max-w-xl rounded-2xl border bg-card p-8 shadow-[var(--shadow-card)]"
          onSubmit={(e) => {
            e.preventDefault();
            setTouched(true);
            if (pw !== confirm) return;
            if (!agree) {
              toast.error("Please accept the Terms & Privacy Policy");
              return;
            }
            toast.success("Account created — welcome to Watchman247");
            navigate({ to: "/dashboard" });
          }}
        >
          <h1 className="font-display text-2xl font-bold text-ink">Create Client Account</h1>
          <p className="mt-1 text-sm text-muted-foreground">Book and manage verified security professionals.</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field id="fullname" label="Full Name" required />
            <Field id="email" label="Email Address" type="email" required />
            <Field id="phone" label="Phone Number" required />
            <Field id="address" label="Residential Address" required />
            <div>
              <Label htmlFor="pw" className="mb-1.5 block text-xs font-semibold">Password</Label>
              <Input id="pw" type="password" required value={pw} onChange={(e) => setPw(e.target.value)} />
            </div>
            <div>
              <Label htmlFor="confirm" className="mb-1.5 block text-xs font-semibold">Confirm Password</Label>
              <Input
                id="confirm"
                type="password"
                required
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                aria-invalid={mismatch}
                className={mismatch ? "border-destructive" : ""}
              />
              {mismatch && <p className="mt-1 text-xs text-destructive">Passwords do not match.</p>}
            </div>
          </div>

          <label className="mt-6 flex items-start gap-2 text-xs text-muted-foreground">
            <Checkbox checked={agree} onCheckedChange={(v) => setAgree(Boolean(v))} />
            I agree to the{" "}
            <Link to="/terms" className="font-semibold text-primary hover:underline">Terms</Link> &amp;{" "}
            <Link to="/privacy" className="font-semibold text-primary hover:underline">Privacy Policy</Link>
          </label>

          <Button type="submit" size="lg" className="mt-6 w-full">Create Account</Button>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            Already registered? <Link to="/login" className="font-semibold text-primary hover:underline">Sign in</Link>
          </p>
        </form>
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
