import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { LogoMark } from "@/components/brand/Logo";

const columns = [
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "News", to: "/news" },
      { label: "Contact", to: "/contact" },
      { label: "How It Works", to: "/how-it-works" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Residential", to: "/services/residential-security" },
      { label: "Corporate", to: "/services/corporate-security" },
      { label: "Events", to: "/services/event-security" },
      { label: "Personal Protection", to: "/services/personal-protection" },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "Find a Guard", to: "/find-a-guard" },
      { label: "Book Security", to: "/book" },
      { label: "Client Portal", to: "/dashboard" },
      { label: "Guard Portal", to: "/guard-portal" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "FAQ", to: "/faq" },
      { label: "Help Center", to: "/contact" },
      { label: "Privacy Policy", to: "/privacy" },
      { label: "Terms & Conditions", to: "/terms" },
    ],
  },
] as const;

const socials = [
  { Icon: Facebook, label: "Facebook" },
  { Icon: Twitter, label: "X" },
  { Icon: Instagram, label: "Instagram" },
  { Icon: Linkedin, label: "LinkedIn" },
];

export function Footer() {
  return (
    <footer className="bg-ink text-background">
      <div className="container-w py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2.6fr]">
          <div>
            <div className="flex items-center gap-3">
              <LogoMark className="h-14 w-14" />
              <span className="font-display text-xl font-extrabold tracking-tight">
                WATCHMAN<span className="text-gold">247</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-background/60">
              Your 21st Century Smart Security Guard. Verified security professionals for homes,
              businesses, events and organisations.
            </p>
            <div className="mt-6 flex gap-2">
              {socials.map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-background/15 text-background/70 transition-colors hover:border-gold hover:text-gold"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-sm font-bold uppercase tracking-wider text-background">{col.title}</h3>
                <span className="gold-rule mt-3" />
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        to={l.to}
                        className="text-sm text-background/60 transition-colors hover:text-background"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-background/10">
        <div className="container-w flex flex-col items-center justify-between gap-3 py-6 text-xs text-background/50 sm:flex-row">
          <p>© 2026 Watchman247. All Rights Reserved.</p>
          <p>Verified guards · Secure booking · 24/7 support</p>
        </div>
      </div>
    </footer>
  );
}
