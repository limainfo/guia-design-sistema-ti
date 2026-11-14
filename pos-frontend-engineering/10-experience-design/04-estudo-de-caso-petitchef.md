# Estudo de caso integrado — PetitChef

> **Origem:** prática distribuída entre a Aula 2 (*Descoberta e análise*, pp. 18–29) e a Aula 3 (*Design e testes*, especialmente pp. 30–35 e 44).  
> **Natureza deste arquivo:** reprodução organizada dos objetivos e cenários da professora, complementada por **exemplos simulados** claramente identificados. **Não contém resultados de entrevistas ou testes de campo realizados por este repositório.**

## 🎯 Objetivo

Aplicar o ciclo completo de UX Design a um aplicativo de receitas para pessoas que cozinham em casa e buscam praticidade. O desafio didático é compreender hábitos, frustrações e contextos, organizar as descobertas e validar se a experiência ajuda uma pessoa iniciante a **encontrar, preparar, salvar e compartilhar receitas**.

## 1. Definição do problema

**Declaração do desafio (baseada na aula):** pessoas iniciantes podem sentir dificuldade para escolher receitas rápidas, compreender passos enquanto cozinham e guardar resultados para usos futuros.

**Ainda não é uma conclusão sobre o aplicativo:** esse problema precisa ser investigado e validado com participantes reais.

```mermaid
flowchart TD
    A[Contexto: pessoas cozinham em casa] --> B[Hipótese: precisam de mais praticidade]
    B --> C[Pesquisar hábitos e dificuldades]
    C --> D[Analisar evidências]
    D --> E[Desenhar possibilidades]
    E --> F[Testar tarefas]
    F -- Aprendizados --> C
```

## 2. Discovery e plano de pesquisa

**Objetivo original do exercício:** entender hábitos, necessidades e frustrações de pessoas que cozinham em casa e desejam praticidade no preparo.

**Participantes:** recrutar pessoas com perfis relevantes, incluindo iniciantes na cozinha e pessoas que utilizam receitas pelo celular; definir critérios antes de convidá-las. O material da Aula 2 apresenta público adulto no exercício, mas o critério decisivo é representar o público a ser estudado.

### 2.1. Entrevista com perguntas abertas

| Momento | Pergunta sugerida | Dado procurado |
|---|---|---|
| Rotina | “Como foi sua última semana em relação ao preparo das refeições?” | Situação real e frequência |
| Motivação | “O que costuma levá-lo a cozinhar em casa?” | Objetivos e expectativas |
| Busca | “Como decide o que cozinhar? Conte a última ocasião.” | Estratégia de decisão |
| Uso de app | “Mostre como procuraria uma receita com o que já tem em casa.” | Comportamento observável |
| Preparo | “O que geralmente atrapalha quando acompanha uma receita?” | Dificuldades e contexto |
| Soluções atuais | “O que faz quando não encontra um ingrediente?” | Adaptação e alternativas |
| Finalização | “Como reencontra uma receita que gostou?” | Memorização, salvar e compartilhar |

**Princípio:** não perguntar se uma solução específica “seria melhor” antes de compreender o problema vivido.

## 3. Benchmarking

A aula sugere comparar PetitChef a **Receitas Globo, Aquela Receita e Tudo Gostoso**. Para reproduzir o exercício, escolha 2 ou 3 referências e avalie a **mesma tarefa** em cada produto.

| Critério | PetitChef | Referência A | Referência B |
|---|---|---|---|
| Encontrar receita por ingrediente | *A observar* | *A observar* | *A observar* |
| Restringir tempo de preparo | *A observar* | *A observar* | *A observar* |
| Compreender ingredientes e porções | *A observar* | *A observar* | *A observar* |
| Acompanhar passo a passo | *A observar* | *A observar* | *A observar* |
| Salvar e compartilhar | *A observar* | *A observar* | *A observar* |
| Feedback visual e acessibilidade | *A observar* | *A observar* | *A observar* |

**Evite preencher esta matriz com opiniões presumidas.** Documente versão, dispositivo, caminho percorrido, capturas e limitações observadas.

## 4. Organização por afinidade

O exercício do e-book agrupa falas/necessidades em temas como: receitas com muitos passos, falta de tempo e ingredientes, preferência por vídeos curtos, ajuste de porções/ingredientes e receitas rápidas com poucos utensílios.

```mermaid
flowchart TD
    A[Evidências reunidas em aula] --> T[Falta de tempo]
    A --> L[Instruções difíceis]
    A --> F[Flexibilidade na receita]
    T --> T1[Receitas rápidas]
    T --> T2[Poucos utensílios]
    L --> L1[Passos mais claros]
    L --> L2[Vídeos curtos]
    F --> F1[Ajustar porções]
    F --> F2[Substituir ingredientes]
```

### Transformar agrupamentos em perguntas

**Tema:** dificuldade de acompanhar passos.  
**Pergunta de pesquisa:** em que situações a pessoa perde o passo?  
**Hipótese de solução (não validada):** oferecer progresso visível e leitura simplificada.

**Tema:** falta de ingredientes.  
**Pergunta:** como decide substituições hoje?  
**Hipótese de solução (não validada):** mostrar alternativas de ingredientes quando tecnicamente e culinariamente apropriadas.

## 5. Matriz CSD do exemplo didático

| Certezas apresentadas no exercício | Suposições a validar | Dúvidas a investigar |
|---|---|---|
| Usuários buscam receitas simples e práticas | Vídeos podem ser mais eficientes do que texto | Como uma pessoa decide qual receita escolher? |
| Muitos acessam o app enquanto cozinham, com as mãos ocupadas | Muitos usuários abandonam receitas antes de concluir | Onde a desistência é maior? |

Esses itens reproduzem a **organização do exercício**. Em um projeto real, reclassifique-os após registrar origem e qualidade da evidência.

```mermaid
flowchart TD
    C[CSD inicial] --> A[Certezas a documentar]
    C --> S[Suposições a testar]
    C --> D[Dúvidas a responder]
    S --> P[Entrevistas e testes]
    D --> P
    P --> R[Atualizar CSD com evidências]
```

## 6. Proto-persona de referência

A professora apresenta **Mariana, 29 anos**, uma jovem profissional que mora sozinha, tem pouca experiência culinária, deseja comer melhor sem depender de delivery e prefere orientações breves no celular enquanto cozinha.

| Dimensão | Característica no exercício |
|---|---|
| Objetivo | Preparar refeições com praticidade |
| Contexto | Usa telefone durante o preparo |
| Dor | Insegurança diante de receitas longas/técnicas |
| Preferência apresentada | Vídeos rápidos e instruções claras |
| Tipo do artefato | **Proto-persona**, baseada em hipóteses didáticas |

Não promova Mariana a **persona validada** sem entrevistas e análise de comportamento sustentando seus atributos.

## 7. Jornada de uso ilustrativa

Abaixo, uma **jornada hipotética** composta a partir dos tipos de tarefa do curso. Os sentimentos e pontos de dor são exemplos para ensinar como documentar a jornada.

| Etapa | Ação | Dor hipotética | Oportunidade de design |
|---|---|---|---|
| Descobrir | Abrir app ao chegar em casa | Muitas opções e pouco tempo | Destacar busca relevante |
| Selecionar | Buscar por frango e tempo máximo | Filtros não compreendidos | Informar critérios e resultados |
| Preparar | Seguir passos com as mãos ocupadas | Necessidade de tocar na tela | Testar alternativas de interação |
| Finalizar | Favoritar e compartilhar | Ícones difíceis de identificar | Rótulos claros e feedback |

```mermaid
journey
    title Jornada hipotética PetitChef — AS IS
    section Decisão
      Abrir app: 4: Mariana
      Procurar frango em 30 minutos: 2: Mariana
    section Preparo
      Abrir modo passo a passo: 3: Mariana
      Tentar avançar com mãos ocupadas: 1: Mariana
    section Pós-preparo
      Favoritar: 3: Mariana
      Compartilhar: 4: Mariana
```

```mermaid
flowchart LR
    A[AS IS: passos com interrupções] --> B[Hipótese: orientação mais acessível]
    B --> C[Protótipo de modo de preparo]
    C --> D[Testar com iniciantes]
    D --> E{Melhorou a tarefa?}
    E -- Sim --> F[TO BE: fluxo refinado]
    E -- Não --> B
```

## 8. Ideação e prototipação

A partir das dificuldades **a serem validadas**, o time pode criar **alternativas**, em vez de escolher cedo uma única solução. Exemplos ilustrativos:

- **Alternativa A:** filtros de ingrediente e tempo visíveis na busca.
- **Alternativa B:** modo de cozinha com um passo por tela e progresso claro.
- **Alternativa C:** acesso rápido a favoritos e compartilhamento com confirmação.

```mermaid
flowchart TD
    A[Ideias A, B e C] --> B[Sketch de baixa fidelidade]
    B --> C[Comparação exploratória]
    C --> D[Wireframe de fluxo]
    D --> E[Validação de usabilidade]
    E --> F[Protótipo mais detalhado]
    F --> G[Reteste]
```

**Pergunta a responder:** a alternativa melhora o resultado sem criar novos problemas? A implementação só deve avançar após avaliar a hipótese com dados.

## 9. Plano de teste de usabilidade — prática oficial da Aula 3

### Cenário 1 — Encontrar uma receita para jantar

**Contexto fornecido na aula:** são 18h; a pessoa chegou cansada do trabalho, tem frango e até 30 minutos.  
**Tarefa:** encontrar uma receita com frango preparada em no máximo 30 minutos.  
**Observar:** busca, filtros, informações de tempo, hesitações e sucesso na tarefa.

### Cenário 2 — Cozinhar com as mãos ocupadas

**Contexto:** a pessoa não pode tocar normalmente na tela durante o preparo.  
**Tarefa:** tentar seguir as etapas sem contato manual, usando voz ou recursos alternativos que existam.  
**Observar:** acessibilidade, clareza, continuidade do passo a passo e limitação de funcionalidades.

### Cenário 3 — Encerrar, salvar e compartilhar

**Contexto:** a pessoa terminou uma receita e gostou do resultado.  
**Tarefa:** favoritar a receita e compartilhá-la com alguém pelo WhatsApp.  
**Observar:** clareza dos ícones, confirmação da ação, facilidade de compartilhamento e fechamento da jornada.

```mermaid
flowchart LR
    A[1. Descobrir] --> B[Buscar frango e até 30 min]
    B --> C[2. Preparar]
    C --> D[Seguir passos com mãos ocupadas]
    D --> E[3. Encerrar]
    E --> F[Favoritar e compartilhar]
```

## 10. Como registrar observações

Preencha durante a sessão **sem sugerir caminhos**. Os dados abaixo são **campos a serem coletados**, não resultados obtidos.

| Participante (código) | Tarefa | Completou? | Tempo | Erros/hesitações | Comentário e contexto |
|---|---|---|---|---|---|
| P01 | Buscar receita | _ | _ | _ | _ |
| P01 | Seguir preparo | _ | _ | _ | _ |
| P01 | Favoritar/compartilhar | _ | _ | _ | _ |

Após as sessões, agrupe problemas por tema e estabeleça severidade com critérios definidos. Retorne à jornada e aos protótipos quando surgirem achados novos.

## 11. Análise heurística ilustrativa

A prática final do e-book propõe avaliar as telas do protótipo PetitChef com as **dez heurísticas de Nielsen**, localizando problemas, definindo gravidade e sugerindo melhorias.

| Situação a verificar | Heurística relacionada | Como confirmar | Hipótese de correção |
|---|---|---|---|
| Muitos banners concorrendo com a busca | **8 — Estética e minimalismo** | Inspecionar tela e observar busca em teste | Reduzir conteúdo secundário |
| Diferentes ícones representando “salvar” | **4 — Consistência e padrões** | Comparar telas e rótulos | Padronizar ícone e texto |
| Favoritar sem feedback | **1 — Visibilidade do estado** | Acionar favorito e observar resultado | Indicar estado salvo/desfeito |
| Erro sem orientação | **9 — Recuperação de erros** | Reproduzir estado de falha | Oferecer mensagem explicativa e ação |
| Exclusão de favorito sem reversão | **3 — Controle e liberdade** | Verificar possibilidade de desfazer | Permitir desfazer/remover com segurança |

**Não são violações confirmadas no produto em produção.** São verificações didáticas inspiradas nos princípios apresentados e nos exemplos de aula.

## 12. Relatório final — estrutura de entrega

```mermaid
flowchart TD
    A[Objetivo e métodos] --> B[Perfil e sessões]
    B --> C[Evidências por cenário]
    C --> D[Principais achados]
    D --> E[Gravidade e recorrência]
    E --> F[Recomendações priorizadas]
    F --> G[Próxima rodada de validação]
```

O relatório deve permitir que o desenvolvedor, o designer e o responsável pelo negócio entendam **o que ocorreu**, **com que evidências**, **por que importa**, **qual alteração experimentar** e **como saber se melhorou**.

## 🧠 O que este caso ensina

A sequência conectada é **contexto → pesquisa → benchmark → afinidades e CSD → proto-persona/jornada → alternativas de protótipo → teste de usabilidade → análise heurística → recomendações e reteste**. O exercício reforça que **usuários reais validam hipóteses**, e que protótipo bonito ou opinião do time não equivalem a evidência.

**Para praticar:** substitua campos vazios por observações de testes efetivos e mantenha as hipóteses separadas de achados confirmados. Consulte os templates do repositório.
