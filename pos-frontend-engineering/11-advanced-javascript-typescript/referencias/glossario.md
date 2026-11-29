# Glossário técnico para consulta

| Termo | Definição no contexto de JS/TS | Capítulo |
|---|---|---|
| ECMAScript | padrão que especifica a linguagem JavaScript | [01](../docs/01-javascript-moderno.md) |
| Runtime | ambiente que executa JS e fornece APIs | [01](../docs/01-javascript-moderno.md) |
| ESM | sistema de módulos JavaScript com `import` e `export` | [01](../docs/01-javascript-moderno.md) |
| Closure | função que preserva acesso ao escopo léxico de sua criação | [01](../docs/01-javascript-moderno.md) |
| Hoisting | tratamento de declarações na fase de criação do contexto | [01](../docs/01-javascript-moderno.md) |
| Temporal Dead Zone | intervalo anterior à inicialização de `let`/`const`, no qual acessar a ligação gera erro | [01](../docs/01-javascript-moderno.md) |
| Shallow copy | cópia superficial que preserva referências de valores aninhados | [01](../docs/01-javascript-moderno.md) |
| Type inference | dedução estática do tipo pelo compilador | [02](../docs/02-typescript-fundamentos.md) |
| Narrowing | refinamento do tipo baseado em validações e condições | [04](../docs/04-oo-tipagem-avancada.md) |
| Generics | parametrização de tipos que preserva relações entre entradas e saídas | [04](../docs/04-oo-tipagem-avancada.md) |
| Discriminated union | união cujas variantes têm campo discriminador literal | [04](../docs/04-oo-tipagem-avancada.md) |
| Exhaustiveness | checagem de que todas as variantes de um tipo foram tratadas | [04](../docs/04-oo-tipagem-avancada.md) |
| Call Stack | pilha de chamadas em execução | [03](../docs/03-assincronismo.md) |
| Event Loop | mecanismo do runtime que coordena tarefas e microtarefas | [10](../docs/10-event-loop-rxjs-workers.md) |
| Microtask | categoria de trabalho agendado, como handlers de Promise | [10](../docs/10-event-loop-rxjs-workers.md) |
| Starvation | situação em que trabalho de uma classe impede progresso de outras tarefas | [10](../docs/10-event-loop-rxjs-workers.md) |
| Promise | objeto que representa resultado futuro de uma operação | [03](../docs/03-assincronismo.md) |
| AbortController | mecanismo cooperativo de sinalização de cancelamento | [05](../docs/05-browser-fetch.md) |
| Debounce | executa após um intervalo sem novos eventos | [10](../docs/10-event-loop-rxjs-workers.md) |
| Throttle | reduz frequência permitindo eventos conforme janela configurada | [10](../docs/10-event-loop-rxjs-workers.md) |
| Observable | abstração reativa para produção de valores ao longo do tempo | [10](../docs/10-event-loop-rxjs-workers.md) |
| `switchMap` | projeta valores em observables internos trocando a assinatura ativa | [10](../docs/10-event-loop-rxjs-workers.md) |
| Worker | thread ou contexto separado para executar JS sem bloquear o principal | [10](../docs/10-event-loop-rxjs-workers.md) |
| Bundler | processa dependências/recursos e gera assets otimizados | [07](../docs/07-build-performance.md) |
| Tree shaking | remove código sem uso detectável quando a semântica permite | [07](../docs/07-build-performance.md) |
| Code splitting | divide JS em chunks para carregar conforme necessidade | [07](../docs/07-build-performance.md) |
| HMR | atualização de módulos em desenvolvimento sem recarregar tudo sempre | [07](../docs/07-build-performance.md) |
| TSX | sintaxe de JSX em arquivo TypeScript | [08](../docs/08-react-typescript.md) |
| Props | parâmetros/contrato de entrada de um componente React | [08](../docs/08-react-typescript.md) |
| Hook | função React com semântica especial para estado e lifecycle | [08](../docs/08-react-typescript.md) |
| Repository | abstração de acesso a dados que isola detalhes de persistência | [09](../docs/09-arquitetura-integracao.md) |
| DTO | objeto de transferência de dados entre limites/camadas | [09](../docs/09-arquitetura-integracao.md) |
| SOLID | conjunto de cinco princípios de design orientado a manutenção | [09](../docs/09-arquitetura-integracao.md) |
| Zod | biblioteca para esquemas e validação de dados em runtime | [09](../docs/09-arquitetura-integracao.md) |
| Reducer | função que determina transição de estado a partir de ação | [11](../docs/11-padroes-estado.md) |
| RTK Query | solução de busca e cache de dados remotos integrada ao Redux Toolkit | [11](../docs/11-padroes-estado.md) |
| Mock | implementação substituta com comportamento controlado em teste | [06](../docs/06-testes.md) |
| Spy | observação de chamadas, argumentos e resultados de função | [06](../docs/06-testes.md) |
| Snapshot | representação aprovada usada para comparar resultados futuros | [06](../docs/06-testes.md) |
