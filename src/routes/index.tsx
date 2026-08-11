import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarCheck,
  ClipboardCheck,
  CreditCard,
  Clock,
  GraduationCap,
  HardHat,
  Home,
  ShieldCheck,
  ShoppingBag,
  Star,
  Ticket,
  UserCheck,
  Users,
} from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SectionHeading } from "@/components/common/SectionHeading";
import { GuardCard } from "@/components/guards/GuardCard";
import { StarRating } from "@/components/common/StarRating";
import { Button } from "@/components/ui/button";
import { LogoMark } from "@/components/brand/Logo";
import { guards, services, stats, testimonials, articles, sectorImages } from "@/data/mock";
import heroImage from "@/assets/hero-guard.jpg";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Watchman247 — Book Verified Security Guards Online" },
      {
        name: "description",
        content:
          "Watchman247 connects homes, businesses, events and organisations with trained, verified security professionals. Book security in minutes.",
      },
      { property: "og:title", content: "Watchman247 — Book Verified Security Guards Online" },
      {
        property: "og:description",
        content: "Your 21st Century Smart Security Guard. Verified guards, transparent profiles, secure booking.",
      },
    ],
  }),
  component: HomePage,
});

const serviceIcons: Record<string, typeof Home> = {
  Home,
  Building2,
  Ticket,
  ShoppingBag,
  UserCheck,
  HardHat,
};

const trustPoints = [
  { icon: BadgeCheck, label: "Verified Guards" },
  { icon: GraduationCap, label: "Professional Training" },
  { icon: ShieldCheck, label: "Secure Booking" },
  { icon: Clock, label: "24/7 Support" },
];

const whyPoints = [
  { icon: BadgeCheck, title: "Verified Professionals", text: "Identity, police clearance and references checked before activation." },
  { icon: GraduationCap, title: "Trained & Certified Guards", text: "Academy training with graded assessment and yearly review." },
  { icon: Users, title: "Transparent Guard Profiles", text: "See experience, certifications and real client ratings before booking." },
  { icon: CalendarCheck, title: "Flexible Booking", text: "Book a single shift or a permanent rotation, adjust any time." },
  { icon: CreditCard, title: "Secure Payments", text: "Mobile money, card and bank transfer with receipts in your portal." },
  { icon: Star, title: "Ratings & Performance", text: "Every assignment is rated, and grades reflect real performance." },
  { icon: Clock, title: "24/7 Platform Access", text: "Manage bookings, reports and escalations at any hour." },
];

const steps = [
  { n: "01", title: "Choose Your Security Need", text: "Tell us whether you need residential, corporate, event or personal cover." },
  { n: "02", title: "Browse Verified Guards", text: "Filter by grade, rating, experience, certification and location." },
  { n: "03", title: "Book Your Guard", text: "Confirm date, time and duration, then pay securely in the platform." },
  { n: "04", title: "Stay Protected", text: "Track shifts, read duty reports and rate your guard after the job." },
];

const sectors = [
  { title: "Homes", text: "Residential estates, apartments and private homes.", image: sectorImages.home, to: "/services/residential-security" },
  { title: "Businesses", text: "Offices, banks, retail and industrial premises.", image: sectorImages.business, to: "/services/corporate-security" },
  { title: "Events", text: "Conferences, weddings, concerts and launches.", image: sectorImages.events, to: "/services/event-security" },
  { title: "Organisations", text: "Schools, hospitals, NGOs and public institutions.", image: sectorImages.org, to: "/services/corporate-security" },
] as const;

function HomePage() {
  const [slide, setSlide] = useState(0);

  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative overflow-hidden border-b bg-[linear-gradient(180deg,var(--primary-soft),var(--background)_70%)]">
        <LogoMark className="pointer-events-none absolute -right-24 -top-24 hidden h-[420px] w-[420px] opacity-[0.05] lg:block" />
        <div className="container-w grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold-soft px-3 py-1.5 text-xs font-semibold text-gold-deep">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Your 21st Century Smart Security Guard
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-[1.08] text-ink sm:text-5xl lg:text-[3.4rem]">
              Professional Security.
              <span className="block text-primary">Available When You Need It.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Connect with trained and verified security professionals for your home, business, event
              or organisation.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button size="lg" asChild>
                <Link to="/book">Book Security</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/find-a-guard">Find a Guard</Link>
              </Button>
              <Button size="lg" variant="ghost" asChild>
                <Link to="/guard-register">
                  Become a Guard <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>

            <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
              {trustPoints.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-soft text-gold-deep">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-foreground">{label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-3xl border shadow-[var(--shadow-lift)]">
              <img
                src={heroImage}
                alt="Watchman247 security professional on duty outside a corporate building"
                width={1200}
                height={1400}
                className="h-[420px] w-full object-cover object-top lg:h-[520px]"
              />
            </div>
            <div className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl border bg-card p-4 shadow-[var(--shadow-lift)] sm:left-6">
              <LogoMark className="h-11 w-11" />
              <div>
                <p className="text-sm font-bold text-ink">500+ verified guards</p>
                <StarRating value={4.8} showValue={false} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-b bg-ink py-10">
        <div className="container-w grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center lg:text-left">
              <p className="font-display text-3xl font-extrabold text-background sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-sm text-background/60">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20">
        <div className="container-w">
          <SectionHeading
            eyebrow="Our Services"
            title="Security Solutions Built Around You"
            description="Choose the cover that matches your risk, your premises and your schedule."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => {
              const Icon = serviceIcons[s.icon] ?? ShieldCheck;
              return (
                <Link
                  key={s.slug}
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="lift group flex flex-col rounded-2xl border bg-card p-6 shadow-[var(--shadow-card)]"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-ink">{s.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{s.short}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    Learn More
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="border-y bg-secondary py-20">
        <div className="container-w grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Why Watchman247"
              title="Security You Can Trust"
              description="Every guard on the platform is verified, trained and continuously assessed — so you always know exactly who is protecting your property."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <Link to="/find-a-guard">Find a Guard</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/about">About Watchman247</Link>
              </Button>
            </div>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {whyPoints.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-2xl border bg-card p-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="mt-3 text-sm font-bold text-ink">{title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20">
        <div className="container-w">
          <SectionHeading align="center" eyebrow="How It Works" title="Protected in Four Simple Steps" />
          <div className="relative mt-14 grid gap-8 lg:grid-cols-4">
            <span className="absolute left-0 right-0 top-6 hidden h-px bg-border lg:block" aria-hidden="true" />
            {steps.map((s) => (
              <div key={s.n} className="relative">
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-primary bg-background font-display text-sm font-extrabold text-primary">
                  {s.n}
                </span>
                <h3 className="mt-5 font-display text-base font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <Button size="lg" asChild>
              <Link to="/book">Get Started</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FEATURED GUARDS */}
      <section className="border-y bg-secondary py-20">
        <div className="container-w">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Our People"
              title="Meet Our Security Professionals"
              description="Verified, graded and rated by real clients."
            />
            <Button variant="outline" asChild>
              <Link to="/find-a-guard">View All Guards</Link>
            </Button>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {guards.slice(0, 4).map((g) => (
              <GuardCard key={g.id} guard={g} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTORS */}
      <section className="py-20">
        <div className="container-w">
          <SectionHeading eyebrow="Coverage" title="Security For Every Need" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {sectors.map((s) => (
              <Link
                key={s.title}
                to={s.to}
                className="lift group relative overflow-hidden rounded-2xl border"
              >
                <img
                  src={s.image}
                  alt={s.title}
                  loading="lazy"
                  width={800}
                  height={1000}
                  className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,oklch(0_0_0/0.82))]" aria-hidden="true" />
                <span className="absolute inset-x-0 bottom-0 p-5">
                  <span className="gold-rule mb-3" />
                  <span className="block font-display text-lg font-bold text-background">{s.title}</span>
                  <span className="mt-1 block text-xs text-background/70">{s.text}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="border-y bg-secondary py-20">
        <div className="container-w">
          <SectionHeading align="center" eyebrow="Testimonials" title="What Our Clients Say" />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <figure
                key={t.name}
                className={`rounded-2xl border bg-card p-6 shadow-[var(--shadow-card)] ${
                  i === slide ? "block" : "hidden lg:block"
                }`}
              >
                <StarRating value={t.rating} showValue={false} size={16} />
                <blockquote className="mt-4 text-sm leading-relaxed text-foreground">"{t.quote}"</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t pt-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-ink">{t.name}</span>
                    <span className="block text-xs text-muted-foreground">{t.type}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-8 flex items-center justify-center gap-3 lg:hidden">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSlide((s) => (s - 1 + testimonials.length) % testimonials.length)}
            >
              Previous
            </Button>
            <span className="text-xs text-muted-foreground">
              {slide + 1} / {testimonials.length}
            </span>
            <Button variant="outline" size="sm" onClick={() => setSlide((s) => (s + 1) % testimonials.length)}>
              Next
            </Button>
          </div>
        </div>
      </section>

      {/* RECRUITMENT */}
      <section className="relative overflow-hidden bg-ink py-20">
        <LogoMark className="pointer-events-none absolute -bottom-20 -left-16 h-80 w-80 opacity-10" />
        <div className="container-w relative grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <SectionHeading
              dark
              eyebrow="Careers"
              title="Build Your Career With Watchman247"
              description="Qualified security professionals can register online, complete physical verification, and progress through interview, medical, police clearance, training and certification to receive a Watchman247 guard grade."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <Link to="/guard-register">Become a Watchman247 Guard</Link>
              </Button>
              <Button size="lg" variant="gold" asChild>
                <Link to="/guard-register" hash="phases">
                  Learn About Registration
                </Link>
              </Button>
            </div>
          </div>
          <ul className="space-y-3">
            {["Online registration", "Physical verification", "Training & certification", "Grading & approval"].map(
              (item, i) => (
                <li key={item} className="flex items-center gap-4 rounded-2xl border border-background/10 bg-background/5 p-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold text-sm font-bold text-ink">
                    {i + 1}
                  </span>
                  <span className="text-sm font-medium text-background">{item}</span>
                  <ClipboardCheck className="ml-auto h-4 w-4 text-background/40" aria-hidden="true" />
                </li>
              ),
            )}
          </ul>
        </div>
      </section>

      {/* NEWS */}
      <section className="py-20">
        <div className="container-w">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Newsroom" title="Latest News & Announcements" />
            <Button variant="outline" asChild>
              <Link to="/news">All News</Link>
            </Button>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {articles.map((a) => (
              <Link
                key={a.slug}
                to="/news/$slug"
                params={{ slug: a.slug }}
                className="lift group overflow-hidden rounded-2xl border bg-card shadow-[var(--shadow-card)]"
              >
                <img src={a.image} alt={a.title} loading="lazy" width={1200} height={700} className="h-48 w-full object-cover" />
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs">
                    <span className="rounded-full bg-primary-soft px-2.5 py-1 font-semibold text-primary">{a.category}</span>
                    <span className="text-muted-foreground">{a.date}</span>
                  </div>
                  <h3 className="mt-3 font-display text-base font-bold leading-snug text-ink">{a.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    Read More
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="border-t bg-primary-soft py-20">
        <div className="container-w text-center">
          <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">Need Professional Security?</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Find trained and verified security professionals for your security needs.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button size="lg" asChild>
              <Link to="/book">Book Security</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/find-a-guard">Find a Guard</Link>
            </Button>
            <Button size="lg" variant="dark" asChild>
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
