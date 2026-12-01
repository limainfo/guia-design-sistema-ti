# Advanced JavaScript + TypeScript

> **Base de conhecimento técnico** | Engenharia Frontend • Arquitetura • Qualidade • Consultas frequentes  
> **Idioma:** português (Brasil) | **Revisão:** 01/12/2026 — revisão didática v2 | **Formato:** Markdown + Mermaid (GitHub)

## Propósito

Este repositório transforma as **quatro aulas da disciplina Advanced JavaScript & TypeScript**, ministradas por **Rafael Nogueira Leme**, em documentação para **estudo e uso profissional recorrente**. O conteúdo parte dos oito PDFs de e-books e slides enviados, além da capa de materiais complementares. Preserva os temas e exemplos centrais do curso, mas aprofunda decisões arquiteturais, cuidados de segurança, tratamento de erros, tipagem, performance e manutenção.

> **Leitura importante:** os blocos marcados **[CURSO]** representam conceitos do material; **[APROFUNDAMENTO]** acrescentam contexto didático e aplicações práticas; **[ATUALIZAÇÃO 2026]** indicam mudanças confirmadas em documentação oficial posterior à gravação. Exemplos de código são didáticos; para produção, aplique testes, políticas de segurança e configurações específicas do projeto.

## Comece aqui — trilha didática v2

1. [Laboratório interativo: Node.js REPL e TypeScript](docs/00-laboratorio-interativo.md) — equivalente ao JShell, com comandos e resultados.
2. Faça o primeiro experimento (seção 0) de cada capítulo antes dos exemplos de framework.
3. Estude [Clean Code](docs/12-clean-code.md), [SOLID](docs/13-solid.md) e [Design Patterns](docs/14-design-patterns.md) com exemplos próprios, explicações e diagramas.
4. Consulte [os laboratórios executáveis](exemplos/laboratorio/README.md) e retorne aos capítulos originais para aplicações maiores.

A versão v2 mantém os capítulos anteriores e acrescenta uma camada de aprendizado progressivo. Os novos exemplos são independentes e foram verificados localmente; os códigos avançados anteriores continuam como referência e podem exigir projeto, dependências ou navegador. Não há promessa de que todo fragmento avançado seja um programa autônomo.

## Acesso por assunto

| Necessidade prática | Onde consultar |
|---|---|
| `let`, `const`, funções, `this`, desestruturação, spread/rest e módulos | [Aula 1 — JS moderno](docs/01-javascript-moderno.md) |
| TypeScript, `tsconfig`, interfaces, união e inferência | [Aula 1 — TypeScript](docs/02-typescript-fundamentos.md) |
| Promise, `async/await`, Event Loop básico | [Aula 1 — Assincronismo](docs/03-assincronismo.md) |
| OO, `#private`, generics, repositórios, unions discriminadas, `never` | [Aula 2 — Tipagem avançada](docs/04-oo-tipagem-avancada.md) |
| DOM, formulários, armazenamento, Fetch, cancelamento e retries | [Aula 2 — Browser e APIs](docs/05-browser-fetch.md) |
| `node:test`, Jest, mocks, snapshots | [Aula 2 — Testes](docs/06-testes.md) |
| Vite, Webpack, tree shaking, code splitting e bundles | [Aula 3 — Build](docs/07-build-performance.md) |
| React, TSX, `useState`, props, hooks, listas e todo app | [Aula 3 — React + TS](docs/08-react-typescript.md) |
| Express, Prisma, Zod, SOLID, integração frontend/backend | [Aula 3 — Arquitetura](docs/09-arquitetura-integracao.md) |
| Microtasks, starvation, RxJS e workers | [Aula 4 — Concorrência e reatividade](docs/10-event-loop-rxjs-workers.md) |
| `keyof`, mapped types, decorators, padrões, Redux e RTK Query | [Aula 4 — Tópicos avançados](docs/11-padroes-estado.md) |
| Clean Code — nomes, coesão, DRY, pureza e refatoração | [Capítulo 12](docs/12-clean-code.md) |
| SOLID — siglas, contratos e cinco laboratórios | [Capítulo 13](docs/13-solid.md) |
| Singleton, Factory, Strategy, Observer, Builder, Repository | [Capítulo 14](docs/14-design-patterns.md) |
| Sintaxe de consulta imediata | [Guia rápido](referencias/guia-rapido.md) |
| Erros comuns, sintomas e correções | [Troubleshooting](referencias/troubleshooting.md) |
| Alterações e ressalvas do material | [Atualizações 2026](referencias/atualizacoes-2026.md) |
| Localização dos temas nos PDFs | [Mapa de rastreabilidade](referencias/mapa-fontes.md) |
| Definições de termos | [Glossário](referencias/glossario.md) |
| Simulados, desafios e gabarito | [Exercícios](exercicios/questoes-e-desafios.md) |

## Trilha de leitura

```mermaid
flowchart TD
    Z["Laboratório Node REPL"] --> A["JavaScript moderno"]
    A --> B["TypeScript e tsconfig"]
    B --> C["Assincronismo"]
    C --> D["OO e tipagem avançada"]
    D --> E["Browser APIs e Fetch"]
    E --> F["Testes automatizados"]
    F --> G["Bundlers e performance"]
    G --> H["React + TypeScript"]
    H --> I["API, arquitetura e SOLID"]
    I --> CC["Clean Code e SOLID"]
    CC --> J["Event Loop, RxJS e Workers"]
    J --> K["Design Patterns e gerenciamento de estado"]
    K --> DP["Laboratórios de padrões"]
```

## Conjunto de fontes da disciplina

| Fonte | Conteúdo predominante |
|---|---|
| Aula 1 — Ebook, 28 páginas; Slides, 38 páginas | JS ES2022+, TS básico, setup, módulos, callbacks, Promise, async/await, Fetch |
| Aula 2 — Ebook, 30 páginas; Slides, 40 páginas | Classes, herança/composição, generics, unions, type guards, DOM, armazenamento, Fetch avançado e testes |
| Aula 3 — Ebook, 31 páginas; Slides, 37 páginas | Bundlers, Webpack/Vite, React TSX, hooks, ESLint, Express/Prisma, Clean Code, SOLID e integração |
| Aula 4 — Ebook, 14 páginas; Slides, 50 páginas | Event Loop aprofundado, RxJS, Web Workers, tipos avançados, padrões de projeto, Redux/RTK Query |
| Materiais Complementares, 1 página | Indicação de material complementar protegido por acesso; **não contém o conteúdo técnico adicional** |

*As contagens são as páginas indicadas nos PDFs; a extração automática pode incluir uma página final em branco.*

## Critérios de qualidade

1. **Exemplos tipados:** os tipos e resultados devem ser claros; eventuais simplificações são identificadas.
2. **Tratar as bordas:** `null`, `undefined`, erros HTTP, abortos, race conditions e limpeza de recursos.
3. **Não confundir tipagem com validação:** TypeScript verifica durante o desenvolvimento; JSON externo ainda precisa de validação em runtime.
4. **Separação de camadas:** componente de interface, aplicação, domínio e infraestrutura cumprem responsabilidades distintas.
5. **Performance mensurável:** comparar bundle, execução e rede; evitar conclusões universais baseadas num benchmark pontual.
6. **Diagramas versionáveis:** todos os diagramas são Mermaid renderizáveis diretamente no GitHub.

## Como usar os exemplos

Arquivos em [`exemplos/`](exemplos/) demonstram execução local com Node ou navegador. Para executar snippets TS, crie um projeto com `npm init -y`, `npm i -D typescript` e `npx tsc --init`; use `npx tsc --noEmit` para verificar tipos. Para React e browser, use um projeto Vite com template TypeScript. Os códigos nos capítulos são independentes, exceto quando claramente indicada a estrutura de arquivos.

## Referências oficiais para manter o repositório atualizado

- JavaScript: <https://developer.mozilla.org/pt-BR/docs/Web/JavaScript>
- ECMAScript: <https://tc39.es/ecma262/>
- TypeScript Handbook: <https://www.typescriptlang.org/docs/handbook/intro.html>
- Node.js: <https://nodejs.org/en/about/previous-releases>
- Vite: <https://vite.dev/guide/>
- React: <https://react.dev/learn>
- RxJS: <https://rxjs.dev/guide/overview>
- Web APIs: <https://developer.mozilla.org/en-US/docs/Web/API>
- Redux Toolkit: <https://redux-toolkit.js.org/>

---

**Política editorial:** preservar os conceitos da disciplina, corrigir imprecisões com justificativa, separar fatos verificados de orientações práticas e atualizar periodicamente os links externos. Os fundamentos são explicados no próprio material; links externos servem para atualização e casos específicos. Não é reprodução integral dos livros e slides.
