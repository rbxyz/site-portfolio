import Link from "next/link";

import { PostCard } from "@/app/blog/_components/post-card";
import type { BlogListItem } from "@/server/blog";
import { CONTATO, OUTROS_PROJETOS, PERFIL, PROJETOS, STACK, TRABALHO, type Projeto } from "./content";
import { Section } from "./section";

const delay = (s: number) => ({ transitionDelay: `${s}s` });

export function Trabalho() {
  return (
    <Section
      id="trabalho"
      n="01"
      kicker="Trabalho atual"
      title={{ text: "Software que a operação usa", accent: "todo dia." }}
      note={
        <>
          {TRABALHO.empresa} · {TRABALHO.papel}
          <br />
          {TRABALHO.periodo}
        </>
      }
    >
      <div className="pf-intro-grid">
        <p className="pf-p pf-p-lg" data-reveal>
          {TRABALHO.resumo}
        </p>
        <div className="pf-stats" data-reveal style={delay(0.1)}>
          {TRABALHO.numeros.map((n, i) => (
            <div key={n.valor + n.rotulo[0]}>
              <div className="pf-stat-num" style={i === 0 ? { color: "var(--accent)" } : undefined}>
                {n.valor}
              </div>
              <div className="pf-stat-label">
                {n.rotulo[0]}
                <br />
                {n.rotulo[1]}
              </div>
            </div>
          ))}
        </div>
      </div>

      <ul className="pf-cards">
        {TRABALHO.sistemas.map((s, i) => (
          <li key={s.nome} className="pf-card" data-reveal style={delay((i % 3) * 0.08)}>
            <div className="pf-card-top">
              <span className="pf-card-n">{String(i + 1).padStart(2, "0")}</span>
              <span className="pf-tag">{s.area}</span>
            </div>
            <h3 className="pf-card-title">{s.nome}</h3>
            <p className="pf-p">{s.texto}</p>
          </li>
        ))}
        <li className="pf-card pf-card-more" data-reveal style={delay(0.16)}>
          <div className="pf-card-top">
            <span className="pf-card-n">+05</span>
          </div>
          <h3 className="pf-card-title">E mais</h3>
          <p className="pf-p">{TRABALHO.outros}</p>
        </li>
      </ul>

      <div className="pf-note" data-reveal>
        <div className="pf-kicker" style={{ marginBottom: 12 }}>
          Como eu trabalho
        </div>
        <p className="pf-p">{TRABALHO.processo}</p>
      </div>
    </Section>
  );
}

export function Projetos() {
  return (
    <Section
      id="projetos"
      n="02"
      kicker="Projetos próprios"
      title={{ text: "Negócios que viraram", accent: "software." }}
      note="Produtos que construí por conta própria, do zero ao deploy."
    >
      <div>
        {PROJETOS.map((p, i) => (
          <ProjetoRow key={p.nome} projeto={p} n={i + 1} imageLeft={i % 2 === 1} last={i === PROJETOS.length - 1} />
        ))}
      </div>

      <div className="pf-kicker" data-reveal style={{ margin: "72px 0 24px" }}>
        Outros projetos
      </div>
      <ul className="pf-cards pf-cards-2">
        {OUTROS_PROJETOS.map((p, i) => (
          <li key={p.nome} className="pf-card" data-reveal style={delay((i % 3) * 0.08)}>
            <div className="pf-card-top">
              <span className="pf-card-n">{String(PROJETOS.length + i + 1).padStart(2, "0")}</span>
              <span className="pf-tag">
                {p.ano}
                {p.status ? ` · ${p.status}` : ""}
              </span>
            </div>
            <h3 className="pf-card-title">{p.nome}</h3>
            <p className="pf-p">{p.texto}</p>
            <p className="pf-card-stack">{p.stack}</p>
            {p.href && (
              <ProjetoLink href={p.href} className="pf-link pf-card-link">
                {p.cta ?? "Visitar projeto →"}
              </ProjetoLink>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}

function ProjetoRow({
  projeto: p,
  n,
  imageLeft,
  last,
}: {
  projeto: Projeto;
  n: number;
  imageLeft: boolean;
  last: boolean;
}) {
  const text = (
    <div style={{ order: imageLeft ? 2 : 1 }}>
      <div className="pf-proj-meta">
        <span style={{ color: "var(--accent)" }}>{String(n).padStart(2, "0")}</span>
        <span className="pf-dot" />
        <span>
          {p.ano}
          {p.status ? ` · ${p.status}` : ""}
        </span>
      </div>
      <h3 className="pf-proj-title">{p.nome}</h3>
      <p className="pf-p">{p.texto}</p>
      <div className="pf-tagline">
        {p.stack.split(" · ").map((t) => (
          <span key={t} className="pf-tag">
            {t}
          </span>
        ))}
      </div>
      <div className="pf-proj-cta">{p.href ? (p.cta ?? "Visitar projeto →") : "Sem link público"}</div>
    </div>
  );

  const preview = (
    <div className="pf-proj-preview" style={{ order: imageLeft ? 1 : 2 }}>
      <div className="pf-proj-img">
        {p.imagem ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={p.imagem.src}
            alt={p.imagem.logo ? "" : `Tela do ${p.nome}`}
            loading="lazy"
            decoding="async"
            className={p.imagem.logo ? "pf-proj-logo" : undefined}
          />
        ) : (
          <span className="pf-proj-ghost">{p.nome}</span>
        )}
      </div>
    </div>
  );

  const className = `pf-proj${p.href ? " pf-proj-link" : ""}${last ? " pf-proj-last" : ""}`;
  const style = { gridTemplateColumns: imageLeft ? "1.15fr 1fr" : "1fr 1.15fr" };

  return p.href ? (
    <ProjetoLink href={p.href} className={className} style={style} data-reveal>
      {text}
      {preview}
    </ProjetoLink>
  ) : (
    <div className={className} style={style} data-reveal>
      {text}
      {preview}
    </div>
  );
}

/** Link interno (ex.: post do blog) abre na mesma aba; externo, em outra. */
function ProjetoLink({
  href,
  children,
  ...rest
}: { href: string; children: React.ReactNode; className?: string; style?: React.CSSProperties; "data-reveal"?: boolean }) {
  return href.startsWith("/") ? (
    <Link href={href} {...rest}>
      {children}
    </Link>
  ) : (
    <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  );
}

export function Stack() {
  return (
    <Section
      id="stack"
      n="03"
      kicker="Stack"
      title={{ text: "Ferramentas do", accent: "dia a dia." }}
    >
      <ul className="pf-list">
        {STACK.map((s, i) => (
          <li key={s.grupo} className="pf-stack" data-reveal style={delay(i * 0.06)}>
            <span className="pf-card-n">{String(i + 1).padStart(2, "0")}</span>
            <span className="pf-stack-name">{s.grupo}</span>
            <span className="pf-stack-items">{s.itens}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function BlogRecentes({ posts }: { posts: BlogListItem[] }) {
  const [destaque, ...outros] = posts;
  if (!destaque) return null;

  return (
    <Section
      id="blog"
      n="04"
      kicker="Do blog"
      title={{ text: "O que ando", accent: "escrevendo." }}
      note={
        <Link href="/blog" className="pf-link">
          Ver todos os posts →
        </Link>
      }
    >
      <div className="pf-posts">
        <PostCard post={destaque} destaque reveal />
        {outros.length > 0 && (
          <div className="pf-post-grid">
            {outros.map((p) => (
              <PostCard key={p.id} post={p} reveal />
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}

export function Contato() {
  return (
    <section id="contato" className="pf-cta" aria-labelledby="contato-titulo">
      <div className="pf-cta-glow" aria-hidden />
      <div className="pf-kicker" data-reveal>
        06 / Contato
      </div>
      <h2 id="contato-titulo" className="pf-cta-title" data-reveal style={delay(0.06)}>
        Tem um problema?
        <br />
        Vamos fazer virar <span className="pf-accent">software.</span>
      </h2>
      <a href={`mailto:${CONTATO.email}`} className="pf-cta-mail" data-reveal style={delay(0.1)}>
        {CONTATO.email}
      </a>
      <div className="pf-actions" data-reveal style={{ ...delay(0.14), justifyContent: "center", marginTop: 48 }}>
        <a href={CONTATO.whatsapp.href} target="_blank" rel="noopener noreferrer" className="pf-btn pf-btn-primary">
          WhatsApp ↗
        </a>
        <a href={CONTATO.linkedin} target="_blank" rel="noopener noreferrer" className="pf-btn">
          LinkedIn ↗
        </a>
        <a href={CONTATO.github} target="_blank" rel="noopener noreferrer" className="pf-btn">
          GitHub ↗
        </a>
      </div>
      <div className="pf-giant" aria-hidden>
        {PERFIL.nome}
      </div>
    </section>
  );
}
