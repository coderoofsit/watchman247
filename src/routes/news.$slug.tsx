import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Facebook, Linkedin, Twitter } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { articles, type Article } from "@/data/mock";

export const Route = createFileRoute("/news/$slug")({
  loader: ({ params }) => {
    const article = articles.find((a) => a.slug === params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Article not found — Watchman247" }, { name: "robots", content: "noindex" }] };
    const a = loaderData.article;
    return {
      meta: [
        { title: `${a.title} — Watchman247` },
        { name: "description", content: a.excerpt },
        { property: "og:title", content: a.title },
        { property: "og:description", content: a.excerpt },
      ],
    };
  },
  component: ArticlePage,
});

function ArticlePage() {
  const { article } = Route.useLoaderData() as { article: Article };
  const related = articles.filter((a) => a.slug !== article.slug);

  return (
    <SiteLayout>
      <article className="container-w py-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">{article.category}</p>
        <h1 className="mt-3 max-w-3xl text-3xl font-bold text-ink sm:text-4xl">{article.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{article.date}</p>
        <img src={article.image} alt={article.title} loading="lazy" width={1200} height={700} className="mt-8 h-[360px] w-full rounded-3xl border object-cover" />
        <div className="mt-8 max-w-3xl space-y-5">
          {article.body.map((p) => (
            <p key={p} className="text-base leading-relaxed text-muted-foreground">{p}</p>
          ))}
        </div>
        <div className="mt-8 flex items-center gap-2 border-t pt-6">
          <span className="text-sm font-semibold text-ink">Share:</span>
          {[Facebook, Twitter, Linkedin].map((Icon, i) => (
            <a key={i} href="#" aria-label="Share article" className="flex h-9 w-9 items-center justify-center rounded-lg border text-muted-foreground hover:border-primary hover:text-primary">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </a>
          ))}
        </div>
      </article>

      <section className="border-t bg-secondary py-14">
        <div className="container-w">
          <h2 className="font-display text-xl font-bold text-ink">Related articles</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {related.map((a) => (
              <Link key={a.slug} to="/news/$slug" params={{ slug: a.slug }} className="lift flex gap-4 rounded-2xl border bg-card p-4">
                <img src={a.image} alt="" loading="lazy" className="h-20 w-28 rounded-lg object-cover" />
                <span>
                  <span className="block text-xs text-primary">{a.category}</span>
                  <span className="mt-1 block text-sm font-bold text-ink">{a.title}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
