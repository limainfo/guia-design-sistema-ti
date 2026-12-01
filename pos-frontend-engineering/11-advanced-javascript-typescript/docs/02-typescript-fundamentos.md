# 02 — TypeScript: tipos, configurações e contratos

**Origem:** Aula 1 — Ebook, pp. 9–18 e 26–28; Slides, pp. 20–28.  
**Objetivo:** escrever código verificável, expressivo e fácil de refatorar.

## 0. Primeiro experimento — Tipos em tempo de execução

**[APROFUNDAMENTO DIDÁTICO]** Em JavaScript, typeof informa o tipo do valor atual. TypeScript acrescenta um contrato antes da execução; não modifica o resultado de typeof.

Abra `node`, digite `.editor`, cole o bloco e pressione Ctrl+D. Ou execute `node exemplos/laboratorio/02-tipos.js` a partir da raiz do repositório.

```js
let valor = "10";
console.log(typeof valor, valor + 5);
valor = Number(valor);
console.log(typeof valor, valor + 5);
```

Resultado esperado:

```text
string 105
number 15
```

Para entender o ambiente e evitar conflitos de variáveis, consulte [Laboratório interativo](00-laboratorio-interativo.md). Os exemplos seguintes avançam para o ambiente próprio de cada tecnologia; não cole TS, TSX ou DOM diretamente no REPL do Node.

## 1. JavaScript x TypeScript

TypeScript é um **superconjunto tipado de JavaScript**, no qual o compilador analisa contratos estáticos e remove informações de tipos da saída JavaScript. O navegador não executa, de modo geral, a sintaxe completa de TypeScript. A segurança estática **não valida dados externos em runtime**.

```mermaid
flowchart LR
    A["Código .ts / .tsx"] --> B["Análise de tipos: tsc"]
    A --> C["Transpilação: tsc ou bundler"]
    B --> D{"Erros?"}
    D -->|Sim| E["Corrigir código"]
    D -->|Não| F["Pipeline de build"]
    C --> F
    F --> G["JavaScript executável"]
    G --> H["Navegador / Node.js"]
```

O compilador TypeScript pode emitir JavaScript mesmo com erros dependendo da configuração: faça o CI falhar na checagem de tipos. O Vite transpila TS, mas **não substitui o `tsc --noEmit`**. [ATUALIZAÇÃO 2026]

## 2. Projeto mínimo (Node.js)

```bash
mkdir exemplo-ts && cd exemplo-ts
npm init -y
npm install --save-dev typescript
npx tsc --init
mkdir src
```

**`tsconfig.json` (configuração didática para Node ESM)**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "rootDir": "src",
    "outDir": "dist",
    "skipLibCheck": true,
    "noEmitOnError": true
  },
  "include": ["src"]
}
```

Em `package.json`, defina `"type": "module"`. No NodeNext, arquivos TypeScript que importam módulos relativos usam o caminho da **saída JS**: `import { x } from './math.js'`, mesmo que o fonte se chame `math.ts`. Para **frontend com bundler**, use o `tsconfig` fornecido pelo template e `moduleResolution: "bundler"` quando apropriado. **Não copie cegamente configurações NodeNext para Vite.**

```bash
npx tsc --noEmit      # verifica tipos
npx tsc               # gera dist/ se não houver erros
node dist/index.js
```

## 3. Tipos primitivos e inferência

```ts
let idade: number = 30;
let nome = 'Ana';             // inferido como string
let ativo: boolean = true;
let identificador: string | number = 42;
const codigo = 'ABERTO';     // tipo literal 'ABERTO' (quando apropriado)

const valores: number[] = [2, 4, 6];
const ponto: [number, number] = [10, 20]; // tupla
```

É melhor **deixar a inferência trabalhar** quando ela já expressa corretamente o tipo; explicite tipos nas fronteiras de módulos, funções exportadas e contratos de API quando isso aumentar a legibilidade.

| Tipo | Quando usar | Atenção |
|---|---|---|
| `string`, `number`, `boolean` | valores simples | `number` representa também decimais; não há `int` nativo |
| `null`, `undefined` | ausência | `strictNullChecks` protege acessos indevidos |
| `unknown` | dados de origem desconhecida | exige estreitamento antes do acesso |
| `any` | integração excepcional com código não tipado | desativa proteções importantes; evite |
| `never` | caso impossível ou função sem retorno normal | útil para checagem exaustiva |
| `void` | função sem valor de retorno relevante | não é sinônimo de `undefined` em todo contexto |

## 4. `interface`, `type` e propriedades opcionais

```ts
interface Usuario {
  readonly id: string;
  nome: string;
  email?: string;
  ativo: boolean;
}

type Identificador = string | number;
type Perfil = 'admin' | 'editor' | 'leitor';

type UsuarioResumo = Pick<Usuario, 'id' | 'nome'>;
```

`interface` é adequada a contratos de objetos, extensões e declarações de APIs. `type` serve para **qualquer expressão de tipo**, incluindo unions, tuplas e tipos condicionais. Ambas se sobrepõem bastante na modelagem de objetos.

```ts
function exibirEmail(usuario: Usuario): string {
  return usuario.email ?? 'não informado';
}
```

Propriedade opcional (`email?: string`) significa que **pode não existir**. `email: string | undefined` significa que a propriedade é exigida, mas admite o valor `undefined`. Com `exactOptionalPropertyTypes`, a diferença fica especialmente relevante.

## 5. Funções tipadas, parâmetros e retorno

```ts
type CalcularTotal = (precos: number[], taxa?: number) => number;

const calcularTotal: CalcularTotal = (precos, taxa = 0) => {
  const subtotal = precos.reduce((soma, preco) => soma + preco, 0);
  return subtotal * (1 + taxa);
};

function obterPrimeiro<T>(lista: readonly T[]): T | undefined {
  return lista[0];
}
```

Para funções assíncronas, declare `Promise<T>`; lembre-se de que `await` rejeita com exceção se a Promise for rejeitada.

## 6. Unions e Type Guards

```ts
type Id = string | number;

function normalizarId(id: Id): string {
  return typeof id === 'number' ? String(id) : id.trim();
}

function isRegistro(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
```

Um **type predicate** (`value is Tipo`) informa ao compilador que a função validou a estrutura, mas **a responsabilidade de verificar corretamente é sua**. Declarar `return true` indevidamente não torna um payload seguro.

## 7. `enum` e alternativas por literal union

O curso apresenta `enum`, que é válido e útil em integrações específicas:

```ts
enum Estado { Rascunho = 'draft', Publicado = 'published' }
const estado: Estado = Estado.Publicado;
```

Para muitos contratos frontend, uma literal union evita a emissão de um objeto enum em JavaScript:

```ts
const estados = ['draft', 'published', 'archived'] as const;
type EstadoPublicacao = (typeof estados)[number];
```

**Decisão de projeto:** use `enum` se precisar da semântica de enum e compatibilidade existente; prefira união literal e objeto `as const` quando o contrato de JSON se beneficiar dessa representação simples.

## 8. Validação de dados de API

```ts
interface Produto { id: number; nome: string; preco: number }

function isProduto(valor: unknown): valor is Produto {
  if (typeof valor !== 'object' || valor === null) return false;
  const v = valor as Record<string, unknown>;
  return typeof v.id === 'number'
    && typeof v.nome === 'string'
    && typeof v.preco === 'number';
}

const dado: unknown = JSON.parse('{"id":1,"nome":"Livro","preco":20}');
if (!isProduto(dado)) throw new Error('Payload inválido');
console.log(dado.nome); // seguro após a verificação
```

Apenas escrever `const dados = await response.json() as Produto[]` **não valida** a resposta. Em cenários reais, uma biblioteca de esquema como Zod (abordada na Aula 3) é geralmente mais produtiva.

## 9. Opções úteis de `tsconfig`

| Opção | Efeito |
|---|---|
| `strict` | habilita o conjunto de verificações rigorosas |
| `noUncheckedIndexedAccess` | acesso a índice pode retornar `undefined` |
| `exactOptionalPropertyTypes` | distingue propriedade omitida de explícito `undefined` |
| `noEmitOnError` | evita emitir JS quando há erros de compilação |
| `target` | linguagem-alvo emitida; não instala APIs que o runtime não tem |
| `lib` | declara APIs disponíveis para checagem, **não fornece polyfills** |
| `types` | filtra pacotes de declaração global carregados |
| `module` / `moduleResolution` | controlam formato e resolução de módulos |

**[ATUALIZAÇÃO 2026]** O TypeScript 7.0 foi lançado em 2026 com compilador nativo e mudanças de compatibilidade. A versão 7.1 estava em beta em outubro de 2026. Prefira uma versão estável, validada pelo ecossistema do projeto; não migre automaticamente a partir do exemplo do curso.

**Referências:** <https://www.typescriptlang.org/docs/> · <https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/> · <https://vite.dev/guide/features>.
