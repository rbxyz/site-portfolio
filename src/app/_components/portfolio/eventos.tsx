"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, X } from "lucide-react";

import type { Evento, EventoImagem } from "./eventos-data";
import { Section } from "./section";

export function Eventos({ eventos }: { eventos: Evento[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  if (eventos.length === 0) return null;

  return (
    <Section
      id="eventos"
      n="05"
      kicker="Eventos"
      title={{ text: "Onde eu", accent: "marquei presença." }}
      note="Hackathons, feiras e encontros do ecossistema."
    >
      <ul className="pf-list" data-reveal>
        {eventos.map((ev) => (
          <EventoRow
            key={ev.id}
            evento={ev}
            open={openId === ev.id}
            onToggle={() => setOpenId(openId === ev.id ? null : ev.id)}
          />
        ))}
      </ul>
    </Section>
  );
}

function EventoRow({
  evento,
  open,
  onToggle,
}: {
  evento: Evento;
  open: boolean;
  onToggle: () => void;
}) {
  const bodyId = useId();
  const images = evento.images ?? [];
  const paragraphs = (evento.description ?? "").split(/\n\s*\n/).filter((p) => p.trim());
  const hasDetails = paragraphs.length > 0 || images.length > 0 || !!evento.link || !!evento.location;
  const [photo, setPhoto] = useState<number | null>(null);

  const title = [evento.name, evento.edition].filter(Boolean).join(" · ");
  const meta = (
    <span className="pf-meta" style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <span style={evento.highlight ? { color: "var(--accent)" } : undefined}>
        {evento.highlight ? "★ " : ""}
        {evento.role}
      </span>
      {evento.year && <span className="pf-mono">{evento.year}</span>}
      {hasDetails && (
        <ChevronDown
          size={15}
          aria-hidden
          style={{ transition: "transform .2s", transform: open ? "rotate(180deg)" : "none" }}
        />
      )}
    </span>
  );

  if (!hasDetails) {
    return (
      <li>
        <div className="pf-row">
          <span className="pf-row-title">{title}</span>
          {meta}
        </div>
      </li>
    );
  }

  return (
    <li>
      <button
        type="button"
        className="pf-row"
        aria-expanded={open}
        aria-controls={bodyId}
        onClick={onToggle}
      >
        <span className="pf-row-title">{title}</span>
        {meta}
      </button>

      <div id={bodyId} hidden={!open} className="pf-evento-body">
        {evento.location && <div className="pf-meta">{evento.location}</div>}
        {paragraphs.map((p, i) => (
          <p key={i} className="pf-p" style={{ marginTop: 10, whiteSpace: "pre-line" }}>
            {p}
          </p>
        ))}
        {evento.link && (
          <a
            href={evento.link}
            target="_blank"
            rel="noopener noreferrer"
            className="pf-link"
            style={{ display: "inline-flex", alignItems: "center", gap: 4, marginTop: 14 }}
          >
            Site do evento <ArrowUpRight size={14} aria-hidden />
          </a>
        )}
        {images.length > 0 && (
          <div className="pf-thumbs">
            {images.map((img, i) => (
              <button
                key={img.id}
                type="button"
                className="pf-thumb"
                onClick={() => setPhoto(i)}
                aria-label={`Abrir foto ${i + 1} de ${images.length}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.url} alt="" loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        )}
      </div>

      {photo !== null && (
        <Lightbox
          images={images}
          index={photo}
          title={evento.name}
          onChange={setPhoto}
          onClose={() => setPhoto(null)}
        />
      )}
    </li>
  );
}

const lightboxButton: React.CSSProperties = {
  width: 44,
  height: 44,
  display: "grid",
  placeItems: "center",
  borderRadius: "50%",
  border: "1px solid rgba(255,255,255,.2)",
  background: "rgba(0,0,0,.55)",
  color: "#ededed",
  cursor: "pointer",
};

/** Visualizador de fotos em tela cheia, no <body> para escapar do layout. */
function Lightbox({
  images,
  index,
  title,
  onChange,
  onClose,
}: {
  images: EventoImagem[];
  index: number;
  title: string;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const count = images.length;
  const image = images[index]!;
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onChange((index + 1) % count);
      else if (e.key === "ArrowLeft") onChange((index - 1 + count) % count);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [index, count, onChange, onClose]);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Fotos de ${title}`}
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        background: "rgba(0,0,0,.92)",
        display: "grid",
        placeItems: "center",
        padding: "64px 16px",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        key={image.id}
        src={image.url}
        alt={`${title}, foto ${index + 1}`}
        width={image.width}
        height={image.height}
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: "calc(100vw - 32px)",
          maxHeight: "calc(100dvh - 128px)",
          width: "auto",
          height: "auto",
          objectFit: "contain",
          borderRadius: 6,
        }}
      />

      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Fechar fotos"
        style={{ ...lightboxButton, position: "absolute", top: 12, right: 12 }}
      >
        <X size={20} />
      </button>

      {count > 1 && (
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            position: "absolute",
            bottom: 10,
            left: 0,
            right: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 18,
            fontSize: 13,
            color: "#ededed",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          <button
            type="button"
            onClick={() => onChange((index - 1 + count) % count)}
            aria-label="Foto anterior"
            style={lightboxButton}
          >
            <ChevronLeft size={20} />
          </button>
          <span>
            {index + 1} / {count}
          </span>
          <button
            type="button"
            onClick={() => onChange((index + 1) % count)}
            aria-label="Próxima foto"
            style={lightboxButton}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </div>,
    document.body,
  );
}
