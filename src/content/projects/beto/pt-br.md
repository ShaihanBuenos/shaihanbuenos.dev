---
whatItIs: "Um produto que estou construindo, ainda não lançado: um PWA desenhado para funcionar sem conexão."
description: "A história do Betô, um produto ainda não lançado: escritas que nunca se repetem, uma construção que protege a arquitetura e o método de programar com agentes de IA, medido."
---

## Decisões de engenharia

### Um registro que chega duas vezes é gravado uma vez só

**O problema.** Um app que funciona sem conexão reenvia o que não sabe se chegou. O mesmo registro pode chegar duas vezes ao servidor, até no mesmo instante.

**A escolha.** Cada registro leva um identificador gerado no aparelho, e o banco tem uma chave única formada pelo autor e por esse identificador. A gravação é um `INSERT … ON CONFLICT DO NOTHING RETURNING`, seguido de um `SELECT` quando o registro já existia. Um teste manda dois lotes ao mesmo tempo e confere que um registro só foi gravado.

**O que foi descartado.** Fazer tudo numa instrução só, com uma CTE: sob concorrência, ela pode voltar vazia.

**O que aprendi.** Numa instrução só, a leitura usa o retrato do banco de quando ela começou e não vê a linha que acabou de entrar. Dois passos simples acertam o que um passo elegante erra.

![O mesmo registro sai do aparelho duas vezes. No servidor, o primeiro envio grava uma linha, e o segundo encontra a chave única e só lê a linha que já existe.](./one-write.pt-br.svg "Dois envios do mesmo registro, uma gravação.")

### Nada é apagado: desfazer é marcar o registro como anulado

**O problema.** Desfazer um registro é mais uma operação que vai poder ser feita sem conexão e reenviada. Ela precisa passar pelo mesmo caminho dos registros.

**A escolha.** Desfazer nunca apaga o registro no servidor: marca o registro como anulado. O desenho da fila de envio, que ainda não foi construída, ganhou a operação de anular. O lote responde com um status para cada item.

**O que foi descartado.** Apagar a linha com um `DELETE`. A chave única iria junto, e um reenvio traria o registro de volta.

**O que aprendi.** Um limite do contrato vale dos dois lados. Desfazer muitos registros de uma vez passava do máximo que o servidor aceita, e o envio falhava até o frontend dividir em lotes.

### A construção barra o que quebra a arquitetura

**O problema.** Quem escreve o código são agentes. Um limite entre módulos que existe só num documento acaba atravessado sem ninguém ver.

**A escolha.** Os limites são conferidos pela construção, dos dois lados: no backend, com Spring Modulith; no frontend, com uma regra de ESLint que tem os próprios testes. O contrato OpenAPI só aceita mudanças que acrescentam, e uma verificação barra a divergência entre o contrato e o código.

**O que foi descartado.** No backend, o ArchUnit: o Spring Modulith já estava no projeto, e manter os dois seria ter duas ferramentas para a mesma regra. No frontend, uma construção separada para cada módulo: não há um segundo time que precise publicar a sua parte sozinho.

**O que aprendi.** Teste verde não prova que a regra está protegida. Falhas injetadas de propósito mostraram testes que passavam com parte da regra quebrada. Agora cada parte tem um teste que falha quando só ela quebra.

## Como foi construído

O código foi escrito por agentes de IA, com o Claude Code, sob a especificação e a revisão que eu defini.

O método tem quatro regras. A especificação vem primeiro. Os testes saem da especificação. Quem verifica não é quem implementou. E cada mudança passa por dois revisores de IA independentes, que não veem os achados um do outro.

O backend é Java, onde eu tenho mais experiência, com Spring Boot. O banco é PostgreSQL puro, e não um serviço como o Supabase: tudo roda local por enquanto, e o destino é a AWS. O frontend é React com TypeScript, sem Next.js, porque toda tela fica atrás do login e nada precisa aparecer em buscadores.

Os testes do backend rodam contra um Postgres de verdade, com Testcontainers, e falhas injetadas de propósito mostram que eles pegam regressões.

Eu medi o método. A primeira medição mostrou que, de 19 PRs, 7 eram trabalho de processo e só 3 entregavam produto. Uma comparação entre dois jeitos de revisar achou dois defeitos que o fluxo antigo tinha deixado passar. O resultado ruim também fica aqui: pela minha própria medida, com o fluxo novo as linhas de processo subiram de 1,20 para 1,81 por linha de código e de teste. Depois disso, tirei duas ferramentas do processo.

Hoje o Betô tem o login, um cadastro e o primeiro tipo de registro, com desfazer. A fila sem conexão e a instalação como PWA estão planejadas.
