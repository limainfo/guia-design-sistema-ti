# 13 — SOLID: os cinco princípios explicados e praticados

**Origem:** Aula 3, Ebook pp. 29–30. **[APROFUNDAMENTO DIDÁTICO]** Exemplos próprios. SOLID é um acrônimo de cinco princípios de design orientado a objetos. São critérios para organizar dependências e responsabilidades, não uma exigência de transformar todas as funções em classes.

| Letra | Nome original | Tradução | Pergunta para revisar código |
|---|---|---|---|
| S — SRP | Single Responsibility Principle | Responsabilidade Única | Quais motivos independentes obrigam a mudar esta unidade? |
| O — OCP | Open/Closed Principle | Aberto/Fechado | Posso acrescentar uma variante sem editar a regra estável? |
| L — LSP | Liskov Substitution Principle | Substituição de Liskov | O substituto preserva as promessas do contrato? |
| I — ISP | Interface Segregation Principle | Segregação de Interfaces | O consumidor depende de métodos que não usa? |
| D — DIP | Dependency Inversion Principle | Inversão de Dependência | A regra de negócio conhece detalhes de infraestrutura? |

## 1. S — Single Responsibility Principle (SRP)

Uma unidade deve ter um motivo principal de mudança, associado a uma responsabilidade coesa. Imagine cadastrar um produto: validar regras, gravar em armazenamento e exibir mensagem evoluem por razões diferentes. Se tudo está na mesma função, modificar a interface pode quebrar a persistência.

### Separar regra, persistência e apresentação

A função antiga mistura tudo. A versão refatorada permite testar a validação sem gravar dados; a coordenação continua em `cadastrar`.

**JavaScript — cole o bloco no REPL (`.editor`) ou execute `node exemplos/laboratorio/13-01-srp.js`.**

```js
const banco = [];
function cadastrarAntes(nome) {
  if (!nome.trim()) throw new Error("Nome obrigatório");
  banco.push(nome.trim());
  return `Cadastrado: ${nome.trim()}`;
}
function validar(nome) {
  if (!nome.trim()) throw new Error("Nome obrigatório");
  return nome.trim();
}
function salvar(nome) { banco.push(nome); }
function mensagem(nome) { return `Cadastrado: ${nome}`; }
function cadastrar(nome) {
  const valido = validar(nome);
  salvar(valido);
  return mensagem(valido);
}
console.log(cadastrarAntes("Ana"));
console.log(cadastrar("Bia"));
console.log(banco.join(", "));
```

Resultado esperado:

```text
Cadastrado: Ana
Cadastrado: Bia
Ana, Bia
```

```mermaid
flowchart LR
    A[Cadastrar] --> B[Validar regra]
    A --> C[Persistir]
    A --> D[Formatar resposta]
```

**Frontend:** não concentre validação, HTTP e renderização em uma única função de evento. SRP não significa uma função por linha.

## 2. O — Open/Closed Principle (OCP)

Aberto para extensão, fechado para modificação: proteja uma política estável contra mudanças recorrentes em variantes. Antes, cada novo desconto exige editar o `if` central. Depois, a política de cálculo recebe a estratégia como parâmetro. Não significa proibir correções ou novas regras.

### Adicionar desconto sem editar o carrinho

A estratégia de 20% é uma extensão; `total` não precisa mudar.

**JavaScript — cole o bloco no REPL (`.editor`) ou execute `node exemplos/laboratorio/13-02-ocp.js`.**

```js
function totalAntes(preco, tipo) {
  if (tipo === "vip") return preco * 0.9;
  return preco;
}
function total(preco, estrategia) { return estrategia(preco); }
const vip = preco => preco * 0.9;
const promocao = preco => preco * 0.8;
console.log(totalAntes(100, "vip"));
console.log(total(100, vip));
console.log(total(100, promocao));
```

Resultado esperado:

```text
90
90
80
```

**TypeScript — mesma ideia com contrato estático:**

```ts
type Desconto = (preco: number) => number;
function total(preco: number, estrategia: Desconto): number { return estrategia(preco); }
const vip: Desconto = preco => preco * 0.9;
console.log(total(100, vip));
```

Verifique com `npx tsc --strict --target ES2022 --noEmit exemplos/laboratorio/13-02-ocp.ts`.

```mermaid
flowchart LR
    A[Carrinho estável] --> B[Contrato de desconto]
    B --> C[VIP]
    B --> D[Promoção]
    B --> E[Nova estratégia]
```

**Frontend:** políticas de preço, formatação e filtros variáveis são bons candidatos. Um `switch` simples com casos estáveis pode ser mais legível.

## 3. L — Liskov Substitution Principle (LSP)

O nome vem de Barbara Liskov. Uma implementação que substitui outra deve manter o comportamento prometido: não exigir condições mais restritivas, não entregar garantias menores nem violar invariantes. Ter os mesmos nomes de métodos e tipos não basta.

Contrato do exemplo: `buscar(id)` recebe um número; se o registro não existe, retorna `undefined`, sem lançar erro. Um repositório que lança exceção no caso ausente viola o contrato.

### Substituição verificável com teste de contrato

O mesmo teste deve passar em cada implementação. A versão ruim possui a assinatura correta, mas falha no comportamento.

**JavaScript — cole o bloco no REPL (`.editor`) ou execute `node exemplos/laboratorio/13-03-lsp.js`.**

```js
const assert = require("node:assert/strict");
const memoria = { buscar: id => id === 1 ? "Ana" : undefined };
const csvSimulado = { buscar: id => ({ 1: "Ana" })[id] };
const ruim = { buscar(id) { if (id !== 1) throw new Error("Ausente"); return "Ana"; } };
function testar(repo) {
  assert.equal(repo.buscar(1), "Ana");
  assert.equal(repo.buscar(99), undefined);
}
testar(memoria); testar(csvSimulado);
console.log("Dois substitutos válidos");
try { testar(ruim); } catch (e) { console.log("Contrato violado:", e.message); }
```

Resultado esperado:

```text
Dois substitutos válidos
Contrato violado: Ausente
```

**TypeScript — mesma ideia com contrato estático:**

```ts
interface Repositorio { buscar(id: number): string | undefined }
const memoria: Repositorio = { buscar: id => id === 1 ? "Ana" : undefined };
function exibir(repo: Repositorio, id: number): string { return repo.buscar(id) ?? "Não encontrado"; }
console.log(exibir(memoria, 99));
```

Verifique com `npx tsc --strict --target ES2022 --noEmit exemplos/laboratorio/13-03-lsp.ts`.

```mermaid
flowchart TD
    A[Consumidor] --> B[Contrato: ausência retorna undefined]
    B --> C[Memória: cumpre]
    B --> D[CSV: cumpre]
    B --> E[Implementação que lança erro: viola]
```

**Frontend:** um cliente HTTP real e um mock devem devolver dados e erros conforme o mesmo contrato, para que o componente não tenha comportamentos inesperados.

## 4. I — Interface Segregation Principle (ISP)

Segregar significa oferecer contratos menores e focados nas necessidades de seus consumidores. Uma tela que apenas lista produtos não deve depender de operações de exclusão e edição. Isso reduz a necessidade de mocks artificiais e métodos não implementados.

### Uma tela de leitura precisa apenas de listar

Em JS o contrato é implícito; em TS fica expresso na interface.

**JavaScript — cole o bloco no REPL (`.editor`) ou execute `node exemplos/laboratorio/13-04-isp.js`.**

```js
const leitura = { listar: () => ["Teclado", "Mouse"] };
function renderizarLista(fonte) { return fonte.listar().join(", "); }
console.log(renderizarLista(leitura));
```

Resultado esperado:

```text
Teclado, Mouse
```

**TypeScript — mesma ideia com contrato estático:**

```ts
// Antes: listar, salvar e excluir eram exigidos de todos.
interface RepositorioCompleto { listar(): string[]; salvar(nome: string): void; excluir(id: number): void }
// Depois: o consumidor depende apenas da leitura.
interface Leitor { listar(): string[] }
interface Escritor { salvar(nome: string): void }
function renderizarLista(fonte: Leitor): string { return fonte.listar().join(", "); }
const leitura: Leitor = { listar: () => ["Teclado", "Mouse"] };
console.log(renderizarLista(leitura));
```

Verifique com `npx tsc --strict --target ES2022 --noEmit exemplos/laboratorio/13-04-isp.ts`.

```mermaid
flowchart LR
    A[Tela de consulta] --> B[Leitor]
    C[Tela de cadastro] --> D[Escritor]
    B --> E[Implementação do repositório]
    D --> E
```

**Frontend:** separe props e serviços por capacidade necessária. Não crie interfaces mínimas arbitrariamente se todos os consumidores realmente usam o contrato completo.

## 5. D — Dependency Inversion Principle (DIP)

Módulos de alto nível (regras de negócio) não devem depender diretamente de módulos de baixo nível (HTTP, banco, armazenamento). Ambos dependem de abstrações. A abstração deve expressar a necessidade do domínio, e a infraestrutura se adapta a ela.

Injeção de dependência (DI) é uma técnica para fornecer uma dependência externamente, por parâmetro ou construtor. DIP é o princípio de desenho; DI é uma forma de realizá-lo. Não são sinônimos. Antes, `Servico` cria o repositório concreto; depois, recebe um contrato.

### Injetar repositório real ou falso

O serviço não precisa saber onde o dado é armazenado. O mock permite executar a regra sem API.

**JavaScript — cole o bloco no REPL (`.editor`) ou execute `node exemplos/laboratorio/13-05-dip.js`.**

```js
class Servico {
  constructor(repo) { this.repo = repo; }
  cadastrar(nome) {
    if (!nome.trim()) throw new Error("Nome obrigatório");
    return this.repo.salvar(nome.trim());
  }
}
const memoria = { salvar: nome => `Memória: ${nome}` };
const mock = { salvar: nome => `Mock: ${nome}` };
console.log(new Servico(memoria).cadastrar("Ana"));
console.log(new Servico(mock).cadastrar("Ana"));
```

Resultado esperado:

```text
Memória: Ana
Mock: Ana
```

**TypeScript — mesma ideia com contrato estático:**

```ts
interface Repositorio { salvar(nome: string): string }
class Servico {
  constructor(private readonly repo: Repositorio) {}
  cadastrar(nome: string): string {
    if (!nome.trim()) throw new Error("Nome obrigatório");
    return this.repo.salvar(nome.trim());
  }
}
const mock: Repositorio = { salvar: nome => `Mock: ${nome}` };
console.log(new Servico(mock).cadastrar("Ana"));
```

Verifique com `npx tsc --strict --target ES2022 --noEmit exemplos/laboratorio/13-05-dip.ts`.

```mermaid
classDiagram
    class Repositorio {
        <<interface>>
        +salvar(nome) string
    }
    class Servico
    class Memoria
    class Mock
    Servico --> Repositorio : depende
    Repositorio <|.. Memoria
    Repositorio <|.. Mock
```

## 6. Como os princípios se combinam

No projeto do curso, o ProductService concentra regras (SRP), novos repositórios são extensões (OCP), os substitutos preservam semântica (LSP), consumidores dependem de contratos suficientes e focados (ISP), e o serviço depende de IProductRepository (DIP). O curso usa Prisma, mas os laboratórios evitam banco para isolar o conceito.

| Situação | Princípio prioritário |
|---|---|
| Uma classe valida, persiste e imprime | SRP |
| Cada novo desconto exige alterar uma função | OCP |
| Mock retorna null mas contrato promete lista vazia | LSP |
| Componente de consulta precisa implementar exclusão | ISP |
| Serviço instancia diretamente o cliente HTTP | DIP |

**Exercício:** substitua o mock do DIP por um objeto que armazena nomes num array. O serviço deve continuar inalterado. Gabarito: `const repo = { salvar: nome => { nomes.push(nome); return nome; } };` com `const nomes = [];`.
