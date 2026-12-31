---
whatItIs: "Um app pessoal de finanças que lê faturas, extratos e contracheques com IA e mostra para onde o dinheiro vai."
description: "A história do Out of the Rabbit Hole: um app pessoal de finanças que lê documentos com IA, e as decisões de engenharia por trás dele."
---

## Decisões de engenharia

### O banco é a fonte da verdade, mesmo editado por fora

**O problema.** Os dados podem mudar por fora do app: uma correção feita à mão no banco, por exemplo. Se o app confiar na cópia que tem em memória, a próxima gravação passa por cima dessa mudança.

**A escolha.** O Postgres é a fonte da verdade. Um gatilho aumenta um número de revisão a cada escrita, venha de onde vier. Cada mudança do app roda numa transação só: trava a revisão, recarrega os dados se a cópia estiver velha, grava só as linhas que mudaram e tenta de novo em caso de deadlock. Os testes cobrem a edição feita por fora do app.

**O que foi descartado.** O primeiro desenho previa MongoDB e foi substituído por este. Com o Postgres, a revisão, as transações e as restrições ficam no próprio banco, e não no código do app.

**O que aprendi.** A memória do app tem de ser só uma cópia de leitura. Assim, uma edição feita por fora aparece sozinha na tela, e o app nunca passa por cima dela.

### As restrições do banco saem dos tipos do código

**O problema.** Os valores que um campo aceita ficam escritos em dois lugares: nos tipos do TypeScript e nas restrições do banco. Quando um valor novo entra só num deles, o erro aparece tarde, numa gravação recusada.

**A escolha.** As restrições `CHECK` do banco são geradas a partir dos tipos de união do TypeScript. Uma função auxiliar, conferida na compilação, faz a construção falhar se faltar algum membro de uma união.

**O que foi descartado.** Conferir os valores só no app, que ignoraria o que não cabe nos tipos. O banco e as telas discordariam até alguém corrigir o registro.

**O que aprendi.** O compilador também pode proteger o banco. O valor que falta aparece na construção, e não numa gravação recusada mais tarde.

### A IA propõe, e eu aceito

**O problema.** Um modelo que lê uma fatura pode errar um valor, e um erro gravado direto muda todos os números que dependem dele.

**A escolha.** A leitura sai do modelo como saída estruturada, num esquema fixo, e nenhuma mudança proposta pela IA é aplicada sem eu aceitar. Depois de aceita, o app mostra quais números mudaram. Todos os números são recalculados a partir dos documentos e de um registro de correções, em ordem de tempo. O modelo fica atrás de uma interface, e os testes usam um modelo simulado e um Postgres em memória. Foi com esse modelo simulado que a leitura por IA foi verificada: a leitura de um documento real, com uma chave de API, ainda não foi testada.

**O que foi descartado.** Deixar o modelo gravar direto o que leu.

**O que aprendi.** O esquema da saída estruturada muda o desenho dos dados. Sem campos opcionais, o que não existe no documento precisa de um valor combinado, como vazio ou zero.

![Uma conversa no app: eu digo que um jantar não foi delivery, e a IA propõe mudar a compra de categoria. Os valores de antes e de depois aparecem, com os botões Aplicar e Manter como está.](./proposal.png "Uma mudança proposta pela IA, à espera de ser aceita. Dados fictícios.")

## Como foi construído

O código foi escrito por agentes de IA, sob a especificação e a revisão que eu defini.

O meu papel foi decidir o que construir, aprovar o documento de desenho, definir como cada parte seria verificada e decidir a arquitetura. Os agentes escolheram os padrões que eu deixei em aberto e registraram cada decisão.

O app é escrito em TypeScript da tela ao servidor, com o mesmo modelo de dados nos dois, em React e Express. O Postgres ganhou do MongoDB por ser mais simples de operar numa máquina só: tem transações sem conjunto de réplicas e guarda até os arquivos originais. O SDK da Anthropic fala com o modelo, com saída estruturada, para a leitura sair sempre no mesmo formato.

Nos testes, o Postgres roda em memória, sem Docker. Os testes cobrem as rotas da API, as restrições do banco, as edições feitas por fora do app e cada tela, no computador e no celular. Uma demonstração roda com dados fictícios e sem chave de API.

![O gasto de outubro por categoria: mercado, delivery, compras online e eletrônicos, cada uma com uma barra e a comparação com a média dos três meses anteriores.](./spending.png "Para onde o dinheiro vai, por categoria. Dados fictícios.")
