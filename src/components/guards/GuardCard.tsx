import { Link } from "@tanstack/react-router";
import { BadgeCheck, Briefcase, MapPin } from "lucide-react";
import type { Guard } from "@/data/mock";
import { Button } from "@/components/ui/button";
import { StarRating } from "@/components/common/StarRating";
import { StatusBadge } from "@/components/common/StatusBadge";

export function GuardCard({ guard }: { guard: Guard }) {
  return (
    <article className="lift flex flex-col overflow-hidden rounded-2xl border bg-card shadow-[var(--shadow-card)]">
      <div className="relative">
        <img
          src={guard.photo}
          alt={`${guard.name}, Watchman247 security professional`}
          loading="lazy"
          width={800}
          height={800}
          className="h-52 w-full object-cover object-top"
        />
        <span className="absolute left-3 top-3">
          <StatusBadge status={guard.availability} className="bg-background/95 backdrop-blur" />
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-ink/85 px-2.5 py-1 text-[0.7rem] font-bold text-background">
          Grade {guard.grade}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="flex items-center gap-1.5 font-display text-lg font-bold text-ink">
              {guard.name}
              <BadgeCheck className="h-4 w-4 text-primary" aria-label="Verified guard" />
            </h3>
            <p className="mt-0.5 text-xs font-medium text-muted-foreground">Guard ID: {guard.id}</p>
          </div>
        </div>

        <div className="mt-3">
          <StarRating value={guard.rating} reviews={guard.reviews} />
        </div>

        <dl className="mt-4 space-y-1.5 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Briefcase className="h-4 w-4 text-primary" aria-hidden="true" />
            <dd>{guard.experience} years experience</dd>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
            <dd>{guard.location}</dd>
          </div>
        </dl>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {guard.certifications.slice(0, 2).map((c) => (
            <span
              key={c}
              className="rounded-full border border-gold/30 bg-gold-soft px-2.5 py-1 text-[0.7rem] font-medium text-gold-deep"
            >
              {c}
            </span>
          ))}
          {guard.certifications.length > 2 && (
            <span className="rounded-full border bg-muted px-2.5 py-1 text-[0.7rem] font-medium text-muted-foreground">
              +{guard.certifications.length - 2} more
            </span>
          )}
        </div>

        <div className="mt-5 flex gap-2 border-t pt-4">
          <Button variant="outline" size="sm" className="flex-1" asChild>
            <Link to="/guards/$guardId" params={{ guardId: guard.id }}>
              View Profile
            </Link>
          </Button>
          <Button size="sm" className="flex-1" asChild>
            <Link to="/book" search={{ guard: guard.id }}>
              Book Guard
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
