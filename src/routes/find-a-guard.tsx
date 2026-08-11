import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { GuardCard } from "@/components/guards/GuardCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { guards, regions } from "@/data/mock";

export const Route = createFileRoute("/find-a-guard")({
  head: () => ({
    meta: [
      { title: "Find a Security Guard — Watchman247" },
      { name: "description", content: "Search and filter verified Watchman247 security professionals by location, grade, rating, experience and availability." },
      { property: "og:title", content: "Find Your Security Professional — Watchman247" },
      { property: "og:description", content: "Browse verified, graded and rated security guards." },
    ],
  }),
  component: FindGuard,
});

const PAGE_SIZE = 6;

function FindGuard() {
  const [q, setQ] = useState("");
  const [location, setLocation] = useState("all");
  const [grade, setGrade] = useState("all");
  const [rating, setRating] = useState("all");
  const [experience, setExperience] = useState("all");
  const [availability, setAvailability] = useState("all");
  const [cert, setCert] = useState("all");
  const [sort, setSort] = useState("recommended");
  const [page, setPage] = useState(1);

  const certs = useMemo(() => Array.from(new Set(guards.flatMap((g) => g.certifications))), []);

  const results = useMemo(() => {
    let list = guards.filter((g) => {
      const text = `${g.name} ${g.location} ${g.id}`.toLowerCase();
      if (q && !text.includes(q.toLowerCase())) return false;
      if (location !== "all" && !g.location.includes(location)) return false;
      if (grade !== "all" && g.grade !== grade) return false;
      if (rating !== "all" && g.rating < Number(rating)) return false;
      if (experience !== "all" && g.experience < Number(experience)) return false;
      if (availability !== "all" && g.availability !== availability) return false;
      if (cert !== "all" && !g.certifications.includes(cert)) return false;
      return true;
    });
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    if (sort === "experience") list = [...list].sort((a, b) => b.experience - a.experience);
    return list;
  }, [q, location, grade, rating, experience, availability, cert, sort]);

  const pages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const shown = results.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const clear = () => {
    setQ("");
    setLocation("all");
    setGrade("all");
    setRating("all");
    setExperience("all");
    setAvailability("all");
    setCert("all");
    setSort("recommended");
    setPage(1);
  };

  const filters = (
    <div className="space-y-5">
      <Field label="Location">
        <Select value={location} onValueChange={(v) => { setLocation(v); setPage(1); }}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All locations</SelectItem>
            {regions.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
          </SelectContent>
        </Select>
      </Field>
      <Field label="Guard grade">
        <Select value={grade} onValueChange={(v) => { setGrade(v); setPage(1); }}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All grades</SelectItem>
            <SelectItem value="A">Grade A · Senior</SelectItem>
            <SelectItem value="B">Grade B · Experienced</SelectItem>
            <SelectItem value="C">Grade C · Entry</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <Field label="Minimum rating">
        <Select value={rating} onValueChange={(v) => { setRating(v); setPage(1); }}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any rating</SelectItem>
            <SelectItem value="4.5">4.5 and above</SelectItem>
            <SelectItem value="4.7">4.7 and above</SelectItem>
            <SelectItem value="4.9">4.9 and above</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <Field label="Minimum experience">
        <Select value={experience} onValueChange={(v) => { setExperience(v); setPage(1); }}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any experience</SelectItem>
            <SelectItem value="3">3+ years</SelectItem>
            <SelectItem value="5">5+ years</SelectItem>
            <SelectItem value="8">8+ years</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <Field label="Availability">
        <Select value={availability} onValueChange={(v) => { setAvailability(v); setPage(1); }}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any status</SelectItem>
            <SelectItem value="Available">Available</SelectItem>
            <SelectItem value="On Assignment">On Assignment</SelectItem>
            <SelectItem value="Unavailable">Unavailable</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <Field label="Certification">
        <Select value={cert} onValueChange={(v) => { setCert(v); setPage(1); }}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any certification</SelectItem>
            {certs.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
          </SelectContent>
        </Select>
      </Field>
      <Button variant="outline" className="w-full" onClick={clear}>
        <X aria-hidden="true" /> Clear Filters
      </Button>
    </div>
  );

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Guard Directory"
        title="Find Your Security Professional"
        description="Every guard listed is identity-checked, trained and graded by Watchman247."
      >
        <div className="flex max-w-xl items-center gap-2 rounded-2xl border bg-card p-2 shadow-[var(--shadow-card)]">
          <Search className="ml-2 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <Label htmlFor="guard-search" className="sr-only">Search guards</Label>
          <Input
            id="guard-search"
            value={q}
            onChange={(e) => { setQ(e.target.value); setPage(1); }}
            placeholder="Search by name, location or Guard ID"
            className="border-0 shadow-none focus-visible:ring-0"
          />
        </div>
      </PageHero>

      <section className="py-12">
        <div className="container-w grid gap-8 lg:grid-cols-[260px_1fr]">
          <aside className="hidden rounded-2xl border bg-card p-5 shadow-[var(--shadow-card)] lg:block">
            <h2 className="font-display text-base font-bold text-ink">Filters</h2>
            <div className="mt-5">{filters}</div>
          </aside>

          <div>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">{results.length}</span> guards found
              </p>
              <div className="flex items-center gap-2">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="sm" className="lg:hidden">
                      <SlidersHorizontal aria-hidden="true" /> Filters
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto rounded-t-3xl">
                    <SheetHeader className="text-left">
                      <SheetTitle>Filter guards</SheetTitle>
                    </SheetHeader>
                    <div className="mt-4">{filters}</div>
                  </SheetContent>
                </Sheet>
                <Select value={sort} onValueChange={setSort}>
                  <SelectTrigger className="w-[190px]"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recommended">Recommended</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                    <SelectItem value="experience">Most Experienced</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {shown.length === 0 ? (
              <div className="rounded-2xl border border-dashed p-16 text-center">
                <p className="font-display text-lg font-bold text-ink">No guards match your filters</p>
                <p className="mt-2 text-sm text-muted-foreground">Try widening your search or clearing the filters.</p>
                <Button className="mt-6" variant="outline" onClick={clear}>Clear Filters</Button>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {shown.map((g) => <GuardCard key={`${g.id}-${g.name}`} guard={g} />)}
              </div>
            )}

            {pages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-2">
                <Button variant="outline" size="sm" disabled={current === 1} onClick={() => setPage(current - 1)}>
                  Previous
                </Button>
                {Array.from({ length: pages }).map((_, i) => (
                  <Button
                    key={i}
                    size="sm"
                    variant={current === i + 1 ? "default" : "outline"}
                    onClick={() => setPage(i + 1)}
                    aria-label={`Page ${i + 1}`}
                  >
                    {i + 1}
                  </Button>
                ))}
                <Button variant="outline" size="sm" disabled={current === pages} onClick={() => setPage(current + 1)}>
                  Next
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <Label className="mb-1.5 block text-xs font-semibold text-foreground">{label}</Label>
      {children}
    </div>
  );
}
