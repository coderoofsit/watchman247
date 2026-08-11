import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { articles } from "@/data/mock";

export const Route = createFileRoute("/news/")({
  head: () => ({
    meta: [
      { title: "News & Announcements — Watchman247" },
      { name: "description", content: "Company news, platform updates and partnership announcements from Watchman247." },
      { property: "og:title", content: "Watchman247 News & Announcements" },
      { property: "og:description", content: "Training, technology and partnership updates from Watchman247." },
    ],
  }),
  component: NewsPage,
});

function NewsPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const cats = ["All", ...Array.from(new Set(articles.map((a) => a.category)))];
  const list = articles.filter(
    (a) => (cat === "All" || a.category === cat) && a.title.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <SiteLayout>
      <PageHero eyebrow="Newsroom" title="Latest News & Announcements" description="Updates from the Watchman247 platform, academy and partnerships.">
        <div className="flex max-w-md items-center gap-2 rounded-2xl border bg-card p-2">
          <Search className="ml-2 h-4 w-4 text-muted-foreground" aria-hidden="true" />
          <Label htmlFor="news-search" className="sr-only">Search news</Label>
          <Input id="news-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles" className="border-0 shadow-none focus-visible:ring-0" />
        </div>
      </PageHero>

      <section className="container-w py-12">
        <div className="flex flex-wrap gap-2">
          {cats.map((c) => (
            <Button key={c} size="sm" variant={cat === c ? "default" : "outline"} onClick={() => setCat(c)}>
              {c}
            </Button>
          ))}
        </div>

        {list.length === 0 ? (
          <p className="mt-12 rounded-2xl border border-dashed p-16 text-center text-sm text-muted-foreground">
            No articles match your search.
          </p>
        ) : (
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {list.map((a) => (
              <Link key={a.slug} to="/news/$slug" params={{ slug: a.slug }} className="lift overflow-hidden rounded-2xl border bg-card shadow-[var(--shadow-card)]">
                <img src={a.image} alt={a.title} loading="lazy" width={1200} height={700} className="h-48 w-full object-cover" />
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs">
                    <span className="rounded-full bg-primary-soft px-2.5 py-1 font-semibold text-primary">{a.category}</span>
                    <span className="text-muted-foreground">{a.date}</span>
                  </div>
                  <h2 className="mt-3 font-display text-base font-bold text-ink">{a.title}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{a.excerpt}</p>
                  <span className="mt-4 block text-sm font-semibold text-primary">Read More →</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </SiteLayout>
  );
}
