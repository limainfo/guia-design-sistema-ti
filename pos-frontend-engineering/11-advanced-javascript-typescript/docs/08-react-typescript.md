# 08 — React + TypeScript: componentes, estado, hooks e formulários

**Origem:** Aula 3 — Ebook, pp. 11–21; Slides, pp. 12–21.  
**Objetivo:** construir componentes React tipados, previsíveis e reutilizáveis.

## 0. Primeiro experimento — Estado e renderização: modelo mental

**[APROFUNDAMENTO DIDÁTICO]** Uma função de apresentação recebe estado e produz uma string. É uma analogia didática de React, não uma implementação de React ou do seu scheduler.

Abra `node`, digite `.editor`, cole o bloco e pressione Ctrl+D. Ou execute `node exemplos/laboratorio/08-estado.js` a partir da raiz do repositório.

```js
function render(estado) { return `Contador: ${estado.count}`; }
const antes = { count: 0 };
const depois = { ...antes, count: antes.count + 1 };
console.log(render(antes));
console.log(render(depois));
```

Resultado esperado:

```text
Contador: 0
Contador: 1
```

Para entender o ambiente e evitar conflitos de variáveis, consulte [Laboratório interativo](00-laboratorio-interativo.md). Os exemplos seguintes avançam para o ambiente próprio de cada tecnologia; não cole TS, TSX ou DOM diretamente no REPL do Node.

## 1. TSX: sintaxe de interface tipada

**JSX** representa elementos React com uma sintaxe parecida com HTML. **TSX** permite JSX em arquivos TypeScript (`.tsx`). JSX não é literalmente HTML inserido numa string e não deve ser confundido com manipulação imperativa do DOM.

```tsx
import { useState } from 'react';

export function Contador() {
  const [contagem, setContagem] = useState(0);
  return (
    <main>
      <h1>Contador: {contagem}</h1>
      <button type="button" onClick={() => setContagem(atual => atual + 1)}>
        Incrementar
      </button>
    </main>
  );
}
```

**`useState`** preserva valor entre renderizações e solicita nova renderização quando o valor muda. Se o próximo estado for igual segundo `Object.is`, o React pode evitar renderizações desnecessárias. **Atualizar estado não significa recarregar a página inteira.**

## 2. Props tipadas

```tsx
type BadgeColor = 'green' | 'red' | 'gray';

interface BadgeProps {
  texto: string;
  cor?: BadgeColor;
  onClick?: () => void;
}

export function Badge({ texto, cor = 'gray', onClick }: BadgeProps) {
  return (
    <button type="button" className={`badge badge--${cor}`} onClick={onClick}>
      {texto}
    </button>
  );
}
```

A tipagem torna obrigatoriedade e valores permitidos explícitos. **Acessibilidade:** se o elemento tem ação, prefira `<button>` em vez de `<span onClick>`; mantenha semântica de HTML e teclado.

## 3. Estado como dados imutáveis

```tsx
type Tarefa = { id: string; titulo: string; concluida: boolean };

function marcarTarefa(tarefas: Tarefa[], id: string): Tarefa[] {
  return tarefas.map(tarefa => tarefa.id === id
    ? { ...tarefa, concluida: !tarefa.concluida }
    : tarefa);
}
```

**Não faça:** `tarefas[0].concluida = true; setTarefas(tarefas);` — você preserva a mesma referência e altera estado existente, tornando atualizações imprevisíveis. Use `map`, `filter` e spread para construir a próxima versão do estado.

## 4. Todo App tipado — exemplo funcional

```tsx
import { useState } from 'react';

type Tarefa = { id: string; titulo: string; concluida: boolean };

export function TodoApp() {
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [texto, setTexto] = useState('');

  function adicionar() {
    const titulo = texto.trim();
    if (!titulo) return;
    setTarefas(atuais => [
      ...atuais,
      { id: crypto.randomUUID(), titulo, concluida: false }
    ]);
    setTexto('');
  }

  function alternar(id: string) {
    setTarefas(atuais => atuais.map(t => t.id === id
      ? { ...t, concluida: !t.concluida }
      : t));
  }

  function remover(id: string) {
    setTarefas(atuais => atuais.filter(t => t.id !== id));
  }

  return (
    <section>
      <h1>Minhas tarefas</h1>
      <label htmlFor="nova-tarefa">Nova tarefa</label>
      <input id="nova-tarefa" value={texto}
        onChange={e => setTexto(e.currentTarget.value)} />
      <button type="button" onClick={adicionar}>Adicionar</button>
      <ul>
        {tarefas.map(t => (
          <li key={t.id}>
            <label>
              <input type="checkbox" checked={t.concluida}
                onChange={() => alternar(t.id)} />
              {t.titulo}
            </label>
            <button type="button" onClick={() => remover(t.id)}
              aria-label={`Remover ${t.titulo}`}>
              Remover
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
```

O exercício **remover uma tarefa** foi proposto no curso. Aqui ele já foi incorporado, com `filter`, e o ID usa `crypto.randomUUID()` em vez de timestamp, evitando colisões com inserções no mesmo milissegundo em ambientes compatíveis.

## 5. Hooks personalizados

```tsx
import { useCallback, useState } from 'react';

export function useToggle(inicial = false) {
  const [valor, setValor] = useState(inicial);
  const alternar = useCallback(() => setValor(atual => !atual), []);
  return [valor, alternar] as const;
}
```

O `as const` preserva a tupla tipada em vez de produzir um array de união ampla. Custom hooks encapsulam lógica de estado e de efeitos, sem compartilhar automaticamente o estado entre instâncias.

## 6. Componentes genéricos

```tsx
import type { ReactNode, Key } from 'react';

interface ListaProps<T> {
  itens: readonly T[];
  chave: (item: T) => Key;
  renderizar: (item: T) => ReactNode;
}

export function Lista<T>({ itens, chave, renderizar }: ListaProps<T>) {
  return <ul>{itens.map(item => (
    <li key={chave(item)}>{renderizar(item)}</li>
  ))}</ul>;
}

// Uso: <Lista itens={produtos} chave={p => p.id}
//           renderizar={p => <span>{p.nome}</span>} />
```

O generic preserva o tipo real de cada item. Prefira chaves estáveis do domínio; usar índice do array como chave pode causar bugs ao ordenar/remover itens.

## 7. `useEffect`, cleanup e chamadas HTTP

A Aula 3 integra componentes com uma API de produtos e estado de carregamento. Um efeito que busca dados deve evitar respostas obsoletas.

```tsx
import { useEffect, useState } from 'react';

type Produto = { id: number; nome: string };

export function Produtos({ categoria }: { categoria: string }) {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [erro, setErro] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    setCarregando(true);
    setErro(null);

    async function carregar() {
      try {
        const res = await fetch(`/api/produtos?categoria=${encodeURIComponent(categoria)}`,
          { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json: unknown = await res.json();
        if (!Array.isArray(json)) throw new Error('Lista inválida');
        const itens: Produto[] = json.map((x: unknown) => {
          if (typeof x !== 'object' || x === null || !('id' in x) || !('nome' in x)
              || typeof x.id !== 'number' || typeof x.nome !== 'string') {
            throw new Error('Produto inválido');
          }
          return { id: x.id, nome: x.nome };
        });
        if (!controller.signal.aborted) setProdutos(itens);
      } catch (e: unknown) {
        if (!controller.signal.aborted)
          setErro(e instanceof Error ? e.message : 'Falha inesperada');
      } finally {
        if (!controller.signal.aborted) setCarregando(false);
      }
    }

    void carregar();
    return () => controller.abort();
  }, [categoria]);

  if (carregando) return <p>Carregando…</p>;
  if (erro) return <p role="alert">{erro}</p>;
  if (produtos.length === 0) return <p>Nenhum produto.</p>;
  return <ul>{produtos.map(p => <li key={p.id}>{p.nome}</li>)}</ul>;
}
```

**[APROFUNDAMENTO]** Em aplicações maiores, prefira mecanismos de busca/cache oferecidos pelo framework ou uma biblioteca de *server state* (como RTK Query, tratada na Aula 4), evitando duplicação de estados, retries e cancelamentos manuais por componente.

## 8. O ciclo de dados do React

```mermaid
flowchart LR
    A["Interação"] --> B["Evento tipado"]
    B --> C["Setter / reducer"]
    C --> D["Novo estado imutável"]
    D --> E["Renderização React"]
    E --> F["Atualização do DOM"]
    F --> A
```

## 9. ESLint e Prettier

- **ESLint:** detecta padrões problemáticos e reforça regras, incluindo Rules of Hooks.
- **Prettier:** formata estilo de código automaticamente.
- **TypeScript:** detecta incompatibilidades estáticas.

São responsabilidades **complementares**. Em versões recentes do ESLint prefira *flat config* e presets atualizados; comandos de versões específicas nos slides podem exigir adaptação.

### Checklist de qualidade React

- [ ] Estados representam situações válidas e têm tipos explícitos quando necessário.
- [ ] `setState` usa função atualizadora quando depende do estado anterior.
- [ ] Listas possuem `key` única e estável.
- [ ] Eventos e props têm contratos adequados.
- [ ] Efeitos limpam listeners, timers e requisições quando necessário.
- [ ] Dados externos são validados em runtime.
- [ ] Interações respeitam acessibilidade básica e semântica HTML.
- [ ] Cálculos derivados simples não são duplicados em estado desnecessário.

**Continuar:** [Arquitetura e integração](09-arquitetura-integracao.md) • [Redux e RTK Query](11-padroes-estado.md).
