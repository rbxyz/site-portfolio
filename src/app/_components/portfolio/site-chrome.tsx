import Link from "next/link";

import { PERFIL } from "./content";

const NAV = [
  { href: "/#trabalho", label: "Trabalho", key: "trabalho" },
  { href: "/#projetos", label: "Projetos", key: "projetos", hideSm: true },
  { href: "/blog", label: "Blog", key: "blog" },
  { href: "/#contato", label: "Contato", key: "contato" },
] as const;

/** Cabeçalho fixo da home e do blog. `current` marca o item da página aberta. */
export function SiteHeader({ current }: { current?: "blog" }) {
  return (
    <header className="pf-header">
      <div className="pf-wrap pf-header-inner">
        <Link href="/" className="pf-brand">
          {PERFIL.nome}
          <span>.</span>
        </Link>
        <nav className="pf-nav" aria-label="Principal">
          {NAV.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className={"hideSm" in item ? "pf-hide-sm" : undefined}
              aria-current={current === item.key ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="pf-wrap">
      <div className="pf-footer">
        <span>
          © {new Date().getFullYear()} {PERFIL.nome} · {PERFIL.local} ·{" "}
          <Link href="/login">Login</Link>
        </span>
        <span>Dev · Café · Automação &amp; IA</span>
      </div>
    </footer>
  );
}
