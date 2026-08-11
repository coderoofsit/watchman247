import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LogoMark } from "@/components/brand/Logo";

export const Route = createFileRoute("/guard-portal")({
  head: () => ({
    meta: [
      { title: "Guard Portal Login — Watchman247" },
      { name: "description", content: "Watchman247 guards sign in to view assignments, availability, earnings and ratings." },
      { property: "og:title", content: "Watchman247 Guard Portal" },
      { property: "og:description", content: "Assignments, availability, earnings and performance in one place." },
    ],
  }),
  component: GuardPortal,
});

function GuardPortal() {
  const navigate = useNavigate();
  return (
    <SiteLayout>
      <section className="bg-ink py-20">
        <div className="container-w flex justify-center">
          <form
            className="w-full max-w-sm rounded-2xl border border-background/10 bg-background/5 p-8"
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Signed in to demo guard portal");
              navigate({ to: "/guard-dashboard" });
            }}
          >
            <LogoMark className="h-14 w-14" />
            <h1 className="mt-5 font-display text-2xl font-bold text-background">Watchman247 Guard Portal</h1>
            <span className="gold-rule mt-3" />
            <div className="mt-6 space-y-4">
              <div>
                <Label htmlFor="guardid" className="mb-1.5 block text-xs font-semibold text-background/80">Guard ID / Username</Label>
                <Input id="guardid" required placeholder="W247-1024" className="border-background/20 bg-background/10 text-background placeholder:text-background/40" />
              </div>
              <div>
                <Label htmlFor="gpw" className="mb-1.5 block text-xs font-semibold text-background/80">Password</Label>
                <Input id="gpw" type="password" required placeholder="••••••••" className="border-background/20 bg-background/10 text-background placeholder:text-background/40" />
              </div>
            </div>
            <Button type="submit" size="lg" className="mt-6 w-full">Sign In</Button>
            <Button variant="gold" className="mt-2 w-full" asChild>
              <Link to="/guard-register">Register as a Guard</Link>
            </Button>
          </form>
        </div>
      </section>
    </SiteLayout>
  );
}
