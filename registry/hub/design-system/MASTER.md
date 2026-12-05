# Padrão visual do Hub — "Canteiro na serra"

Fonte única da verdade para todos os apps do Hub (Obra é o primeiro). Uma tela ou app
pode ter um arquivo em `design-system/paginas/<pagina>.md` que sobrepõe este; o resto vale sempre.
Origem: pacote [DavidB-98/hub-ui](https://github.com/DavidB-98/hub-ui). Não edite este arquivo no app;
mude no pacote e reinstale (`npx shadcn@latest add DavidB-98/hub-ui/design-system --overwrite`).

## Princípios

1. **Profissional e calmo.** Neutros frios de concreto, uma cor de ação, nada decorativo.
2. **Uma ousadia por tela.** O número principal (valor, total) é o elemento memorável; o resto é quieto.
3. **Feito para o sol e para o polegar.** Tema claro com contraste alto; ações principais ao alcance do polegar.
4. **Cor tem papel, não enfeite.** Verde mata = ação/seleção. Ferrugem = pendência. Nada mais tem cor.
5. **Estrutura é informação.** Numeração só em sequências reais (etapas da obra). Sem rótulos em caixa alta,
   sem separadores "·" decorativos, sem cartões iguais empilhados.

## Paleta (contraste WCAG medido)

| Papel | Token shadcn | Cor | Uso | Contraste |
|---|---|---|---|---|
| fundo | `background` | concreto `#F2F3F1` | telas | — |
| superfície | `card`, `popover` | `#FFFFFF` | campos, listas, menus | — |
| texto | `foreground` | grafite `#1C2220` | texto principal | 14,5:1 no fundo |
| texto secundário | `muted-foreground` | cimento `#59625F` | rótulos, legendas | 5,7:1 no fundo · 5,2:1 no muted |
| superfície sutil | `muted`, `secondary` | `#E8EBE9` | faixas, hover | — |
| primária | `primary` | mata `#1F5A46` | botão principal, seleção, gráficos | branco sobre ela 8,1:1 |
| seleção suave | `accent` | mata-clara `#E3EDE8` | item ativo, chip suave | mata sobre ela 6,7:1 |
| pendência | `pendente` | ferrugem `#9E4419` | status "a pagar"/pendente | 5,7:1 no fundo |
| fundo de pendência | `pendente-fundo` | `#F7E9E1` | etiqueta de pendência | ferrugem sobre ela 5,4:1 |
| erro | `destructive` | `#B3261E` | erros, excluir | 6,5:1 no branco |
| divisória | `border` | `#D3D8D5` | linhas entre itens | (decorativa) |
| contorno de campo | `input` | `#7E8783` | inputs, chips | 3,3:1 no fundo (mín. 3:1) |
| foco | `ring` | mata | anel de foco | 7,2:1 no fundo |

Gráficos: `chart-1` mata, `chart-2` `#4F8A72`, `chart-3` `#8FB5A5`, `chart-4` cimento, `chart-5` ferrugem.
Cor nunca é a única pista: pendência e erro sempre têm texto ou ícone junto.

**Componentes usam só os tokens semânticos** (`bg-primary`, `text-muted-foreground`, `text-pendente`…),
nunca hex soltos nem cores do Tailwind (`bg-green-600`).

## Tipografia

- **Archivo** (Google Fonts, variável com eixo de largura), família única em todos os apps.
- Texto: largura normal, 400; rótulos 500; títulos 600–700. Base 16 px, altura de linha 1,5.
- Valores e números grandes: utilitário `valor` (largura 72%, 700, algarismos tabulares).
- Números em listas e tabelas: `tabular-nums`.
- Escala: 12 · 14 · 16 · 18 · 24 · 32 · 44 · 54 px.

## Espaço, forma e movimento

- Espaçamento em múltiplos de 4 px. Largura de conteúdo: `max-w-2xl` nas telas de formulário/lista.
- Raio: `--radius` 10 px nos campos e botões; chips e pílulas totalmente arredondados.
- Sem sombras decorativas; elevação só em menus e diálogos (os do shadcn).
- Movimento só como resposta a ação (abrir, confirmar). `prefers-reduced-motion` respeitado globalmente.

## Componentes-chave

- **Botão principal:** `primary`, altura ≥ 48 px no celular, um por tela. Texto com verbo ("Salvar lançamento").
- **Chips de escolha** (etapa, categoria): altura 36–44 px, contorno `input`; selecionado = `primary` cheio.
- **Alternância de 2 opções** (pagador, status): `ToggleGroup` segmentado.
- **Campos:** rótulo visível acima, erro abaixo com causa e correção; teclado certo (`inputMode`).
- **Navegação:** barra inferior no celular (máx. 5 itens), lateral no desktop; item atual com pílula `accent`
  e `aria-current`.

## Identidade de cada app no Hub

A primária (mata) é a mesma em todos os apps: botões e seleção se comportam igual em todo lugar.
Cada app pode ter **uma cor de módulo**, usada só no ícone/tile do Hub e num detalhe do cabeçalho,
nunca em botões. Definir a cor quando o app nascer, com contraste ≥ 3:1 sobre o branco.

| App | Cor de módulo |
|---|---|
| Obra | mata `#1F5A46` |

## Evitar

- Fundo creme com acento terracota; fundo quase preto com uma cor néon (padrões genéricos).
- Rótulos em CAIXA ALTA, sobrancelhas acima de cada título, "·" como separador decorativo.
- Cartões idênticos com a mesma sombra para todo conteúdo; gradientes decorativos.
- Emoji como ícone (ícones: Lucide, traço único).
- Texto cinza-claro sobre branco; placeholder no lugar de rótulo.

## Ainda não definido

- Tema escuro (desenhar os mesmos papéis em `.dark` antes de ativar).
- Ícone e nome do Hub.
