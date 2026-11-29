# Troubleshooting — Erros frequentes em frontend e TypeScript

> Use este catálogo para diagnóstico. A correção exata depende da versão das ferramentas e do contrato da aplicação.

| Sintoma | Causa provável | Primeira verificação / ação |
|---|---|---|
| `Cannot read properties of null` | DOM não encontrou o elemento | valide seletor, momento de execução e existência no HTML |
| `Object is possibly 'null'` | TS protege acesso a `null` | faça guarda `if (!element) ...`; evite `!` indiscriminado |
| `Property X does not exist on type Y` | contrato diferente do objeto | revise tipo, narrowing, shape da resposta |
| `Type 'undefined' is not assignable` | valor opcional não tratado | use guarda, fallback `??` ou refine contrato |
| `Cannot use import statement outside a module` | conflito ESM/CommonJS | revise `type: module`, extensão e `tsconfig` |
| `ERR_MODULE_NOT_FOUND` | import com caminho de saída incorreto ou pacote ausente | em NodeNext, revise extensões `.js` e exports do pacote |
| Erro de CORS no browser | política de origem cruzada | configure backend/proxy apropriadamente; não “corrija” com `no-cors` |
| Fetch 404/500 não chega ao `catch` | resposta HTTP não rejeita Promise | cheque `response.ok` e status |
| Requisição antiga sobrescreve nova | race condition | use cancelamento + guarda contra resultado obsoleto |
| Requisição dispara a cada tecla | eventos não controlados | debounce e checagem de duplicatas |
| Clique duplo cadastra duas vezes | concorrência/ausência de idempotência | desabilitar ação pendente, `exhaustMap`, backend idempotente |
| React não atualiza lista | estado mutado mantendo mesma referência | use `map/filter` ou spread para novo estado |
| Componente renderiza muitas vezes | efeitos/derivações/props instáveis | React DevTools Profiler, evitar efeitos redundantes |
| Hook chamado condicionalmente | quebra Rules of Hooks | chamar hooks sempre no topo do componente/custom hook |
| `useEffect` repete chamada no dev | Strict Mode e/ou dependências | verificar cleanup e dependências; não simplesmente desabilitar checagens |
| `npm run build` aceita tipos ruins | bundler transpila sem verificar tipos | execute `tsc --noEmit` ou script de typecheck |
| Vite não carrega módulo | extensão/alias/config/plugin incompatível | veja console, `vite.config.ts`, versões e migração |
| Bundle muito grande | dependência pesada, chunks excessivos, imports ruins | analisar bundle e custos de parse/execução |
| `localStorage` retorna `null` | chave inexistente ou storage limpo | tratar ausência e validar JSON |
| `JSON.parse` falha | texto inválido | try/catch, validação da estrutura |
| `structuredClone` falha | valor não clonável (ex.: função) | rever estrutura e estratégia de cópia |
| Interface trava durante cálculo | CPU-bound na thread principal | dividir trabalho ou usar Worker |
| `switchMap` não cancela servidor | cancelamento não implica desfazer efeito remoto | implementar cancelamento cooperativo / idempotência no backend |
| Retentativa duplica criação | retry de operação com efeito colateral | chave idempotente, contrato e política de retries |
| Teste passa isolado e falha na suíte | estado/global/time compartilhado | isolar dados, relógio, ordem e mocks |

## Diagnóstico passo a passo

```mermaid
flowchart TD
    A["Falha identificada"] --> B{"Em qual camada?"}
    B -->|"Browser / UI"| C["Console + Elements + Network"]
    B -->|"Tipagem / build"| D["tsc --noEmit + logs do bundler"]
    B -->|"API / dados"| E["Status, headers, payload, schema"]
    B -->|"Performance"| F["DevTools Performance + medição real"]
    C --> G["Reproduzir com caso mínimo"]
    D --> G
    E --> G
    F --> G
    G --> H["Corrigir causa e criar teste de regressão"]
```

## Cinco confusões técnicas importantes

1. **Tipagem não é validação:** `as Usuario` não converte nem verifica resposta recebida.
2. **CORS não é erro de TypeScript:** política de browser; configure origem e headers no servidor.
3. **`async/await` não é multiprocessamento:** cálculo pesado continua bloqueando a thread que o executa.
4. **Módulo não é bundle:** ESM pode ser servido nativamente; bundler otimiza a entrega conforme o projeto.
5. **Abortar fetch não desfaz operação remota:** efeitos já persistidos precisam de tratamento no backend.

**Guia rápido:** [Sintaxe e decisões](guia-rapido.md).
