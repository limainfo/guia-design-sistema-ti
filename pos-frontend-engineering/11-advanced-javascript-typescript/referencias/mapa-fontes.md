# Mapa de rastreabilidade — PDFs da disciplina

> Este mapa conecta as partes do curso aos capítulos da documentação. As páginas indicadas são as páginas dos PDFs recebidos, não os timestamps das videoaulas. O material foi reorganizado por **assunto** para consulta, sem omitir as áreas principais das quatro aulas.

## Aula 1 — Fundamentos modernos de JavaScript e TypeScript

| E-book | Slides | Tópico do curso | Documento |
|---|---|---|---|
| pp. 2–3 | pp. 5–10 | Node.js, ambiente, LTS e ferramentas | [01 — JS moderno](../docs/01-javascript-moderno.md) |
| pp. 4–5 | pp. 11–16 | ES2022+, `let`/`const`, arrow, strings | [01 — JS moderno](../docs/01-javascript-moderno.md) |
| pp. 6–8 | pp. 17–19 | Desestruturação, spread/rest, módulos | [01 — JS moderno](../docs/01-javascript-moderno.md) |
| pp. 9–18 | pp. 20–28 | TypeScript, setup, tipos, interfaces, enums | [02 — TS fundamentos](../docs/02-typescript-fundamentos.md) |
| pp. 19–25 | pp. 29–34 | Call Stack, callbacks, Promises, arquivos | [03 — Assincronismo](../docs/03-assincronismo.md) |
| pp. 26–28 | pp. 35–37 | async/await, Fetch e exercício dos TODOs | [03 — Assincronismo](../docs/03-assincronismo.md) |

## Aula 2 — Programação com JavaScript/TypeScript

| E-book | Slides | Tópico do curso | Documento |
|---|---|---|---|
| pp. 2–5 | pp. 5–11 | OO, campos privados, construtores, composição | [04 — OO e tipos](../docs/04-oo-tipagem-avancada.md) |
| pp. 6–8 | pp. 12–15 | Generics, restrição de tipos, Repository | [04 — OO e tipos](../docs/04-oo-tipagem-avancada.md) |
| pp. 8–12 | pp. 16–22 | Union, Intersection, discriminated union, guards, `never` | [04 — OO e tipos](../docs/04-oo-tipagem-avancada.md) |
| pp. 13–22 | pp. 23–30 | DOM, Vite, eventos, Clipboard, Drag and Drop, storage | [05 — Browser e Fetch](../docs/05-browser-fetch.md) |
| pp. 23–27 | pp. 31–34 | Busca, filtro, AbortController, retry, streaming | [05 — Browser e Fetch](../docs/05-browser-fetch.md) |
| pp. 28–30 | pp. 35–39 | `node:test`, Jest, spies, mocks, snapshots | [06 — Testes](../docs/06-testes.md) |

## Aula 3 — Bundlers e React com TS

| E-book | Slides | Tópico do curso | Documento |
|---|---|---|---|
| pp. 2–6 | pp. 5–10 | Bundling, build, tree shaking, code splitting | [07 — Build e performance](../docs/07-build-performance.md) |
| pp. 7–10 | p. 11 | Webpack, dependências, Vite versus Webpack | [07 — Build e performance](../docs/07-build-performance.md) |
| pp. 11–18 | pp. 12–19 | TSX, props, estado, hooks, generics, ESLint | [08 — React](../docs/08-react-typescript.md) |
| pp. 19–21 | pp. 20–21 | Todo App e desafio de remoção | [08 — React](../docs/08-react-typescript.md) |
| pp. 22–24 | pp. 22–27 | Express, Prisma, SQLite e migração | [09 — Arquitetura](../docs/09-arquitetura-integracao.md) |
| pp. 25–30 | pp. 28–35 | Clean Code, camadas, SOLID e Zod | [09 — Arquitetura](../docs/09-arquitetura-integracao.md) |
| p. 31 | pp. 36–37 | Integração frontend/backend e testes de integração | [09 — Arquitetura](../docs/09-arquitetura-integracao.md) e [06 — Testes](../docs/06-testes.md) |

## Aula 4 — Domínio avançado em JavaScript e TypeScript

| E-book | Slides | Tópico do curso | Documento |
|---|---|---|---|
| pp. 2–4 | pp. 5–12 | Event Loop, micro/macro, starvation, DevTools | [10 — Event Loop, RxJS e Workers](../docs/10-event-loop-rxjs-workers.md) |
| pp. 5–8 | pp. 13–18 | RxJS, autocomplete, backpressure, composição | [10 — Event Loop, RxJS e Workers](../docs/10-event-loop-rxjs-workers.md) |
| p. 9 | pp. 19–21 | Web Workers e Worker Threads | [10 — Event Loop, RxJS e Workers](../docs/10-event-loop-rxjs-workers.md) |
| pp. 10–11 | pp. 22–30 | `keyof`, generics, mapped types, decorators | [11 — Padrões e estado](../docs/11-padroes-estado.md) |
| pp. 12–13 | pp. 31–40 | Singleton, Factory, Strategy, Observer, Builder | [11 — Padrões e estado](../docs/11-padroes-estado.md) |
| pp. 13–14 | pp. 41–49 | Redux Toolkit, RTK Query e mocks de API | [11 — Padrões e estado](../docs/11-padroes-estado.md) |

## Material complementar

O PDF **Materiais Complementares.pdf**, de uma página, contém uma referência de acesso a material externo e uma senha de acesso, mas **não inclui textos, códigos ou exercícios adicionais** disponíveis para análise local. Por isso, os exemplos deste repositório foram escritos a partir dos oito PDFs de aula, sem atribuir conteúdo não consultado ao material complementar.

## Conteúdos de aprofundamento

Itens como React com cleanup de Fetch, guardas de validação, `Retry-After`/idempotência, arquitetura atual do Vite 8, TypeScript 7 e alertas sobre RxJS cold/hot **não representam necessariamente formulações do docente**: foram adicionados para evitar recomendações desatualizadas ou incompletas no cotidiano de engenharia. A justificativa e as fontes públicas estão em [Atualizações 2026](atualizacoes-2026.md).

## Complementos da revisão didática v2

| Capítulo | Base |
|---|---|
| 00 | Aula 1: configuração Node; REPL e metodologia acrescentados |
| 12 | Aula 3, Ebook pp. 25–28: Clean Code; KISS/YAGNI e exemplos próprios complementares |
| 13 | Aula 3, Ebook pp. 29–30: SOLID; laboratórios próprios |
| 14 | Aula 4, Ebook pp. 12–13 e slides de padrões; Repository na Aula 2; exemplos próprios |

As primeiras experiências dos capítulos 01–11 são complementos didáticos, não transcrições dos PDFs.
