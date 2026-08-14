import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, ShieldCheck, LogIn, CalendarCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader } from "@/components/ui/sheet";
import { Logo } from "@/components/brand/Logo";
import { cn } from "@/lib/utils";

const nav = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Find a Guard", to: "/find-a-guard" },
  { label: "How It Works", to: "/how-it-works" },
  { label: "News", to: "/news" },
  { label: "Contact", to: "/contact" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-all duration-300",
        scrolled
          ? "border-border bg-background/95 shadow-[var(--shadow-header)] backdrop-blur"
          : "border-transparent bg-background",
      )}
    >
      <div className="container-w flex h-16 items-center gap-3 sm:h-[72px] sm:gap-4">
        <Logo compact className="shrink-0" />

        <nav
          className="hidden flex-1 items-center justify-center gap-0.5 xl:flex"
          aria-label="Main"
        >
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="group relative whitespace-nowrap rounded-md px-2.5 py-2 text-[0.8125rem] font-medium text-muted-foreground transition-colors hover:text-primary data-[status=active]:text-primary"
            >
              {item.label}
              <span className="absolute inset-x-2.5 bottom-1 h-0.5 origin-left scale-x-0 rounded-full bg-primary transition-transform duration-200 group-hover:scale-x-100 group-data-[status=active]:scale-x-100" />
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 xl:ml-0">
          <div className="hidden items-center gap-2 lg:flex">
            <Button variant="ghost" size="sm" className="h-9" asChild>
              <Link to="/guard-portal">
                <ShieldCheck aria-hidden="true" />
                Guard Portal
              </Link>
            </Button>
            <Button variant="outline" size="sm" className="h-9" asChild>
              <Link to="/login">
                <LogIn aria-hidden="true" />
                Client Login
              </Link>
            </Button>
            <Button size="sm" className="h-9" asChild>
              <Link to="/book">
                <CalendarCheck aria-hidden="true" />
                Book Security
              </Link>
            </Button>
          </div>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="h-10 w-10 shrink-0 xl:hidden"
                aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              >
                {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex w-[88vw] max-w-sm flex-col p-0">
              <SheetHeader className="border-b px-5 py-4 text-left">
                <SheetTitle className="sr-only">Navigation</SheetTitle>
                <Logo compact />
              </SheetHeader>
              <div className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4">
                {nav.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    activeOptions={{ exact: item.to === "/" }}
                    className="rounded-lg px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-primary-soft data-[status=active]:bg-primary-soft data-[status=active]:text-primary"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <div className="flex flex-col gap-2 border-t px-5 py-5">
                <Button asChild>
                  <Link to="/book">Book Security</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/login">Client Login</Link>
                </Button>
                <Button variant="dark" asChild>
                  <Link to="/guard-portal">Guard Portal</Link>
                </Button>
                <Button variant="ghost" asChild>
                  <Link to="/guard-register">Become a Guard</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
