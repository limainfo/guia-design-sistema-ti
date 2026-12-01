# 01 — JavaScript moderno (ES2022+)

**Origem:** Aula 1 — Ebook, pp. 2–8; Slides, pp. 5–19.  
**Objetivo:** dominar os recursos de linguagem utilizados diariamente em aplicações frontend e backend Node.js.

## 0. Primeiro experimento — Desestruturação, spread e valores padrão

**[APROFUNDAMENTO DIDÁTICO]** Desestruturar extrai propriedades para variáveis; spread cria outro objeto; `??` só usa o padrão para null ou undefined.

Abra `node`, digite `.editor`, cole o bloco e pressione Ctrl+D. Ou execute `node exemplos/laboratorio/01-basico.js` a partir da raiz do repositório.

```js
const produto = { nome: "Mouse", preco: 50 };
const { nome, preco } = produto;
const oferta = { ...produto, preco: 40 };
console.log(nome, preco, oferta.preco);
console.log(0 ?? 10);
```

Resultado esperado:

```text
Mouse 50 40
0
```

Para entender o ambiente e evitar conflitos de variáveis, consulte [Laboratório interativo](00-laboratorio-interativo.md). Os exemplos seguintes avançam para o ambiente próprio de cada tecnologia; não cole TS, TSX ou DOM diretamente no REPL do Node.

## 1. Runtime, linguagem e ferramentas

- **ECMAScript** especifica a linguagem; **JavaScript** é a implementação executada por motores como V8 e SpiderMonkey.
- **Node.js** é um runtime que executa JS fora do navegador, com APIs para sistema de arquivos, processos e rede.
- O **navegador** acrescenta APIs do DOM, eventos, Web Storage, Clipboard e Fetch; nem toda API do navegador existe no Node.
- **npm** gerencia dependências; **npx/npm exec** executa binários disponibilizados por pacotes.
- **LTS:** prefira versões do Node suportadas em produção. [ATUALIZAÇÃO 2026] Node 26 é LTS; a recomendação de Node 22 do curso continua válida apenas enquanto sua janela de suporte estiver aberta.

```bash
node --version
npm --version
npm init -y
node exemplo.mjs
```

## 2. `var`, `let` e `const`

```js
let quantidade = 1;
quantidade = 2; // reatribuição permitida

const usuario = { nome: 'Ana', ativo: true };
usuario.ativo = false; // permitido: modifica a propriedade
// usuario = { nome: 'Bia', ativo: true }; // TypeError

if (quantidade > 0) {
  const desconto = 10;
}
// desconto não está visível aqui: escopo de bloco
```

| Declaração | Escopo | Reatribuição | Hoisting e particularidades |
|---|---|---|---|
| `var` | função (ou global) | sim | inicializada como `undefined` antes da declaração; evite em código novo |
| `let` | bloco | sim | existe *temporal dead zone* antes da inicialização |
| `const` | bloco | não | a **ligação** não é reatribuível; objetos ainda podem ser mutados |

**Armadilha:** `const` não faz *deep freeze*. Para preservar dados em atualizações de estado, crie novas referências sem mutar estruturas existentes.

## 3. Arrow functions e `this`

```js
function multiplicar(a, b) { return a * b; }
const multiplicar2 = (a, b) => a * b; // retorno implícito
const criar = (id) => ({ id, criadoEm: new Date() }); // objeto entre ()

class Contador {
  valor = 0;
  incrementar = () => { this.valor += 1; }; // `this` léxico
}
const contador = new Contador();
const callback = contador.incrementar;
callback(); // valor = 1, sem perder a referência à instância
```

A arrow function **não define seu próprio** `this`, `arguments` ou `super` e **não pode ser chamada com `new`**. Em métodos comuns de objetos, que dependem de `this` dinâmico, prefira a sintaxe de método:

```js
const carrinho = {
  total: 10,
  getTotal() { return this.total; } // método apropriado
};
```

`bind`, `call` e `apply` alteram o `this` de funções convencionais, mas **não** o `this` léxico de arrows.

## 4. Strings com Template Literals

```js
const cliente = { primeiroNome: 'Ana', pontos: 120 };
const mensagem = `Olá, ${cliente.primeiroNome}! Você tem ${cliente.pontos} pontos.`;
const linhas = `linha 1
linha 2`;
```

Use crases e `${expressao}` para interpolação. Evite construir HTML com dados não confiáveis e atribuí-lo a `innerHTML`: interpolação **não sanitiza** entrada, podendo introduzir XSS. Para texto, prefira `textContent`.

## 5. Desestruturação de objetos e arrays

```js
const pessoa = { id: 7, nome: 'João', perfil: { cidade: 'Recife' } };
const { id, nome: nomeExibicao, perfil: { cidade } } = pessoa;
const { idioma = 'pt-BR' } = pessoa; // padrão se valor for undefined

const coordenadas = [12, 35, 90];
const [x, , z] = coordenadas;

function saudacao({ nome, tratamento = 'Olá' }) {
  return `${tratamento}, ${nome}`;
}
```

**Atenção:** desestruturar `null` ou `undefined` lança erro; valores padrão na desestruturação só cobrem `undefined`, não `null`. Para dados opcionais, combine com `??`.

## 6. Spread, Rest e cópia superficial

```js
const base = [1, 2];
const ampliada = [...base, 3]; // [1, 2, 3]
const perfil = { nome: 'Ana', acesso: 'leitura' };
const perfilAdmin = { ...perfil, acesso: 'admin' }; // propriedade posterior prevalece

function somar(...numeros) {
  return numeros.reduce((acc, n) => acc + n, 0);
}
```

| Operação | Sintaxe | Função |
|---|---|---|
| Spread | `[...lista]` ou `{...obj}` | expande itens/propriedades |
| Rest | `(...args)` ou `const {a, ...resto}` | coleta argumentos/propriedades |

```js
const original = { usuario: { nome: 'Ana' } };
const copia = { ...original };
copia.usuario.nome = 'Bia';
console.log(original.usuario.nome); // 'Bia' — objeto aninhado compartilhado

const profunda = structuredClone(original); // somente para dados suportados
```

`structuredClone` não clona funções e outros valores não clonáveis. Para estado em React, atualize níveis aninhados explicitamente ou use uma estratégia de atualização imutável adequada.

## 7. Módulos ECMAScript (ESM)

**`math.js`**
```js
export const PI = Math.PI;
export function areaCirculo(raio) {
  return PI * raio ** 2;
}
```

**`main.js`**
```js
import { areaCirculo } from './math.js';
console.log(areaCirculo(2));
```

**`package.json`**
```json
{ "type": "module" }
```

Também é possível usar arquivos `.mjs`. Em navegadores, carregue com `<script type="module" src="/main.js"></script>` e utilize servidor HTTP de desenvolvimento. No ESM, importações nomeadas usam `{ ... }`, mas **isso não é a operação de desestruturação**: são construções sintáticas diferentes, embora visualmente parecidas.

### Exportações nomeadas vs padrão

```js
export default function criarCliente() { return { ok: true }; }
export const versao = 1;
// consumidor: import criarCliente, { versao } from './cliente.js';
```

Em módulos ESM nativos, caminhos de importação relativos em Node exigem resolução conforme o runtime (tipicamente extensão `.js`). Bundlers podem permitir aliases e estratégias extras.

## 8. Operadores úteis em frontend

```js
const cliente = { endereco: { cidade: 'Curitiba' }, apelido: '' };
cliente.endereco?.cidade;       // 'Curitiba'
cliente.telefone?.ddd;          // undefined
cliente.apelido ?? 'Anônimo';   // '' (não troca string vazia)
cliente.apelido || 'Anônimo';   // 'Anônimo' (troca falsy)

const status = 'ativo';
console.log(status === 'ativo'); // prefira comparação estrita
```

`?.` interrompe acesso quando o lado esquerdo é `null` ou `undefined`; `??` aplica fallback apenas nesses dois casos. `||` usa fallback para qualquer valor falsy (`0`, `false`, `''`, `NaN`, `null`, `undefined`).

## 9. Mapa mental de uso

```mermaid
flowchart TD
    A["Dados recebidos"] --> B{"Tipo de uso"}
    B -->|"Extrair campos"| C["Destructuring"]
    B -->|"Criar nova coleção"| D["Spread"]
    B -->|"Capturar parâmetros"| E["Rest"]
    B -->|"Acessar campo opcional"| F["Optional chaining"]
    B -->|"Aplicar padrão nulo"| G["Nullish coalescing"]
    C --> H["Funções e módulos ESM"]
    D --> H
    E --> H
    F --> H
    G --> H
```

## Revisão de aula

- **`const` é imutabilidade profunda?** Não, impede reatribuição da variável.
- **Spread sempre clona objetos aninhados?** Não, cópia rasa.
- **Quando `this` da arrow pode ser perigoso?** Em métodos que precisam do receptor dinâmico, construtores e APIs que controlam `this`.
- **Importação nomeada equivale à desestruturação?** Não, possuem semelhança visual, semânticas distintas.
- **O que habilita ESM?** Ambiente que suporte módulos, extensão `.mjs`, `"type":"module"` ou configuração da ferramenta.

**Continuar:** [TypeScript essencial](02-typescript-fundamentos.md) • [Guia rápido](../referencias/guia-rapido.md).
