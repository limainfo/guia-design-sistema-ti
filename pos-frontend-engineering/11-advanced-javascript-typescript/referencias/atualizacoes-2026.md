# Atualizações técnicas e ressalvas — revisão de 29/11/2026

**Critério:** não reescrever silenciosamente o que foi ensinado. Registrar a formulação original, o estado atual verificado e o efeito prático para projetos novos/legados.

| Tema | Formulação dos PDFs | Contexto atual e orientação |
|---|---|---|
| Node | aula utiliza Node 22 LTS como referência | **Node 26 LTS**, Node 24/22 ainda listados como LTS em novembro de 2026; escolha linha suportada compatível com as dependências. [Node Releases](https://nodejs.org/en/about/previous-releases) |
| Vite | desenvolvimento com esbuild; build com Rollup | **Vite 8 adota Rolldown** para unificar o bundler e Oxc para transformação. [Anúncio](https://vite.dev/blog/announcing-vite8) e [Migração](https://vite.dev/guide/migration) |
| TypeScript | TypeScript básico na trilha ES2022+ | **TypeScript 7.0** lançado em 2026, com compilador nativo; **7.1 beta** em outubro de 2026. Verificar compatibilidade de ferramentas/transformers antes de atualizar. [TS 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) e [TS 7.1 beta](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1-beta/) |
| Tipagem no Vite | Vite transpila TS | Vite **não faz type-checking completo no processo de transformação**. Usar `tsc --noEmit` ou integração de checagem separada. [Documentação](https://vite.dev/guide/features) |
| Bundling | agrupar tudo em um arquivo reduz requisições | ESM/HTTP2/HTTP3 e chunking tornam performance multifatorial; code splitting e cache podem favorecer vários arquivos pequenos; medir resultados |
| Webpack x Vite | Webpack recompila tudo; Vite apenas módulo alterado | comparar **configuração e versão reais**; Webpack também dispõe de HMR e incremental builds |
| `const` | referência imutável | correto para a **ligação**; não garante mutabilidade profunda |
| Import ES `{ name }` | associado visualmente a destructuring | sintaxe de `import` **não é destructuring**, ainda que parecida |
| Browser storage com generics | função `load<T>()` retorna `T` | anotação genérica não valida texto `JSON.parse`; retornar `unknown` até validar schema |
| RxJS | Observable transmite valores a todos os subscribers | observables podem ser **cold** ou **hot**; broadcast não é universal |
| `switchMap` | cancela a requisição anterior | cancela **subscription interna**; cancelar a operação subjacente depende do Observable/produtor |
| `throttleTime(0)` | exemplo para limitar eventos | para demonstrar contenção efetiva, usar janela positiva e testar cadência |
| Decorators | exemplo de memoização via decorator | há modelo **standard** e modelo **legado**; opções e assinaturas diferem |
| React `useState` | toda atualização força a renderização | React pode ignorar novo estado igual ao anterior (`Object.is`); render não implica recarregar página |
| React fetch em efeito | simples `useEffect` + `fetch` | tratar race condition, cleanup, validação e erros; bibliotecas/frameworks oferecem cache e deduplicação. [React](https://react.dev/reference/react/useEffect) |
| Requisições com retry | repetir em falha de API | apenas falhas transitórias e operações idempotentes ou com chave de idempotência; não duplicar `POST` |
| Worker Threads | glossário associa workers a backend em geral | **Worker Threads** são threads JS do runtime Node, não um sinônimo de back-end ou de linguagem servidor |

## Regras de manutenção

1. **Versionar a data de revisão** sempre que editar esta página.
2. **Não colocar números de benchmark como verdade universal.** O curso usa medições específicas com Day.js/Moment e Vite/Webpack, que dependem do projeto e das versões.
3. **Validar breaking changes** no changelog antes de propor atualização de pacote.
4. **Testar snippets em projeto limpo**, com versão de Node/TS fixada e lockfile quando possível.
5. **Preservar o objetivo do curso**: explicar fundamentos e práticas, mesmo quando uma ferramenta específica muda.

## Fontes primárias públicas

- Node.js Releases: <https://nodejs.org/en/about/previous-releases>
- Vite 8 (release): <https://vite.dev/blog/announcing-vite8>
- Vite (features e typecheck): <https://vite.dev/guide/features>
- Vite (guia de migração): <https://vite.dev/guide/migration>
- TypeScript 6.0: <https://www.typescriptlang.org/docs/handbook/release-notes/typescript-6-0.html>
- TypeScript 7.0: <https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/>
- TypeScript 7.1 beta: <https://devblogs.microsoft.com/typescript/announcing-typescript-7-1-beta/>
- React `useEffect`: <https://react.dev/reference/react/useEffect>
- React efeitos: <https://react.dev/learn/synchronizing-with-effects>
- MDN Event Loop: <https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model>
- RxJS: <https://rxjs.dev/guide/overview>

## Escopo das fontes da disciplina

Os livros e slides da IMPACTA são as **fontes-base** dos 11 capítulos. As referências acima **não substituem** os PDFs: documentam apenas detalhes atualizados, distinções importantes ou correções de formulações que poderiam causar erros de implementação.
