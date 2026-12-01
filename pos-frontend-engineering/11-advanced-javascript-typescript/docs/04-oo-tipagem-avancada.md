# 04 — Orientação a objetos, generics e tipagem avançada

**Origem:** Aula 2 — Ebook, pp. 2–12; Slides, pp. 5–22.  
**Objetivo:** modelar contratos expressivos, classes reutilizáveis e estados impossíveis de confundir.

## 0. Primeiro experimento — Classe, instância e campo privado

**[APROFUNDAMENTO DIDÁTICO]** A classe é um modelo; new cria uma instância. #saldo só pode ser acessado dentro da classe. O getter expõe leitura.

Abra `node`, digite `.editor`, cole o bloco e pressione Ctrl+D. Ou execute `node exemplos/laboratorio/04-oo.js` a partir da raiz do repositório.

```js
class Conta {
  #saldo = 0;
  depositar(valor) { this.#saldo += valor; }
  get saldo() { return this.#saldo; }
}
const a = new Conta();
const b = new Conta();
a.depositar(50);
console.log(a.saldo, b.saldo);
```

Resultado esperado:

```text
50 0
```

Para entender o ambiente e evitar conflitos de variáveis, consulte [Laboratório interativo](00-laboratorio-interativo.md). Os exemplos seguintes avançam para o ambiente próprio de cada tecnologia; não cole TS, TSX ou DOM diretamente no REPL do Node.

## 1. Classes e encapsulamento

```ts
class Conta {
  #movimentacoes: number[] = []; // privacidade de runtime

  constructor(
    public readonly id: string,
    private saldoAtual = 0
  ) {}

  depositar(valor: number): void {
    if (!Number.isFinite(valor) || valor <= 0) throw new Error('Depósito inválido');
    this.saldoAtual += valor;
    this.#movimentacoes.push(valor);
  }

  get saldo(): number { return this.saldoAtual; }
}
```

| Modificador | Verificado em TS | Restrição no JavaScript gerado |
|---|---|---|
| `public` | sim | não impõe privacidade |
| `protected` | sim, permite classe filha | não impede acesso via JS em runtime |
| `private` | sim | privacidade de TS, geralmente sem isolamento em runtime |
| `#campo` | sim | **privado de verdade** no runtime JS |
| `readonly` | sim | não congela o objeto em runtime |

**Atalho de propriedades:** `constructor(private id: number) {}` cria e inicializa a propriedade. **Armadilha:** não use `private` do TS como barreira de segurança de dados; segurança exige controle de acesso no servidor.

## 2. Herança versus composição

```ts
class Veiculo {
  constructor(protected marca: string) {}
  ligar(): string { return `${this.marca} ligado`; }
}
class Carro extends Veiculo {
  abrirPorta(): string { return 'porta aberta'; }
}

interface Motor { acionar(): string }
class MotorEletrico implements Motor { acionar() { return 'motor elétrico'; } }
class MotorCombustao implements Motor { acionar() { return 'motor a combustão'; } }
class Automovel {
  constructor(private readonly motor: Motor) {}
  dirigir() { return this.motor.acionar(); }
}
```

```mermaid
classDiagram
    class Motor {
      <<interface>>
      +acionar() string
    }
    class MotorEletrico {
      +acionar() string
    }
    class MotorCombustao {
      +acionar() string
    }
    class Automovel {
      -motor Motor
      +dirigir() string
    }
    Motor <|.. MotorEletrico
    Motor <|.. MotorCombustao
    Automovel o-- Motor : recebe estratégia
```

**Regra prática:** herança descreve um verdadeiro relacionamento “é um” e uma hierarquia estável; composição é preferível para comportamentos trocáveis, maior desacoplamento e testes isolados.

## 3. Generics com restrições

```ts
function primeiro<T>(valores: readonly T[]): T | undefined {
  return valores[0];
}

interface Identificavel { id: number }
function obterId<T extends Identificavel>(entidade: T): number {
  return entidade.id;
}

const resultado = primeiro(['a', 'b']); // string | undefined
```

Generics permitem preservar o relacionamento entre **entrada e saída**, diferentemente de retornar `unknown` ou `any`.

### Repository genérico (em memória)

```ts
interface ComId { id: number }
class Repository<T extends ComId> {
  #itens = new Map<number, T>();

  salvar(item: T): void { this.#itens.set(item.id, item); }
  buscarPorId(id: number): T | undefined { return this.#itens.get(id); }
  listar(): T[] { return [...this.#itens.values()]; }
}

type Produto = { id: number; nome: string; preco: number };
const produtos = new Repository<Produto>();
produtos.salvar({ id: 1, nome: 'Teclado', preco: 149 });
```

Esse exemplo mostra o contrato da Aula 2, **não** é repositório de produção: é preciso pensar em cópias defensivas, concorrência, persistência e transações.

## 4. Union (`|`) e Intersection (`&`)

```ts
type Status = 'pendente' | 'pago' | 'falhou';
type Auditoria = { criadoEm: Date; atualizadoEm: Date };
type Usuario = { id: string; nome: string } & Auditoria;
```

Union significa “um dos tipos”. Intersection exige satisfazer os contratos combinados. Em tipos incompatíveis, uma intersection pode reduzir a propriedade a `never`.

## 5. Discriminated unions — estados de UI

```ts
type Carregamento<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };

function assertNever(value: never): never {
  throw new Error(`Estado inesperado: ${JSON.stringify(value)}`);
}

function textoEstado(s: Carregamento<string[]>): string {
  switch (s.status) {
    case 'idle': return 'Pronto';
    case 'loading': return 'Carregando';
    case 'success': return `${s.data.length} itens`;
    case 'error': return s.message;
    default: return assertNever(s);
  }
}
```

```mermaid
stateDiagram-v2
    [*] --> idle
    idle --> loading: requisitar
    loading --> success: resposta válida
    loading --> error: falha
    success --> loading: atualizar
    error --> loading: tentar novamente
```

Uma `discriminated union` **impede estados contraditórios**, como `loading=true` simultaneamente a `data` e `error` válidos sem regra explícita. A guarda `never` obriga revisão do `switch` quando se acrescenta um novo estado.

## 6. Guards: `typeof`, `instanceof`, `in` e predicados

```ts
function dobrar(valor: unknown): number {
  if (typeof valor !== 'number' || !Number.isFinite(valor)) {
    throw new TypeError('Esperado número finito');
  }
  return valor * 2;
}

class ErroDeDominio extends Error {}
function mensagemDeErro(error: unknown): string {
  if (error instanceof ErroDeDominio) return `Domínio: ${error.message}`;
  if (error instanceof Error) return error.message;
  return 'Erro desconhecido';
}

type Circulo = { tipo: 'circulo'; raio: number };
type Quadrado = { tipo: 'quadrado'; lado: number };
function area(forma: Circulo | Quadrado): number {
  if ('raio' in forma) return Math.PI * forma.raio ** 2;
  return forma.lado ** 2;
}
```

**Crucial:** `typeof null === 'object'`; verifique `valor !== null`. `instanceof` depende da cadeia de protótipos, podendo não ser adequado a dados serializados recebidos via rede.

## 7. `unknown` na entrada, contrato validado na saída

```mermaid
flowchart LR
    A["JSON / localStorage / postMessage"] --> B["unknown"]
    B --> C["Validação em runtime"]
    C -->|Válido| D["Tipo do domínio"]
    C -->|Inválido| E["Erro tratado"]
    D --> F["Componentes e regras tipadas"]
```

Use `as Tipo` apenas quando há evidência e controle dos dados, nunca como substituto de validação. Ao modelar API, valide antes de aplicar a tipagem de domínio.

**Continuar:** [DOM e Fetch](05-browser-fetch.md) · [Padrões avançados](11-padroes-estado.md).
