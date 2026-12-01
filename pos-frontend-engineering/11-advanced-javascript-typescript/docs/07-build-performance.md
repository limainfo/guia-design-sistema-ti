# 07 — Bundlers, Vite, Webpack e performance de build

**Origem:** Aula 3 — Ebook, pp. 2–10; Slides, pp. 5–11.  
**Objetivo:** entender o pipeline de entrega frontend e reduzir custo de download e execução.

## 0. Primeiro experimento — Separar código utilizado e não utilizado

**[APROFUNDAMENTO DIDÁTICO]** Este experimento simula a seleção de funções. Não executa tree shaking real: isso é uma otimização do bundler durante build.

Abra `node`, digite `.editor`, cole o bloco e pressione Ctrl+D. Ou execute `node exemplos/laboratorio/07-modulos.js` a partir da raiz do repositório.

```js
const math = { somar: (a,b) => a+b, multiplicar: (a,b) => a*b };
const { somar } = math;
console.log(somar(2,3));
```

Resultado esperado:

```text
5
```

Para entender o ambiente e evitar conflitos de variáveis, consulte [Laboratório interativo](00-laboratorio-interativo.md). Os exemplos seguintes avançam para o ambiente próprio de cada tecnologia; não cole TS, TSX ou DOM diretamente no REPL do Node.

## 1. Para que servem os bundlers?

Bundlers processam o grafo de dependências, organizam entradas e saídas, transformam módulos e recursos, e geram assets destinados a browsers. Eles podem fazer *tree shaking*, minificação, chunking e code splitting. **Não é correto dizer que todo projeto moderno resulta necessariamente em um único `bundle.js`:** múltiplos chunks podem ser melhores para cache e carregamento sob demanda.

```mermaid
flowchart LR
    A["src/main.ts"] --> G["Grafo de módulos"]
    B["Componentes TSX"] --> G
    C["CSS e imagens"] --> G
    D["Dependências npm"] --> G
    G --> T["Transformação / análise"]
    T --> O["Tree shaking e minificação"]
    O --> CH["Code splitting"]
    CH --> F["dist/: HTML + CSS + JS chunks + assets"]
```

## 2. Desenvolvimento vs produção

| Modo | Característica | Comando Vite |
|---|---|---|
| Desenvolvimento | servidor local, módulos sob demanda, HMR | `npm run dev` |
| Build | saída otimizada para deploy | `npm run build` |
| Preview | servidor local para inspecionar `dist` | `npm run preview` |

**HMR** atualiza módulos com preservação de estado **quando suportado**; não garante que só um arquivo seja processado nem evita qualquer recarga de página. **Preview** simula a execução dos assets construídos localmente, mas não substitui infraestrutura, cache, HTTPS e configuração do servidor real.

## 3. Vite: mudança arquitetural confirmada em 2026

**[CURSO]** Os slides e o ebook descrevem Vite usando **esbuild** para desenvolvimento e **Rollup** para build. Isso corresponde à arquitetura do Vite anterior ao lançamento 8.

**[ATUALIZAÇÃO 2026]** O **Vite 8 utiliza Rolldown**, bundler unificado implementado em Rust, e **Oxc** para transformação TypeScript/JSX. A comparação histórica do curso continua útil, mas **não deve ser apresentada como arquitetura atual do Vite 8**. Consulte <https://vite.dev/blog/announcing-vite8>.

### Criar um projeto

```bash
npm create vite@latest frontend-app -- --template react-ts
cd frontend-app
npm install
npm run dev
npm run build
npm run preview
```

A versão do Node instalada deve satisfazer a restrição `engines` da versão atual do Vite e das dependências.

### Pipeline de qualidade

```mermaid
flowchart TD
    A["Commit / Pull Request"] --> B["npm ci"]
    B --> C["Typecheck: tsc --noEmit"]
    C --> D["Lint"]
    D --> E["Testes"]
    E --> F["Build Vite"]
    F --> G["Análise de bundle / deploy"]
```

**Atenção:** o Vite **transpila TS sem verificar completamente os tipos**. Rode `tsc --noEmit` ou script de build que inclua checagem de tipos.

## 4. Tree shaking

```ts
// math.ts
export const somar = (a: number, b: number) => a + b;
export const multiplicar = (a: number, b: number) => a * b;

// main.ts
import { somar } from './math';
console.log(somar(3, 4));
```

O bundler **pode** remover `multiplicar`, dependendo do formato dos módulos, da análise estática e de efeitos colaterais. Não confunda "não importei" com "não entra de jeito nenhum": algumas bibliotecas impedem eliminação segura de código.

## 5. Code splitting e importação dinâmica

```ts
const botao = document.getElementById('abrir-grafico');
botao?.addEventListener('click', async () => {
  const modulo = await import('./grafico');
  modulo.renderizarGrafico();
});
```

```mermaid
sequenceDiagram
    participant U as "Usuário"
    participant B as "Navegador"
    participant S as "Servidor estático"
    B->>S: GET main chunk
    S-->>B: JS inicial
    B->>U: Tela utilizável
    U->>B: Abre gráficos
    B->>S: GET chunk de gráficos
    S-->>B: Código adicional
    B->>U: Gráfico renderizado
```

*Trade-off:* reduzir o download inicial pode aumentar o tempo da primeira interação que depende do novo chunk. Use prefetch/preload apenas quando houver evidência de benefício.

## 6. Webpack

O Webpack fornece alto grau de personalização e grande ecossistema de loaders/plugins. O curso mostra configuração com `webpack`, `webpack-cli`, `webpack-dev-server`, `ts-loader` e `html-webpack-plugin`. Novos projetos simples frequentemente preferem Vite; aplicações legadas ou com build altamente customizado podem manter Webpack com vantagem operacional.

**Não adote a regra “Webpack sempre recompila tudo e Vite só um arquivo”:** Webpack dispõe de HMR e cache incremental; o comportamento depende de versão, loader e configuração.

## 7. Dependências e tamanho de bundle

Os exemplos com **Day.js** e **Moment.js** no curso ilustram como API, formato de módulos, locales, plugins e otimizações afetam tamanho final. Os valores exibidos nos PDFs são **resultados daquele experimento**, não garantias para qualquer versão.

Analise de maneira reproduzível:

1. Use lockfile e `npm ci`.
2. Meça o tamanho transferido com compressão HTTP e cache real.
3. Inspecione chunks em DevTools/relatório de bundle.
4. Compare **custo de download, parse, execução e interação**, não somente kilobytes.
5. Verifique se a dependência permite tree shaking e se introduz efeitos colaterais.

## 8. Principais métricas de experiência

| Métrica | Significado | Possível relação com JS |
|---|---|---|
| FCP | primeira renderização de conteúdo | código crítico pode atrasar apresentação |
| LCP | maior elemento de conteúdo visível | scripts podem competir por rede e CPU |
| INP | responsividade a interações | long tasks degradam interações |
| CLS | mudanças inesperadas de layout | atualizações DOM podem deslocar conteúdo |

Performance é uma propriedade da experiência ponta a ponta: imagens, fontes, CSS, rede e backend também contam.

## 9. Escolha prática

- **Vite**: boa opção inicial para SPA e bibliotecas compatíveis, com HMR rápido e baixo atrito.
- **Webpack**: escolha fundamentada quando customização/migração é mais importante que simplicidade do setup.
- **Sem bundler**: viável em páginas pequenas com ESM nativo; não é necessariamente erro arquitetural.

**Continuar:** [React + TS](08-react-typescript.md) • [Atualizações](../referencias/atualizacoes-2026.md).
