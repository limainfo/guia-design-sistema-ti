# Padrão editorial — manutenção da documentação

## Convenções

- **Idioma:** português do Brasil; manter termos originais como *Event Loop*, *type narrowing* e *tree shaking* entre parênteses quando ajudarem.
- **Estrutura de capítulos:** origem, objetivo, fundamentação, código, implicações práticas, diagrama quando relevante, armadilhas e links.
- **Precisão:** fonte da aula e material externo devem ser distinguíveis; não substituir conteúdo do curso silenciosamente.
- **Atualização:** registrar mudança de ferramenta e link oficial em `referencias/atualizacoes-2026.md` com data.
- **Mermaid:** preferir `flowchart`, `sequenceDiagram`, `classDiagram` e `stateDiagram-v2`; labels curtos, direção explícita, sem depender de imagem externa.
- **Exemplos:** snippets com nomes claros, `unknown` em fronteiras de dados não confiáveis, `response.ok` no Fetch e tratamento de falhas importante.
- **Revisão:** conferir links relativos, sintaxe dos fences e exemplos executáveis antes de publicar.

## Checklist para PR

- [ ] O conceito está ligado à aula ou identificado como aprofundamento?
- [ ] Há exemplo realista com tratamento de borda?
- [ ] Mermaid está bem formado e é compreensível sem imagem?
- [ ] As recomendações dependentes de versão apontam para documentação atual?
- [ ] O capítulo é útil para consulta rápida por busca no GitHub?
