import { AppNav } from "@/components/app-nav";

/**
 * Estrutura comum dos apps do Hub: link "pular para o conteúdo", navegação
 * (lateral no desktop, inferior no celular) e a área principal.
 * Use dentro de <body className="flex min-h-dvh">.
 */
export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-md bg-background text-sm font-medium shadow-md ring-1 ring-border focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:px-4 focus:py-3"
      >
        Pular para o conteúdo
      </a>
      <AppNav />
      {/* pb-* reserva espaço para a barra inferior no celular */}
      <main
        id="conteudo"
        tabIndex={-1}
        className="flex min-w-0 flex-1 flex-col pb-[calc(4rem+env(safe-area-inset-bottom))] outline-none md:pb-0"
      >
        {children}
      </main>
    </>
  );
}
