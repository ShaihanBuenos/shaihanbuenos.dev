# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Decidida em [Stack, hospedagem, domínio e quem constrói](https://github.com/ShaihanBuenos/ShaihanBuenos/issues/11):

- Astro com TypeScript, saída estática, CSS puro. Sem Tailwind, sem React e sem biblioteca de movimento.
- O código mora num repo próprio e público, `ShaihanBuenos/shaihanbuenos.dev`. O README do perfil fica em outro repo, `ShaihanBuenos/ShaihanBuenos`.
- Cloudflare para hospedagem, DNS e registro. Domínio `shaihanbuenos.dev`; contato por `hi@shaihanbuenos.dev`, como encaminhamento.
- Agentes constroem; Shaihan dirige, revisa e aprova.
- A stack atende à regra de edição, em "Capabilities and Constraints".

## Users

- **Principal: quem avalia Shaihan profissionalmente.** Recrutadores, gestores e colegas que chegam para decidir se querem conversar com ele. Leem rápido, muitas vezes sem conta no GitHub, e querem ver o que ele faz, onde trabalhou e a prova do que o rótulo afirma.
- **Segundo: quem lê o que ele escreve e estuda.** Outros engenheiros que chegam por um texto.

Quando os dois entram em conflito, manda quem avalia (confirmado por Shaihan em 2026-11-15).

## Product Purpose

O site pessoal de Shaihan Buenos, engenheiro de software, e o README do perfil dele no GitHub. O site apresenta quem ele é, prova o que o rótulo afirma e publica o que ele escreve e estuda. Ele substitui o currículo público: não há currículo em PDF.

Sucesso é o visitante que avalia entender, sem sair da página inicial, o que Shaihan constrói e como, e ter como falar com ele.

## Positioning

Shaihan se apresenta como um profissional de várias frentes: analisa, planeja, implementa e testa. Backend e IA são parte disso, não o foco. A frase de apresentação diz onde ele trabalha e trabalhou e até onde vai o trabalho dele, e o site prova o que afirma com trabalho que pode ser conferido:

- **O caminho inteiro, da análise ao código testado:** a experiência, com backend, frontend, mobile e liderança técnica, e as decisões de engenharia dos projetos.
- **Sistemas que usam LLMs:** um paper publicado pelo IEEE, como primeiro autor.
- **O método, com agentes de IA guiados por especificação:** não está na frase de apresentação. Aparece nos três projetos próprios, cada um com o crédito explícito aos agentes e, num deles, o método medido, com o resultado ruim incluído.

O uso de IA no trabalho também é dito, na experiência e na bio, mas não serve de prova: o visitante não tem como conferir. A prova vem do paper e dos projetos.

## Operating Context

- O visitante que avalia costuma chegar por um link no LinkedIn, no GitHub ou num currículo, e pode receber o link direto de uma página.
- O site tem dois idiomas: inglês na raiz e português em `/pt-br`. As páginas fixas existem nos dois; cada texto sai no idioma original, com tradução opcional. Não há redirecionamento automático por idioma.
- O README do perfil é só em inglês.
- Shaihan mantém o site sozinho.

## Capabilities and Constraints

**Páginas** (decididas em [Estrutura do site: páginas, seções e navegação](https://github.com/ShaihanBuenos/ShaihanBuenos/issues/10)):

- Início, Projetos, Textos, Pesquisa e Sobre, mais uma página por projeto e uma por texto.
- A página inicial é um resumo: abertura, chamada do paper, projetos, textos recentes e bio.
- Sobre reúne a bio, a experiência, a formação e o contato.
- Menu: Projetos · Textos · Pesquisa · Sobre, mais o botão de idioma ("EN" e "PT"), no canto superior direito.
- Textos está no menu desde o lançamento. Enquanto não há texto, a página diz isso numa frase e leva aos projetos.

**Regra de edição:** editar o site tem de ser fácil. Trocar um texto, um estado ou uma conquista é mudar um arquivo de conteúdo, não código de página. A ordem de qualquer lista é conteúdo. Acrescentar ou tirar um projeto ou um texto é criar ou apagar um arquivo.

**O que o site não tem:** comentários, busca no lançamento, currículo em PDF, tabela de skills, página "agora", seção pessoal no lançamento, link para código ou demo no ar de qualquer projeto, PDF do paper ou do TCC.

**Regra de lançamento:** o site só vai ao ar com tudo pronto, nos dois idiomas.

**Regras de conteúdo que o design não pode quebrar:**

- Nenhum projeto é marcado como principal, e a ordem deles não é fixa.
- A experiência conta o que Shaihan fez como engenheiro, não o negócio da empresa.
- Sobre a pesquisa: os pacientes são sempre "simulados", e um número de resultado só aparece junto dessa ressalva.
- O Betô aparece pelo nome e pela engenharia, como "um produto que estou construindo, ainda não lançado". O produto em si não é descrito nem mostrado.

**Terminologia:** os termos do site estão em `GLOSSARY.md`. Usar aqueles e evitar os que o glossário marca.

**Foto:** em Sobre entra uma foto de verdade de Shaihan, só com corte e ajuste de luz. O avatar em pixel art, nas cores do site, é o ícone da aba.

**Descoberta** (decidida em [Descoberta: feed, buscadores e redes sociais](https://github.com/ShaihanBuenos/ShaihanBuenos/issues/15)): um feed por idioma, descrição de uma linha por página, imagem de compartilhamento gerada, sem newsletter no lançamento.

## Brand Commitments

- **Nome:** Shaihan Buenos.
- **Rótulo:** "Engenheiro de software"; em inglês, "Software Engineer". Sem área de foco, e "full stack" não aparece.
- **Frase de apresentação:** "Hoje na ADP Labs, antes na Dell. Vou da análise da funcionalidade ao código testado."; em inglês, "Now at ADP Labs, previously at Dell. I go from feature analysis to tested code." Muda quando o emprego mudar.
- **Voz:** primeira pessoa, frases diretas, sem anos de experiência e sem promessa de ritmo de publicação.
- **Marcas dos projetos:** cada projeto tem uma marca desenhada, tipo logo, no mesmo estilo. São três: um recibo com orelhas de coelho (Out of the Rabbit Hole), um "b" que também é um "ô", com o registro marcado dentro (Betô), e uma palheta com o sinal de repetição (Ensaio). Cada uma mostra o que o projeto é.
- **Referências que Shaihan indicou:** [joaoac.com](https://www.joaoac.com/pt-BR) e [yudiganeko.com](https://www.yudiganeko.com/). São referências de conteúdo e de estrutura; nenhuma direção visual foi fixada.

## Evidence on Hand

- **Paper:** "Integrating Large Language Models into Hypertension Care: Architecture and Prompt Tuning Evaluation", HAXD 2026, IEEE, DOI [10.1109/HAXD70072.2026.11621018](https://doi.org/10.1109/HAXD70072.2026.11621018).
- **Experiência:** duas empresas e três cargos, com as conquistas já escolhidas e um único número, um percentual de qualidade.
- **Projetos:** três histórias do projeto, com as partes fixas definidas.
- **Marcas e diagramas:** as três marcas dos projetos, o diagrama do Betô e o da arquitetura do paper, desenhados para o site.

**O que não existe e não pode ser inventado:**

- Nenhum texto publicado ainda. O site é lançado assim, e Shaihan publica com o tempo.
- Capturas de tela, só as do Out of the Rabbit Hole, de uma demonstração com dados fictícios. Os outros projetos não têm.
- Sem depoimentos, sem números de uso, sem logotipos de empresas.

## Product Principles

1. **Prova antes de adjetivo.** Tudo o que o site afirma sobre Shaihan aponta para algo que o visitante pode conferir.
2. **Dizer o estado verdadeiro.** Um projeto em planejamento aparece como WIP; um resultado ruim aparece junto do bom.
3. **Cada coisa num lugar só.** Empregos na experiência, cursos na formação, projetos em Projetos, trabalho acadêmico em Pesquisa.
4. **Nada que envelhece sozinho.** Sem anos de experiência, sem contagens e sem promessas de frequência.
5. **Fácil de manter por uma pessoa.** Conteúdo em arquivos, sem serviços de terceiros para moderar ou atualizar.

## Accessibility & Inclusion

- O visitante que avalia pode não ter conta no GitHub nem ler português: as páginas fixas existem em inglês, e nada essencial depende de login.
- O site é feito primeiro para o celular, por onde chega quem abre um link do LinkedIn. A versão de celular é desenhada e conferida antes da de computador, com o mesmo cuidado, e nenhum conteúdo existe só na tela grande.
