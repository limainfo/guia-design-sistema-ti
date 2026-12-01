# 03 — Assincronismo essencial: callbacks, Promises e async/await

**Origem:** Aula 1 — Ebook, pp. 19–28; Slides, pp. 29–37.  
**Objetivo:** compreender execução não bloqueante, composição e tratamento seguro de falhas.

## 0. Primeiro experimento — Promise e await sem rede

**[APROFUNDAMENTO DIDÁTICO]** Uma Promise representa um resultado futuro. O executor roda imediatamente; a continuação de await é assíncrona.

Abra `node`, digite `.editor`, cole o bloco e pressione Ctrl+D. Ou execute `node exemplos/laboratorio/03-promise.js` a partir da raiz do repositório.

```js
async function buscar() { return "Produto"; }
async function executar() {
  console.log("Início");
  const dado = await buscar();
  console.log(dado);
}
executar();
console.log("Fim síncrono");
```

Resultado esperado:

```text
Início
Fim síncrono
Produto
```

Para entender o ambiente e evitar conflitos de variáveis, consulte [Laboratório interativo](00-laboratorio-interativo.md). Os exemplos seguintes avançam para o ambiente próprio de cada tecnologia; não cole TS, TSX ou DOM diretamente no REPL do Node.

## 1. O que é assíncrono?

JavaScript costuma executar código de aplicação em uma **thread principal** por ambiente de execução; APIs do runtime e o Event Loop tornam possível **agendar** trabalho sem bloquear a pilha enquanto se espera por I/O. **Assíncrono não significa necessariamente paralelo.** Cálculo pesado executado na thread principal bloqueia a interface, ainda que esteja dentro de uma função `async`.

```js
console.log('A');
setTimeout(() => console.log('B'), 0);
console.log('C');
// A, C, B
```

```mermaid
sequenceDiagram
    participant Script as "Código principal"
    participant Stack as "Call Stack"
    participant Runtime as "APIs do runtime"
    participant Queue as "Fila de tarefas"
    Script->>Stack: console.log('A')
    Stack-->>Script: A
    Script->>Runtime: setTimeout(callback, 0)
    Script->>Stack: console.log('C')
    Stack-->>Script: C
    Runtime->>Queue: agenda callback
    Queue->>Stack: callback após liberar execução
    Stack-->>Script: B
```

**Nota:** temporizadores agendam uma execução futura; `0` não é uma garantia de execução imediata.

## 2. Callbacks e callback hell

```js
import { readFile } from 'node:fs';

readFile('arquivo.txt', 'utf8', (erro, conteudo) => {
  if (erro) {
    console.error('Falha na leitura:', erro);
    return;
  }
  console.log(conteudo);
});
```

Callbacks são importantes em APIs orientadas a eventos, mas muitos callbacks aninhados aumentam complexidade e dificultam tratamento uniforme de erros.

## 3. Promises

Uma Promise representa resultado futuro e passa por `pending`, `fulfilled` ou `rejected`. `then` transforma resultados; `catch` trata rejeições; `finally` faz limpeza.

```js
function esperar(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

esperar(100)
  .then(() => 'Finalizado')
  .then(console.log)
  .catch(console.error)
  .finally(() => console.log('Ciclo encerrado'));
```

```mermaid
stateDiagram-v2
    [*] --> Pending
    Pending --> Fulfilled: resolve(valor)
    Pending --> Rejected: reject(erro)
    Fulfilled --> [*]
    Rejected --> [*]
```

### Combinadores mais usados

| Método | Resultado | Cenário |
|---|---|---|
| `Promise.all` | resultados ordenados; rejeita se qualquer Promise rejeitar | todas as fontes são obrigatórias |
| `Promise.allSettled` | status e motivo/valor de cada operação | tolerar falhas independentes |
| `Promise.race` | primeiro resultado ou rejeição a se estabelecer | corrida entre sinais |
| `Promise.any` | primeiro sucesso; falha se todas rejeitarem | provedores alternativos |

```ts
const [usuario, pedidos] = await Promise.all([
  carregarUsuario(),
  carregarPedidos()
]);
```

**Importante:** `Promise.all` não cancela automaticamente as operações restantes quando uma rejeita.

## 4. `async`/`await`

```ts
import { readFile } from 'node:fs/promises';

async function carregarConfiguracao(): Promise<string> {
  try {
    const conteudo = await readFile('config.json', 'utf8');
    return conteudo;
  } catch (erro: unknown) {
    const mensagem = erro instanceof Error ? erro.message : 'falha desconhecida';
    throw new Error(`Não foi possível carregar configuração: ${mensagem}`);
  }
}
```

Funções `async` sempre retornam Promise. `await` suspende a **continuação da função**; não libera a CPU quando a própria operação é síncrona e intensa. `top-level await` existe em módulos ES, com requisitos de ambiente apropriados.

### Quando paralelizar e quando serializar?

```ts
// Dependentes: sequencial
const conta = await buscarConta(id);
const extrato = await buscarExtrato(conta.id);

// Independentes: concorrentes
const [categorias, destaques] = await Promise.all([
  buscarCategorias(), buscarDestaques()
]);
```

Concorrência pode reduzir latência, mas excesso de chamadas simultâneas pode saturar serviços. Considere limites de concorrência em lotes grandes.

## 5. Fetch com tratamento HTTP

```ts
interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

async function obterTodosConcluidos(): Promise<Todo[]> {
  const response = await fetch('https://jsonplaceholder.typicode.com/todos');
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const todos: unknown = await response.json();
  if (!Array.isArray(todos)) throw new Error('Formato inesperado');
  return todos
    .filter((item): item is Todo =>
      typeof item === 'object' && item !== null &&
      'completed' in item && typeof item.completed === 'boolean' &&
      'id' in item && typeof item.id === 'number' &&
      'title' in item && typeof item.title === 'string' &&
      'userId' in item && typeof item.userId === 'number')
    .filter((todo) => todo.completed);
}
```

O exemplo amplia o desafio da Aula 1 de mostrar somente TODOs completos; uma validação com Zod simplifica contratos mais complexos.

## 6. Erros comuns de assincronismo

**`forEach(async ...)` não aguarda os resultados:**

```ts
// Evite se precisa esperar todas as operações
ids.forEach(async id => { await salvar(id); });

// Execução sequencial
for (const id of ids) await salvar(id);

// Execução concorrente
await Promise.all(ids.map(id => salvar(id)));
```

**Promise sem tratamento:** sempre encaminhe rejeições para uma camada responsável. **Timeout != cancelamento de execução**: abortar o Fetch interrompe a operação cooperativa, mas não desfaz efeitos já realizados no servidor.

## 7. Exercício rápido

Ao executar o código, a ordem é `inicio`, `fim`, `microtask`, `timer`:

```js
console.log('inicio');
setTimeout(() => console.log('timer'), 0);
Promise.resolve().then(() => console.log('microtask'));
console.log('fim');
```

A explicação detalhada e os casos-limite estão em [Event Loop avançado](10-event-loop-rxjs-workers.md).
