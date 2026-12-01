# 11 — TypeScript avançado, padrões de projeto e estado global

**Origem:** Aula 4 — Ebook, pp. 10–14; Slides, pp. 22–49.  
**Objetivo:** aplicar tipos utilitários, padrões de criação/comportamento e gerenciamento de dados compartilhados.

## 0. Primeiro experimento — Reducer puro sem Redux

**[APROFUNDAMENTO DIDÁTICO]** Um reducer recebe estado anterior e ação e devolve o próximo estado. Redux acrescenta store, dispatch e assinatura de mudanças.

Abra `node`, digite `.editor`, cole o bloco e pressione Ctrl+D. Ou execute `node exemplos/laboratorio/11-reducer.js` a partir da raiz do repositório.

```js
function reducer(estado, acao) {
  if (acao.tipo === "incrementar") return { count: estado.count + 1 };
  return estado;
}
const antes = { count: 0 };
const depois = reducer(antes, { tipo: "incrementar" });
console.log(antes.count, depois.count, antes === depois);
```

Resultado esperado:

```text
0 1 false
```

Para entender o ambiente e evitar conflitos de variáveis, consulte [Laboratório interativo](00-laboratorio-interativo.md). Os exemplos seguintes avançam para o ambiente próprio de cada tecnologia; não cole TS, TSX ou DOM diretamente no REPL do Node.

## 1. `keyof`, indexed access e generics

```ts
function propriedade<T extends object, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const usuario = { id: 1, nome: 'Ana' };
const nome = propriedade(usuario, 'nome'); // string
// propriedade(usuario, 'email'); // erro de tipo
```

`keyof T` expressa o conjunto de chaves possíveis do tipo, e `T[K]` expressa o tipo do valor associado à chave `K`.

## 2. Tipos utilitários e mapped types

```ts
interface Usuario {
  id: number;
  nome: string;
  email: string;
  ativo: boolean;
}

type UsuarioParcial = Partial<Usuario>;
type UsuarioSomenteLeitura = Readonly<Usuario>;
type UsuarioPublico = Pick<Usuario, 'id' | 'nome'>;
type UsuarioSemEmail = Omit<Usuario, 'email'>;
type Tabela = Record<string, UsuarioPublico>;
```

| Tipo | O que faz | Caso de uso |
|---|---|---|
| `Partial<T>` | propriedades opcionais | patch de interface (ainda exige validação) |
| `Required<T>` | todas obrigatórias | normalização de dados |
| `Readonly<T>` | propriedades não reatribuíveis em TS | contrato imutável superficial |
| `Pick<T,K>` | seleciona chaves | DTO menor |
| `Omit<T,K>` | remove chaves | apresentação sem campos sensíveis |
| `Record<K,V>` | mapeia chave para valor | dicionário/indexação |
| `ReturnType<F>` | obtém tipo de retorno | inferir contrato de função |
| `Awaited<T>` | resolve tipo de Promise | modelar resultado assíncrono |

`Readonly<T>` é **superficial**, não faz `Object.freeze()` e não impede mutação via referências externas. `Partial<T>` não substitui validação de patch.

### Mapped type próprio

```ts
type OpcionalReadonly<T> = {
  readonly [K in keyof T]?: T[K];
};
```

## 3. Tipos condicionais e respostas genéricas

```ts
type RespostaApi<T> =
  | { sucesso: true; dados: T }
  | { sucesso: false; erro: { codigo: string; mensagem: string } };

type RespostaPaginada<T> = {
  itens: T[];
  pagina: number;
  total: number;
};

type ElementoDeArray<T> = T extends readonly (infer U)[] ? U : never;
type Item = ElementoDeArray<string[]>; // string
```

Esse contrato evita o estado ambíguo `{ success: false, data: Produto }`, pois usa um discriminante explícito. Em aplicações reais, adapte a representação ao contrato efetivo da API.

## 4. Decorators — atenção ao modelo de execução

Decorators agregam comportamento a declarações suportadas. **[ATUALIZAÇÃO TÉCNICA]** Há diferenças entre os decorators padronizados introduzidos no TypeScript 5+ e os decorators *legados* usados com `experimentalDecorators` e, em certos ecossistemas, `emitDecoratorMetadata`. O exemplo dos slides de memoização pode exigir sintaxe/configuração legada; **não copie uma implementação antiga sem confirmar o alvo do projeto**.

**Questões antes de adotar decorators:** existe suporte do transpiler e runtime? Existe custo oculto de cache? A chave do cache considera todos os argumentos? Como invalidar? Como testar exceções e efeitos colaterais?

Para cache simples, uma função explícita pode ser mais fácil de entender e manter do que metaprogramação.

## 5. Singleton

**Trilha didática:** [Capítulo completo de Design Patterns: motivação, funcionamento, diagramas e execução](14-design-patterns.md).

```ts
class Logger {
  private static instancia: Logger | undefined;
  private constructor() {}
  static getInstancia(): Logger {
    return this.instancia ??= new Logger();
  }
  log(mensagem: string): void { console.log(mensagem); }
}
```

**Vantagens:** configuração compartilhada e redução de criação repetida. **Riscos:** estado global, acoplamento, dificuldade para isolar testes. Não há garantia de instância única entre processos, workers ou diferentes bundles. Prefira injeção de dependências quando flexibilidade/testabilidade forem relevantes.

## 6. Factory

```ts
interface CanalNotificacao { enviar(mensagem: string): void }
class ConsoleCanal implements CanalNotificacao {
  enviar(mensagem: string) { console.log(mensagem); }
}
class AlertaCanal implements CanalNotificacao {
  enviar(mensagem: string) { console.warn(mensagem); }
}

function criarCanal(tipo: 'console' | 'alerta'): CanalNotificacao {
  return tipo === 'console' ? new ConsoleCanal() : new AlertaCanal();
}
```

Factory encapsula **qual implementação instanciar**. Use quando o custo de decisão é relevante; evite ocultar `new` desnecessariamente.

## 7. Strategy

```ts
interface EstrategiaDesconto {
  calcular(subtotal: number): number;
}

class SemDesconto implements EstrategiaDesconto {
  calcular(subtotal: number) { return subtotal; }
}
class DezPorCento implements EstrategiaDesconto {
  calcular(subtotal: number) { return subtotal * 0.9; }
}
class Carrinho {
  constructor(private estrategia: EstrategiaDesconto) {}
  definirEstrategia(e: EstrategiaDesconto) { this.estrategia = e; }
  total(subtotal: number) { return this.estrategia.calcular(subtotal); }
}
```

```mermaid
classDiagram
    class EstrategiaDesconto {
      <<interface>>
      +calcular(subtotal) number
    }
    class SemDesconto {
      +calcular(subtotal) number
    }
    class DezPorCento {
      +calcular(subtotal) number
    }
    class Carrinho {
      -estrategia EstrategiaDesconto
      +definirEstrategia(e)
      +total(subtotal) number
    }
    EstrategiaDesconto <|.. SemDesconto
    EstrategiaDesconto <|.. DezPorCento
    Carrinho o-- EstrategiaDesconto
```

## 8. Observer / EventBus

```ts
type Handler<T> = (valor: T) => void;
class Evento<T> {
  private listeners = new Set<Handler<T>>();
  inscrever(listener: Handler<T>): () => void {
    this.listeners.add(listener);
    return () => { this.listeners.delete(listener); };
  }
  emitir(valor: T): void {
    for (const listener of this.listeners) listener(valor);
  }
}
```

Observable/RxJS fornece mecanismos mais ricos para composição e cancelamento. EventBus simples pode ser útil em domínios específicos, mas uso excessivo esconde o fluxo de dependências e dificulta depuração.

## 9. Builder

```ts
interface Usuario { nome: string; email: string; ativo: boolean }
class UsuarioBuilder {
  private dados: Partial<Usuario> = { ativo: true };
  nome(nome: string): this { this.dados.nome = nome; return this; }
  email(email: string): this { this.dados.email = email; return this; }
  ativo(ativo: boolean): this { this.dados.ativo = ativo; return this; }
  construir(): Usuario {
    if (!this.dados.nome || !this.dados.email) throw new Error('Campos obrigatórios');
    return {
      nome: this.dados.nome,
      email: this.dados.email,
      ativo: this.dados.ativo ?? true
    };
  }
}

const usuario = new UsuarioBuilder().nome('Ana').email('ana@exemplo.com').construir();
```

Builder ajuda a montar objetos com muitos parâmetros opcionais ou etapas de configuração. Para objetos triviais, um literal com `satisfies` pode ser mais simples.

## 10. Redux Toolkit e RTK Query

**Redux Toolkit (RTK)** simplifica estado global com `configureStore`, `createSlice` e integração React. **RTK Query** é uma solução de *server state*: busca, cache, invalidação e estado de requisição.

### Slice tipado

```ts
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type CarrinhoState = { itens: number };
const initialState: CarrinhoState = { itens: 0 };

export const carrinhoSlice = createSlice({
  name: 'carrinho',
  initialState,
  reducers: {
    adicionar(state) { state.itens += 1; },
    adicionarMuitos(state, action: PayloadAction<number>) {
      state.itens += action.payload;
    }
  }
});

export const { adicionar, adicionarMuitos } = carrinhoSlice.actions;
export default carrinhoSlice.reducer;
```

A sintaxe aparentemente mutável no `reducer` funciona porque RTK usa **Immer**, gerando atualizações imutáveis. Fora desse contexto, não mutar estado compartilhado continua sendo regra essencial.

### API com cache

```ts
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

type Usuario = { id: number; nome: string };

export const usuariosApi = createApi({
  reducerPath: 'usuariosApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['Usuario'],
  endpoints: (builder) => ({
    listarUsuarios: builder.query<Usuario[], void>({
      query: () => '/usuarios',
      providesTags: ['Usuario']
    }),
    criarUsuario: builder.mutation<Usuario, Omit<Usuario, 'id'>>({
      query: dados => ({ url: '/usuarios', method: 'POST', body: dados }),
      invalidatesTags: ['Usuario']
    })
  })
});

export const { useListarUsuariosQuery, useCriarUsuarioMutation } = usuariosApi;
```

**Nota:** integre `usuariosApi.reducer` e `usuariosApi.middleware` à store. O shape dos dados da API ainda precisa ser validado em runtime caso a fronteira seja não confiável; o generic `Usuario[]` não valida JSON retornado.

```mermaid
flowchart LR
    UI["Componente React"] --> HOOK["RTK Query Hook"]
    HOOK --> CACHE["Cache por chave de argumento"]
    CACHE -->|Miss / invalidado| API["Base Query / HTTP"]
    API --> BACK["Backend"]
    BACK --> API
    API --> CACHE
    CACHE --> HOOK
    HOOK --> UI
```

### Estado local, global ou remoto?

| Tipo | Exemplos | Solução candidata |
|---|---|---|
| Estado local | campo de input, modal, toggle | `useState`, `useReducer` |
| Estado compartilhado de UI | preferências, filtros complexos, carrinho | Context com cuidado ou Redux Toolkit |
| Dados remotos/cache | produtos, usuário, paginação, mutações | RTK Query ou solução equivalente |

**Evite:** duplicar resultados da API em estado global manual e em cache RTK Query, sem justificativa. Isso cria fontes divergentes de verdade.

## 11. Mocks de API no desenvolvimento

A Aula 4 encerra mostrando como um servidor simulado (por exemplo, **JSON Server**) permite trabalhar no frontend antes da implementação real do backend. Mocks devem representar **o contrato esperado**, inclusive erros e estados vazios. Eles não substituem testes de integração com serviços reais quando o risco exige.

**Continuar:** [Guia rápido](../referencias/guia-rapido.md) • [Exercícios](../exercicios/questoes-e-desafios.md).
