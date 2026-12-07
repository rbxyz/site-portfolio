/**
 * Seção da home no estilo do hero: numeração em roxo, manchete grande com a
 * última parte em destaque e uma nota curta à direita. A manchete entra
 * palavra por palavra e o resto com fade ao rolar (use-portfolio-effects).
 */
export function Section({
  id,
  n,
  kicker,
  title,
  note,
  center,
  children,
}: {
  id?: string;
  n: string;
  kicker: string;
  /** `text` em branco e `accent` em roxo, nessa ordem. */
  title: { text: string; accent: string };
  note?: React.ReactNode;
  center?: boolean;
  children: React.ReactNode;
}) {
  const headingId = id ? `${id}-titulo` : undefined;
  const words = [
    ...title.text.split(/\s+/).filter(Boolean).map((w) => ({ w, accent: false })),
    ...title.accent.split(/\s+/).filter(Boolean).map((w) => ({ w, accent: true })),
  ];

  return (
    <section id={id} className="pf-block" aria-labelledby={headingId}>
      <div className={center ? "pf-block-head pf-block-head-center" : "pf-block-head"}>
        <div>
          <div className="pf-kicker" data-reveal>
            {n} / {kicker}
          </div>
          <h2 id={headingId} className="pf-headline">
            {words.map(({ w, accent }, i) => (
              <span key={i} data-word className={accent ? "pf-accent" : undefined}>
                {w}
                {i < words.length - 1 ? " " : ""}
              </span>
            ))}
          </h2>
        </div>
        {note && (
          <div className="pf-block-note" data-reveal style={{ transitionDelay: ".15s" }}>
            {note}
          </div>
        )}
      </div>
      {children}
    </section>
  );
}
