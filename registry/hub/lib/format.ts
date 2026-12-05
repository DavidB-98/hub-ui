// Formatação pt-BR usada em todo o app.

const FUSO = "America/Sao_Paulo";

const brl = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

/** 1234.5 → "R$ 1.234,50". Aceita string porque o Postgres devolve numeric como texto. */
export function formatBRL(valor: number | string | null | undefined): string {
  if (valor === null || valor === undefined || valor === "") return "—";
  const n = typeof valor === "string" ? Number(valor) : valor;
  return Number.isFinite(n) ? brl.format(n) : "—";
}

/** "1.234,56" ou "R$ 1.234,56" → 1234.56. Devolve null se não for um número válido. */
export function parseBRL(texto: string): number | null {
  const limpo = texto.replace(/[^\d,.-]/g, "").replace(/\./g, "").replace(",", ".");
  if (limpo === "" || limpo === "-") return null;
  const n = Number(limpo);
  return Number.isFinite(n) ? n : null;
}

/**
 * "2026-05-27" → "27/05/2026". Datas `date` do Postgres não têm fuso,
 * então não passam por `new Date()` (que deslocaria um dia em UTC-3).
 */
export function formatData(iso: string | null | undefined): string {
  if (!iso) return "sem data";
  const [ano, mes, dia] = iso.slice(0, 10).split("-");
  if (!ano || !mes || !dia) return "sem data";
  return `${dia}/${mes}/${ano}`;
}

/** "2026-05" ou "2026-05-27" → "mai/2026". */
export function formatMes(iso: string): string {
  const [ano, mes] = iso.split("-").map(Number);
  const nome = new Intl.DateTimeFormat("pt-BR", { month: "short", timeZone: "UTC" })
    .format(new Date(Date.UTC(ano, mes - 1, 1)))
    .replace(".", "");
  return `${nome}/${ano}`;
}

/** Data de hoje em Petrópolis no formato "aaaa-mm-dd", mesmo rodando em servidor UTC. */
export function hojeISO(): string {
  // en-CA formata como aaaa-mm-dd.
  return new Intl.DateTimeFormat("en-CA", { timeZone: FUSO }).format(new Date());
}
