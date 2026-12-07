const fmtShort = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "America/Sao_Paulo",
});

const fmtLong = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "long",
  year: "numeric",
  timeZone: "America/Sao_Paulo",
});

/** "24 de ago. de 2026" vira "24 ago 2026": mais curto para listas. */
export function fmtDateShort(d: Date): string {
  return fmtShort
    .format(d)
    .replace(/ de /g, " ")
    .replace(".", "");
}

export function fmtDateLong(d: Date): string {
  return fmtLong.format(d);
}
