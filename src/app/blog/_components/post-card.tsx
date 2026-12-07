import Link from "next/link";

import { fmtDateShort } from "@/app/_components/portfolio/format";
import { postDate, type BlogListItem } from "@/server/blog";

import { CapaImg } from "./capa-img";

/**
 * Card de post no padrão do blog da Allpines: capa 16:9 (ou gradiente na cor
 * da primeira tag), tag, título, resumo, data e tempo de leitura. `destaque`
 * deixa o card largo, com a capa à esquerda.
 */
export function PostCard({
  post,
  destaque = false,
  prioridade = false,
  reveal = false,
}: {
  post: BlogListItem;
  destaque?: boolean;
  prioridade?: boolean;
  /** Entra com fade ao rolar. Só na home: o efeito roda uma vez na montagem,
   * e no /blog o filtro por tag troca os cards sem remontar a página. */
  reveal?: boolean;
}) {
  const date = postDate(post);
  const tag = post.tags[0];

  return (
    <article className={destaque ? "pf-post pf-post-destaque" : "pf-post"} data-reveal={reveal || undefined}>
      <div
        className="pf-post-capa"
        style={{
          background: `radial-gradient(circle at 30% 20%, rgba(181,123,255,.18), transparent 60%), linear-gradient(135deg, ${tag?.color ?? "#31105C"}, #151418)`,
        }}
      >
        {/* Fica atrás da capa e aparece quando não há imagem ou ela falha. */}
        <span className="pf-post-ghost" aria-hidden>
          {post.title.split(" ").slice(0, 2).join(" ")}
        </span>
        {post.imageUrl && <CapaImg src={post.imageUrl} prioridade={prioridade} />}
      </div>
      <div className="pf-post-corpo">
        {tag && <span className="pf-kicker">{tag.name}</span>}
        <h3 className="pf-post-titulo">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>
        {post.excerpt && <p className="pf-post-resumo">{post.excerpt}</p>}
        <p className="pf-post-meta">
          <time dateTime={date.toISOString()}>{fmtDateShort(date)}</time> · {post.readMinutes} min de leitura
        </p>
      </div>
    </article>
  );
}
