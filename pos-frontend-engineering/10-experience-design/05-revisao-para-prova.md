# 🧠 Experience Design — Revisão para a prova

> Base: e-books e slides das **Aulas 1, 2 e 3**, Fernanda Vogt. Esta revisão separa conceitos frequentemente confundidos e reúne **35 questões autorais**, elaboradas com base no conteúdo. **Não são questões oficiais de uma avaliação da instituição.**

## 1. Revisão de 1 minuto

| Tema | Regra para lembrar |
|---|---|
| **UX** | Experiência completa do usuário: **antes, durante e depois** |
| **UI** | Aparência e componentes da interface; **parte** da UX |
| **Usabilidade** | Eficácia, eficiência e satisfação no uso, em contexto |
| **Nielsen — 5 componentes** | Aprendizado, eficiência, memorização, erros e satisfação |
| **Nielsen — 10 heurísticas** | Princípios de inspeção de interfaces (outro conjunto) |
| **Design Thinking** | Centrado nas pessoas, colaborativo, exploratório e iterativo |
| **Duplo Diamante** | Divergir/convergir no **problema** e depois na **solução** |
| **Discovery** | Entender *quem, o quê e por quê* antes de desenvolver |
| **Tríade UX** | Necessidades do usuário + negócio + tecnologia |
| **Qualitativa** | Entender **por que** e **como** |
| **Quantitativa** | Medir **quanto**, **quantos** e taxas |
| **Pesquisa** | Coletar evidências; observar o que fazem, não apenas o que dizem |
| **Análise** | Organizar evidências, identificar padrões e produzir insights |
| **Benchmarking** | Comparar concorrentes e referências por critérios definidos |
| **Mapa de afinidades** | Agrupar dados semelhantes por tema |
| **Jornada** | Representar ações, emoções e dores em etapas; *as is/to be* |
| **Persona** | Representação baseada em **dados reais de pesquisa** |
| **Proto-persona** | Hipótese inicial construída pela equipe |
| **Matriz CSD** | Certezas, Suposições e Dúvidas |
| **Impacto × esforço** | Priorizar alto impacto com baixo esforço, considerando viabilidade |
| **Protótipo** | Representação preliminar para aprender, não produto final |
| **MVP** | Produto mínimo **funcional** que entrega valor real |
| **Beta** | Versão mais madura, geralmente próxima da entrega |
| **Teste de usabilidade** | Observar pessoas tentando executar tarefas |
| **Teste A/B** | Comparar variantes com métrica objetiva |
| **Análise heurística** | Avaliação por princípios feita por especialista |

```mermaid
mindmap
  root((Experience Design))
    Fundamentos
      UX e UI
      Usabilidade
      Design Thinking
      Discovery
    Pesquisa e análise
      Contexto
      Entrevistas
      Benchmark
      Jornada e personas
      CSD e prioridades
    Design e testes
      Protótipos
      MVP
      Usabilidade
      A e B
      Dez heurísticas
```

## 2. Quadro de diferenças que mais confundem

### 2.1. Os cinco componentes e as dez heurísticas não são a mesma lista

**Cinco componentes:** como avaliar dimensões da facilidade de uso do produto (aprender, usar, lembrar, errar, satisfação).  
**Dez heurísticas:** quais princípios de interface ajudam a **identificar e prevenir violações de usabilidade**.

### 2.2. Pesquisa, análise e ideação

```mermaid
flowchart LR
    A[Pesquisa: coletar dados] --> B[Análise: entender padrões]
    B --> C[Insight: significado do padrão]
    C --> D[Ideação: imaginar soluções]
    D --> E[Prototipar: representar]
    E --> F[Testar: obter evidências]
```

**Dado ≠ insight ≠ solução**. Exemplo hipotético: “usuários perdem o passo da receita” (dado); “faltam referências de progresso durante o preparo” (insight); “exibir a etapa atual e o próximo passo” (hipótese de solução).

### 2.3. Testes: o que cada um responde?

```mermaid
flowchart TD
    A{Pergunta} -- Usuário conclui tarefa? --> B[Teste de usabilidade]
    A -- Qual variante converte melhor? --> C[Teste A/B]
    A -- A interface viola princípios? --> D[Análise heurística]
    A -- O conceito foi compreendido? --> E[Teste de conceito]
```

## 3. Simulado — 35 questões objetivas

**Instrução:** responda às questões antes de consultar o gabarito. Cada questão tem **uma única alternativa correta**.

### Bloco A — Aula 1 (1–12)

**1.** O paradoxo da complexidade, segundo o conteúdo apresentado a partir de Don Norman, indica que:

A. O design deve eliminar toda complexidade tecnológica.  
B. Ferramentas mais poderosas podem ser complexas, cabendo ao design tornar essa complexidade compreensível.  
C. A qualidade da experiência depende apenas do número de funções.  
D. Quanto mais botões, mais intuitivo será o produto.

**2.** Qual situação representa melhor uma visão de UX completa?

A. Definir apenas a cor de um botão.  
B. Melhorar somente a tipografia de um site.  
C. Medir exclusivamente o tempo de resposta da API.  
D. Mapear a experiência antes, durante e após usar um serviço.

**3.** Na definição de usabilidade discutida em aula, quais são os três eixos centrais?

A. Eficácia, eficiência e satisfação.  
B. Custo, velocidade e escalabilidade.  
C. Tipografia, ícones e animações.  
D. Receita, prazo e margem.

**4.** Qual NÃO é um dos cinco componentes de usabilidade de Nielsen apresentados no curso?

A. Facilidade de memorização.  
B. Facilidade de aprendizado.  
C. Consistência e padrões.  
D. Satisfação.

**5.** Uma pessoa consegue executar um processo rapidamente depois de aprendê-lo. O componente especialmente evidenciado é:

A. Memorização.  
B. Eficiência de uso.  
C. Satisfação.  
D. Descoberta.

**6.** Um aplicativo resolve a necessidade real do usuário, mas exige dezenas de ações confusas. Ele é:

A. Útil, mas de usabilidade insatisfatória.  
B. Inútil e necessariamente acessível.  
C. Um exemplo de UI perfeita.  
D. Um sistema sem funcionalidades.

**7.** O Design Thinking é caracterizado, no curso, por:

A. Fluxo rígido sem revisão.  
B. Design restrito a profissionais de UI.  
C. Execução técnica imediata da primeira ideia.  
D. Empatia, colaboração, experimentação e iteração.

**8.** O Duplo Diamante representa:

A. Duas fases de implementação de código.  
B. Pesquisa e publicação, sem análise.  
C. Divergência e convergência no problema e na solução.  
D. Uma escolha exclusivamente estética.

**9.** Qual combinação expressa a tríade do UX Design apresentada?

A. Scrum, Kanban e XP.  
B. Usuários, objetivos de negócio e tecnologia.  
C. API, banco de dados e front-end.  
D. Cores, tipografia e ilustrações.

**10.** Por que UX não é sinônimo de UI?

A. Porque UX abrange toda a experiência; UI se concentra na interface e em seus elementos.  
B. Porque UI não influencia a experiência.  
C. Porque UX trata exclusivamente de documentação de arquitetura.  
D. Porque UI se ocupa apenas do backend.

**11.** Em um Discovery de UX, a pergunta prioritária é:

A. “Qual framework devemos adotar?”  
B. “Qual animação fica mais bonita?”  
C. “Como desenvolver imediatamente a solução escolhida?”  
D. “Quem enfrenta qual problema, em que contexto e por quê?”

**12.** No exemplo do iceberg de um aplicativo, a interface representa:

A. Todo o processo de produto.  
B. Apenas as atividades de infraestrutura.  
C. A face visível de decisões de estratégia, escopo, informação e navegação.  
D. Um elemento sem relação com necessidades do usuário.

### Bloco B — Aula 2 (13–24)

**13.** Em UX, contexto é definido na aula como:

A. Somente o endereço ou localização do usuário.  
B. Conjunto de fatores emocionais, pessoais, espaciais, temporais, culturais e sociais que afetam o uso.  
C. Apenas o navegador e seu sistema operacional.  
D. Sinônimo de manual técnico.

**14.** O contraste didático entre Waze e Amazon evidencia que:

A. Toda interface deve ter a mesma densidade de dados.  
B. Interfaces de busca e navegação são sempre idênticas.  
C. A escolha de cores é o único fator relevante.  
D. A interface precisa ser apropriada ao contexto e à tarefa.

**15.** Quando queremos compreender **por que** pessoas abandonam uma tarefa, a pesquisa mais indicada tende a ser:

A. Qualitativa.  
B. Apenas contagem de acessos.  
C. Exclusivamente um teste de carga.  
D. Auditoria de segurança da rede.

**16.** Uma pesquisa que quantifica a taxa de abandono de um processo é predominantemente:

A. Etnográfica.  
B. Qualitativa.  
C. Quantitativa.  
D. Uma persona.

**17.** A triangulação “fazer, perguntar e ver” lembra que:

A. O relato do usuário nunca é importante.  
B. É útil comparar o relato com o comportamento observado e com a execução.  
C. Todos os dados devem ser substituídos pela opinião do gerente.  
D. A observação de pessoas reais é proibida.

**18.** Qual entrevista está menos sujeita a direcionar a resposta?

A. “Nosso filtro novo é melhor, concorda?”  
B. “Você gostou muito do aplicativo, certo?”  
C. “Você acha o botão verde ideal?”  
D. “Conte a última vez em que tentou encontrar uma receita.”

**19.** Benchmarking, conforme a aula, é:

A. Comparar referências e concorrentes por critérios para encontrar padrões e oportunidades.  
B. Copiar cores e textos do concorrente mais conhecido.  
C. Medir exclusivamente o número de downloads.  
D. Fazer entrevistas apenas com funcionários da organização.

**20.** O mapa de afinidades serve principalmente para:

A. Construir infraestrutura de alta disponibilidade.  
B. Configurar integração contínua.  
C. Agrupar informações semelhantes e encontrar padrões.  
D. Escolher aleatoriamente uma solução.

**21.** Qual é uma distinção correta sobre jornada do usuário?

A. A jornada descreve somente o login.  
B. **As is** representa a experiência atual, enquanto **to be** representa a futura proposta.  
C. Jornada e persona significam a mesma coisa.  
D. Uma jornada não pode conter emoções.

**22.** Ao comparar persona e proto-persona, é correto afirmar que:

A. Ambas são sempre derivadas de testes quantitativos extensos.  
B. Persona é obrigatoriamente um usuário identificado pelo CPF.  
C. Proto-persona sempre possui validade estatística.  
D. Persona é fundamentada em pesquisa; proto-persona parte de hipóteses da equipe.

**23.** Na matriz CSD, a letra **S** corresponde a:

A. Suposições que precisam de validação.  
B. Sprints planejadas.  
C. Sistemas legados.  
D. Soluções já implementadas.

**24.** Segundo a lógica da matriz impacto × esforço, um bom primeiro candidato à priorização é:

A. Baixo impacto e alto esforço.  
B. Alto esforço sem benefício demonstrado.  
C. Alto impacto e baixo esforço.  
D. A ideia preferida do gestor, independentemente das evidências.

### Bloco C — Aula 3 (25–35)

**25.** O protótipo é, principalmente:

A. Um sistema totalmente implementado e operado em produção.  
B. Uma representação preliminar para explorar, comunicar e testar conceitos.  
C. Um documento jurídico de contratação.  
D. Um produto que obrigatoriamente inclui banco de dados real.

**26.** A sequência de evolução ilustrada no curso é:

A. Sketch → wireframe → protótipo de alta fidelidade → desenvolvimento.  
B. Produção → sketch → teste → wireframe.  
C. API → dados → rede → UI.  
D. Beta → descoberta → análise → primeiro desenho.

**27.** Qual uso é mais apropriado a um protótipo de baixa fidelidade?

A. Medir performance real de banco de dados.  
B. Fazer prova de segurança criptográfica em produção.  
C. Substituir o produto final.  
D. Explorar ideias e fluxos iniciais a baixo custo.

**28.** A diferença principal entre protótipo e MVP é que:

A. Protótipo necessariamente entrega valor operacional real.  
B. MVP não pode ser testado com usuários.  
C. MVP é funcional e entrega valor real; protótipo pode apenas simular.  
D. Não há diferença conceitual.

**29.** Uma equipe quer observar se usuários conseguem completar uma compra sem ajuda. Deve privilegiar:

A. Teste de usabilidade.  
B. Somente análise de paleta de cores.  
C. Teste de carga no servidor.  
D. Exclusivamente revisão do código-fonte.

**30.** Um teste A/B é mais adequado quando o objetivo é:

A. Identificar as motivações profundas por entrevistas abertas.  
B. Comparar duas versões de um elemento segundo uma métrica definida.  
C. Fazer inspeção por heurísticas, sem métrica.  
D. Construir uma proto-persona.

**31.** Em um teste de usabilidade moderado, o facilitador deve:

A. Indicar o botão correto assim que o participante hesita.  
B. Elogiar continuamente uma alternativa para convencer o usuário.  
C. Explicar o caminho de navegação antes de cada tarefa.  
D. Apresentar o cenário, observar e manter neutralidade.

**32.** Sobre o número de participantes em testes qualitativos, a leitura adequada da aula é:

A. Sempre cinco pessoas garantem encontrar todos os problemas.  
B. Apenas milhares de pessoas podem revelar dificuldades.  
C. Cinco podem revelar problemas importantes, mas contexto, perfis e complexidade influenciam a amostra.  
D. O perfil não interfere na seleção.

**33.** Qual alternativa diferencia corretamente duas heurísticas?

A. A **5** busca prevenir erros; a **9** ajuda a reconhecer, diagnosticar e recuperar erros.  
B. A **5** trata de cores; a **9** de escalabilidade.  
C. Ambas tratam somente de animações.  
D. A **9** diz que nunca devem existir mensagens de erro.

**34.** Uma tela usa ícones diferentes para a mesma ação “salvar” sem explicação. Qual heurística é especialmente afetada?

A. 10 — Ajuda e documentação.  
B. 4 — Consistência e padrões.  
C. 7 — Flexibilidade e eficiência.  
D. 2 — Linguagem dos usuários.

**35.** Um relatório de teste de usabilidade deve ligar prioritariamente:

A. Palpite pessoal → decisão arbitrária.  
B. Nomes dos participantes → ranking de desempenho humano.  
C. Quantidade de telas → previsão de vendas.  
D. Evidência observada → problema → gravidade → recomendação e próximo passo.

---

## 4. Gabarito comentado

| Questão | Resposta | Justificativa e pegadinha |
|---:|:---:|---|
| 1 | **B** | Don Norman não propõe eliminar toda complexidade: o foco é torná-la compreensível. A, C e D confundem quantidade de funções com qualidade. |
| 2 | **D** | UX envolve toda a jornada; A e B focam UI, e C é apenas um atributo técnico. |
| 3 | **A** | Eficácia, eficiência e satisfação são os três aspectos apresentados na definição de usabilidade. As demais são categorias de outros domínios. |
| 4 | **C** | Consistência e padrões é a **heurística 4**, não um dos cinco componentes. Memorização, aprendizado e satisfação pertencem à lista de cinco. |
| 5 | **B** | Eficiência verifica agilidade no uso após o aprendizado. Memorização trata de retornar após um intervalo. |
| 6 | **A** | Um produto pode ser útil e ainda ter má usabilidade. Nenhuma outra opção descreve adequadamente essa combinação. |
| 7 | **D** | Empatia, colaboração, prototipação e iteração são princípios da abordagem. As demais afirmam rigidez ou foco estreito. |
| 8 | **C** | O Duplo Diamante abre e fecha possibilidades em torno do problema e depois da solução. Não é apenas programação nem estética. |
| 9 | **B** | A tríade integra necessidades das pessoas, valor para o negócio e tecnologia viável. As outras tríades são de outros assuntos. |
| 10 | **A** | UI é parte da experiência. B, C e D excluem aspectos essenciais de UX ou UI. |
| 11 | **D** | O discovery explora usuário, contexto e problema antes da escolha de solução. A–C antecipam decisões indevidamente. |
| 12 | **C** | A tela é a parte visível do trabalho de estratégia, funcionalidade, arquitetura da informação e navegação. |
| 13 | **B** | Contexto inclui dimensões pessoais, sociais, culturais e situacionais, não só localização e dispositivo. |
| 14 | **D** | Navegação no carro e comparação de produtos exigem decisões de interface diferentes. Generalizações das outras opções são incorretas. |
| 15 | **A** | Para investigar motivações e causas, a pesquisa qualitativa oferece profundidade. Apenas contar acessos não explica o porquê. |
| 16 | **C** | Taxa de abandono é medida quantitativa. Pode ser complementada por entrevistas para explicar causas. |
| 17 | **B** | A triangulação cruza relato e ação observada. Não elimina a importância da fala do usuário, mas evita depender só dela. |
| 18 | **D** | Relatos de episódios reais permitem exploração sem indução. A–C já pressupõem a resposta desejada. |
| 19 | **A** | Benchmark é comparação organizada para aprender. Copiar interface não equivale a analisar contexto ou oportunidade. |
| 20 | **C** | Afinidades agrupam evidências em temas; não decidem prioridades de forma automática. |
| 21 | **B** | *As is* descreve o atual, *to be* a experiência projetada. Jornada também contempla sentimentos, dores e oportunidades. |
| 22 | **D** | Persona deriva de pesquisa; proto-persona é hipótese da equipe. Uma persona não exige identificar pessoa real. |
| 23 | **A** | CSD = Certezas, **Suposições**, Dúvidas. Suposição exige validação. |
| 24 | **C** | Alto impacto e baixo esforço costuma ser quadrante prioritário. Ainda assim, é preciso considerar restrições e evidências. |
| 25 | **B** | Protótipo é representação preliminar, geralmente fácil de modificar. Não precisa de sistema completo. |
| 26 | **A** | Essa é a progressão didática da aula; testes podem provocar retornos entre estágios. |
| 27 | **D** | Baixa fidelidade explora conceitos com pouco investimento, não substitui verificações de produção. |
| 28 | **C** | MVP precisa funcionar e entregar valor real. Protótipo pode simular interações para pesquisa. |
| 29 | **A** | O teste de usabilidade observa conclusão de tarefas e dificuldades reais. As demais não avaliam o comportamento do usuário. |
| 30 | **B** | A/B compara desempenho de variantes por métrica. Para explicar causas de comportamentos, outras técnicas complementares são necessárias. |
| 31 | **D** | A moderação neutra evita orientar a pessoa e mascarar problemas de interface. A–C induzem resultados. |
| 32 | **C** | A referência a cinco participantes é heurística prática de estudo qualitativo, não garantia universal. |
| 33 | **A** | Heurística 5 previne; 9 ajuda a diagnosticar e recuperar. Confundir as duas é uma pegadinha frequente. |
| 34 | **B** | Elementos diferentes para a mesma ação ferem **consistência e padrões**. |
| 35 | **D** | Relatório útil é rastreável, acionável e protege os participantes; não classifica pessoas por “desempenho”. |

## 5. Lista das dez heurísticas para decorar

| Nº | Heurística | Palavra-chave |
|---|---|---|
| 1 | Visibilidade do estado do sistema | Feedback |
| 2 | Linguagem dos usuários / mundo real | Familiaridade |
| 3 | Controle e liberdade do usuário | Desfazer |
| 4 | Consistência e padrões | Padrões |
| 5 | Prevenção de erros | Evitar |
| 6 | Reconhecimento em vez de memorização | Reconhecer |
| 7 | Flexibilidade e eficiência de uso | Atalhos |
| 8 | Estética e design minimalista | Essencial |
| 9 | Reconhecer, diagnosticar e recuperar erros | Recuperar |
| 10 | Ajuda e documentação | Suporte |

## 6. Glossário de consulta rápida

| Termo | Definição |
|---|---|
| **A/B test** | Comparação controlada entre variantes com uma métrica estabelecida |
| **Análise heurística** | Inspeção da interface por princípios de usabilidade |
| **AS IS** | Mapa do estado atual da jornada/processo |
| **Benchmarking** | Comparação de referências e concorrentes |
| **Card sorting** | Organização de categorias ou conteúdo por participantes |
| **CSD** | Matriz de Certezas, Suposições e Dúvidas |
| **Discovery** | Descoberta do contexto, necessidades e problema |
| **Double Diamond** | Divergência/convergência sobre problema e solução |
| **Eficácia** | Capacidade de atingir um objetivo correto |
| **Eficiência** | Recursos, tempo e esforço despendidos para atingir objetivo |
| **Empatia** | Compreensão do ponto de vista e do contexto das pessoas |
| **Heurística** | Regra ou princípio de avaliação, não teste experimental por si só |
| **High fidelity** | Representação detalhada e próxima do produto final |
| **How Might We (HMW)** | Pergunta “Como poderíamos...?” que abre possibilidades de solução |
| **Insight** | Entendimento relevante inferido a partir de evidências |
| **Iteração** | Evolução por ciclos de tentativa, feedback e ajuste |
| **Journey map** | Representação visual da jornada com ações e sentimentos |
| **Learnability** | Facilidade de aprendizado no primeiro uso |
| **Low fidelity** | Esboço simples para explorar ideias rapidamente |
| **Memorability** | Facilidade de retomar uso após um intervalo |
| **MVP** | Produto mínimo funcional que entrega valor real |
| **Persona** | Representação de grupo com base em dados reais de pesquisa |
| **Proto-persona** | Representação hipotética construída inicialmente pela equipe |
| **Prototype** | Modelo preliminar para comunicar/explorar/testar uma ideia |
| **Service blueprint** | Mapa de serviço incluindo pontos de contato e bastidores |
| **Shadowing** | Acompanhamento do comportamento no contexto de uso |
| **Stakeholder** | Parte interessada ou envolvida nas decisões sobre o produto |
| **TO BE** | Representação de jornada/estado desejado no futuro |
| **UI Design** | Design de interface e de seus componentes visuais/interativos |
| **Usabilidade** | Eficácia, eficiência e satisfação na realização de objetivos |
| **UX Design** | Projeto da experiência completa e significativa do usuário |
| **UX Research** | Métodos de descoberta e compreensão das pessoas |
| **Wireframe** | Esquema da estrutura e hierarquia de uma interface |

## 7. Checklist final de revisão

- [ ] Sei diferenciar **UX, UI e usabilidade** usando exemplos concretos.
- [ ] Sei citar **os cinco componentes de Nielsen** e não misturá-los com as dez heurísticas.
- [ ] Sei explicar o **paradoxo da complexidade** e o **Duplo Diamante**.
- [ ] Sei descrever **Discovery** e a **tríade usuário–negócio–tecnologia**.
- [ ] Sei selecionar pesquisa **qualitativa ou quantitativa** conforme a pergunta.
- [ ] Sei estruturar entrevista e benchmark sem induzir respostas.
- [ ] Sei diferenciar **afinidade, jornada, persona, proto-persona, CSD e priorização**.
- [ ] Sei escolher **fidelidade de protótipo**, distinguir **protótipo × MVP × beta**.
- [ ] Sei selecionar entre **usabilidade, A/B, conceito e análise heurística**.
- [ ] Sei planejar teste com **cenário, tarefa, participante, observação e relatório**.
- [ ] Sei nomear e exemplificar as **dez heurísticas de Nielsen**.
- [ ] Sei distinguir **prevenção de erro (5)** e **recuperação de erro (9)**.

**Estratégia de estudo:** faça o simulado sem consulta, revise as justificativas de respostas incorretas, retorne à aula correspondente e desenhe uma aplicação prática. O objetivo não é memorizar apenas definições, mas reconhecer qual técnica responde a cada tipo de problema.
