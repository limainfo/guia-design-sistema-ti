# 14 — Design Patterns: problemas recorrentes e soluções reutilizáveis

**Origem:** Aula 4, Ebook pp. 12–13 e slides de padrões. **[APROFUNDAMENTO DIDÁTICO]** Repository também aparece na Aula 2; EventBus nos slides da Aula 4. Um padrão de projeto descreve uma solução recorrente, com contexto e consequências. Não é código obrigatório, nem uma biblioteca. Padrões criacionais organizam a criação de objetos; comportamentais organizam colaboração e algoritmos. Repository é um padrão de acesso a dados, não um dos 23 padrões GoF.

## 1. Singleton — instância única

**Problema:** vários módulos precisam compartilhar uma configuração ou logger. Criar instâncias independentes pode gerar configurações divergentes. **Solução:** oferecer um ponto de acesso que devolve a mesma instância. Antes: `new Logger()` em cada módulo. Depois: acesso controlado. Em JS, um módulo exportando uma instância frequentemente é suficiente. A unicidade vale apenas no contexto de execução/módulo, não entre processos ou workers.

### Comparar identidades

`===` compara referências de objetos. O construtor privado em TS impede criação direta no código tipado. O exemplo JS controla a criação por closure.

**JavaScript — cole o bloco no REPL (`.editor`) ou execute `node exemplos/laboratorio/14-01-singleton.js`.**

```js
const obterLogger = (() => {
  let instancia;
  return () => instancia ??= { log: msg => console.log(msg) };
})();
const a = obterLogger();
const b = obterLogger();
console.log(a === b);
a.log("Aplicação iniciada");
```

Resultado esperado:

```text
true
Aplicação iniciada
```

**TypeScript — mesma ideia com contrato estático:**

```ts
class Logger {
  private static instancia: Logger | undefined;
  private constructor() {}
  static obter(): Logger { return Logger.instancia ??= new Logger(); }
  log(msg: string): void { console.log(msg); }
}
console.log(Logger.obter() === Logger.obter());
Logger.obter().log("Aplicação iniciada");
```

Verifique com `npx tsc --strict --target ES2022 --noEmit exemplos/laboratorio/14-01-singleton.ts`.

```mermaid
flowchart LR
    A[Módulo A] --> C[obterLogger]
    B[Módulo B] --> C
    C --> D[Mesma instância]
```

**Uso frontend:** configuração compartilhada. **Evite:** estado global mutável difícil de limpar entre testes; prefira DI quando não há necessidade de unicidade.

## 2. Factory — centralizar a criação

**Problema:** o consumidor precisa construir um objeto diferente dependendo da configuração. Antes: vários componentes repetem `if` e `new`. Depois: a fábrica concentra a decisão e devolve objetos com o mesmo contrato. O exemplo do curso é uma fábrica simples (Simple Factory), não necessariamente o Factory Method GoF, que delega a criação a subclasses.

### Criar diferentes canais de mensagem

A fábrica escolhe a implementação; o consumidor apenas usa `enviar`.

**JavaScript — cole o bloco no REPL (`.editor`) ou execute `node exemplos/laboratorio/14-02-factory.js`.**

```js
function criarCanal(tipo) {
  if (tipo === "console") return { enviar: msg => `Console: ${msg}` };
  if (tipo === "visual") return { enviar: msg => `Visual: ${msg}` };
  throw new Error("Canal inválido");
}
console.log(criarCanal("console").enviar("Olá"));
console.log(criarCanal("visual").enviar("Olá"));
```

Resultado esperado:

```text
Console: Olá
Visual: Olá
```

**TypeScript — mesma ideia com contrato estático:**

```ts
interface Canal { enviar(msg: string): string }
function criarCanal(tipo: "console" | "visual"): Canal {
  return tipo === "console" ? { enviar: msg => `Console: ${msg}` } : { enviar: msg => `Visual: ${msg}` };
}
console.log(criarCanal("visual").enviar("Olá"));
```

Verifique com `npx tsc --strict --target ES2022 --noEmit exemplos/laboratorio/14-02-factory.ts`.

```mermaid
flowchart LR
    A[Consumidor] --> B[Fábrica]
    B -->|console| C[Canal console]
    B -->|visual| D[Canal visual]
```

**Uso frontend:** selecionar adaptador de API ou componente conforme configuração. **Evite:** esconder uma criação trivial sem alternativas.

## 3. Strategy — trocar comportamento

**Problema:** um algoritmo tem várias versões (desconto, ordenação, validação). Antes: condicionais no consumidor. Depois: cada estratégia é independente e o contexto delega a execução. Diferente da Factory, Strategy decide como executar, não qual objeto criar.

### Trocar algoritmo durante a execução

O carrinho mantém o subtotal e recebe outra estratégia sem mudar sua lógica.

**JavaScript — cole o bloco no REPL (`.editor`) ou execute `node exemplos/laboratorio/14-03-strategy.js`.**

```js
class Carrinho {
  constructor(estrategia) { this.estrategia = estrategia; }
  total(valor) { return this.estrategia(valor); }
}
const carrinho = new Carrinho(valor => valor);
console.log(carrinho.total(100));
carrinho.estrategia = valor => valor * 0.9;
console.log(carrinho.total(100));
```

Resultado esperado:

```text
100
90
```

**TypeScript — mesma ideia com contrato estático:**

```ts
type Estrategia = (valor: number) => number;
class Carrinho {
  constructor(public estrategia: Estrategia) {}
  total(valor: number): number { return this.estrategia(valor); }
}
const c = new Carrinho(v => v);
console.log(c.total(100));
c.estrategia = v => v * 0.9;
console.log(c.total(100));
```

Verifique com `npx tsc --strict --target ES2022 --noEmit exemplos/laboratorio/14-03-strategy.ts`.

```mermaid
flowchart LR
    A[Carrinho] --> B[Contrato de estratégia]
    B --> C[Sem desconto]
    B --> D[Desconto VIP]
```

**Uso frontend:** filtros, ordenação, cálculo de preços. **Evite:** abstrair um único algoritmo que não varia.

## 4. Observer — notificar interessados

**Problema:** quando um estado muda, várias partes precisam reagir. Antes: a origem chama diretamente cada consumidor. Depois: consumidores se inscrevem; a origem publica sem conhecer detalhes. EventBus é uma variação mediada por um barramento de eventos. Observable do RxJS acrescenta operadores e ciclo de vida próprio; não são sinônimos.

### Inscrição, emissão e cancelamento

Dois ouvintes recebem o primeiro valor; após cancelar B, apenas A recebe o segundo.

**JavaScript — cole o bloco no REPL (`.editor`) ou execute `node exemplos/laboratorio/14-04-observer.js`.**

```js
const ouvintes = new Set();
function inscrever(fn) { ouvintes.add(fn); return () => ouvintes.delete(fn); }
function emitir(valor) { for (const fn of ouvintes) fn(valor); }
inscrever(v => console.log("A:", v));
const cancelarB = inscrever(v => console.log("B:", v));
emitir(1);
cancelarB();
emitir(2);
```

Resultado esperado:

```text
A: 1
B: 1
A: 2
```

**TypeScript — mesma ideia com contrato estático:**

```ts
type Ouvinte<T> = (valor: T) => void;
class Evento<T> {
  private ouvintes = new Set<Ouvinte<T>>();
  inscrever(fn: Ouvinte<T>): () => void { this.ouvintes.add(fn); return () => { this.ouvintes.delete(fn); }; }
  emitir(valor: T): void { for (const fn of this.ouvintes) fn(valor); }
}
const evento = new Evento<number>();
evento.inscrever(v => console.log("A:", v));
evento.emitir(1);
```

Verifique com `npx tsc --strict --target ES2022 --noEmit exemplos/laboratorio/14-04-observer.ts`.

```mermaid
sequenceDiagram
    participant A as Ouvinte A
    participant B as Ouvinte B
    participant E as Evento
    A->>E: inscrever
    B->>E: inscrever
    E-->>A: emitir 1
    E-->>B: emitir 1
    B->>E: cancelar
    E-->>A: emitir 2
```

**Uso frontend:** eventos, notificações e streams. **Evite:** inscrições sem limpeza ou barramento global que oculta todas as dependências.

## 5. Builder — construir em etapas

**Problema:** um objeto complexo tem muitos parâmetros opcionais e combinações válidas. Antes: construtor posicional difícil de ler. Depois: métodos nomeados configuram partes; `build` valida e devolve o objeto. Cada método retorna `this`, permitindo encadeamento.

### Construir uma configuração de requisição

A etapa final valida o campo obrigatório e fornece uma cópia da configuração.

**JavaScript — cole o bloco no REPL (`.editor`) ou execute `node exemplos/laboratorio/14-05-builder.js`.**

```js
class RequisicaoBuilder {
  dados = { metodo: "GET" };
  url(valor) { this.dados.url = valor; return this; }
  metodo(valor) { this.dados.metodo = valor; return this; }
  build() {
    if (!this.dados.url) throw new Error("URL obrigatória");
    return { ...this.dados };
  }
}
const req = new RequisicaoBuilder().url("/produtos").metodo("POST").build();
console.log(req.metodo, req.url);
```

Resultado esperado:

```text
POST /produtos
```

**TypeScript — mesma ideia com contrato estático:**

```ts
type Config = { url: string; metodo: "GET" | "POST" };
class RequisicaoBuilder {
  private dados: Partial<Config> = { metodo: "GET" };
  url(valor: string): this { this.dados.url = valor; return this; }
  metodo(valor: Config["metodo"]): this { this.dados.metodo = valor; return this; }
  build(): Config {
    if (!this.dados.url) throw new Error("URL obrigatória");
    return { url: this.dados.url, metodo: this.dados.metodo ?? "GET" };
  }
}
const req = new RequisicaoBuilder().url("/produtos").metodo("POST").build();
console.log(req.metodo, req.url);
```

Verifique com `npx tsc --strict --target ES2022 --noEmit exemplos/laboratorio/14-05-builder.ts`.

```mermaid
flowchart LR
    A[Novo builder] --> B[Definir URL]
    B --> C[Definir método]
    C --> D[build: validar]
    D --> E[Objeto final]
```

**Uso frontend:** configurações complexas, dados de testes. **Evite:** objetos simples que um literal nomeado já representa claramente.

## 6. Repository — esconder acesso a dados

**Problema:** componentes conhecem detalhes de HTTP, banco ou armazenamento. Depois: um contrato de repositório centraliza operações de domínio e permite substituir a fonte. A Aula 2 usa generics e Map; a Aula 3 utiliza Prisma por trás do contrato.

### Repositório genérico em memória

Map associa ID a entidade. `get` devolve undefined se o ID não existe; `set` substitui o valor se a chave já existe.

**JavaScript — cole o bloco no REPL (`.editor`) ou execute `node exemplos/laboratorio/14-06-repository.js`.**

```js
class Repository {
  #itens = new Map();
  add(item) { this.#itens.set(item.id, item); }
  getById(id) { return this.#itens.get(id); }
  getAll() { return [...this.#itens.values()]; }
}
const repo = new Repository();
repo.add({ id: 1, nome: "Ana" });
console.log(repo.getById(1).nome);
console.log(repo.getById(2));
console.log(repo.getAll().length);
```

Resultado esperado:

```text
Ana
undefined
1
```

**TypeScript — mesma ideia com contrato estático:**

```ts
class Repository<T extends { id: number }> {
  #itens = new Map<number, T>();
  add(item: T): void { this.#itens.set(item.id, item); }
  getById(id: number): T | undefined { return this.#itens.get(id); }
  getAll(): T[] { return [...this.#itens.values()]; }
}
const repo = new Repository<{ id: number; nome: string }>();
repo.add({ id: 1, nome: "Ana" });
console.log(repo.getById(1)?.nome);
```

Verifique com `npx tsc --strict --target ES2022 --noEmit exemplos/laboratorio/14-06-repository.ts`.

```mermaid
flowchart LR
    A[Componente ou serviço] --> B[Contrato Repository]
    B --> C[Memória]
    B --> D[API HTTP]
    B --> E[Banco]
```

| Padrão | Pergunta de decisão |
|---|---|
| Singleton | Preciso compartilhar a mesma instância? |
| Factory | Quem escolhe o objeto concreto? |
| Strategy | Qual algoritmo deve executar? |
| Observer | Quem deve reagir à mudança? |
| Builder | Como construir um objeto por etapas? |
| Repository | Como esconder detalhes da fonte de dados? |

**Exercício:** acrescente uma estratégia de desconto de 15%; adicione um canal de notificação à Factory; teste cancelar uma inscrição antes de emitir. Resultados: total 85 para preço 100, canal escolhido pela fábrica, nenhum evento para inscrição cancelada.
