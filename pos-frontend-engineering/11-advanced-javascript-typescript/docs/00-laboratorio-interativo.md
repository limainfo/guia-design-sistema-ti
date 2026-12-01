# 00 — Laboratório interativo: do JShell ao Node.js

**[APROFUNDAMENTO DIDÁTICO]** Este capítulo precede a Aula 1. Não requer React, Vite ou banco de dados.

## 1. Primeira sessão (Windows / PowerShell)

```powershell
node --version
npm --version
node
```

O sinal `>` é o prompt, não faz parte do código. O REPL (Read, Evaluate, Print, Loop) lê, avalia e mostra o resultado de expressões. `undefined` após uma declaração ou `console.log` é normal: não é erro. Não copie o texto de saída como código.

| Comando REPL | Finalidade |
|---|---|
| `.help` | ajuda |
| `.editor` | colar várias linhas; Ctrl+D executa, Ctrl+C cancela |
| `.clear` | limpar contexto (uma nova sessão é mais confiável para evitar conflitos) |
| `.load arquivo.js` | carregar código de arquivo |
| `.save arquivo.js` | salvar a sessão |
| `.exit` | sair |

**Convenção:** cada exemplo é independente. Antes de outro bloco, saia com `.exit` e entre com `node` novamente. Isso evita `Identifier has already been declared`. Os arquivos `.js` podem ser executados diretamente da raiz do repositório. Os exemplos com `await` no topo devem ser usados em REPL ou em arquivos `.mjs`, não em CommonJS comum.

```mermaid
flowchart LR
    A[Digitar código] --> B[Node avalia]
    B --> C[Resultado ou erro]
    C --> A
```

## 2. TypeScript: executar e verificar são coisas diferentes

Crie um diretório de estudo separado ou use a raiz do repositório extraído:

```powershell
npm init -y
npm install --save-dev typescript
npx tsc --version
```

Para cada arquivo TS deste laboratório:

```powershell
npx tsc --strict --target ES2022 --module commonjs --noEmitOnError --outDir .lab-dist exemplos/laboratorio/01-soma.ts
node .lab-dist/01-soma.js
```

O compilador gera JS; `--noEmit` apenas verifica. Use `--noEmitOnError` para impedir emissão quando há erros. Não use `node` REPL para colar anotações `: number`. Em versões modernas existe execução nativa de parte da sintaxe TS, mas ela não substitui a checagem estática e não aceita toda sintaxe. Aqui adotamos `tsc` por previsibilidade.

```mermaid
flowchart LR
    TS[Arquivo TypeScript] --> TSC[tsc: verificar e transpilar]
    TSC --> JS[Arquivo JavaScript]
    JS --> N[Node executa]
```

## 3. Primeiros experimentos

### Função, parâmetros e retorno

Uma função recebe argumentos, executa uma operação e devolve um valor. Em TS, `number` restringe os argumentos e o retorno.

**JavaScript — cole o bloco no REPL (`.editor`) ou execute `node exemplos/laboratorio/01-soma.js`.**

```js
function somar(a, b) { return a + b; }
console.log(somar(2, 3));
```

Resultado esperado:

```text
5
```

**TypeScript — mesma ideia com contrato estático:**

```ts
function somar(a: number, b: number): number { return a + b; }
console.log(somar(2, 3));
// somar("2", 3); // erro de tipo
```

Verifique com `npx tsc --strict --target ES2022 --noEmit exemplos/laboratorio/01-soma.ts`.

### Transformar, filtrar e acumular

`map` transforma cada elemento, `filter` seleciona e `reduce` acumula. São operações muito usadas para listas de UI.

**JavaScript — cole o bloco no REPL (`.editor`) ou execute `node exemplos/laboratorio/02-array.js`.**

```js
const numeros = [1, 2, 3, 4];
console.log(numeros.map(n => n * 2));
console.log(numeros.filter(n => n > 2));
console.log(numeros.reduce((total, n) => total + n, 0));
```

Resultado esperado:

```text
[ 2, 4, 6, 8 ]
[ 3, 4 ]
10
```

### Atualização sem mutação

Spread cria uma cópia superficial. Alterar a nova referência facilita a comparação de estados no frontend.

**JavaScript — cole o bloco no REPL (`.editor`) ou execute `node exemplos/laboratorio/03-estado.js`.**

```js
const anterior = { nome: "Ana", ativo: false };
const novo = { ...anterior, ativo: true };
console.log(anterior.ativo, novo.ativo, anterior === novo);
```

Resultado esperado:

```text
false true false
```

## 4. Onde cada código roda?

| Ambiente | Exemplos | Como executar |
|---|---|---|
| Node REPL | funções, arrays, classes, promises, padrões | `node` e `.editor` |
| Arquivo TS | interfaces, generics, tipos avançados | `tsc`, depois `node` |
| Browser | DOM, eventos, localStorage, Clipboard | DevTools Console ou página HTML |
| Projeto Vite | TSX, React, módulos CSS | `npm run dev` |
| Projeto com dependências | RxJS, Jest, Redux, Express, Prisma | instalar dependências e executar no projeto |

Não existe um único prompt capaz de reproduzir todas as APIs de navegador e ferramentas de build. Primeiro exercitamos a lógica sem framework; depois usamos o ambiente apropriado. Os capítulos anteriores permanecem como referência avançada; os novos laboratórios são a trilha inicial.
