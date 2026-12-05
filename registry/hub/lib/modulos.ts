import { House, type LucideIcon } from "lucide-react";

// Registro dos módulos do app. Cada módulo entra aqui com suas telas e
// aparece na navegação sem mexer no layout. Edite para o seu app.

/** Nome exibido no topo da navegação lateral. */
export const NOME_APP = "Meu app";

export type Tela = {
  href: string;
  titulo: string;
  icone: LucideIcon;
};

export type Modulo = {
  id: string;
  nome: string;
  base: string;
  telas: Tela[];
};

export const MODULOS: Modulo[] = [
  {
    id: "inicio",
    nome: "Início",
    base: "/",
    telas: [{ href: "/", titulo: "Início", icone: House }],
  },
];

/** Módulo dono da rota atual; cai no primeiro se nenhum bater. */
export function moduloDaRota(pathname: string): Modulo {
  return MODULOS.find((m) => m.base !== "/" && pathname.startsWith(m.base)) ?? MODULOS[0];
}
