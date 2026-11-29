# Revisão e exercícios — Advanced JavaScript + TypeScript

**Finalidade:** revisão de prova **e** avaliação de competências práticas. Tente responder antes de consultar o gabarito. Questões foram elaboradas a partir dos conteúdos das quatro aulas e de seus aprofundamentos.

## A. Questões conceituais

1. Um objeto declarado com `const` pode ter suas propriedades alteradas? Por quê?
2. Qual diferença relevante existe entre `function` e arrow function em relação a `this`?
3. Qual o resultado de `const b = {...a}` quando `a` possui propriedades que são objetos?
4. Como TypeScript difere de validação runtime de dados recebidos por JSON?
5. Qual a diferença entre `unknown` e `any`?
6. Qual a diferença entre `string | undefined` e uma propriedade opcional `email?: string`?
7. Como generics preservam a relação de tipos entre entrada e saída?
8. Por que `never` ajuda quando se adiciona um estado numa discriminated union?
9. Qual diferença prática entre `private` do TS e `#private` do JavaScript?
10. Cite um exemplo em que composição seja preferível a herança.
11. Qual a diferença entre `Promise.all` e `Promise.allSettled`?
12. Qual a ordem esperada: código síncrono, microtasks, tarefas dos timers?
13. Por que `fetch('/api')` geralmente não rejeita a Promise ao receber 404?
14. O que faz `AbortController`? Ele desfaz inserção já feita no banco de dados?
15. Por que o retry de um `POST` pode duplicar registros?
16. O que um bundler faz além de concatenar arquivos JS? O resultado será sempre um bundle único?
17. O que mudou na arquitetura do Vite 8 em relação ao material da aula 3?
18. Por que um React `setState` que muta o mesmo array pode causar falhas de atualização?
19. Quando usar `switchMap` e quando usar `concatMap` no RxJS?
20. Quando Web Worker ou Worker Thread é mais apropriado que `async/await` comum?

## B. Leitura de código: indique a saída

### Exercício 1 — spread e referências

```js
const original = { perfil: { ativo: true } };
const copia = { ...original };
copia.perfil.ativo = false;
console.log(original.perfil.ativo);
```

### Exercício 2 — microtasks

```js
console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');
```

### Exercício 3 — nullish coalescing

```js
console.log(0 ?? 10);
console.log(0 || 10);
console.log('' ?? 'fallback');
```

### Exercício 4 — type narrowing

```ts
type Resposta =
  | { ok: true; dados: string[] }
  | { ok: false; erro: string };

function exibir(resposta: Resposta): string {
  if (!resposta.ok) return resposta.erro;
  return `${resposta.dados.length} resultados`;
}
```

**Pergunta:** por que o acesso a `.dados` é válido apenas no segundo ramo?

## C. Desafios práticos

### Desafio 1 — TODOs concluídos (Aula 1)

Implemente `buscarTodosConcluidos()` com Fetch, tipo `Todo`, verificação de status HTTP e filtragem por `completed === true`. **Critérios:** erros tratados; função retorna `Promise<Todo[]>`; não use `any`.

### Desafio 2 — Autocomplete sem respostas antigas (Aulas 2 e 4)

Crie busca de produtos com debounce de 300ms e cancelamento da requisição anterior. Faça duas versões: `AbortController` nativo e RxJS com `switchMap`. **Critérios:** evitar resultados obsoletos, mostrar `loading/error`, limpar recursos ao desmontar componente.

### Desafio 3 — Repositório genérico (Aula 2)

Crie `Repository<T extends { id: number }>` com `add`, `getById`, `getAll` e `remove`. **Critérios:** retorno de busca pode ser `undefined`; não permitir objetos sem `id`; cobrir duplicidade de ID por regra explícita.

### Desafio 4 — Todo App React (Aula 3)

Amplie o Todo App com edição de título, filtro por concluídas e persistência em localStorage. **Critérios:** estado imutável, dados recuperados validados, listas com keys estáveis, testes de remoção/edição.

### Desafio 5 — API em camadas (Aula 3)

Crie endpoint `POST /produtos` com schema Zod, `ProdutoService` e `ProdutoRepository`. **Critérios:** erro 400 ao validar, 201 ao criar, lógica de serviço sem import de Express, repo fake para testes.

### Desafio 6 — Contenção de CPU (Aula 4)

Implemente cálculo demorado no browser, primeiro na thread principal e depois em Web Worker. **Critérios:** medir responsividade com DevTools, exibir progresso/resultado e encerrar worker corretamente.

### Desafio 7 — Cache remoto (Aula 4)

Implemente `listarUsuarios` e `criarUsuario` no RTK Query, com tags e invalidação de cache. **Critérios:** UI cobre `loading`, `error`, `empty` e `success`; sem duplicar cópia manual dos mesmos dados no Redux.

---

## Gabarito comentado

### Questões A

1. **Sim.** `const` impede reatribuir a ligação, não congelar a estrutura interna.
2. `function` pode receber `this` de acordo com a invocação; arrow usa `this` léxico e não é construtora.
3. A cópia é superficial: propriedades aninhadas preservam referências compartilhadas.
4. TS analisa tipos no desenvolvimento; runtime precisa validar entrada externa, por exemplo com Zod.
5. `unknown` exige refinar/validar antes de usar; `any` ignora checagens.
6. `email?: string` pode estar ausente; `email: string | undefined` exige a chave, admitindo ausência de valor.
7. Uma variável genérica `T` atravessa parâmetros, retornos e restrições de tipo, mantendo precisão.
8. `never` força tratamento de todas as variantes quando uma é adicionada ao contrato.
9. `private` é restrição de compilação; `#private` tem privacidade efetiva no JS de runtime.
10. Carro com motor que implementa `Motor` permite trocar a implementação sem subclassificar a classe do carro.
11. `all` rejeita quando alguma rejeita; `allSettled` aguarda todos e devolve os respectivos estados.
12. Primeiro síncrono; depois microtasks do checkpoint; timers entram em tarefas posteriores (detalhes dependem do runtime).
13. Fetch resolve `Response` mesmo em falhas HTTP; use `response.ok`/`status`.
14. Aborta a operação cooperativa local; não garante rollback de efeitos no servidor.
15. Porque uma resposta pode falhar após o servidor confirmar a gravação. Use idempotência e política adequada.
16. Analisa grafo de módulos, otimiza, divide chunks, transforma assets; pode gerar múltiplos chunks.
17. Vite 8 usa Rolldown e Oxc, em vez da combinação histórica esbuild/Rollup.
18. A referência continua a mesma, e React pode não detectar atualização de estado como esperado.
19. `switchMap` para última resposta relevante; `concatMap` para executar todas em ordem.
20. Quando o trabalho é CPU-bound e compromete a responsividade da thread principal.

### Questões B

1. `false` — propriedade aninhada compartilhada após spread superficial.
2. `1`, `4`, `3`, `2` — síncrono, microtask, timer.
3. `0`, `10` e string vazia — `??` só substitui `null`/`undefined`.
4. A propriedade discriminadora `ok` permite ao TypeScript estreitar a união a cada ramo.

### Pontos de revisão prioritários

Se errou as questões **3, 4, 8, 13, 17, 18, 19 ou 20**, revise os capítulos respectivos, pois representam erros frequentes de engenharia, não apenas definições de prova.
