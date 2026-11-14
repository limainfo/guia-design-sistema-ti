# Aula 2 — Etapas de descoberta e análise

> **Referência:** e-book *Etapas de descoberta e análise*, Fernanda Vogt, pp. 2–29; slides da Aula 2.  
> **Ideia central:** substituir suposições por evidências e transformar os dados de pesquisa em conhecimento acionável.

## 🎯 Objetivos

- Entender a influência do **contexto de uso**.
- Diferenciar pesquisas **qualitativas** e **quantitativas** e escolher técnicas adequadas.
- Planejar entrevistas sem induzir respostas.
- Realizar um **benchmarking** orientado a objetivos.
- Aplicar **mapa de afinidades, jornada do usuário, persona, proto-persona, matriz de prioridades e matriz CSD**.

## 1. Recapitulando o processo

A Aula 2 aprofunda as fases de **Pesquisa (Discovery)** e **Análise**. O curso retoma quatro premissas: o produto deve atender ao **uso real**, a usabilidade possui **cinco componentes**, o UX considera a **experiência inteira**, e a melhoria exige **iteração**.

```mermaid
flowchart LR
    C[Contexto] --> P[Pesquisa]
    P --> E[Evidências brutas]
    E --> A[Análise e síntese]
    A --> I[Insights]
    I --> H[Hipóteses e oportunidades]
    H --> D[Design e validação]
    D -- Novas descobertas --> P
```

## 2. Contexto de uso: não é apenas a localização

O contexto abrange fatores **emocionais, pessoais, espaciais, temporais, culturais e sociais**. Inclui motivações, crenças, aspirações, rotinas, repertório, ambiente e atenção disponível. Duas pessoas podem executar a mesma tarefa de formas muito diferentes por conta do contexto.

```mermaid
mindmap
  root((Contexto do usuário))
    Emocional
      Medo
      Pressa
      Confiança
    Pessoal
      Experiência
      Conhecimento
    Espacial
      Rua
      Casa
      Trabalho
    Temporal
      Urgência
      Momento do dia
    Social e cultural
      Idioma
      Hábitos
      Relações
```

### 2.1. Exemplo Waze × Amazon

A professora compara dois produtos com objetivos e situações diferentes:

| Critério | Navegação no carro (ex.: Waze) | Busca/compras (ex.: Amazon) |
|---|---|---|
| Contexto típico | Atenção dividida e necessidade de rapidez | Exploração de alternativas e comparação |
| Exigência de interface | Comandos visíveis, contraste, apoio sonoro | Mais conteúdo, detalhes, imagens e especificações |
| Foco prioritário | Orientação rápida e redução de distrações | Encontrar, comparar e escolher itens |
| Risco de design | Excesso de interações manuais | Informação insuficiente e comparação confusa |

**Conclusão:** a interface deve se adaptar à tarefa e ao contexto, sem assumir que o mesmo padrão de densidade visual serve para todas as situações. O conteúdo didático usa características exemplificativas dos aplicativos, não uma auditoria das versões atuais.

### 2.2. Perguntas para mapear contexto

Quem usa? Onde? Em que momentos? Com qual frequência? Com quais dispositivos? Que limitações, motivações e emoções aparecem? Que alternativas utiliza? O que faz quando a interface não funciona?

## 3. UX Research: descobrir comportamentos, necessidades e motivações

UX Research é uma disciplina que combina **observação, conversas, análise de tarefas e dados**. A professora reforça que **o que a pessoa declara** pode não corresponder ao que **realmente faz**. Por isso, a observação é central e os achados devem separar comportamento, fala e interpretação.

```mermaid
flowchart TD
    U[Pessoa no seu contexto] --> F[Fazer: executar tarefas]
    U --> P[Perguntar: coletar relatos]
    U --> V[Ver: observar ações]
    F --> T[Triangular evidências]
    P --> T
    V --> T
    T --> I[Identificar necessidades e oportunidades]
```

**Exemplo:** um participante diz “é fácil encontrar receitas”, mas percorre várias telas, não entende os filtros e desiste. A fala é um dado; o comportamento observado é outro. A pesquisa precisa registrar ambos, sem reduzir a pessoa a um comentário isolado.

## 4. Pesquisa quantitativa × qualitativa

| Critério | Quantitativa | Qualitativa |
|---|---|---|
| Finalidade na aula | **Medir, quantificar e validar** | **Descobrir, explorar e inovar** |
| Perguntas típicas | Quanto? Quantos? Com qual frequência? | Por quê? Como? Em que contexto? |
| Dados | Estruturados, métricas e taxas | Falas, observações, emoções e narrativas |
| Exemplos | Analytics, formulários, A/B, métricas de interação | Entrevistas, etnografia, shadowing, focus group |
| Força principal | Magnitude e padrões mensuráveis | Profundidade e compreensão do comportamento |
| Limitação | Pode não explicar a causa | Não permite extrapolar percentuais à população sem desenho adequado |

A aula cita amostras qualitativas relativamente pequenas (aproximadamente 5–20 participantes, dependendo do estudo) e amostras quantitativas maiores. **Não existe tamanho de amostra universal:** ele depende do objetivo, da heterogeneidade, do risco e do método.

```mermaid
flowchart TD
    Q[Qual dúvida temos?] --> M{Tipo de evidência necessária?}
    M -- Entender motivações --> A[Qualitativa]
    M -- Medir incidência --> B[Quantitativa]
    M -- Explicar e medir --> C[Métodos combinados]
    A --> H[Gerar hipóteses]
    H --> B
```

**Exemplo combinado:** Analytics mostra abandono de um filtro de receitas (quanto); entrevistas e testes ajudam a investigar por que o filtro é abandonado (como/por quê).

## 5. Técnicas de pesquisa abordadas no curso

| Técnica | Descrição resumida | Quando auxilia |
|---|---|---|
| Entrevistas em profundidade | Conversa detalhada com pessoas relevantes | Entender motivações e experiências |
| Estudos etnográficos | Estudo de pessoas em seu contexto real | Compreender práticas e ambiente |
| Focus group | Discussão coletiva facilitada | Recolher percepções e perspectivas |
| Card sorting | Organização de conteúdos segundo a lógica dos participantes | Arquitetura da informação |
| Análise de dados | Interpretação de cliques, retenção, jornadas, abandono | Identificar padrões quantitativos |
| Entrevista contextual | Conversa associada à observação no ambiente real | Compreender uso situado |
| Formulário/survey | Questionário estruturado | Coleta sistemática de dados |
| Observação / shadowing | Acompanhar comportamento cotidiano | Descobrir o que as pessoas efetivamente fazem |
| Benchmarking | Comparar referências concorrentes ou similares | Inspirar, diferenciar e evitar falhas |
| Análise heurística | Especialista avalia a interface por princípios de usabilidade | Identificar problemas sem realizar teste com usuário |

**Atenção terminológica:** o e-book menciona “observação participativa” e a associa a *shadowing*; na literatura, os termos podem envolver níveis de participação diferentes. Para a prova, retenha a finalidade apresentada: **observar o comportamento real no contexto do usuário**.

## 6. Entrevistas com usuários e stakeholders

A entrevista é uma **conversa planejada**, não um questionário para confirmar a ideia da equipe. Seus objetivos incluem investigar comportamentos, identificar dores, compreender o contexto e validar/refinar hipóteses.

### 6.1. Como planejar

1. **Objetivo:** o que queremos aprender?
2. **Participantes:** pessoas que representam o público relevante, inclusive usuários insatisfeitos, potenciais e atuais conforme o estudo.
3. **Roteiro:** perguntas abertas do geral para o específico; pedir episódios reais.
4. **Condução:** criar conexão, ouvir mais do que falar, dar tempo, não sugerir respostas.
5. **Registro:** anotar, organizar e gravar apenas com permissão e observando as políticas de privacidade.

```mermaid
flowchart LR
    A[Objetivo] --> B[Perfil dos participantes]
    B --> C[Roteiro aberto]
    C --> D[Entrevista neutra]
    D --> E[Registro de evidências]
    E --> F[Síntese dos achados]
```

### 6.2. Roteiro inspirado na prática PetitChef

**Rotina e contexto:** “Com que frequência você cozinha?”; “O que mais atrapalha quando prepara refeições?”; “Conte a última situação em que faltou tempo para cozinhar.”

**Planejamento e inspiração:** “Como decide o que preparar?”; “Onde costuma buscar receitas?”; “O que faz quando falta um ingrediente?”

**Uso do aplicativo:** “Conte a última vez que utilizou um aplicativo de receitas”; “O que precisava fazer?”; “Em que momento teve dificuldade?”

**Expectativas:** “O que facilitaria esse processo?”; “O que gostaria de mudar?”

**Pergunta enviesada:** “Você também acha que o filtro é ruim e precisa ser redesenhado?”  
**Pergunta aberta:** “Como foi sua experiência ao tentar filtrar receitas? Pode me mostrar o que fez?”

### 6.3. Erros de entrevista

Não substituir relato por evidência observada; não orientar ações para “ajudar” a pessoa a acertar; não confundir simpatia com concordância; não pressionar silêncio; não tratar hipóteses internas como fatos.

## 7. Benchmarking: aprender com referências

Benchmarking é **comparação orientada por critérios** de soluções concorrentes **diretas, indiretas ou análogas**, para identificar boas práticas, lacunas, tendências e oportunidades. Não equivale a copiar interfaces de concorrentes.

```mermaid
flowchart TD
    A[Definir objetivo da comparação] --> B[Selecionar 2 ou 3 referências]
    B --> C[Definir critérios objetivos]
    C --> D[Avaliar experiências comparáveis]
    D --> E[Registrar pontos positivos e negativos]
    E --> F[Identificar lacunas e oportunidades]
    F --> G[Confrontar com pesquisa do usuário]
```

**Exemplo trabalhado em aula:** PetitChef comparado com **Receitas Globo, Aquela Receita e Tudo Gostoso**. Critérios possíveis incluem clareza da busca, filtro por ingrediente, facilidade de salvar receitas, explicação de preparo, acessibilidade, linguagem e consistência visual.

| Critério de benchmark | O que observar | Como registrar |
|---|---|---|
| Encontro de receitas | Busca, filtros, relevância | Caminho, telas, sucesso e observações |
| Leitura durante preparo | Progressão dos passos, linguagem, vídeos | Pontos de fricção e boas soluções |
| Favoritar e compartilhar | Descoberta das ações e mensagens de confirmação | Evidência visual e descrição |
| Uso em celular | Legibilidade, alvos de toque, conteúdo | Pontos de melhoria |

**Não atribua notas ou qualidades reais aos aplicativos sem ter observado suas versões em teste.** Esta tabela é um roteiro, não o resultado do benchmarking.

## 8. Análise: dados brutos → insights

Após coletar dados, é necessário **organizar, interpretar, sintetizar e priorizar**. A análise serve como ponte entre descoberta e geração de soluções. O objetivo é reconhecer padrões recorrentes, dores, motivações e oportunidades reais.

```mermaid
flowchart LR
    A[Entrevistas] --> D[Dados brutos]
    B[Observação] --> D
    C[Benchmark] --> D
    D --> E[Agrupar e interpretar]
    E --> F[Identificar padrões]
    F --> G[Insights]
    G --> H[Hipóteses de solução]
```

**Dado:** “três participantes voltaram à lista ao perder a posição na receita” (exemplo ilustrativo).  
**Insight:** falta persistência do passo atual durante o preparo.  
**Ideia:** oferecer um modo de cozinha que mantenha o passo visível.  
O insight deve ser rastreável às evidências; a ideia deve ser tratada como hipótese a testar.

## 9. Mapa ou diagrama de afinidades

Organiza anotações e observações por **similaridade, proximidade ou tema**, permitindo perceber padrões sem depender da ordem em que as entrevistas aconteceram.

```mermaid
flowchart TD
    A[Falas e observações individuais] --> B[Separar unidades de significado]
    B --> C[Agrupar por afinidade]
    C --> D[Nomear temas]
    D --> E[Identificar padrões e dores]
    E --> F[Propor perguntas e oportunidades]
```

### 9.1. Exemplo didático baseado na prática do curso

```mermaid
flowchart TD
    R[Observações em pesquisa de receitas] --> T[Falta de tempo]
    R --> L[Leitura difícil durante o preparo]
    R --> A[Adaptação de ingredientes]
    T --> T1[Receitas rápidas e poucos utensílios]
    L --> L1[Passos claros e vídeos curtos]
    A --> A1[Substituições e ajuste de porções]
```

Esses temas aparecem no exercício PetitChef do e-book (Aula 2, pp. 28–29). Um agrupamento não é prova automática de prioridade: frequência, impacto e relevância precisam ser analisados.

## 10. Jornada do usuário: *as is* e *to be*

A jornada representa visualmente as etapas de relacionamento com o serviço **antes, durante e depois do uso**. O curso recomenda registrar **macroetapas, microetapas, ações, sentimentos, dores e oportunidades**.

- **As is:** jornada atual observada, com falhas e limitações existentes.
- **To be:** jornada futura proposta, com hipóteses de melhorias a validar.

```mermaid
journey
    title Jornada ilustrativa de busca de receita — AS IS
    section Descoberta
      Abrir app: 4: Usuário
      Buscar jantar: 3: Usuário
    section Seleção
      Filtrar por tempo: 2: Usuário
      Abrir receita: 4: Usuário
    section Preparo
      Voltar ao passo perdido: 1: Usuário
    section Pós-uso
      Tentar favoritar: 3: Usuário
```

**Observação:** os valores 1–5 acima representam **sentimentos hipotéticos para visualização**, não resultados do material de campo.

```mermaid
flowchart LR
    A[AS IS: entender jornada atual] --> B[Localizar dores e momentos críticos]
    B --> C[Definir melhorias prioritárias]
    C --> D[TO BE: desenhar jornada futura]
    D --> E[Testar com usuários]
    E -- Ajustes --> D
```

Um mapa completo relaciona **o que a pessoa faz**, **o que pensa/sente**, **o canal/ponto de contato** e **a evidência de problemas**.

## 11. Personas e proto-personas

**Persona:** personagem sintético e fictício **fundamentado em pesquisa real**, utilizado para representar grupos com comportamentos e necessidades semelhantes. Tem metas, contexto, motivações e frustrações que sustentam decisões de design.

**Proto-persona:** hipótese provisória construída com as **percepções da equipe** antes da pesquisa. Serve para explicitar pressupostos e orientar validação; não deve ser apresentada como achado confirmado.

| Item | Persona | Proto-persona |
|---|---|---|
| Base | Evidência de pesquisa | Pressupostos da equipe |
| Segurança da informação | Maior, conforme qualidade da pesquisa | Baixa até validação |
| Objetivo | Guiar decisões a partir de padrões reais | Tornar hipóteses explícitas |
| Revisão | Quando as evidências/contextos mudarem | Assim que surgirem dados reais |

O e-book usa uma **proto-persona chamada Mariana**, 29 anos, mora sozinha, tem pouca experiência culinária, quer comer melhor, prefere vídeos rápidos e usa celular enquanto cozinha. Esse perfil é um **artefato de exemplo da aula**, não uma pessoa entrevistada comprovada.

```mermaid
flowchart TD
    H[Hipóteses da equipe] --> P[Proto-persona]
    P --> Q[Selecionar pesquisa]
    Q --> E[Evidências de usuários reais]
    E --> S[Sintetizar grupos de comportamento]
    S --> R[Persona baseada em pesquisa]
    R -- Atualizar quando necessário --> E
```

## 12. Matriz de prioridades (impacto × esforço)

A professora organiza oportunidades de melhoria em duas dimensões: **impacto para o usuário** e **esforço de implementação**. A escolha mais atraente tende a combinar **alto impacto e baixo esforço**, considerando também restrições do negócio.

| Quadrante | Diretriz de decisão |
|---|---|
| Alto impacto + baixo esforço | Priorizar oportunidades rápidas e relevantes |
| Alto impacto + alto esforço | Planejar e decompor iniciativas |
| Baixo impacto + baixo esforço | Fazer se houver justificativa e capacidade |
| Baixo impacto + alto esforço | Reavaliar ou adiar |

```mermaid
quadrantChart
    title Priorização de oportunidades (exemplo ilustrativo)
    x-axis Baixo esforço --> Alto esforço
    y-axis Baixo impacto --> Alto impacto
    quadrant-1 Planejar iniciativas
    quadrant-2 Priorizar primeiro
    quadrant-3 Avaliar conveniência
    quadrant-4 Reavaliar custo
    "Simplificar filtros": [0.22, 0.82]
    "Modo sem toque": [0.78, 0.87]
    "Trocar ícones": [0.28, 0.35]
    "Animação decorativa": [0.83, 0.20]
```

**Atenção:** as coordenadas acima são didáticas e não representam estimativas de uma equipe real. Prioridade deve ser sustentada por **impacto comprovado**, custo estimado e contexto.

## 13. Matriz CSD: Certezas, Suposições e Dúvidas

A matriz CSD torna visível **o que sabemos, o que presumimos e o que precisamos investigar**. O material apresenta:

- **Certezas:** fatos sustentados por evidências.
- **Suposições:** hipóteses ainda não verificadas.
- **Dúvidas:** questões abertas que exigem pesquisa.

```mermaid
flowchart TD
    K[Conhecimento atual da equipe] --> C[Certezas: dados confirmados]
    K --> S[Suposições: hipóteses]
    K --> D[Dúvidas: perguntas]
    S --> R[Pesquisa e teste]
    D --> R
    R --> E{Evidência suficiente?}
    E -- Sim --> C
    E -- Não --> S
```

### 13.1. Exemplo do e-book: PetitChef

| Certeza apresentada no exercício | Suposição a validar | Dúvida aberta |
|---|---|---|
| Participantes buscam receitas simples e práticas | Vídeos podem funcionar melhor do que texto | Como a pessoa escolhe a receita? |
| Muitos acessam o aplicativo com mãos ocupadas | Muitos não terminam o preparo | Em que momento a jornada gera mais desistência? |

**Nota metodológica:** ao reutilizar esse exemplo em um projeto real, só classifique um item como certeza quando houver evidência efetivamente documentada no seu estudo.

## 14. Outras técnicas lembradas na aula

O material menciona também **mapa de empatia** (organização de perspectivas e necessidades), **service blueprint** (visão de pontos de contato e bastidores), e **How Might We / Como Poderíamos...** (perguntas que abrem oportunidades de ideação). A aula não desenvolve todas essas técnicas com a mesma profundidade das cinco principais; por isso elas são registradas como **repertório complementar mencionado**, não como conteúdo detalhado de aula.

```mermaid
flowchart LR
    A[Problema observado] --> B[Insight sustentado]
    B --> C[Como poderíamos melhorar?]
    C --> D[Ideias de solução]
    D --> E[Prototipação]
```

## 🛠️ Exercício integrado

Selecione um aplicativo e produza: **um plano de 5 entrevistas**, **um benchmark de 2–3 referências**, **um mapa de afinidades**, **uma jornada as is**, **uma proto-persona com hipóteses destacadas**, **uma matriz CSD** e **uma matriz impacto × esforço**. Não invente entrevistas; quando não houver observação real, identifique o exemplo como simulação. Use os templates do repositório.

## ⚠️ Erros comuns

- Aplicar pesquisa quantitativa para explicar causas sem coleta qualitativa.
- Tratar entrevistas como enquete que confirma uma solução existente.
- Tomar falas declaradas como o único retrato do comportamento real.
- Apresentar **proto-persona** como persona validada.
- Chamar toda ideia de insight, sem evidência que a suporte.
- Copiar concorrentes sem compreender o próprio público.
- Priorizar apenas por “ser fácil construir”, desconsiderando impacto.

## 🧠 Para memorizar na prova

**Quantitativo = medir. Qualitativo = compreender por quê e como. Pesquisa = evidências; análise = organização e insights. Jornada = antes/durante/depois, as is e to be. Persona = dados reais; proto-persona = hipótese. CSD = certezas/suposições/dúvidas. Priorização = impacto × esforço.**

**Resumo da aula em uma frase:** só é possível criar uma experiência adequada quando a equipe conhece o contexto, investiga comportamentos reais e transforma dados em decisões rastreáveis.
