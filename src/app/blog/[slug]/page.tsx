import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { fmtDateLong } from "@/app/_components/portfolio/format";
import { SiteFooter, SiteHeader } from "@/app/_components/portfolio/site-chrome";
import { getPostBySlug, postDate } from "@/server/blog";
import { Markdown } from "@/app/blog/_components/markdown";
import { ViewTracker } from "@/app/blog/_components/view-tracker";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post não encontrado · Blog" };
  const description = post.content
    .replace(/[#*`_>~[\]()!-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 160);
  return {
    title: `${post.title} · Blog · Ruan Bueno`,
    description,
    openGraph: {
      title: post.title,
      description,
      // Capa enviada pelo painel vira caminho relativo; sem metadataBase, fica fora do OG.
      images: post.imageUrl?.startsWith("http") ? [post.imageUrl] : undefined,
      type: "article",
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const readMins = Math.max(1, Math.round(post.content.split(/\s+/).length / 200));
  const date = postDate(post);

  return (
    <div className="pf">
      <ViewTracker postId={post.id} />
      <SiteHeader current="blog" />
      <article className="pf-wrap" style={{ maxWidth: "calc(760px + 8vw)", paddingTop: 56, paddingBottom: 96 }}>
        <Link href="/blog" className="pf-link">
          ← Todos os posts
        </Link>

        <h1 className="pf-h1" style={{ marginTop: 32, fontSize: "clamp(28px,4.4vw,40px)" }}>
          {post.title}
        </h1>

        <div
          className="pf-meta"
          style={{ display: "flex", flexWrap: "wrap", gap: "4px 8px", marginTop: 18 }}
        >
          {post.authorName && <span>{post.authorName} ·</span>}
          <time dateTime={date.toISOString()}>{fmtDateLong(date)}</time>
          <span>· {readMins} min de leitura</span>
        </div>

        {post.tags.length > 0 && (
          <nav className="pf-tags" aria-label="Tags do post" style={{ marginTop: 18 }}>
            {post.tags.map((t) => (
              <Link key={t.slug} href={`/blog?tag=${t.slug}`}>
                {t.name}
              </Link>
            ))}
          </nav>
        )}

        {post.imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.imageUrl}
            alt=""
            style={{
              width: "100%",
              borderRadius: 10,
              marginTop: 36,
              border: "1px solid var(--line)",
            }}
          />
        )}

        <div style={{ marginTop: 40 }}>
          <Markdown>{post.content}</Markdown>
        </div>
      </article>
      <SiteFooter />
    </div>
  );
}
