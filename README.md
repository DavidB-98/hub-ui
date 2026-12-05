# hub-ui

Padrão visual dos apps do Hub do David, distribuído como registry do [shadcn/ui](https://ui.shadcn.com).
Direção "Canteiro na serra": neutros de concreto, verde mata para ações, ferrugem para pendências,
fonte Archivo. Detalhes em [`registry/hub/design-system/MASTER.md`](registry/hub/design-system/MASTER.md).

## Usar num app novo

Pré-requisito: app Next.js (App Router, Tailwind v4) com shadcn inicializado (`npx shadcn@latest init`).

```bash
npx shadcn@latest add DavidB-98/hub-ui/hub --overwrite
```

`--overwrite` é necessário para o tema substituir as cores padrão do shadcn no `globals.css`
(sem ele, a CLI só acrescenta variáveis novas e mantém as antigas).

Depois, no `app/layout.tsx`:

```tsx
import { fonteHub } from "@/lib/fonte";
import { AppShell } from "@/components/app-shell";

export const viewport = { themeColor: "#f2f3f1" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${fonteHub.variable} h-full antialiased`}>
      <body className="flex min-h-dvh">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
```

E edite `lib/modulos.ts` com o nome do app e as telas.

## Itens

| Item | O que instala |
|---|---|
| `hub` | tudo abaixo |
| `tema` | variáveis de cor nos tokens do shadcn, utilitário `valor`, regras base (movimento reduzido, toque, foco) |
| `fonte` | `lib/fonte.ts` (Archivo com eixo de largura) ligada a `font-sans` |
| `formatacao` | `lib/format.ts`: R$, datas dd/mm/aaaa, mês, hoje no fuso de São Paulo |
| `navegacao` | `components/app-shell.tsx`, `components/app-nav.tsx`, `lib/modulos.ts` |
| `design-system` | `design-system/MASTER.md` |

Instale itens soltos com `npx shadcn@latest add DavidB-98/hub-ui/<item>`.

## Atualizar um app

Mude aqui, faça push e, no app:

```bash
npx shadcn@latest add DavidB-98/hub-ui/hub --diff
```

Para fixar uma versão: `DavidB-98/hub-ui/hub#<tag-ou-commit>`.
