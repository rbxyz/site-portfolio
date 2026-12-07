"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Capa de post. Várias capas são links externos que podem sair do ar; quando
 * a imagem falha, ela some e fica o gradiente do card. A checagem no efeito
 * cobre o erro que acontece antes da hidratação, quando o onError não roda.
 */
export function CapaImg({ src, prioridade }: { src: string; prioridade?: boolean }) {
  const ref = useRef<HTMLImageElement>(null);
  const [falhou, setFalhou] = useState(false);

  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth === 0) setFalhou(true);
  }, []);

  if (falhou) return null;
  return (
    // Capas vêm de vários domínios externos; next/image exigiria liberar cada um.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={src}
      alt=""
      loading={prioridade ? "eager" : "lazy"}
      fetchPriority={prioridade ? "high" : undefined}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFalhou(true)}
    />
  );
}
