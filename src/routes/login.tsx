import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { LogoMark } from "@/components/brand/Logo";
import heroImage from "@/assets/hero-guard.jpg";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Client Login — Watchman247" },
      { name: "description", content: "Sign in to your Watchman247 client portal to manage bookings, payments and guard ratings." },
      { property: "og:title", content: "Client Login — Watchman247" },
      { property: "og:description", content: "Access your Watchman247 client portal." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  return (
    <SiteLayout>
      <section className="grid lg:grid-cols-2">
        <div className="relative hidden lg:block">
          <img src={heroImage} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
          <span className="absolute inset-0 bg-ink/70" aria-hidden="true" />
          <div className="absolute inset-0 flex flex-col justify-end p-12">
            <LogoMark className="h-16 w-16" />
            <h2 className="mt-6 font-display text-3xl font-bold text-background">Your security, fully documented.</h2>
            <p className="mt-3 max-w-sm text-sm text-background/70">
              Track shifts, read duty reports and manage payments from one client portal.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center px-5 py-16">
          <form
            className="w-full max-w-sm rounded-2xl border bg-card p-8 shadow-[var(--shadow-card)]"
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Signed in to demo client portal");
              navigate({ to: "/dashboard" });
            }}
          >
            <h1 className="font-display text-2xl font-bold text-ink">Client Login</h1>
            <p className="mt-1 text-sm text-muted-foreground">Sign in to manage your security bookings.</p>

            <div className="mt-6 space-y-4">
              <div>
                <Label htmlFor="identifier" className="mb-1.5 block text-xs font-semibold">Email / Phone</Label>
                <Input id="identifier" required placeholder="you@example.com" />
              </div>
              <div>
                <Label htmlFor="password" className="mb-1.5 block text-xs font-semibold">Password</Label>
                <Input id="password" type="password" required placeholder="••••••••" />
              </div>
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Checkbox id="remember" /> Remember me
                </label>
                <button type="button" className="text-xs font-semibold text-primary hover:underline" onClick={() => toast("Password reset link sent to your email")}>
                  Forgot Password?
                </button>
              </div>
            </div>

            <Button type="submit" size="lg" className="mt-6 w-full">Sign In</Button>

            <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
              <span className="h-px flex-1 bg-border" /> OR <span className="h-px flex-1 bg-border" />
            </div>

            <Button variant="outline" className="w-full" asChild>
              <Link to="/register">Create Client Account</Link>
            </Button>
            <p className="mt-4 text-center text-xs text-muted-foreground">
              Are you a guard? <Link to="/guard-portal" className="font-semibold text-primary hover:underline">Guard Portal</Link>
            </p>
          </form>
        </div>
      </section>
    </SiteLayout>
  );
}
