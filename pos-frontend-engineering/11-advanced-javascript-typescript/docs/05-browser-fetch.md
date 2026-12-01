# 05 — Browser APIs, DOM, Fetch avançado e persistência

**Origem:** Aula 2 — Ebook, pp. 13–27; Slides, pp. 23–34.  
**Objetivo:** implementar interfaces seguras, responsivas e robustas diante de APIs instáveis.

## 0. Primeiro experimento — Interpretar resposta HTTP sem internet

**[APROFUNDAMENTO DIDÁTICO]** Response simula o objeto retornado por fetch; `ok` é true apenas para status 200–299. O exemplo não faz uma chamada de rede.

Abra `node`, digite `.editor`, cole o bloco e pressione Ctrl+D. Ou execute `node exemplos/laboratorio/05-fetch.js` a partir da raiz do repositório.

```js
const resposta = new Response(JSON.stringify({ nome: "Mouse" }), { status: 200 });
const falha = new Response(null, { status: 404 });
console.log(resposta.ok, falha.ok);
resposta.json().then(dados => console.log(dados.nome));
```

Resultado esperado:

```text
true false
Mouse
```

Para entender o ambiente e evitar conflitos de variáveis, consulte [Laboratório interativo](00-laboratorio-interativo.md). Os exemplos seguintes avançam para o ambiente próprio de cada tecnologia; não cole TS, TSX ou DOM diretamente no REPL do Node.

## 1. O DOM e a tipagem

O DOM é a representação em árvore de um documento HTML. `document.querySelector()` pode retornar `null`: elementos dependem da estrutura real da página.

```html
<input id="busca" type="search" placeholder="Buscar" />
<ul id="resultados"></ul>
```

```ts
const input = document.querySelector<HTMLInputElement>('#busca');
const lista = document.querySelector<HTMLUListElement>('#resultados');
if (!input || !lista) throw new Error('Estrutura HTML incompleta');

input.addEventListener('input', () => {
  const textoDigitado = input.value.trim();
  lista.replaceChildren();
  const item = document.createElement('li');
  item.textContent = `Busca: ${textoDigitado}`; // texto seguro, sem HTML dinâmico
  lista.append(item);
});
```

**Evite** `document.querySelector(...)!` em elementos que podem não existir. A asserção `!` **omite o erro de tipos**, mas não evita `null` em execução. Não use `innerHTML` com dados externos sem sanitização adequada.

## 2. Eventos tipados

```ts
const campo = document.querySelector<HTMLInputElement>('#busca');
if (!campo) throw new Error('Campo não encontrado');
campo.addEventListener('input', (_event: Event) => {
  console.log(campo.value);
});
```

A tipagem de evento depende da API: `MouseEvent` para cliques, `KeyboardEvent` para teclas, `DragEvent` para drag-and-drop. Se usar `event.target`, lembre-se de que seu tipo base é `EventTarget | null`; selecionar o elemento conhecido costuma reduzir coerções inseguras.

## 3. Clipboard API

```ts
async function copiar(texto: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch (erro) {
    console.error('Não foi possível copiar', erro);
    return false;
  }
}
```

**Segurança:** a Clipboard API geralmente exige contexto seguro (HTTPS ou localhost) e pode exigir gesto do usuário ou permissão. Trate falhas como caso normal da interface.

## 4. Local Storage e Session Storage

- `localStorage`: persistência entre sessões até remoção/limpeza, respeitando origem e limites do navegador.
- `sessionStorage`: persistência na sessão da aba/contexto; não equivale a memória somente durante o componente React.
- Ambos armazenam **strings**; usar `JSON.stringify`/`JSON.parse` é necessário para estruturas.
- Operações podem lançar exceção (quota, políticas, contexto de segurança). Não armazene tokens sensíveis ou segredos como solução de segurança.

```ts
function salvar<T>(chave: string, valor: T): void {
  localStorage.setItem(chave, JSON.stringify(valor));
}

function carregarJson(chave: string): unknown {
  const bruto = localStorage.getItem(chave);
  if (bruto === null) return null;
  try { return JSON.parse(bruto) as unknown; }
  catch { return null; }
}
```

**Importante:** `carregarJson` retorna `unknown`, e não `T`: genéricos não validam a estrutura recuperada. Faça parse seguro antes de confiar no formato.

## 5. Drag-and-Drop de arquivos

```ts
const dropzone = document.querySelector<HTMLDivElement>('#dropzone');
if (dropzone) {
  dropzone.addEventListener('dragover', (evento: DragEvent) => {
    evento.preventDefault(); // habilita soltar arquivo
  });

  dropzone.addEventListener('drop', (evento: DragEvent) => {
    evento.preventDefault(); // evita que navegador abra arquivo
    const arquivos = [...(evento.dataTransfer?.files ?? [])];
    for (const arquivo of arquivos) {
      console.log(arquivo.name, arquivo.type, arquivo.size);
    }
  });
}
```

Extensões, MIME e tamanho no frontend são apenas validações de experiência do usuário. **Repita validações no servidor** antes de persistir arquivos.

## 6. Fetch: contrato HTTP correto

```ts
interface ApiError {
  status: number;
  message: string;
}

async function buscarTexto(url: string, signal?: AbortSignal): Promise<string> {
  const response = await fetch(url, { signal, headers: { Accept: 'text/plain' } });
  if (!response.ok) {
    throw { status: response.status, message: `Falha HTTP ${response.status}` } satisfies ApiError;
  }
  return response.text();
}
```

`fetch` **não rejeita automaticamente** em respostas HTTP 4xx/5xx: rejeita, por exemplo, por falha de rede ou abortamento. Sempre confira `response.ok` e trate códigos específicos quando necessário. `Response.json()` retorna dados que devem ser validados.

### Fluxo de uma requisição em UI

```mermaid
sequenceDiagram
    participant U as "Usuário"
    participant UI as "Frontend"
    participant API as "Servidor"
    U->>UI: Digita termo de busca
    UI->>UI: Debounce / novo AbortController
    UI->>API: GET /search?q=...
    alt Resposta 2xx válida
        API-->>UI: JSON
        UI->>UI: Validar schema e renderizar
    else HTTP 4xx/5xx
        API-->>UI: Status e erro
        UI->>UI: Exibir erro apropriado
    else Nova busca
        UI->>UI: Abortar requisição anterior
    end
```

## 7. Cancelamento e corrida entre respostas

```ts
let controladorAnterior: AbortController | undefined;

async function buscarProdutos(termo: string): Promise<unknown> {
  controladorAnterior?.abort();
  const controlador = new AbortController();
  controladorAnterior = controlador;

  try {
    const response = await fetch(
      `/api/produtos?q=${encodeURIComponent(termo)}`,
      { signal: controlador.signal }
    );
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json() as unknown;
  } catch (erro: unknown) {
    if (erro instanceof Error && erro.name === 'AbortError') return null;
    throw erro;
  } finally {
    if (controladorAnterior === controlador) controladorAnterior = undefined;
  }
}
```

`AbortController` cancela o trabalho cooperativo e evita lidar com respostas antigas em diversos cenários. Ainda é prudente proteger a atualização de estado contra requisições atrasadas. `AbortSignal.timeout(ms)` existe em runtimes recentes, mas verifique suporte nos navegadores exigidos pelo projeto.

## 8. Retry com backoff: use com critério

```ts
const sleep = (ms: number) => new Promise<void>(r => setTimeout(r, ms));

async function fetchRetryGet(
  url: string,
  tentativas = 3,
  atrasoInicialMs = 250,
  signal?: AbortSignal
): Promise<Response> {
  for (let tentativa = 0; tentativa < tentativas; tentativa++) {
    if (signal?.aborted) throw signal.reason;
    try {
      const resposta = await fetch(url, { method: 'GET', signal });
      if (resposta.ok) return resposta;
      if (![429, 502, 503, 504].includes(resposta.status)) {
        throw new Error(`HTTP não recuperável: ${resposta.status}`);
      }
      if (tentativa === tentativas - 1) throw new Error(`HTTP ${resposta.status}`);
    } catch (erro) {
      if (signal?.aborted || tentativa === tentativas - 1) throw erro;
      if (erro instanceof Error && erro.message.startsWith('HTTP não recuperável')) throw erro;
    }
    await sleep(atrasoInicialMs * 2 ** tentativa);
  }
  throw new Error('Sem tentativas disponíveis');
}
```

**Versão didática:** para produção, trate `Retry-After`, jitter, limites máximos, cancelamento durante o *sleep*, observabilidade e políticas específicas. **Nunca aplique retry indiscriminado em `POST` com efeito colateral**: pode duplicar operações; use chave de idempotência/contrato do backend quando necessário.

## 9. Streams e progresso de download

```ts
async function contarBytes(url: string): Promise<number> {
  const response = await fetch(url);
  if (!response.ok || !response.body) throw new Error('Stream indisponível');
  const reader = response.body.getReader();
  let bytes = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
    }
  } finally {
    reader.releaseLock();
  }
  return bytes;
}
```

Para calcular porcentagem, `Content-Length` precisa existir e ser confiável; frequentemente não está disponível. Se estiver ausente, mostre progresso **indeterminado**. Receber chunks não significa que você deve acumular arquivo inteiro em memória.

## 10. Diagnóstico no navegador

No Chrome/Firefox DevTools: **Elements** para HTML/estilos; **Console** para exceções; **Network** para status, latência, payload, bloqueios e cancelamento; **Performance** para tarefas longas, renderização e responsividade. Throttling de rede ajuda a reproduzir condições reais.

### Checklist para UI integrada

- [ ] Campos do DOM são verificados antes do uso.
- [ ] Dados externos são tipados como `unknown` antes de validar.
- [ ] `fetch` trata `response.ok` e erros de rede.
- [ ] Requisições obsoletas não sobrescrevem dados novos.
- [ ] Retry respeita idempotência e limite de tentativas.
- [ ] Storage não é fonte confiável nem guarda segredos.
- [ ] UI representa `loading`, `empty`, `success` e `error`.
- [ ] HTML construído com dados externos não introduz XSS.

**Continuar:** [Testes](06-testes.md) • [React com TypeScript](08-react-typescript.md).

## Laboratório DOM real sem instalação

Abra `exemplos/laboratorio/browser.html` no navegador. Digite Ana e clique em Saudar; a página exibe `Olá, Ana!`. Abra F12 > Console e execute `document.querySelector("#saida").textContent` para conferir a saída. A página usa `textContent`, não `innerHTML`, para tratar a entrada como texto.
