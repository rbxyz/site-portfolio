import Link from "next/link";
import type { Metadata } from "next";

import { SiteFooter, SiteHeader } from "@/app/_components/portfolio/site-chrome";
import { listPublishedPosts, listTags } from "@/server/blog";

import { PostCard } from "./_components/post-card";

export const metadata: Metadata = {
  title: "Blog · Ruan Bueno",
  description: "Textos sobre desenvolvimento, negócios, automação e IA.",
};

// Always reflect the latest published posts from the blog DB.
export const dynamic = "force-dynamic";

export default async function BlogIndex({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>;
}) {
  const { tag } = await searchParams;
  const [all, tags] = await Promise.all([listPublishedPosts(), listTags()]);

  const active = tags.some((t) => t.slug === tag) ? tag! : null;
  const posts = active ? all.filter((p) => p.tags.some((t) => t.slug === active)) : all;

  const [destaque, ...resto] = posts;

  return (
    <div className="pf">
      <SiteHeader current="blog" />
      <main className="pf-wrap">
        <div className="pf-intro" style={{ paddingBottom: 40 }}>
          <div className="pf-kicker" style={{ marginBottom: 22 }}>
            Notas &amp; ideias · {all.length} {all.length === 1 ? "post" : "posts"}
          </div>
          <h1 className="pf-display" style={{ fontSize: "clamp(64px,10vw,140px)", lineHeight: 0.84 }}>
            Blog<span style={{ color: "var(--accent)" }}>.</span>
          </h1>
          <p className="pf-lead">Textos sobre desenvolvimento, negócios, automação e IA.</p>
          {tags.length > 0 && (
            <nav className="pf-tags" aria-label="Filtrar por tag" style={{ marginTop: 32 }}>
              <Link href="/blog" aria-current={!active ? "page" : undefined}>
                Todos
              </Link>
              {tags.map((t) => (
                <Link
                  key={t.slug}
                  href={`/blog?tag=${t.slug}`}
                  aria-current={active === t.slug ? "page" : undefined}
                >
                  {t.name}
                </Link>
              ))}
            </nav>
          )}
        </div>

        {!destaque ? (
          <p className="pf-p" style={{ padding: "40px 0", borderTop: "1px solid var(--line)" }}>
            Nenhum post por aqui ainda.
          </p>
        ) : (
          <div className="pf-posts">
            <PostCard post={destaque} destaque prioridade />
            {resto.length > 0 && (
              <div className="pf-post-grid">
                {resto.map((p) => (
                  <PostCard key={p.id} post={p} />
                ))}
              </div>
            )}
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
