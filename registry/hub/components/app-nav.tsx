"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { MODULOS, NOME_APP, moduloDaRota } from "@/lib/modulos";
import { cn } from "@/lib/utils";

/** Rotas sem navegação (telas de autenticação). */
const SEM_NAV = ["/login"];

function ativa(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

const foco =
  "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** Lateral no desktop (md+), barra inferior no celular. */
export function AppNav() {
  const pathname = usePathname();
  if (SEM_NAV.some((r) => pathname.startsWith(r))) return null;

  const modulo = moduloDaRota(pathname);

  return (
    <>
      <aside className="hidden md:sticky md:top-0 md:flex md:h-dvh md:w-56 md:shrink-0 md:flex-col md:border-r md:bg-sidebar">
        <div className="px-5 py-4 text-lg font-bold tracking-tight" translate="no">
          {NOME_APP}
        </div>
        <nav aria-label="Principal" className="flex flex-col gap-4 overflow-y-auto px-3 pb-4">
          {MODULOS.map((m) => (
            <div key={m.id}>
              <h2 className="px-2 pb-1 text-xs font-medium text-muted-foreground">
                {m.nome}
              </h2>
              <ul className="flex flex-col gap-0.5">
                {m.telas.map((t) => {
                  const atual = ativa(pathname, t.href);
                  return (
                    <li key={t.href}>
                      <Link
                        href={t.href}
                        aria-current={atual ? "page" : undefined}
                        className={cn(
                          "flex min-h-10 items-center gap-2 rounded-md px-2 text-sm transition-colors hover:bg-muted",
                          foco,
                          atual && "bg-accent font-semibold text-accent-foreground hover:bg-accent",
                        )}
                      >
                        <t.icone className="size-4" aria-hidden="true" />
                        {t.titulo}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </aside>

      <nav
        aria-label={modulo.nome}
        className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 md:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <ul className="flex">
          {modulo.telas.map((t) => {
            const atual = ativa(pathname, t.href);
            return (
              <li key={t.href} className="flex-1">
                <Link
                  href={t.href}
                  aria-current={atual ? "page" : undefined}
                  className={cn(
                    "group flex h-16 flex-col items-center justify-center gap-1 text-xs text-muted-foreground transition-colors active:text-foreground",
                    foco,
                    "focus-visible:ring-inset focus-visible:ring-offset-0",
                    atual && "font-semibold text-foreground",
                  )}
                >
                  {/* pílula atrás do ícone: o item atual não depende só da cor */}
                  <span
                    className={cn(
                      "flex h-8 w-14 items-center justify-center rounded-full transition-colors group-active:bg-muted",
                      atual && "bg-accent text-accent-foreground",
                    )}
                  >
                    <t.icone className="size-6" aria-hidden="true" />
                  </span>
                  {t.titulo}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
