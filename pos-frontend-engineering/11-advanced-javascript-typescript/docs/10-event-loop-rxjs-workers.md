# 10 — Event Loop avançado, RxJS e processamento paralelo

**Origem:** Aula 4 — Ebook, pp. 2–10; Slides, pp. 5–24.  
**Objetivo:** compreender agendamento, responsividade e fluxos reativos de alto volume.

## 0. Primeiro experimento — Fila de microtarefas e timers

**[APROFUNDAMENTO DIDÁTICO]** O script síncrono termina antes da microtarefa de Promise. O callback do timer roda depois. setTimeout(0) não significa executar imediatamente.

Abra `node`, digite `.editor`, cole o bloco e pressione Ctrl+D. Ou execute `node exemplos/laboratorio/10-loop.js` a partir da raiz do repositório.

```js
console.log("A");
setTimeout(() => console.log("D"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("B");
```

Resultado esperado:

```text
A
B
C
D
```

Para entender o ambiente e evitar conflitos de variáveis, consulte [Laboratório interativo](00-laboratorio-interativo.md). Os exemplos seguintes avançam para o ambiente próprio de cada tecnologia; não cole TS, TSX ou DOM diretamente no REPL do Node.

## 1. Event Loop em profundidade

O código JS síncrono é executado na pilha de chamadas. Ao término de uma tarefa e nas oportunidades de *microtask checkpoint*, o runtime executa microtarefas pendentes antes de avançar para novas tarefas e oportunidades de renderização. Uma **Promise** é um objeto de estado; os **callbacks de `.then`/`.catch`** e as continuações de `await` são agendados como microtarefas.

```mermaid
flowchart TD
    A["Executar tarefa da fila"] --> B["Call Stack executa JS"]
    B --> C{"Pilha liberada?"}
    C -->|Não| B
    C -->|Sim| D["Esvaziar microtasks"]
    D --> E{"Novas microtasks?"}
    E -->|Sim| D
    E -->|Não| F["Oportunidade de renderização (browser)"]
    F --> G["Próxima tarefa agendada"]
    G --> A
```

**Importante:** o modelo é conceitual, e cada runtime tem detalhes próprios; `process.nextTick` no Node, fases do event loop e prioridades internas podem afetar a ordem.

### Exemplo da aula 4 — ordem de execução

```js
console.log('Script start');

setTimeout(() => {
  console.log('Timeout 1');
  Promise.resolve().then(() => console.log('Promise inside Timeout 1'));
  setTimeout(() => console.log('Timeout 2'), 0);
}, 0);

Promise.resolve()
  .then(() => {
    console.log('Promise 1');
    return Promise.resolve('Promise 2');
  })
  .then(res => console.log(res));

queueMicrotask(() => console.log('Microtask 1'));
console.log('Script end');
```

**Saída esperada:**

```text
Script start
Script end
Promise 1
Microtask 1
Promise 2
Timeout 1
Promise inside Timeout 1
Timeout 2
```

Esse fluxo é um excelente exercício para explicar por que `setTimeout(..., 0)` não antecede microtarefas já enfileiradas.

## 2. Microtask starvation e bloqueio de renderização

```js
function gerarMicrotasksSemFim() {
  queueMicrotask(gerarMicrotasksSemFim);
}
// NÃO execute em uma aba com trabalho não salvo!
// gerarMicrotasksSemFim();
```

Fila de microtarefas que nunca esvazia pode adiar indefinidamente eventos, timers e renderização. `Promise.resolve().then(...)` **não torna um cálculo intensivo não bloqueante**: a callback ainda usa CPU na thread principal.

### Estratégias de mitigação

- Divida trabalho CPU-bound em lotes pequenos e devolva o controle ao navegador entre eles.
- Use **Web Workers** para processamento intenso ou contínuo.
- Debounce, throttle e audit controlam cadência de eventos; não resolvem automaticamente uso excessivo de CPU.
- Meça com DevTools → Performance: *long tasks*, interações e fases de renderização.

## 3. RxJS: observables e subscribers

RxJS modela fluxos de valores ao longo do tempo e fornece operadores para transformar e coordenar eventos assíncronos. Diferentemente de uma Promise, um Observable pode emitir **muitos valores**, ter ciclo de inscrição e ser cancelado por `unsubscribe`.

```ts
import { Observable } from 'rxjs';

const letras$ = new Observable<string>(observer => {
  observer.next('A');
  observer.next('B');
  observer.complete();
});

const subscription = letras$.subscribe({
  next: valor => console.log(valor),
  error: erro => console.error(erro),
  complete: () => console.log('fim')
});
subscription.unsubscribe();
```

**Ressalva:** Observables **cold** costumam executar o produtor para cada subscription; nem todo Observable transmite automaticamente por broadcast a todos os inscritos. Compartilhamento depende da natureza da fonte ou de operadores como `share`.

## 4. Autocomplete reativo

```ts
import { fromEvent, debounceTime, distinctUntilChanged, map, switchMap } from 'rxjs';
import { ajax } from 'rxjs/ajax';

interface Sugestao { id: string; label: string }
const input = document.querySelector<HTMLInputElement>('#busca');

if (input) {
  const subscription = fromEvent<InputEvent>(input, 'input').pipe(
    map(() => input.value.trim()),
    debounceTime(300),
    distinctUntilChanged(),
    switchMap(termo => ajax.getJSON<Sugestao[]>(
      `/api/sugestoes?q=${encodeURIComponent(termo)}`))
  ).subscribe({
    next: sugestoes => console.log(sugestoes),
    error: erro => console.error(erro)
  });
  // subscription.unsubscribe() ao encerrar o ciclo de vida
}
```

`switchMap` troca o fluxo interno quando chega novo valor, **desinscrevendo** o anterior. Se a fonte interna suporta cancelamento (como uma requisição criada por `ajax`), a operação pode ser abortada. Para Promises genéricas, *unsubscribe* não interrompe o cálculo subjacente.

```mermaid
sequenceDiagram
    participant U as "Digitação"
    participant D as "debounceTime(300)"
    participant S as "switchMap"
    participant API as "API"
    U->>D: 'ja'
    U->>D: 'java' antes de 300ms
    D->>S: 'java' após pausa
    S->>API: GET /busca?q=java
    U->>D: 'javascript'
    D->>S: 'javascript' após pausa
    S->>S: unsubscribe anterior
    S->>API: GET /busca?q=javascript
    API-->>S: lista mais recente
```

### Qual operador usar?

| Operador | Comportamento | Exemplo típico |
|---|---|---|
| `debounceTime(300)` | entrega valor após intervalo de silêncio | campo de busca |
| `throttleTime(1000)` | deixa passar primeiro valor da janela e controla os seguintes | clique repetitivo, telemetria |
| `auditTime(200)` | entrega o valor mais recente por janela | arraste, slider |
| `distinctUntilChanged()` | ignora repetições consecutivas | evitar buscar mesma string |
| `switchMap` | troca fluxo interno; cancela assinatura anterior | autocomplete com resposta mais recente |
| `concatMap` | processa operações em sequência | preservar ordem de gravações |
| `mergeMap` | concorrência de fluxos | operações independentes |
| `exhaustMap` | ignora novos disparos enquanto fluxo atual está ativo | impedir envio repetido |

No exemplo dos slides de backpressure aparecem janelas de `0 ms`; **para limitar de fato um volume de eventos, utilize uma janela positiva e justificada**.

## 5. Composição de fluxos

```ts
// Visão conceitual
// input$ = valores digitados
// click$ = cliques no botão
// click$.pipe(
//   withLatestFrom(input$),
//   map(([, valor]) => valor),
//   tap(() => apresentarCarregamento()),
//   exhaustMap(valor => enviar(valor)),
// ).subscribe(tratarResposta);
```

A composição concentra decisões de cadência, concorrência e tratamento de retorno. **Efeito colateral** em `tap` é útil para log/telemetria, mas regras de negócio críticas merecem funções explícitas e testes.

## 6. Web Workers no navegador

Workers executam JavaScript em thread separada da principal e se comunicam por `postMessage` / `onmessage`. Não têm acesso direto ao DOM. O envio de dados usa algoritmo de cópia estruturada; objetos `Transferable` (ex.: `ArrayBuffer`) podem ser transferidos sem cópia dos bytes.

**`src/worker.ts`**
```ts
self.onmessage = (event: MessageEvent<number>) => {
  const limite = event.data;
  let total = 0;
  for (let i = 0; i < limite; i++) total += i;
  self.postMessage(total);
};
```

**`src/main.ts`**
```ts
const worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
worker.onmessage = (event: MessageEvent<number>) => {
  console.log('Resultado:', event.data);
  worker.terminate();
};
worker.onerror = erro => console.error('Falha no worker', erro);
worker.postMessage(10_000_000);
```

**Observação:** esse caminho com `.ts` depende de um pipeline de bundler que suporte worker modules (como Vite). Em app sem build, o arquivo do worker precisa ser JavaScript executável.

```mermaid
sequenceDiagram
    participant UI as "Main thread / DOM"
    participant W as "Web Worker"
    UI->>W: postMessage(dados)
    Note over UI: Interface continua respondendo
    W->>W: cálculo CPU-bound
    W-->>UI: postMessage(resultado)
    UI->>UI: Atualiza interface
```

## 7. Worker Threads no Node

`node:worker_threads` permite rodar código JavaScript em threads paralelas para **tarefas intensivas de CPU**. Para operações de I/O, as APIs assíncronas usuais do Node normalmente são suficientes. Worker Threads não são *Web Workers* e não devem ser confundidos com backend ou processos externos escritos em outras linguagens.

```js
// calculo-worker.mjs
import { parentPort, workerData } from 'node:worker_threads';
let total = 0;
for (let i = 0; i < workerData.limite; i++) total += i;
parentPort.postMessage(total);
```

```js
// main.mjs
import { Worker } from 'node:worker_threads';
const worker = new Worker(new URL('./calculo-worker.mjs', import.meta.url), {
  workerData: { limite: 1_000_000 }
});
worker.on('message', resultado => console.log(resultado));
worker.on('error', console.error);
```

Para produção, monitore erro, saída, timeout, memória, pool de workers e overhead de serialização.

## 8. Decisões práticas

```mermaid
flowchart TD
    A["Tarefa lenta"] --> B{"Principal gargalo?"}
    B -->|"Rede / API"| C["async/await + AbortController"]
    B -->|"Eventos em rajada"| D["Debounce / throttle / RxJS"]
    B -->|"CPU no navegador"| E["Web Worker"]
    B -->|"CPU no Node"| F["Worker Threads / pool"]
    C --> G["Medir no DevTools / profiler"]
    D --> G
    E --> G
    F --> G
```

**Continuar:** [Padrões de projeto e estado](11-padroes-estado.md).
