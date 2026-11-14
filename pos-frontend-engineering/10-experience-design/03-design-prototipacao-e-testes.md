# Aula 3 — Etapas de Design, Prototipação e Testes

> **Referência:** e-book *Etapas de design & testes*, Fernanda Vogt, pp. 2–44; slides da Aula 3.  
> **Ideia central:** transformar descobertas em **hipóteses de solução testáveis**, aprender cedo com usuários e evoluir o produto continuamente.

## 🎯 Objetivos

- Definir protótipos e compreender níveis de fidelidade e finalidades.
- Distinguir protótipo, produto beta e **MVP**.
- Selecionar técnicas de validação: usabilidade, A/B, conceito e análise heurística.
- Planejar, executar e documentar testes com participantes representativos.
- Aplicar as **dez heurísticas de Nielsen** e identificar violações com evidências.

## 1. Da análise à construção de soluções

Até a Aula 2, a equipe pesquisou usuários, compreendeu contextos e transformou dados em insights. Agora entra a fase de **ideação, prototipação e teste**, sem perder a natureza cíclica do processo.

```mermaid
flowchart LR
    A[Pesquisa e contexto] --> B[Análise e insights]
    B --> C[Ideação]
    C --> D[Protótipos]
    D --> E[Validação com usuários]
    E --> F{Hipótese sustentada?}
    F -- Não --> B
    F -- Sim --> G[Desenvolver e avaliar]
    G -- Novas necessidades --> A
```

## 2. O que é protótipo?

**Protótipo** é uma representação **preliminar e simplificada** de uma ideia, criada para **explorar, comunicar, testar ou avaliar** conceitos antes de investir na implementação completa. Seu objetivo principal é **aprendizado**, não acabamento.

Na aula, a professora destaca três características:

| Característica | Significado | Exemplo |
|---|---|---|
| **Representação** | Expressa a essência do que se pretende construir | Esboço da tela de busca |
| **Funcionalidade** | Simula funções relevantes, ainda que parcialmente | Troca de telas ao tocar em “Buscar” |
| **Improvisação** | É fácil alterar para testar outras abordagens | Ajustar a disposição dos filtros em minutos |

Um protótipo **não precisa** ter backend, integração real, banco de dados ou todas as regras de negócio. Também não é um produto concluído nem, automaticamente, uma versão beta.

### 2.1. Por que prototipar?

- Identificar problemas antes do custo de implementação.
- Compartilhar uma ideia visualmente entre áreas e stakeholders.
- Verificar compreensão, navegação, estrutura e linguagem.
- Comparar alternativas e apoiar decisões.
- Reduzir risco de entregar funcionalidades inadequadas.

```mermaid
flowchart LR
    H[Hipótese de solução] --> P[Protótipo rápido]
    P --> T[Teste]
    T --> A[Avaliar evidências]
    A --> D{Ajustar?}
    D -- Sim --> P
    D -- Não --> E[Evoluir nível de detalhe]
```

## 3. Evolução e fidelidade de protótipos

A aula mostra a evolução habitual **sketch → wireframe → alta fidelidade → desenvolvimento**. Em paralelo, classifica a representação por **baixa, média e alta fidelidade**.

```mermaid
flowchart LR
    A[Sketch: ideia desenhada] --> B[Wireframe: estrutura e hierarquia]
    B --> C[Alta fidelidade: visual e interação]
    C --> D[Desenvolvimento]
    B -- Se hipótese falhar --> A
    C -- Se fluxo falhar --> B
```

| Fidelidade | Características | Indicação | Evitar |
|---|---|---|---|
| **Baixa** | Papel, rabiscos, poucas cores, estrutura básica | Explorar ideias rapidamente | Gastar tempo com detalhes finais |
| **Média** | Wireframe estruturado, alguns elementos funcionais | Avaliar fluxo, navegação e hierarquia | Supor que valida estética final |
| **Alta** | Layout próximo do produto, tipografia, cores, protótipo interativo | Testes de compreensão visual e fluxos próximos da entrega | Confundir com software completo |

**Regra prática da aula:** o nível de fidelidade deve ser escolhido pelo **objetivo do teste**, pela maturidade da ideia e pelos recursos disponíveis. “Quanto mais perto da entrega, maior a fidelidade” é uma orientação, não uma obrigação universal.

### 3.1. Protótipos exploratórios × validatórios

| Tipo | Principal pergunta | Estágio típico | Exemplo |
|---|---|---|---|
| **Exploratório** | Que alternativa faz mais sentido? | Ideação e descoberta | Três formas diferentes de organizar uma tela |
| **Validatório** | A solução escolhida funciona para as pessoas? | Ideia mais estruturada | Testar fluxo com wireframe de média fidelidade |

```mermaid
flowchart TD
    A{O que precisamos aprender?} -->|Explorar alternativas| B[Protótipo exploratório]
    A -->|Validar fluxo ou conceito específico| C[Protótipo validatório]
    B --> D[Comparar possibilidades]
    D --> C
    C --> E[Observar tarefas com usuários]
```

Na aula, uma comparação A/B/C de apresentações visuais ilustra a descoberta de qual alternativa era mais familiar aos participantes. **Importante:** comparar versões em testes qualitativos não é necessariamente um experimento A/B quantitativo.

## 4. O que pode ser prototipado?

A professora usa exemplos que extrapolam software: **produtos físicos** (controle remoto e utensílios), **interfaces** (papel, telas na parede, Figma), **serviços e espaços** (cafeteria, hospital, sala de aula, retirada de lanches) e até **comida** (receitas, bolos e sorvete).

A mensagem é que **qualquer experiência ou interação relevante pode ser representada e testada antes da versão final**. Em software, isso inclui telas, fluxos, arquitetura da informação, mensagens, formulários e a jornada de suporte.

## 5. Protótipo × beta × MVP

**MVP — Produto Mínimo Viável** é uma versão **funcional** que entrega valor real com o mínimo necessário para testar hipóteses no mercado. O **protótipo** é uma simulação preliminar para exploração/validação; a versão **beta** é normalmente uma versão quase final submetida a testes próximos da operação real.

| Critério | Protótipo | MVP | Beta |
|---|---|---|---|
| Objetivo | Aprender com uma ideia | Entregar valor real e validar hipóteses de produto | Encontrar problemas em versão avançada |
| Funcionalidade real | Opcional/parcial | **Necessária** para a proposta de valor | Geralmente extensa |
| Disponibilização | Sessões de avaliação e demonstração | Usuários reais em uso controlado ou mercado | Grupo de testes/uso pré-lançamento |
| Custo de mudança | Em geral baixo | Maior que o de um esboço | Pode ser elevado |

```mermaid
flowchart LR
    I[Ideia] --> P[Protótipo: simular e aprender]
    P --> M[MVP: entregar valor real]
    M --> B[Beta: amadurecer produto]
    B --> R[Produto em evolução]
```

**Pegadinha de prova:** *protótipo não é sinônimo de MVP*. Um desenho com fluxo clicável pode testar usabilidade sem implementar uma regra verdadeira. O MVP deve executar, de fato, o núcleo da proposta de valor.

## 6. Testar e validar: a experiência não termina no lançamento

O curso ressalta que um produto digital nunca está “100% pronto” para todos os cenários: necessidades, tecnologia, novos recursos e contextos mudam. **A validação deve envolver usuários representativos**, e não apenas colegas, familiares ou a equipe que construiu a interface.

### 6.1. Técnicas apresentadas

| Técnica | O que investiga | Tipo de evidência |
|---|---|---|
| **Teste de usabilidade** | Consegue realizar uma tarefa? Onde hesita ou falha? | Observações, erros, sucesso, tempo, relatos |
| **Teste A/B** | Qual variante alcança melhor uma métrica definida? | Comparação quantitativa de versões |
| **Análise heurística** | Que princípios de usabilidade estão sendo violados? | Avaliação estruturada por especialistas |
| **Teste de conceito** | O usuário entende rapidamente a proposta? | Primeira impressão, significado e clareza |
| **Heatmap** | Quais áreas recebem mais interação? | Distribuição agregada de cliques/movimento |

### 6.2. Escolher o método certo

```mermaid
flowchart TD
    A[Qual pergunta queremos responder?] --> B{Natureza da dúvida}
    B -- Desempenho em tarefas --> C[Teste de usabilidade]
    B -- Comparar métrica de variantes --> D[Teste A/B]
    B -- Avaliar princípios de interface --> E[Análise heurística]
    B -- Entender primeira impressão --> F[Teste de conceito]
    B -- Observar concentração de interação --> G[Heatmap]
```

**Teste A/B** é especialmente indicado no curso para variações pontuais (texto, botão, cor, ícone ou posição), com métrica clara. Para compreender problemas de um fluxo inteiro, testes qualitativos costumam trazer informações mais detalhadas. Em uma comparação A/B rigorosa, é necessário controlar viés, distribuição e volume de dados.

**Teste de conceito:** por exemplo, mostrar uma tela por poucos segundos e perguntar o que o usuário acredita que o serviço oferece. Não se confunde com mensuração de sucesso de uma tarefa completa.

## 7. Modalidades de teste de usabilidade

### 7.1. Moderado e não moderado

| Característica | Moderado | Não moderado |
|---|---|---|
| Acompanhamento | Facilitador presente, presencial ou remoto | Tarefas executadas sem facilitador ao vivo |
| Pontos fortes | Observação profunda, perguntas de acompanhamento | Escalabilidade, rapidez, menor custo unitário |
| Limitações | Recrutamento, agenda, tempo e possível influência do moderador | Menor possibilidade de explorar causas durante a tarefa |
| Exemplo da aula | Compartilhamento de tela e entrevista | Fluxo enviado via plataforma Maze |

### 7.2. Outras modalidades

- **Teste de guerrilha:** abordagem rápida em locais públicos, sem recrutamento detalhado; útil para questões pontuais **quando a amostragem genérica é adequada**.
- **Sala espelho:** participante e moderador são observados por equipe em sala separada; facilita observação e registro, mas tem custo e um contexto artificial.
- **Teste contextual:** feito no ambiente onde o serviço é usado; revela limitações e comportamentos situados.
- **Heatmap:** pode usar ferramentas como Hotjar para observar intensidade de interação; não explica sozinho a **intenção** do usuário nem prova que o elemento foi compreendido.

```mermaid
flowchart TD
    T[Teste planejado] --> L{Há moderador em tempo real?}
    L -- Sim --> M[Moderado]
    L -- Não --> N[Não moderado]
    M --> P{Ambiente do teste}
    N --> P
    P --> R[Remoto]
    P --> S[Presencial]
    R --> E[Coletar dados e evidências]
    S --> E
```

**Critérios de escolha:** profundidade desejada, naturalidade da situação, participação de stakeholders, possibilidade de gravação, custo, tempo e privacidade. A gravação deve ser autorizada e tratada segundo políticas internas e proteção de dados.

## 8. Planejamento de um teste de usabilidade

A estrutura apresentada na aula compreende: **objetivos → roteiro → participantes → condução → coleta/análise → relatório**.

```mermaid
flowchart LR
    O[Definir objetivos] --> R[Roteiro e cenários]
    R --> P[Selecionar participantes]
    P --> C[Conduzir sessão]
    C --> A[Analisar evidências]
    A --> S[Relatar achados e ações]
```

### 8.1. Objetivo verificável

Exemplo do curso: “Entender se os usuários conseguem encontrar e salvar uma receita no aplicativo em até três cliques, sem ajuda externa”. O objetivo permite decidir **quais tarefas realizar e quais observações registrar**. O número de cliques é critério do exercício, não regra universal de UX.

### 8.2. Cenário versus tarefa

- **Cenário:** contexto narrativo que coloca o participante na situação (“você chegou do trabalho e quer preparar algo rápido”).
- **Tarefa:** ação observável e mensurável (“encontre receita com frango preparada em até 30 minutos”).
- **Perguntas de acompanhamento:** permitem compreender dificuldades após a tarefa, sem direcionar o caminho.

```mermaid
flowchart LR
    A[Cenário: contexto realista] --> B[Tarefa: ação observável]
    B --> C[Observação: sucesso, erros e hesitações]
    C --> D[Perguntas abertas]
```

### 8.3. Quem deve participar?

É essencial recrutar pessoas que **representem o público de uso**, considerando repertório, comportamento, necessidades, condições de acesso e contexto. Testar somente com pessoas da equipe pode ocultar problemas.

O material menciona a regra prática associada ao Nielsen Norman Group de que **cerca de cinco participantes podem revelar uma parcela importante de problemas em um teste qualitativo**. A aula lembra explicitamente que complexidade, heterogeneidade de usuários, amplitude de contextos e quantidade de fluxos podem exigir mais participantes. **Cinco não é número universal nem garantia de identificação de 80% dos problemas em qualquer produto.**

### 8.4. Boas práticas de moderação

1. Explique que o produto está sob avaliação, **não a capacidade do participante**.
2. Peça permissão antes de gravar e respeite dados pessoais.
3. Incentive a verbalização espontânea, sem transformar isso em obrigação rígida.
4. Mantenha postura neutra: não elogie respostas, não indique botões.
5. Observe erros, hesitações, caminhos, falas e linguagem não verbal.
6. Tenha um observador/registrador se possível; anote evidências com contexto.

**Não faça:** “Clique em Favoritos agora e me diga se é fácil”.  
**Faça:** “Você gostaria de preparar esta receita outro dia. Como faria para encontrá-la de novo?”

## 9. Caso prático da aula: três cenários PetitChef

O e-book apresenta uma prática de teste para usuários iniciantes que preparam receitas, com os seguintes cenários:

| Cenário | Contexto | Tarefa | O que observar |
|---|---|---|---|
| **1. Escolher jantar** | 18h, cansaço, frango disponível, até 30 minutos | Encontrar receita com frango em até 30 minutos | Busca, filtros, clareza e tempo |
| **2. Preparar com mãos ocupadas** | Pessoa cozinhando e sem poder tocar na tela | Seguir passos usando voz ou outros recursos, caso existentes | Navegação mãos livres, acessibilidade e instruções |
| **3. Finalizar e compartilhar** | Receita concluída | Favoritar e compartilhar por WhatsApp | Descoberta das ações e feedback de conclusão |

**Observação:** a existência dos recursos precisa ser verificada no protótipo ou sistema avaliado; o cenário 2 não comprova que o aplicativo real tem comando de voz. A avaliação deve registrar impossibilidade como achado, não presumir funcionalidade implementada.

```mermaid
flowchart LR
    A[Buscar receita] --> B[Escolher opção]
    B --> C[Preparar passo a passo]
    C --> D[Favoritar]
    D --> E[Compartilhar]
    E --> F[Registrar satisfação e problemas]
```

## 10. Coleta, análise e relatório de achados

Ao finalizar as sessões, reúna **sucesso/falha da tarefa, tempo, erros, cliques, hesitações, comentários, comportamentos inesperados e emoções observáveis**. Agrupe padrões, diferencie falas de inferências e produza recomendações acionáveis.

### 10.1. Estrutura recomendada do relatório

| Campo | Conteúdo |
|---|---|
| Objetivo | O que foi testado e por quê |
| Metodologia | Moderado/remoto/presencial, protótipo, tarefas e critérios |
| Participantes | Perfis e condições relevantes, sem exposição indevida de dados |
| Achado | Problema específico observado |
| Evidência | Tarefa, gravação autorizada, nota, fala e contexto |
| Gravidade | Baixa, média ou alta, segundo critérios definidos |
| Recomendação | Mudança proposta e hipótese a validar |
| Próximos passos | Responsáveis, prioridade e necessidade de reteste |

```mermaid
flowchart TD
    O[Observações das sessões] --> E[Evidências documentadas]
    E --> P[Problemas e padrões recorrentes]
    P --> G[Classificação por gravidade e frequência]
    G --> R[Recomendações]
    R --> V[Reteste e acompanhamento]
```

A professora apresenta exemplos de relatórios com sínteses por funcionalidade, perfis de usuário, sinalizações tipo “farol”, prós/contras e recomendações. O importante é a **rastreabilidade entre observação, problema e ação sugerida**.

## 11. Análise heurística: conceito e execução

A **análise heurística** é a avaliação de uma interface por especialistas com base em princípios de usabilidade. Ajuda a identificar problemas rapidamente sem depender, naquele momento, de um usuário participante. Pode ocorrer antes dos testes, no redesign e após o lançamento, mas **não substitui a observação com usuários reais**.

Procedimento: selecionar telas/fluxos → percorrê-los → comparar com as 10 heurísticas → registrar a violação e a localização → classificar a gravidade → recomendar correções → validar as melhorias.

```mermaid
flowchart LR
    A[Selecionar telas e fluxos] --> B[Percorrer a interface]
    B --> C[Avaliar 10 heurísticas]
    C --> D[Registrar violações com evidências]
    D --> E[Classificar gravidade]
    E --> F[Recomendar melhorias]
    F --> G[Verificar em teste com usuários]
```

## 12. As dez heurísticas de Jakob Nielsen

**Atenção essencial para a prova:** são **dez princípios de avaliação**, diferentes dos **cinco componentes de usabilidade** da Aula 1.

| Nº | Heurística (termo do material) | Significado | Exemplo de violação |
|---|---|---|---|
| 1 | **Visibilidade do estado do sistema** | Informar o que está acontecendo e oferecer feedback | Clicar “Salvar” e nada indicar resultado |
| 2 | **Linguagem dos usuários** / correspondência com o mundo real | Falar na linguagem do público, com conceitos familiares | Mostrar somente códigos técnicos para pessoas leigas |
| 3 | **Controle e liberdade do usuário** | Permitir sair, voltar, cancelar, desfazer | Não permitir desfazer exclusão acidental |
| 4 | **Consistência e padrões** | Usar convenções e elementos semelhantes de forma previsível | Ícones diferentes para a mesma ação |
| 5 | **Prevenção de erros** | Evitar que erros ocorram | Excluir informação crítica sem confirmação apropriada |
| 6 | **Reconhecimento em vez de memorização** | Mostrar escolhas e contextos, não exigir memória | Obrigar a decorar um código exibido em outra tela |
| 7 | **Flexibilidade e eficiência de uso** | Atender iniciantes e experientes, com atalhos quando úteis | Fluxo longo sem opção eficiente para usuários habituais |
| 8 | **Estética e design minimalista** | Priorizar o essencial, evitar conteúdo irrelevante | Banners excessivos encobrem a busca |
| 9 | **Reconhecer, diagnosticar e recuperar de erros** | Mensagens claras com orientação de correção | “Erro 500” sem explicação ou próximo passo |
| 10 | **Ajuda e documentação** | Fornecer ajuda encontrável e útil | Fluxo complexo sem orientação acessível |

A aula nomeia a segunda heurística como “Linguagem dos usuários”; a formulação convencional é “Correspondência entre o sistema e o mundo real”. A sexta aparece como “Minimizar o uso da memória do usuário”, equivalente ao princípio de **reconhecer em vez de recordar**. As equivalências são fornecidas para facilitar a revisão, preservando os nomes usados no curso.

```mermaid
mindmap
  root((10 heurísticas))
    Comunicação
      1 Estado do sistema
      2 Linguagem familiar
      9 Mensagens de erro
      10 Ajuda
    Autonomia
      3 Controle e liberdade
      5 Prevenção de erros
    Consistência
      4 Padrões
      6 Reconhecimento
    Eficiência e visual
      7 Flexibilidade
      8 Minimalismo
```

### 12.1. Diferença crítica: prevenir erros × recuperar de erros

```mermaid
flowchart TD
    A[Usuário inicia uma ação] --> B{Sistema antecipa risco?}
    B -- Sim --> C[Heurística 5: prevenir o erro]
    B -- Não ou erro inevitável --> D[Erro acontece]
    D --> E[Heurística 9: explicar e orientar recuperação]
```

**Exemplo:** antes de excluir um dado importante, perguntar confirmação contextual (prevenção); se uma requisição falhar, informar o problema em linguagem clara e oferecer **Tentar novamente** (recuperação).

### 12.2. Como documentar uma violação

> **Tela/fluxo:** detalhar onde ocorre.  
> **Heurística violada:** por número e nome.  
> **Problema:** descrever de modo verificável.  
> **Evidência:** screenshot/anotação/estado reproduzível.  
> **Impacto e gravidade:** leve, médio ou grave, conforme critério.  
> **Recomendação:** propor correção e reteste.

O exercício final da aula pede uma auditoria do **PetitChef**. A professora ilustra violações como **banners promocionais em excesso** (heurística 8) e **ícones inconsistentes para salvar/favoritar** (heurística 4). Esses são exemplos para investigar na interface usada em sala, não conclusões sobre a versão atual do aplicativo.

## 13. Heurísticas × testes com pessoas: complementaridade

| Análise heurística | Teste de usabilidade |
|---|---|
| Inspeção por avaliadores com critérios reconhecidos | Observação de usuários realizando tarefas |
| Não exige recrutamento de usuários para a inspeção | Exige participantes relevantes |
| Revela violações potenciais de princípios | Revela dificuldades no comportamento real |
| Pode ser rápida e repetível | Revela reações, estratégias e caminhos inesperados |
| Não confirma sozinha o impacto real na população | Não cobre todas as situações possíveis em poucas sessões |

**Boa prática:** fazer uma inspeção prévia, corrigir problemas evidentes, testar tarefas com pessoas reais e validar se as melhorias funcionaram.

## ⚠️ Erros comuns

- Confundir protótipo interativo com um produto pronto para produção.
- Escolher alta fidelidade antes de saber **o que se quer testar**.
- Transformar o moderador em instrutor que mostra o caminho correto.
- Testar apenas com colegas que já conhecem a solução.
- Tratar cinco usuários como amostra universal, independentemente do contexto.
- Declarar uma variante vencedora em A/B sem métrica e desenho adequados.
- Dizer que análise heurística substitui teste com usuários.
- Confundir os princípios 5 (**prevenção**) e 9 (**recuperação**).

## 🧠 Para memorizar na prova

**Protótipo = aprender antes da implementação; MVP = entregar valor funcional mínimo; beta = versão quase final em teste.** Prototipação é iterativa. Fidelidade baixa/média/alta depende do objetivo. **Teste de usabilidade observa tarefas reais; teste A/B compara resultados quantitativos; análise heurística verifica dez princípios; teste de conceito avalia compreensão inicial.** O relatório liga **evidência → achado → gravidade → recomendação**.

**Resumo da aula em uma frase:** design amadurece por hipóteses explícitas, protótipos adequados e validação contínua com pessoas reais, complementada por inspeções de usabilidade.
