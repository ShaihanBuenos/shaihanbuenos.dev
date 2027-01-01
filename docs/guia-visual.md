# Guia visual: paletas, fontes e peças

O catálogo do que já existe na interface do site, para uma mudança nova sair igual ao resto: os valores exatos, a marcação de cada peça e o arquivo onde ela fica.

O sistema se chama **Planta de Silício** e a paleta, **Cobre e safira**.

| Para saber | Leia |
|---|---|
| Que valor, classe ou peça usar | Este guia |
| As regras e o porquê delas | [`DESIGN.md`](../DESIGN.md) |
| Os nomes das coisas | [`GLOSSARY.md`](../GLOSSARY.md) |
| Para quem é o site e o tom dele | [`PRODUCT.md`](../PRODUCT.md) |

Se dois lugares discordarem, o `DESIGN.md` manda na regra e o CSS em `src/styles/` manda no valor. Corrija este guia no mesmo PR.

## 1. Antes de criar algo novo

1. Procure a peça na [seção 6](#6-peças). Quase tudo é uma variação do que já existe.
2. Use só as variáveis da [seção 2](#2-paleta). Não escreva cor em hexadecimal no CSS de uma peça.
3. Escolha o texto pela [seção 3](#3-fontes-e-escala-de-texto).
4. Desenhe em 390px primeiro e amplie com `min-width`, nos pontos da [seção 4](#4-medidas-e-pontos-de-quebra).
5. Confira a [lista final](#8-lista-final).

## 2. Paleta

Definida em `:root`, em `src/styles/base.css`. O tema é só claro.

### Base

| Variável | Nome | Valor | Uso |
|---|---|---|---|
| `--ground` | Chão | `#f3f2ef` | Fundo da página, núcleo e contatos do menu |
| `--sheet` | Folha | `#fbfaf8` | Fundo de dentro da moldura; texto sobre tinta |
| `--ink` | Tinta | `#14161b` | Texto, fios fortes e dentes |
| `--mut` | Tinta suave | `#4b4f58` | Texto de apoio e legenda de figura |
| `--line` | Fio fino | `rgba(20, 22, 27, 0.16)` | Divisória de 1px entre itens de lista |
| `--grid` | Grade | `rgba(20, 22, 27, 0.06)` | Linhas da grade da planta |

### Acentos

| Variável | Nome | Valor | Uso |
|---|---|---|---|
| `--copper` | Cobre | `#d65c24` | Quadradinho, barra de progresso, pulso, seleção. **Nunca em texto** |
| `--copper-text` | Cobre de texto | `#9c3d12` | Marcador de lista. Apesar do nome, não é cor de texto corrido |
| `--sapphire` | Safira | `#183ec9` | Link sobre a folha, contorno de foco, quadradinho de nota de estudo |

### Os três estados de cada cor

| Assunto | Camada `l-`: bloco da planta em repouso | Cheia `h-`: só foco, ponteiro e toque | Fundo `f-`: seção, painel e destaque |
|---|---|---|---|
| Cobre (pesquisa) | `--l-copper` `rgba(214, 92, 36, 0.34)` | `--h-copper` `rgba(214, 92, 36, 0.62)` | `--f-copper` `#eec4b0` |
| Cobre fraco (projetos) | `--l-copper-2` `rgba(214, 92, 36, 0.22)` | `--h-copper` | `--f-copper` |
| Safira (método) | `--l-sapphire` `rgba(24, 62, 201, 0.26)` | `--h-sapphire` `rgba(24, 62, 201, 0.48)` | `--f-sapphire` `#c0c9ec` |
| Cinza (experiência) | `--l-grey` `rgba(20, 22, 27, 0.1)` | `--h-grey` `rgba(20, 22, 27, 0.26)` | `--f-grey` `#e4e3e1` |

As camadas usam `mix-blend-mode: multiply` e escurecem onde se cruzam. Não crie um quarto estado.

### Contraste

Razão calculada a partir dos valores acima. O texto comum pede 4,5 (WCAG AA).

| Texto | Folha | Chão | `f-copper` | `f-sapphire` | `f-grey` |
|---|---|---|---|---|---|
| Tinta | 17,4 | 16,2 | 11,3 | 11,0 | 14,1 |
| Tinta suave | 7,9 | 7,3 | 5,1 | 5,0 | 6,4 |
| Safira | 7,8 | 7,3 | 5,1 | 5,0 | 6,4 |
| Cobre | **3,7** | **3,5** | **2,4** | **2,4** | **3,0** |

O cobre não passa em nenhum fundo: por isso ele não escreve. A safira passa sobre cor, mas ali o link é em tinta por regra do sistema. A tinta sobre uma cor cheia (`h-`), na folha, fica em 7,0 ou mais.

### Mudar uma cor

A paleta está escrita em três lugares, que mudam juntos:

- `src/styles/base.css`, que o site usa;
- `COLORS`, em `src/lib/share-image-drawing.ts`, que desenha as imagens de compartilhamento;
- o cabeçalho e o texto do `DESIGN.md`.

Os diagramas em SVG, em `src/content/`, também têm as cores escritas dentro do arquivo. E o `--lift` de cada bloco, em `src/styles/motion-opening.css`, é calculado das opacidades `l-` e `h-`: se uma mudar, refaça a conta `1 - (1 - h) / (1 - l)`.

### Paletas que não estão em uso

Vieram da escolha de cor da planta. Ficam aqui como registro; **não use sem uma decisão de Shaihan**.

| Paleta | Situação | Chão | Folha | Tinta | Tinta suave | Pesquisa | Método | Experiência | Projetos |
|---|---|---|---|---|---|---|---|---|---|
| Fotolito | Não escolhida | `#f5f6f8` | `#ffffff` | `#0f1218` | `#4a505b` | `rgba(224,57,154,.30)` | `rgba(45,91,255,.24)` | `rgba(25,179,138,.28)` | `rgba(242,169,0,.36)` |
| Ultravioleta | Não escolhida | `#f4f3fb` | `#ffffff` | `#120f24` | `#514c68` | `rgba(106,61,240,.30)` | `rgba(18,181,214,.30)` | `rgba(182,230,0,.42)` | `rgba(255,90,78,.30)` |
| Noturno (escura) | Em aberto | `#0b0e14` | `#10141c` | `#eef1f6` | `#9aa3b2` | `rgba(255,74,170,.42)` | `rgba(72,116,255,.46)` | `rgba(40,214,170,.34)` | `rgba(255,186,40,.40)` |

A Noturno usa `mix-blend-mode: screen` no lugar de `multiply`.

## 3. Fontes e escala de texto

As três são variáveis, em woff2, servidas pelo próprio site de `public/fonts/` e declaradas em `src/styles/fonts.css`. Cada uma tem dois arquivos: `latin` e `latin-ext`.

| Variável | Fonte | Pesos no arquivo | Pesos em uso | Papel |
|---|---|---|---|---|
| `--display` | Bricolage Grotesque | 200 a 800 | 200, 300, 400 | Nome, títulos, frase de abertura |
| `--text` | Hanken Grotesk | 300 a 700 | 400, 500, 600 | Texto corrido, menu, links |
| `--mono` | Martian Mono | 400 a 500 | 400; 500 num diagrama | Legendas, rótulos de diagrama, código |

As reservas são `"Helvetica Neue", Helvetica, Arial, sans-serif` nas duas primeiras e `ui-monospace, "SF Mono", Menlo, monospace` na terceira.

### Páginas com seções (Início, Projetos, história do projeto)

| Papel | Onde | Fonte e peso | Tamanho | Entrelinha | Espaço entre letras |
|---|---|---|---|---|---|
| Display | `.story-id h1`; `.core h1` a partir de 1251px | display 200 | `clamp(3.4rem, min(10.4cqw, 14.2svh), 8.75rem)` | 0.86 | -0.04em |
| Título de seção | `.section > h1`, `h2` | display 300 | `clamp(2rem, 4.4cqw, 3.6rem)` | 1.02 | -0.03em |
| Título de linha ou decisão | `.row h2`, `h3`; `.decision h3` | display 300 | `clamp(1.5rem, 2.9cqw, 2.3rem)` | 1.1 | -0.03em |
| Frase de abertura da seção | `.lead` | display 300 | `clamp(1.3rem, 2.3cqw, 1.9rem)` | 1.3 | -0.02em |
| Título de item | `.list strong` | texto 600 | `1.06rem` | 1.3 | normal |
| Corpo | `body` | texto 400 | `1.0625rem` | 1.55 | normal |
| Link de ação | `.more` | texto 500 | o do corpo | 1.55 | normal |
| Legenda | `.caption` | mono 400, caixa alta | `0.72rem` | 1.5 | 0.02em |
| Legenda de figura | `figcaption` | texto 400 | `0.9rem` | 1.55 | normal |

### Planta

| Texto | Até 1000px | A partir de 1001px |
|---|---|---|
| Nome (`.core h1`) | `min(19.5cqw, 12svh)` | `min(9.2cqw, 13svh)`; a partir de 1251px, o Display |
| Rótulo (`.label`, texto 500) | `1.06rem` | `clamp(1rem, 1.72cqw, 1.45rem)` |
| Frase de apresentação (`.intro`) | `0.93rem` | `clamp(0.9rem, 1.22cqw, 1.04rem)` |
| Pesquisa e experiência (display 400) | `1.55rem` | `clamp(1.3rem, 2.7cqw, 2.3rem)` |
| Método (display 400) | `1.22rem` | `clamp(1.1rem, 2cqw, 1.7rem)` |
| Projeto e célula de saída (display 400) | `0.98rem` | `clamp(1rem, 1.55cqw, 1.3rem)` |
| Legenda do projeto | `0.5rem` | `0.72rem` |

### Páginas de leitura (Textos, Pesquisa, Sobre)

| Papel | Onde | Fonte e peso | Tamanho | Entrelinha |
|---|---|---|---|---|
| Título da página | `.reading-header h1` | display 300 | `clamp(2.2rem, 5cqw, 3.4rem)` | 1.08 |
| Resumo | `.reading-header .summary` | texto 400, tinta suave | `1.2rem` | 1.45 |
| Título de seção | `.prose h2`, `.about-section h2`, `.research-item h2` | display 400 | `1.7rem` | 1.2 |
| Título menor | `.company h3`, `.research-item.thesis h2` | display 400 | `1.35rem` | 1.2 |
| Título de texto na lista | `.text-list h2` | texto 600 | `1.25rem` | 1.3 |
| Subtítulo | `.prose h3`, `.roles h4`; `dt.caption` no celular | texto 600 | `1.15rem` | 1.35 |
| Texto de leitura | `.prose`, `.about-bio` | texto 400 | `1.125rem` | 1.68 |
| Destaque | `.prose blockquote` | display 300 | `1.3rem` | 1.35 |
| Código em linha | `.prose code` | mono 400 | `0.84em` | herdada |
| Bloco de código | `.prose pre` | mono 400 | `0.82rem` | 1.6 |

## 4. Medidas e pontos de quebra

| Medida | Valor | Uso |
|---|---|---|
| `--gutter` | `clamp(16px, 3.2vw, 46px)` | Margem fora da moldura |
| `--u` | `calc(100cqw / 26)` | O módulo. Só vale dentro de `.frame`. Na planta do celular, `100cqw / 10` |
| Recuo lateral | `16px`; a partir de 801px, `var(--u)` | Seção, leitura e rodapé |
| Respiro vertical da seção | `clamp(40px, 7cqw, 104px)` | `.section` |
| Espaço entre título e corpo | `clamp(20px, 4cqw, 64px)` | `.section` |
| Espaço entre elementos | `1.1rem` na seção, `1.25rem` no texto | `.section .body`, `.prose` |
| Largura do texto | `62ch` na seção, `60ch` na decisão, `41rem` na leitura | |
| Alvo de toque | pelo menos `44px` de altura | Todo link que não está no meio de uma frase |

| A partir de | O que muda |
|---|---|
| `561px` | Termo ao lado da resposta (coluna de 8.5rem), data e período em coluna própria, avatar ao lado da bio |
| `801px` | Seção em duas colunas (5fr e 8fr), topo da história em 8fr e 5fr, recuo de um módulo |
| `1001px` | Planta de 26 por 16 no lugar da de 10 por 22, menu preso à grade, nome completo no botão de início |
| `1251px` | O nome chega ao tamanho Display |

O estado do ponteiro vai sempre dentro de `@media (hover: hover)`. O menu e o rodapé só ficam mais baixos que 44px com `(hover: hover) and (pointer: fine)`.

## 5. Formas

| Forma | Valor | Uso |
|---|---|---|
| Canto | raio 0 | Tudo. Só o traço da marca do projeto pode ser curvo |
| Fio forte | `1.5px solid var(--ink)` | Moldura, núcleo, contatos, topo de seção, linhas de projeto, figuras |
| Fio médio | `1px solid var(--ink)` | Entre empresas e entre itens de pesquisa |
| Fio fino | `1px solid var(--line)` | Entre itens de lista e entre cargos |
| Tracejado | `1.5px dashed var(--ink)` | Vazio ou provisório; hoje, só a célula de saída |
| Contorno de recuo | `inset 0 0 0 1px var(--ink)` | Bloco que recuou. É o único `box-shadow` |
| Dentes | faixa de 10px, um dente por módulo, 34% dele | Fim da planta e base da moldura |
| Quadradinho | `0.8em` no tipo de texto, `0.9em` no estado | Antes de uma legenda |
| Sublinhado | 1px, a `0.2em` do texto; 2px sob o ponteiro | Links |
| Foco do teclado | `2px solid var(--sapphire)`, afastado 3px (−4px no bloco da planta) | Tudo que recebe foco |

Sem sombra projetada, desfoque ou degradê de cor.

## 6. Peças

A marcação abaixo é o HTML que sai na página, resumido. Os textos do site não ficam na marcação: vêm de `src/content/`.

| Peça | Classe | CSS | Componente |
|---|---|---|---|
| [Moldura](#moldura) | `.page`, `.frame`, `.teeth` | `frame.css` | `layouts/Base.astro` |
| [Menu e botão de idioma](#menu-e-botão-de-idioma) | `.menu`, `.language` | `frame.css` | `Menu.astro`, `LanguageButton.astro` |
| [Rodapé e lista de contato](#rodapé-e-lista-de-contato) | `.footer`, `.contact-list` | `frame.css` | `Footer.astro`, `ContactLinks.astro` |
| [Planta e blocos](#planta-e-blocos) | `.plan`, `.block`, `.core` | `plan.css` | `views/Home.astro` |
| [Seção](#seção) | `.section` | `sections.css` | nas views |
| [Linha de projeto](#linha-de-projeto) | `.rows`, `.row` | `sections.css` | `ProjectRows.astro` |
| [Lista simples](#lista-simples) | `.list` | `sections.css` | `views/Home.astro` |
| [Topo da história](#topo-da-história-do-projeto) | `.story-top`, `.state` | `story.css` | `views/ProjectStory.astro` |
| [Decisão de engenharia](#decisão-de-engenharia) | `.decision` | `story.css` | `lib/project-story.ts` |
| [Página de leitura](#página-de-leitura) | `.reading`, `.prose` | `reading.css` | `layouts/Reading.astro` |
| [Legendas](#legendas) | `.caption`, `.captions`, `.text-type` | `base.css`, `reading.css` | nas views |
| [Lista de textos](#lista-de-textos) | `.text-list` | `reading.css` | `TextItem.astro` |
| [Item de pesquisa](#item-de-pesquisa) | `.research-item` | `reading.css` | `views/Research.astro` |
| [Bio e linha do tempo](#bio-e-linha-do-tempo) | `.about-bio`, `.company`, `.roles` | `reading.css` | `views/About.astro` |
| [Marca do projeto e diagrama](#marca-do-projeto-e-diagrama) | `.mark`, `figure` | `sections.css`, `story.css`, `reading.css` | `src/content/` |
| [Ícone do site](#ícone-do-site) | não se aplica | não se aplica | `lib/site-icon.ts` |
| [Imagem de compartilhamento](#imagem-de-compartilhamento) | não se aplica | não se aplica | `lib/share-image-drawing.ts` |

### Moldura

Uma por página, e só uma. Vem pronta em `Base.astro`: não monte à mão.

```html
<a class="skip" href="#content">Pular para o conteúdo</a>
<div class="page">
  <div class="frame">
    <!-- menu -->
    <main id="content"><!-- página --></main>
    <!-- rodapé -->
  </div>
  <div class="teeth" aria-hidden="true"></div>
</div>
```

### Menu e botão de idioma

Contatos sobre a borda de cima da moldura.

```html
<nav class="menu" aria-label="…">
  <a class="home" href="/pt-br"><span class="full-name">Shaihan Buenos</span><span class="initials">SB</span></a>
  <ul>
    <li><a href="…" aria-current="page">Projetos</a></li>
  </ul>
  <div class="language" role="group" aria-label="…">
    <a href="…" hreflang="en" lang="en">EN</a>
    <span aria-current="true" lang="pt-BR">PT</span>
  </div>
</nav>
```

- **Repouso:** fundo `--ground`, fio forte, texto a `0.74rem` no celular e `0.84rem` no computador.
- **Página atual e ponteiro:** fundo `--ink`, texto `--sheet`, sem transição. A página atual sai de `aria-current`, não de uma classe.
- **No celular:** cabe em uma linha em 390px. Um item novo no menu precisa ser conferido nessa largura e na grade do computador, que reserva cinco lugares.

### Rodapé e lista de contato

O botão do site: retângulo de fio forte, `padding: 6px 12px`, texto a `0.9rem`. Sob o ponteiro, inverte como o menu.

```html
<ul class="contact-list">
  <li><a href="…">GitHub</a></li>
</ul>
```

Um canal novo entra em `src/lib/contact.ts` e aparece no rodapé e em Sobre.

### Planta e blocos

A assinatura do site. Só na página inicial.

```html
<div class="plan">
  <header class="block core"><h1>…</h1><div><p class="label">…</p><p class="intro">…</p></div></header>
  <a class="block research" href="#research"><span class="caption">…</span><strong>…</strong></a>
  <a class="block method" href="#projects">…</a>
  <a class="block experience" href="…">…</a>
  <div class="plan-projects"><a class="block project" href="…">…</a></div>
  <a class="block exit writing" href="…"><strong>Textos</strong></a>
  <span class="plan-end" aria-hidden="true"></span>
</div>
```

| Bloco | Repouso | Ativo | Células no celular (10 × 22) | Células no computador (26 × 16) |
|---|---|---|---|---|
| `.core` | `--ground` com fio forte | não muda | `1 / 1 / 11 / 10` | `3 / 2 / 11 / 16` |
| `.research` | `--l-copper` | `--h-copper` | `10 / 4 / 14 / 11` | `2 / 15 / 6 / 26` |
| `.method` | `--l-sapphire` | `--h-sapphire` | `13 / 1 / 17 / 6` | `5 / 14 / 13 / 20` |
| `.experience` | `--l-grey` | `--h-grey` | `16 / 3 / 19 / 11` | `10 / 2 / 16 / 12` |
| `.plan-projects` | `--l-copper-2` em cada `.project` | `--h-copper` | `19 / 1 / 22 / 11` | `7 / 21 / 16 / 26` |
| `.exit.writing` | tracejado, sem cor | igual | não aparece | `14 / 14 / 16 / 20` |

As células estão na ordem do `grid-area`: linha inicial, coluna inicial, linha final, coluna final.

- Com um bloco ativo, os outros ficam transparentes com o contorno de recuo. Vale para foco, ponteiro e toque (`:active`).
- Bloco novo: defina `background` com uma `l-`, `--full` com a `h-` do mesmo tom e o `grid-area` nas duas plantas. Dê a ele também `--tone`, `--lift` e `--delay` em `motion-opening.css`.
- Se um bloco mudar de lugar, ajuste as trilhas `PHONE` e `COMPUTER` em `src/scripts/motion.ts`.

### Seção

```html
<section class="section copper" id="research">
  <h2>Pesquisa</h2>
  <div class="body">
    <p class="lead">Frase de abertura, opcional.</p>
    <p>Texto.</p>
    <p class="more"><a href="…">Link de ação</a></p>
  </div>
</section>
```

- **Fundo:** nenhum (folha), `copper`, `sapphire` ou `grey`. Alterne seções com cor e seções sobre a folha.
- **Sobre cor:** o link e a legenda da figura já passam para tinta sozinhos.
- **Início, hoje:** pesquisa em cobre, projetos na folha, textos em safira, sobre em cinza.

### Linha de projeto

```html
<ul class="rows">
  <li>
    <a class="row" href="…">
      <span class="mark" aria-hidden="true"><svg>…</svg></span>
      <h3>Betô</h3>
      <p>O que é, em uma linha.</p>
      <span class="caption">em desenvolvimento</span>
    </a>
  </li>
</ul>
```

- **Ponteiro e foco:** fundo `--f-copper`, e a descrição passa de `--mut` para `--ink`.
- **Variante `row plain`:** só nome e legenda, lado a lado. Usada em "outros projetos".
- O título é `h2` ou `h3`, um nível abaixo do título que está acima das linhas.

### Lista simples

Item com título em peso 600 e legenda embaixo, separado por fio fino. Num item que é link, o sublinhado fica só no título.

```html
<ul class="list">
  <li><a href="…"><strong>Título</strong><span class="caption">artigo · data</span></a></li>
</ul>
```

### Topo da história do projeto

```html
<header class="story-top">
  <div class="story-mark" aria-hidden="true"><svg>…</svg></div>
  <div class="story-id">
    <h1>Betô</h1>
    <p class="caption story-state"><span class="state">em desenvolvimento</span><span>atualizado em …</span></p>
    <p class="lead">O que é.</p>
  </div>
</header>
```

O painel da marca é `--f-sapphire`. A marca tem 150px no celular e até 300px no computador. O `.state` traz o quadradinho de cobre; um projeto que já funciona não mostra estado.

### Decisão de engenharia

Sai do Markdown do projeto, montada por `src/lib/project-story.ts`. Escreva o conteúdo, não o HTML.

```html
<article class="decision">
  <h3>…</h3>
  <dl><dt class="caption">O problema</dt><dd>…</dd></dl>
</article>
```

No celular, o termo (`dt.caption`) vira um subtítulo em fonte de texto, peso 600 e 1.15rem, com um fio fino antes de cada um, menos do primeiro. A partir de 561px, volta a ser legenda, numa coluna de 8.5rem. A regra fica em `base.css` e vale também para o item de pesquisa.

As decisões ficam sobre a folha, e "Como foi construído", sobre safira.

### Página de leitura

Use `Reading.astro`: uma coluna de até `41rem`, sem planta, sem grade e sem animação além do esmaecer entre páginas.

```html
<div class="reading">
  <header class="reading-header"><h1>…</h1><p class="summary">…</p><p class="caption captions">…</p></header>
  <div class="prose"><!-- Markdown --></div>
  <div class="reading-end"><p><a href="…">Todos os textos</a></p></div>
</div>
```

| Elemento do `.prose` | Aparência |
|---|---|
| Link | Safira, sublinhado de 1px |
| Lista | Marcador quadrado (ou número) em `--copper-text` |
| `blockquote` | Fundo `--f-sapphire`, sem barra lateral, `padding: 1rem 1.2rem` |
| `code` e `pre` | Fundo `--f-grey`; o bloco rola na horizontal |
| `hr` | Fio fino |

### Legendas

Um dado em monoespaçado: estado, data ou tipo. Vem depois do título, nunca como enfeite acima dele.

```html
<p class="caption captions">
  <span class="text-type article">artigo</span>
  <time datetime="2026-12-31">…</time>
  <span>backend</span>
</p>
```

`text-type` traz o quadradinho: cobre no artigo, safira com `study-note`. A marca de idioma é um `<span lang="…">EN</span>` na mesma linha.

### Lista de textos

```html
<ul class="text-list">
  <li><h2><a href="…">Título</a></h2><p class="summary">…</p><p class="caption captions">…</p></li>
</ul>
```

O item inteiro é a área de toque. Sob o ponteiro, o título ganha sublinhado de 2px em cobre. A partir de 561px, a data vai para uma coluna à esquerda.

Sem textos publicados, a página mostra `.no-texts`: uma frase e um link de ação.

### Item de pesquisa

```html
<article class="research-item paper" id="…">
  <h2>…</h2>
  <p class="caption">Lugar da publicação</p>
  <p class="authors">… <strong>Shaihan Buenos</strong></p>
  <dl><dt class="caption">…</dt><dd>…</dd></dl>
  <p class="action"><a href="…">Ler o paper</a></p>
  <figure><svg>…</svg><figcaption>…</figcaption></figure>
</article>
```

O TCC usa `thesis` no lugar de `paper`: um passo menor, sem autores e sem figura.

### Bio e linha do tempo

```html
<div class="about-bio"><img src="…" alt="…" width="288" height="288" /><p>…</p></div>

<section class="about-section" id="experience">
  <h2>…</h2>
  <article class="company">
    <h3>Empresa</h3>
    <p class="caption">período</p>
    <ol class="roles">
      <li>
        <h4>Cargo</h4><p class="caption">período</p><p class="context">…</p>
        <ul class="achievements"><li>…</li></ul>
      </li>
    </ol>
  </article>
</section>
```

O avatar é pixel art de 48 por 48. Mostre só em múltiplos inteiros: 96px no celular, 144px a partir de 561px.

### Marca do projeto e diagrama

**Marca** (`mark.svg`, na pasta do projeto):

- `viewBox="0 0 120 120"`, com `<title>`;
- traço de `currentColor`, de 7 a 11 de espessura no desenho principal;
- detalhes em `var(--copper)` ou `var(--sapphire)`, uma só dessas cores por marca;
- preenchimento, quando preciso, em `var(--sheet)`.

**Diagrama** (um SVG por idioma):

- 400 de largura, desenhado para o celular, com `role="img"`, `<title>` e `<desc>`;
- fundo de folha e caixas nas cores de camada, com fio de 1.5;
- rótulo técnico em mono de 11 a 12, nome em texto 600 de 14 a 16, detalhe em texto de 13 a 13.5;
- a figura ganha a moldura de 1.5px pelo CSS.

### Ícone do site

O rosto do avatar, em `/favicon.ico` (32 por 32) e `/icon.png` (192 por 192). A construção recorta os dois de `src/assets/avatar.png`.

### Imagem de compartilhamento

PNG de 1200 por 630, gerado na construção a partir de uma página de 600 por 315. Há três tipos: `default` (planta pequena), `text` (título e tipo) e `project` (nome e marca). Usa a mesma paleta e as mesmas fontes, sem foto e sem número.

## 7. Movimento

O sistema se chama **Traçado**. Regras em `DESIGN.md`, seção Motion; como mexer, em [`docs/desenvolvimento.md`](desenvolvimento.md#movimento).

| Movimento | Onde | Duração | Curva | Arquivo |
|---|---|---|---|---|
| Núcleo da esquerda para a direita | Início | 0,5 s | entrada | `motion-opening.css` |
| Nome letra a letra | Início | 0,28 s cada, 55 ms entre letras | `ease-out` | `motion-opening.css` |
| Blocos de cima para baixo | Início | 0,6 s; começam entre 0,6 e 1,38 s | traçado | `motion-opening.css` |
| Trilhas (1.5px, nó de 7px) | Início | 0,7 s | traçado | `motion-opening.css`, `motion.ts` |
| Pulsos (14px por 4px) | Início | 2,6 s, sem parar | `linear` | `motion-opening.css` |
| Barra de progresso (5px, cobre) | Páginas com seções | segue a rolagem | não se aplica | `motion-scroll.css` |
| Fio e fundo da seção | Páginas com seções | 0,7 s, uma vez | traçado | `motion-scroll.css` |
| Título e corpo sobem 12px | Páginas com seções | 0,5 s; atraso de 0,25 e 0,38 s | entrada | `motion-scroll.css` |
| Marca do projeto | Linhas de projeto | 0,6 s | traçado | `motion-scroll.css` |
| Bloco vira painel | Início e história | 0,45 s | traçado | `page-change.css` |
| Esmaecer da página | Todas | 0,2 s sai, 0,3 s entra | `ease-out` | `page-change.css` |

- **Curva do traçado:** `cubic-bezier(0.3, 0.6, 0.2, 1)`.
- **Curva de entrada:** `cubic-bezier(0.2, 0.7, 0.1, 1)`.
- **Troca de estado (foco, ponteiro, toque):** instantânea, sem `transition`.
- Só se anima `transform`, `clip-path`, `opacity` e o traço das trilhas.
- Tudo depende da classe `motion` e de `prefers-reduced-motion: no-preference`. Uma página com seções liga o movimento com `<Motion slot="head" />`; uma página de leitura não usa.

## 8. Lista final

- [ ] Funciona em 390px e nos quatro pontos de quebra.
- [ ] Só usa variáveis de cor e de fonte do `base.css`.
- [ ] Nenhum texto em cobre; link em tinta sobre fundo colorido.
- [ ] Canto vivo, sem sombra e sem degradê.
- [ ] Títulos em peso leve; a legenda carrega um dado e vem depois do título.
- [ ] Alvo de toque com 44px e foco do teclado visível.
- [ ] Nada depende do ponteiro, e o `:hover` está em `@media (hover: hover)`.
- [ ] A página aparece pronta com movimento reduzido e sem JavaScript.
- [ ] Código em inglês, com os nomes do `GLOSSARY.md`; textos nos dois idiomas.
- [ ] `scripts/check` passa.
- [ ] Peça ou valor novo registrado aqui e, se for regra, no `DESIGN.md`.

## 9. Diferenças conhecidas

O que não bate entre as fontes hoje. Não copie estes casos como padrão.

- **Etiqueta de provisório e aviso** estão no `DESIGN.md`, mas não têm CSS no site. Se forem necessários, construa pela descrição de lá.
- **Número medido** também está no `DESIGN.md` e não tem CSS no site.
- **Diagrama em pé até 700px**, no `DESIGN.md`, é do protótipo. No site há um desenho só, de 400 de largura.
- **Cores fora da paleta nos diagramas:** `rgba(214,92,36,.2)`, `rgba(20,22,27,.25)` e `#efc8b6`. Num diagrama novo, use `l-copper-2`, `h-grey` e `f-copper`.
- **Legenda do projeto na planta do celular:** tem `0.5rem` (8px), bem menos que os `0.72rem` do resto. É uma exceção para caber na coluna, não um tamanho a repetir.
