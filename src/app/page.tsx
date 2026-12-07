import { Eventos } from "@/app/_components/portfolio/eventos";
import { Hero } from "@/app/_components/portfolio/hero";
import {
  BlogRecentes,
  Contato,
  Projetos,
  Stack,
  Trabalho,
} from "@/app/_components/portfolio/sections";
import { SiteFooter } from "@/app/_components/portfolio/site-chrome";
import { PortfolioEffects } from "@/app/_components/portfolio/use-portfolio-effects";
import { listRecentPosts } from "@/server/blog";
import { getEventos } from "@/server/eventos";

// Re-fetch the latest blog posts at most every 10 minutes. Event changes made
// in the dashboard revalidate this page right away.
export const revalidate = 600;

export default async function Home() {
  const [posts, eventos] = await Promise.all([listRecentPosts(4), getEventos()]);

  return (
    <div className="pf">
      <PortfolioEffects />
      {/* Sem JS, o conteúdo que entra animado aparece direto. */}
      <noscript>
        <style>{`.pf [data-reveal], .pf [data-word] { opacity: 1 !important; transform: none !important; }`}</style>
      </noscript>
      {/* O hero tem o próprio menu, então a home não usa o SiteHeader. */}
      <Hero />
      <main className="pf-wrap">
        <Trabalho />
        <Projetos />
        <Stack />
        <BlogRecentes posts={posts} />
        <Eventos eventos={eventos} />
        <Contato />
      </main>
      <SiteFooter />
    </div>
  );
}
