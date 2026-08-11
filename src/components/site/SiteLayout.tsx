import type { ReactNode } from "react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b bg-[linear-gradient(180deg,var(--primary-soft),var(--background))]">
      <div className="container-w py-14 sm:py-20">
        {eyebrow && (
          <div className="mb-4 flex items-center gap-3">
            <span className="gold-rule" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">{eyebrow}</span>
          </div>
        )}
        <h1 className="max-w-3xl text-4xl font-bold text-ink sm:text-5xl">{title}</h1>
        {description && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {description}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
