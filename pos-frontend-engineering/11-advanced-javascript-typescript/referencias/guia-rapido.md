# Guia rápido — JavaScript e TypeScript no dia a dia

## Consulta inicial — revisão v2

- [Como executar no Node REPL](../docs/00-laboratorio-interativo.md): `node`, `.editor`, Ctrl+D, `.exit`.
- [Clean Code](../docs/12-clean-code.md): nomes significativos, funções coesas, DRY, KISS, YAGNI, efeitos colaterais, testes.
- [SOLID](../docs/13-solid.md): SRP (Single Responsibility), OCP (Open/Closed), LSP (Liskov Substitution), ISP (Interface Segregation), DIP (Dependency Inversion).
- [Design Patterns](../docs/14-design-patterns.md): Singleton compartilha instância; Factory escolhe criação; Strategy troca algoritmo; Observer notifica inscritos; Builder constrói em etapas; Repository abstrai acesso aos dados.



> Abra este arquivo quando precisar lembrar **sintaxe, padrões, decisões e comandos**. Explicações completas nos capítulos correspondentes.

## 1. Sintaxe JS de alto uso

| Quero... | Use | Atenção |
|---|---|---|
| variável reatribuível | `let total = 0` | escopo de bloco |
| vínculo não reatribuível | `const usuario = {...}` | objeto ainda pode ser mutado |
| extrair propriedade | `const { id, nome } = usuario` | falha com objeto nulo |
| renomear propriedade | `const { nome: label } = usuario` | `label` é variável criada |
| padrão em desestruturação | `const { page = 1 } = params` | só cobre `undefined` |
| objeto novo | `{ ...obj, ativo: true }` | spread é cópia superficial |
| array novo | `[...lista, item]` | referência nova |
| remover item | `lista.filter(x => x.id !== id)` | não altera original |
| transformar item | `lista.map(x => ({...x, ok: true}))` | retorna coleção nova |
| acumular valores | `lista.reduce((s, x) => s + x, 0)` | valor inicial recomendado |
| valor opcional | `usuario?.endereco?.cidade` | produz `undefined` se nullish |
| fallback de nulo | `valor ?? padrao` | mantém `0`, `false`, `''` |
| interpolação | `` `Olá ${nome}` `` | não sanitiza HTML |
| retorno implícito de objeto | `id => ({ id })` | parênteses necessários |
| adicionar função assíncrona | `async () => await salvar()` | não bloqueia CPU pesada |
| import dinâmico | `await import('./modulo.js')` | útil para lazy loading |
| import só de tipo | `import type { User } from './types'` | não gera import runtime |

## 2. Arrays, Map, Set

```ts
const pessoas = [{ id: 1, nome: 'Ana' }, { id: 2, nome: 'Bia' }];
const nomes = pessoas.map(p => p.nome);
const filtradas = pessoas.filter(p => p.id > 1);
const existe = pessoas.some(p => p.id === 1);
const todas = pessoas.every(p => p.nome.length > 0);
const primeira = pessoas.find(p => p.id === 2); // pessoa | undefined

const ids = new Set([1, 2, 2]);           // valores únicos
const indice = new Map<number, string>(); // chaves tipadas
indice.set(1, 'Ana');
```

**`sort` e mutação:** `lista.sort(...)` altera o array original; para cópia, use `[...lista].sort(...)` ou `lista.toSorted(...)` em runtime compatível.

## 3. Tipos TypeScript essenciais

```ts
type Id = string | number;
type Situacao = 'novo' | 'pago' | 'cancelado';
interface Produto { readonly id: number; nome: string; preco?: number }
type ProdutoLista = Pick<Produto, 'id' | 'nome'>;
type ProdutoPatch = Partial<Omit<Produto, 'id'>>;

function identidade<T>(valor: T): T { return valor; }
function pegar<T extends object, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const request = { method: 'GET' } as const;
const payload = { id: 1, nome: 'Ana' } satisfies { id: number; nome: string };
```

### Record, unknown, never

```ts
const etiquetas: Record<string, string> = { pt: 'Olá', en: 'Hello' };
function ler(valor: unknown): string {
  if (typeof valor !== 'string') throw new Error('Não é string');
  return valor.toUpperCase();
}
function impossivel(valor: never): never { throw new Error(String(valor)); }
```

`unknown` exige validação; `any` ignora verificações. `never` aponta um estado impossível dentro de uma união exaustiva.

## 4. Assincronismo

```ts
const resultado = await buscar();
const [a, b] = await Promise.all([carregarA(), carregarB()]);
const resultados = await Promise.allSettled([carregarA(), carregarB()]);

const controller = new AbortController();
const response = await fetch('/api/dados', { signal: controller.signal });
if (!response.ok) throw new Error(`HTTP ${response.status}`);
const dados: unknown = await response.json();
// controller.abort();
```

**Lembretes:** erro 404 não rejeita automaticamente Fetch; `Promise.all` não cancela automaticamente todas as requisições; `async` não torna computação pesada paralela.

## 5. DOM e eventos

```ts
const input = document.querySelector<HTMLInputElement>('#nome');
if (!input) throw new Error('Falta #nome');
input.addEventListener('input', () => console.log(input.value));

const div = document.createElement('div');
div.textContent = input.value; // texto seguro para renderização
document.body.append(div);
```

`textContent` para texto externo; evite `innerHTML` não sanitizado. `querySelector` pode retornar `null`.

## 6. React

```tsx
const [valor, setValor] = useState(0);
setValor(atual => atual + 1);

const [lista, setLista] = useState<Item[]>([]);
setLista(atuais => [...atuais, novoItem]);
setLista(atuais => atuais.filter(item => item.id !== alvo));
setLista(atuais => atuais.map(item => item.id === alvo
  ? { ...item, ativo: !item.ativo } : item));
```

Use `key` estável em listas. Aborte/cancele recursos em cleanup de efeitos quando necessário. Estado remoto com caching: avalie RTK Query.

## 7. RxJS — escolha de operador

| Situação | Operador candidato |
|---|---|
| esperar parar de digitar | `debounceTime` |
| limitar frequência mantendo primeiro | `throttleTime` |
| amostrar último valor de uma janela | `auditTime` |
| ignorar duplicatas consecutivas | `distinctUntilChanged` |
| nova consulta substitui anterior | `switchMap` |
| fila sequencial de operações | `concatMap` |
| executar simultaneamente | `mergeMap` |
| bloquear novos cliques enquanto salva | `exhaustMap` |

## 8. Comandos de projeto

```bash
node -v && npm -v
npm init -y
npm install
npm ci
npm install --save-dev typescript
npx tsc --noEmit
npx tsc --init
npm create vite@latest app -- --template react-ts
npm run dev
npm run build
npm run preview
node --test
npm audit
npm outdated
```

`npm ci` exige lockfile coerente, mais indicado para pipeline reproduzível. Evite `npm audit fix --force` sem revisar impacto.

## 9. `tsconfig` — pontos de partida

| Projeto | Padrão sugerido |
|---|---|
| Node ESM | `module` e `moduleResolution` como `NodeNext`; imports relativos resolvíveis |
| Frontend com Vite | usar template atual do Vite e `moduleResolution: "bundler"` quando compatível |
| Qualquer projeto TS | `strict: true`; revisar `noUncheckedIndexedAccess` e `exactOptionalPropertyTypes` |
| CI | rodar typecheck + lint + testes + build |

**Atualização:** conferir a versão atual do TS e migração antes de copiar configurações antigas. Ver [Atualizações 2026](atualizacoes-2026.md).

## 10. Perguntas de decisão rápidas

| Dúvida | Resposta inicial |
|---|---|
| `interface` ou `type`? | ambos servem para objetos; `type` para unions/condicionais |
| `private` ou `#private`? | `#` quando privacidade de runtime importa |
| Promise ou RxJS? | resultado único: Promise; fluxos de múltiplos eventos: considerar RxJS |
| `switchMap` ou `concatMap`? | latest-only vs preservar ordem de todos |
| `useState` ou Redux? | local vs compartilhado complexo |
| `useEffect` ou RTK Query? | integração simples com cleanup vs cache/dados remotos robustos |
| Worker ou async/await? | CPU intensa vs I/O não bloqueante |
| `GET` com retry? | apenas falhas transitórias, com backoff e limites |
| DevTools lento? | medir Long Tasks, rede, chunks e hidratação/renderizações |

**Índice completo:** [README](../README.md).
