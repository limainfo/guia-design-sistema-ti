# 📘 EXPERIENCE DESIGN — MATERIAL COMPLETO DE ESTUDO

**IMPACTA — Disciplina de UX Design | Fernanda Vogt**

Documentação didática derivada dos seis PDFs fornecidos: três e-books e três conjuntos de slides. Inclui capítulos, estudo de caso, 35 questões comentadas, templates e rastreabilidade.

> No GitHub, prefira a versão por arquivos incluída no ZIP. Os diagramas são editáveis em Mermaid.



---

# Aula 1 — Fundamentos e conceitos de UX Design

> **Referência:** e-book *Fundamentos e conceitos de UX Design*, Fernanda Vogt, pp. 2–36; slides da Aula 1.  
> **Ideia central:** projetar **experiências adequadas às pessoas e ao seu contexto**, em vez de apenas construir interfaces visualmente atraentes.

## 🎯 Objetivos

- Compreender o paradoxo da complexidade e a transformação digital.
- Diferenciar experiência do usuário, usabilidade, interface e ergonomia.
- Memorizar os cinco componentes de usabilidade definidos por Jakob Nielsen.
- Entender Design Thinking, Duplo Diamante, processo de UX e discovery.
- Analisar o equilíbrio entre **usuário, negócio e viabilidade tecnológica**.

## 1. O paradoxo da complexidade

Em *Living with Complexity* (2010), **Don Norman** observa que ferramentas mais poderosas tornam atividades possíveis e aparentemente simples, mas trazem consigo **complexidade interna crescente**. O desafio do design não é necessariamente remover todas as funções, mas **organizar a complexidade e torná-la compreensível, utilizável e manejável**.

A evolução do controle remoto exemplifica isso: funcionalidades aumentaram, controles ficaram cheios de botões e depois passaram a privilegiar operações essenciais e organização mais clara. O mesmo problema aparece em micro-ondas com dezenas de programas, formulários complicados, interfaces bancárias e dispositivos com comandos ambíguos.

```mermaid
flowchart TD
    A[Maior capacidade tecnológica] --> B[Mais funções e possibilidades]
    B --> C{Complexidade está bem organizada?}
    C -- Não --> D[Confusão, erros, esforço e abandono]
    C -- Sim --> E[Informação clara, padrões e feedback]
    E --> F[Experiência compreensível]
    D --> G[Redesenhar a interação]
    G --> E
```

**Exemplo de engenharia:** um sistema bancário precisa executar autenticação, antifraude e transações complexas, mas o usuário deve enxergar um caminho simples para transferir dinheiro: selecionar destinatário → inserir valor → confirmar → receber resultado. A complexidade técnica permanece; sua exposição é controlada.

**Lição:** foco no **uso real**, não na suposição de como as pessoas *deveriam* usar o produto. Usuários canhotos, pessoas com pouca familiaridade digital, quem opera com pressa ou com atenção dividida podem ter necessidades ignoradas pela equipe.

## 2. A transformação digital e a era da experiência

A pandemia de COVID-19 intensificou o uso de serviços bancários digitais, e-commerce, streaming, educação a distância, trabalho remoto e aplicativos de entrega. O curso apresenta dados históricos de relatórios da McKinsey e do setor financeiro para ilustrar a aceleração da digitalização.

A consequência para UX não é simplesmente que “tudo precisa virar aplicativo”: a oferta de alternativas aumenta a exigência de **clareza, rapidez, confiança e valor**. Interfaces que obrigam a consultar manuais, escondem informações ou confundem o usuário tendem a perder sua atenção.

> **Atenção:** a aceleração relatada pelos estudos citados na aula é contextual e histórica; evite repetir números de anos como previsão atual.

## 3. O que é experiência do usuário (UX)?

**User Experience (UX)** abrange percepções, reações, expectativas e vivências da pessoa **antes, durante e depois** de sua interação com produto, serviço ou organização. Não se reduz à tela final.

### 3.1. Exemplo: jornada de um restaurante

O curso usa a experiência do restaurante: pesquisar avaliações, reservar, deslocar-se, aguardar, ser recebido, consultar cardápio, pedir, comer, pagar e sair. Um prato excelente pode ser insuficiente se a espera, o ambiente e o pagamento forem ruins.

```mermaid
flowchart LR
    A[Pesquisar e comparar] --> B[Escolher e reservar]
    B --> C[Deslocar-se]
    C --> D[Aguardar e ser recebido]
    D --> E[Escolher e consumir]
    E --> F[Pagar]
    F --> G[Avaliar e recomendar]
```

Aplicando ao software, uma experiência pode começar na descoberta do serviço, passar por cadastro, uso, pagamento e suporte, e continuar com comunicações e retorno do usuário. Cada ponto de contato influencia a percepção do conjunto.

### 3.2. O iceberg da interface

A interface é a parte visível de uma organização de decisões anteriores: objetivos, necessidades, funcionalidades, conteúdo, arquitetura da informação e interações.

```mermaid
flowchart BT
    A[Objetivos e necessidades das pessoas] --> B[Estratégia e escopo]
    B --> C[Funcionalidades e requisitos]
    C --> D[Arquitetura da informação]
    D --> E[Navegação e organização do conteúdo]
    E --> F[Interface visual percebida]
```

**Interpretação:** criar apenas telas bonitas sem as camadas inferiores aumenta o risco de construir a solução errada.

## 4. Usabilidade e ergonomia

Conforme a formulação da **ISO** citada no e-book, a usabilidade considera **eficácia, eficiência e satisfação** no alcance de objetivos por usuários em um contexto de uso. A aula diferencia, didaticamente, a ergonomia (ênfase nos aspectos físicos da interação) da usabilidade (ênfase na facilidade de uso de sistemas e interfaces), reconhecendo que as áreas se sobrepõem.

| Conceito | Pergunta orientadora | Exemplo |
|---|---|---|
| **Eficácia** | Conseguiu completar a tarefa corretamente? | Finalizou um pagamento sem falhas |
| **Eficiência** | Quanto esforço/tempo custou? | Concluiu em poucos passos |
| **Satisfação** | Como se sentiu ao realizar a tarefa? | Sentiu confiança e clareza |
| **Ergonomia** | A interação se ajusta às capacidades humanas? | Botões acessíveis e confortáveis |
| **UX** | Como foi a experiência completa, inclusive emocional? | Ficou satisfeito do início ao pós-uso |

```mermaid
flowchart TD
    U[Usabilidade] --> A[Eficácia]
    U --> B[Eficiência]
    U --> C[Satisfação]
    A --> R[Alcançar objetivos no contexto de uso]
    B --> R
    C --> R
```

### 4.1. Os cinco componentes da usabilidade de Jakob Nielsen

O conteúdo associa os componentes ao trabalho de Nielsen em *Usability Engineering* (1993):

| Componente | Definição | Pergunta de avaliação |
|---|---|---|
| **Facilidade de aprendizado** (*learnability*) | Usuário aprende a realizar tarefas básicas ao primeiro contato | Uma pessoa iniciante entende por onde começar? |
| **Eficiência de uso** (*efficiency*) | Agilidade após aprender a interface | Usuários experientes completam a tarefa rapidamente? |
| **Facilidade de memorização** (*memorability*) | Retomar o uso após um período de ausência | Consegue utilizar o produto sem reaprender? |
| **Erros** (*errors*) | Quantidade, gravidade e recuperação dos erros | O sistema previne erros e ajuda a corrigi-los? |
| **Satisfação** (*satisfaction*) | Experiência agradável e confortável | A pessoa se sente segura e satisfeita? |

```mermaid
mindmap
  root((Usabilidade))
    Aprendizado
      Primeiro uso
    Eficiência
      Rapidez na tarefa
    Memorização
      Retorno após pausa
    Erros
      Prevenção
      Recuperação
    Satisfação
      Conforto e confiança
```

**Benefícios esperados:** menor curva de aprendizado, produtividade, menos erros, menor necessidade de suporte, menor abandono e maior percepção de valor. Esses benefícios devem ser comprovados no produto por observação e métricas, não presumidos automaticamente.

### 4.2. Utilidade não é usabilidade

Em vídeo de Nielsen apresentado na aula, são discutidas a **utilidade** (o produto resolve uma necessidade relevante?) e a **usabilidade** (é fácil concretizar esse valor?). A combinação é essencial.

```mermaid
flowchart TD
    A{Resolve necessidade real?} -- Não --> B[Sem utilidade suficiente]
    A -- Sim --> C{É fácil de usar?}
    C -- Não --> D[Útil, mas pouco usável]
    C -- Sim --> E[Produto útil e usável]
```

**Pegadinha:** “tem todas as funcionalidades” não implica “tem boa UX”. Um aplicativo pode funcionar tecnicamente e, mesmo assim, ser difícil, desagradável ou inadequado ao contexto.

## 5. Design Thinking e o Duplo Diamante

**Design Thinking** é uma abordagem de resolução de problemas que promove empatia com pessoas, exploração do problema, colaboração multidisciplinar, geração de alternativas, prototipagem e testes. A professora destaca a natureza **não rígida e iterativa** do processo.

Princípios comuns aos processos de design apresentados no curso:

1. Centralidade no ser humano.
2. Investigar o problema antes de escolher solução.
3. Cocriar com diferentes disciplinas e perspectivas.
4. Prototipar cedo, aprender e ajustar.
5. Divergir para explorar e convergir para decidir.

### 5.1. Duplo Diamante

O modelo organiza duas grandes explorações: **entender/definir o problema** e **explorar/entregar a solução**. Cada metade alterna movimentos de divergência e convergência.

```mermaid
flowchart LR
    A[Descobrir: ampliar compreensão] --> B[Definir: selecionar o problema]
    B --> C[Desenvolver: explorar soluções]
    C --> D[Entregar: validar e refinar]
    D -- Reavaliar hipótese --> A
```

```mermaid
flowchart TD
    P[Problema inicial] --> I1[Coletar múltiplas evidências]
    I1 --> I2[Entender diferentes necessidades]
    I2 --> F[Definir problema prioritário]
    F --> S1[Idear alternativas A, B e C]
    S1 --> S2[Prototipar e comparar]
    S2 --> V[Selecionar solução validada]
    V -- Se não atende ao usuário --> F
```

| Movimento | Objetivo | Entrega possível |
|---|---|---|
| Divergir sobre o problema | Pesquisar e abrir possibilidades | Evidências, observações, hipóteses |
| Convergir no problema | Priorizar o desafio | Problema definido |
| Divergir nas soluções | Criar várias alternativas | Ideias e protótipos |
| Convergir na solução | Testar e selecionar | Solução refinada |

## 6. O processo de UX Design

A disciplina apresenta as macroetapas **pesquisa → análise → design → testes e validação**, que se conectam ao desenvolvimento. Não são uma linha de produção irreversível: testes podem mostrar a necessidade de novas pesquisas.

```mermaid
flowchart LR
    P[Pesquisa] --> A[Análise]
    A --> D[Design]
    D --> T[Testes e validação]
    T --> I[Implementação e evolução]
    T -- Novas descobertas --> P
```

| Etapa | Atividades do curso | Exemplo de entrega |
|---|---|---|
| Pesquisa | Entrevistas, estudos de campo, stakeholders | Dados e evidências |
| Análise | Afinidades, personas, jornadas, histórias | Insights e oportunidades |
| Design | Arquitetura da informação, wireframes, protótipos | Alternativas testáveis |
| Testes/validação | Teste de usabilidade, analytics, A/B, heurísticas | Achados e recomendações |

## 7. A tríade do UX Design

A solução precisa considerar simultaneamente **necessidades do usuário**, **objetivos de negócio** e **viabilidade tecnológica**. Resolver apenas um dos três aspectos não é suficiente.

```mermaid
flowchart TD
    U[Usuário: desejos, dores e contexto] --> UX[Experiência viável e valiosa]
    N[Negócio: objetivos e resultados] --> UX
    T[Tecnologia: capacidade e restrições] --> UX
```

**Exemplo ilustrativo:** em uma função de autenticação, o usuário espera simplicidade, o negócio exige segurança e conformidade, e a tecnologia impõe meios possíveis de autenticar. Uma escolha de UX deve conciliar os três.

## 8. UX × UI × usabilidade

| Aspecto | UX Design | UI Design | Usabilidade |
|---|---|---|---|
| Foco | Experiência completa e valor | Interface e elementos interativos/visuais | Facilidade de executar objetivos |
| Abrangência | Antes, durante e depois do uso | Telas, componentes, estilos e comportamento visível | Uso de produto em contexto definido |
| Técnicas | Pesquisa, jornada, IA, protótipos, testes | Tipografia, cores, botões, iconografia, layout | Avaliações, métricas, testes |
| Resultado desejado | Experiência significativa e adequada | Interface clara e consistente | Eficácia, eficiência e satisfação |

O exemplo didático do material compara duas **embalagens de ketchup**: uma pode ser visualmente elegante, mas difícil de esvaziar; outra pode priorizar o manuseio e a extração do produto. A mensagem não é que UI não importa, mas que **aparência, função e experiência precisam trabalhar juntas**.

O curso também cita a falha de apresentação do resultado do **Miss Universo 2015** para discutir como uma organização visual ambígua pode induzir erros relevantes. O exemplo ensina a privilegiar hierarquia da informação, destaque e prevenção de equívocos.

## 9. Discovery: a descoberta do problema

**Discovery** é a etapa de investigação inicial para descobrir **quem** é o usuário, **qual** é o problema e **por que** ele importa. Antes de fazer uma solução, busca-se compreender objetivos, contexto, comportamentos, dores, oportunidades, restrições e hipóteses.

```mermaid
flowchart TD
    A[Demanda inicial] --> B[Entender usuários e contexto]
    B --> C[Entrevistar e observar]
    C --> D[Reunir evidências]
    D --> E[Organizar padrões e oportunidades]
    E --> F[Definir desafio prioritário]
    F --> G[Testar hipóteses antes de desenvolver]
    G -- Evidência insuficiente --> C
```

A professora recomenda assumir uma **postura de iniciante**, mesmo ao conhecer o domínio, evitando interpretar a realidade do usuário apenas com o repertório da empresa. No contexto de UX, investigar o usuário envolve dimensões como **emoção, comportamento, uso e lógica/modelos mentais**.

**Risco de pular o discovery:** construir um produto tecnicamente correto, mas que resolve a dor errada, ignora casos de uso ou exige retrabalho caro. A aula utiliza estatísticas históricas sobre estouros de orçamento e valor não entregue para ilustrar esse risco; esses percentuais não constituem uma relação causal demonstrada por si só.

## 🛠️ Exercício prático

Escolha um aplicativo que você utiliza e responda: (a) qual tarefa central resolve? (b) como é a jornada antes/durante/depois? (c) quais são seus cinco componentes de usabilidade? (d) que problemas são de UX, de UI ou de ambos? (e) que dúvidas precisariam ser resolvidas em discovery? Registre **evidência observada** separadamente de **hipótese sua**.

## ⚠️ Erros comuns

- Confundir UX com estética da interface.
- Presumir que simplificar visualmente significa resolver o problema real.
- Tratar os cinco componentes de Nielsen como sinônimos das **dez heurísticas** da Aula 3.
- Achar que discovery é opcional porque a equipe “já conhece o usuário”.
- Considerar o Duplo Diamante um processo linear sem retorno.

## 🧠 Para memorizar na prova

**UX = experiência completa. UI = interface. Usabilidade = eficácia + eficiência + satisfação no contexto de uso.** Nielsen apresenta **cinco componentes** de usabilidade; as **dez heurísticas** são outra ferramenta, estudada na Aula 3. **Design Thinking** enfatiza descoberta, colaboração e iteração. **Discovery precede a solução**, e a tríade exige **usuário + negócio + tecnologia**.

**Resumo da aula em uma frase:** boas experiências nascem do entendimento das pessoas e da organização consciente da complexidade — e não apenas de telas visualmente bonitas.



---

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



---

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



---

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



---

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



---

# 🧰 Templates e checklists — Experience Design

> Modelos em Markdown para reutilizar em projetos de software. Derivados das técnicas apresentadas nas três aulas, com campos operacionais acrescentados para facilitar documentação em equipe. Substitua tudo o que estiver entre colchetes por dados reais e preserve a separação entre **fato, hipótese, observação e recomendação**.

## 1. Template — Plano de UX Research

```markdown
# Plano de pesquisa — [Nome do projeto]

## Contexto
- Produto/serviço: [nome e versão]
- Problema inicial: [descrição]
- Público envolvido: [usuários reais]
- O que já sabemos, com evidência: [lista + fontes]
- Principais dúvidas: [lista]

## Objetivo de pesquisa
[O que queremos compreender e para qual decisão?]

## Perguntas de pesquisa
1. [Pergunta sobre comportamento real]
2. [Pergunta sobre contexto]
3. [Pergunta sobre necessidade ou dor]

## Métodos escolhidos
- [ ] Entrevistas em profundidade
- [ ] Observação contextual
- [ ] Análise de dados quantitativos
- [ ] Benchmarking
- [ ] Outro: ...

## Participantes
- Critérios de inclusão: [comportamento, experiência, contexto]
- Critérios de exclusão: [justificativa]
- Quantidade planejada e justificativa: [n e rationale]

## Privacidade e consentimento
- Consentimento para entrevista: [como será obtido]
- Autorização para gravação: [se aplicável]
- Controle de acesso e retenção dos dados: [diretriz]

## Entregáveis
- Transcrições/notas autorizadas
- Mapa de afinidades
- Matriz CSD revisada
- Jornada e problemas priorizados

## Critério para encerrar/estender a pesquisa
[Como saber se há evidência suficiente para a decisão?]
```

## 2. Template — Roteiro de entrevista (qualitativa)

```markdown
# Entrevista — [Objetivo da pesquisa]

Participante: [código anonimizado]  Data: [ ]
Perfil relevante: [ ]  Moderador: [ ]
Consentimento e gravação autorizados: [sim/não/não se aplica]

## Abertura
- Apresentar o objetivo e esclarecer que não há respostas certas.
- Explicar a confidencialidade e pedir autorização para registro.

## Bloco 1 — Contexto
1. Como é sua rotina quando [tarefa]? Conte o último exemplo.
2. O que costuma acontecer antes e depois dessa tarefa?

## Bloco 2 — Comportamento
3. Como você realiza [tarefa] atualmente?
4. Pode mostrar ou descrever um caso real recente?
5. Em que momento precisou de ajuda ou desistiu?

## Bloco 3 — Motivações e dores
6. Qual é a parte mais difícil? Por quê?
7. O que o ajudou a superar dificuldades?

## Bloco 4 — Expectativas
8. O que mudaria nessa experiência?
9. Existe algo importante que não perguntei?

## Registro observacional
- Fatos observados: [ ]
- Falas relevantes (com contexto): [ ]
- Hipóteses do pesquisador (separadas dos fatos): [ ]
- Pontos que precisam de investigação: [ ]
```

**Checklist de entrevista:** participantes representativos; questões abertas; evitar suposições; escutar ativamente; usar silêncio; pedir exemplos concretos; registrar autorização para gravação; não confundir a interpretação do pesquisador com a fala da pessoa.

## 3. Template — Benchmarking

```markdown
# Benchmarking — [Funcionalidade ou jornada]

Objetivo: [pergunta que a comparação deve responder]
Plataformas comparadas: [produto / versão / data de observação]
Dispositivo e contexto: [navegador, telefone, tarefa]
Critérios de avaliação: [mesmos critérios para todas as referências]

| Critério | Produto principal | Concorrente A | Concorrente B |
|---|---|---|---|
| Encontrabilidade | [evidência] | [evidência] | [evidência] |
| Clareza da interface | [evidência] | [evidência] | [evidência] |
| Prevenção de erros | [evidência] | [evidência] | [evidência] |
| Feedback | [evidência] | [evidência] | [evidência] |
| Acessibilidade | [evidência] | [evidência] | [evidência] |

Insights: [padrões com evidências]
Hipóteses de melhoria: [não confundir com fatos]
Decisões e próximos testes: [ ]
```

## 4. Template — Quadro de afinidades e síntese

```markdown
# Síntese de pesquisa — [Projeto]

## Notas primárias
| ID | Evidência | Fonte/participante | Contexto |
|---|---|---|---|
| EV-01 | [fala/ação/observação] | [código] | [tarefa] |

## Agrupamento
| Tema | Evidências associadas | Padrão observado | Pergunta aberta |
|---|---|---|---|
| [tema] | EV-01, EV-04 | [síntese] | [dúvida] |

## Insights
- INS-01: [o que aprendemos?]
  - Evidências: [EV-xx]
  - Confiança e limitações: [ ]
  - Oportunidade: [ ]

## Hipóteses de solução
- HYP-01: [mudança proposta]
  - Relaciona-se a: INS-01
  - Como testar: [ ]
```

```mermaid
flowchart TD
    A[Evidência com ID] --> B[Tema por afinidade]
    B --> C[Insight rastreável]
    C --> D[Hipótese de melhoria]
    D --> E[Plano de validação]
```

## 5. Template — Matriz CSD

| Certezas sustentadas por evidência | Suposições que exigem validação | Dúvidas abertas |
|---|---|---|
| [Fato + referência EV-xx] | [Hipótese HYP-xx] | [Pergunta de pesquisa] |
| [ ] | [ ] | [ ] |

**Regra:** uma suposição pode passar para certeza somente após revisão da evidência. Uma dúvida pode gerar uma nova entrevista, teste ou análise de dados.

## 6. Template — Persona e proto-persona

```markdown
# [Persona ou proto-persona] — [Apelido fictício]

Tipo: [ ] Persona derivada de pesquisa  [ ] Proto-persona hipotética
Base: [IDs das evidências / hipóteses]
Contexto e tarefas: [ ]
Objetivos: [ ]
Motivações: [ ]
Comportamento observado ou suposto: [ ]
Dores: [ ]
Barreiras de acesso e uso: [ ]
Alternativas utilizadas: [ ]
Implicações de design: [ ]
Validações pendentes: [ ]
Revisão prevista quando houver novas evidências: [ ]
```

**Evite** perfis estereotipados ou atributos biográficos inventados sem relação com o problema. Priorize padrões comportamentais e necessidades relevantes.

## 7. Template — Jornada do usuário

```markdown
# Jornada [AS IS / TO BE] — [Tarefa e perfil]

| Etapa | Ação | Expectativa | Emoção (evidência) | Dor | Oportunidade |
|---|---|---|---|---|---|
| Antes do uso | [ ] | [ ] | [ ] | [ ] | [ ] |
| Primeiro contato | [ ] | [ ] | [ ] | [ ] | [ ] |
| Durante a tarefa | [ ] | [ ] | [ ] | [ ] | [ ] |
| Após o uso | [ ] | [ ] | [ ] | [ ] | [ ] |

Pontos de contato/canais: [ ]
IDs das evidências: [ ]
Hipóteses da jornada TO BE: [ ]
Teste para validar a TO BE: [ ]
```

```mermaid
flowchart LR
    A[Antes] --> B[Início da interação]
    B --> C[Tarefa principal]
    C --> D[Pós-uso]
    D --> E[Retorno ou recomendação]
```

## 8. Template — Matriz de prioridades

```markdown
# Priorização de oportunidades

| Oportunidade | Evidência | Impacto no usuário | Esforço estimado | Quadrante | Decisão |
|---|---|---|---|---|---|
| OPP-01 | INS-01 | Alto | Baixo | Priorizar | [ ] |
| OPP-02 | INS-02 | Alto | Alto | Planejar | [ ] |
| OPP-03 | INS-03 | Baixo | Alto | Reavaliar | [ ] |

Critérios para alto/baixo: [definir com equipe]
Restrições do negócio/tecnologia: [ ]
Responsável por estimativa de esforço: [ ]
```

## 9. Template — Planejamento de protótipo

```markdown
# Plano de prototipagem — [Problema]

Hipótese a testar: [ ]
Objetivo do protótipo: [explorar / validar / comunicar]
Fidelidade escolhida: [baixa / média / alta]
Justificativa: [ ]
Funcionalidades ou fluxos simulados: [ ]
Fora do escopo do protótipo: [ ]
Público de validação: [ ]
Critério de aprendizado: [ ]
Revisão após testes: [ ]
```

## 10. Template — Teste de usabilidade

```markdown
# Plano de teste de usabilidade — [Produto/versão]

## Objetivo
[O que queremos descobrir?]

## Método e modalidade
- Tipo: [moderado/não moderado]
- Ambiente: [remoto/presencial/contextual]
- Interface sob teste: [protótipo/versão]

## Participantes
- Perfil relevante: [ ]
- Recrutamento: [ ]
- Quantidade e justificativa: [ ]

## Ética e privacidade
- Autorização para participar: [ ]
- Gravação consentida: [ ]
- Armazenamento e tratamento de registros: [ ]

## Tarefas
### Cenário 1
Contexto: [história realista]
Tarefa: [ação mensurável, sem indicar o caminho]
Critério de conclusão: [ ]
O que observar: [cliques, sucesso, erros, hesitações, falas]

### Cenário 2
Contexto: [ ]
Tarefa: [ ]
Critério de conclusão: [ ]
O que observar: [ ]

## Roteiro de abertura
- Apresentar propósito e esclarecer que o produto, não a pessoa, está em teste.
- Solicitar autorização necessária.
- Orientar a pessoa a agir naturalmente e comentar dúvidas, sem indução.

## Registro da sessão
| Participante | Tarefa | Resultado | Tempo | Dificuldade | Evidência/observação |
|---|---|---|---|---|---|
| P01 | [ ] | [ ] | [ ] | [ ] | [ ] |

## Encerramento
Perguntas abertas finais: [ ]
Oportunidades e necessidades de pesquisa adicional: [ ]
```

## 11. Template — Relatório de achados

```markdown
# Relatório de UX — [Produto e data]

## Resumo executivo
[Principais aprendizados e decisões]

## Objetivos e metodologia
[O que foi investigado e como]

## Participantes e contexto
[Somente informações relevantes e não identificadoras]

## Achados
### ACH-01 — [Título verificável]
- Cenário/tarefa: [ ]
- Problema observado: [ ]
- Evidência: [EV-01, EV-02]
- Recorrência: [n de participantes expostos ao cenário]
- Gravidade: [baixa/média/alta; critério definido]
- Recomendação: [ ]
- Hipótese de melhoria: [ ]
- Como retestar: [ ]

## Pontos que funcionaram bem
[Aspectos positivos fundamentados]

## Priorização e próximos passos
[Responsáveis, hipóteses e novas pesquisas]

## Limitações
[Amostra, contextos não cobertos, fidelidade e restrições]
```

## 12. Template — Análise heurística

```markdown
# Auditoria heurística — [Produto e versão]

Avaliador(es): [ ]
Data e ambiente: [ ]
Telas/fluxos avaliados: [ ]
Referencial: 10 heurísticas de Jakob Nielsen

| ID | Tela/etapa | Nº heurística | Violação observável | Evidência | Gravidade | Melhoria proposta |
|---|---|---:|---|---|---|---|
| H-01 | [ ] | 4 | [ ] | [ ] | Média | [ ] |
| H-02 | [ ] | 9 | [ ] | [ ] | Alta | [ ] |

## Critério de gravidade utilizado
- Leve: dificuldade localizada, sem impedir conclusão.
- Média: atrito significativo, com recuperação possível.
- Grave: barreira crítica, grande risco de erro ou tarefa inviável.

## Conclusão
- Principais violações: [ ]
- Pontos positivos: [ ]
- Prioridades sugeridas: [ ]
- Recomendações a testar com usuários: [ ]
```

**Observação:** as descrições de gravidade acima são **um modelo operacional sugerido**, não uma escala normativa citada pela professora. Defina critérios adequados ao risco real de seu sistema.

## 13. Checklist de qualidade da documentação UX

- [ ] As decisões estão ligadas a **evidências identificáveis**?
- [ ] Estão separados **achados observados** e **hipóteses**?
- [ ] O perfil e o **contexto de uso** foram descritos?
- [ ] Os participantes representam o **público real**?
- [ ] Os testes incluem **tarefas neutras**, sem direcionar a resposta?
- [ ] Há autorização para gravações e cuidados de proteção de dados?
- [ ] As recomendações explicam **qual problema resolvem**?
- [ ] As alternativas foram avaliadas antes de investir em implementação?
- [ ] Houve revisão com usuários após mudanças importantes?
- [ ] Os diagramas e artefatos estão atualizados conforme as evidências?

## 🧭 Fluxo completo de rastreabilidade

```mermaid
flowchart TD
    P[Problema e contexto] --> R[Plano de pesquisa]
    R --> E[Evidências EV]
    E --> I[Insights INS]
    I --> O[Oportunidades OPP]
    O --> H[Hipóteses HYP]
    H --> T[Protótipo e teste]
    T --> A[Achados ACH]
    A --> D[Decisão de produto]
    D -- Revisar hipótese --> R
```

> **Critério de excelência:** cada melhoria entregue deve ter uma justificativa, uma hipótese avaliável e um caminho de verificação. UX não substitui engenharia, mas ajuda a garantir que a engenharia resolva um problema relevante para quem usa o sistema.



---

# 🔎 Rastreabilidade e notas sobre as fontes

> Este mapa indica onde os temas principais aparecem nos e-books originais e em quais arquivos do repositório foram trabalhados. As páginas indicadas são as da edição **PDF offline** recebida; os slides contêm a mesma sequência didática, muitas vezes com representações visuais adicionais.

## 1. Matriz de rastreabilidade dos conteúdos

| Aula | Conteúdo original | Páginas do e-book | Documentação derivada |
|---|---|---|---|
| 1 | Introdução, paradoxo da complexidade, dispositivos e mudança de hábitos | 2–9 | [Fundamentos](01-fundamentos-ux-design.md), §§1–2 |
| 1 | Experiência e jornada do usuário; interface como ponta do iceberg | 9–13 | [Fundamentos](01-fundamentos-ux-design.md), §3 |
| 1 | Ergonomia, usabilidade, benefícios, utilidade | 14–19 | [Fundamentos](01-fundamentos-ux-design.md), §4 |
| 1 | Cinco componentes de Nielsen | 20–21 | [Fundamentos](01-fundamentos-ux-design.md), §4 |
| 1 | Design Thinking e Duplo Diamante | 22–25 | [Fundamentos](01-fundamentos-ux-design.md), §5 |
| 1 | Processo de UX e tríade usuário–negócio–tecnologia | 26–28 | [Fundamentos](01-fundamentos-ux-design.md), §§6–7 |
| 1 | UX × UI, ketchup, Miss Universo 2015 e experiência | 29–33 | [Fundamentos](01-fundamentos-ux-design.md), §8 |
| 1 | Discovery e importância do contexto profundo | 34–36 | [Fundamentos](01-fundamentos-ux-design.md), §9 |
| 2 | Revisão dos fundamentos, processo e contexto | 2–8 | [Descoberta](02-descoberta-e-analise.md), §§1–2 |
| 2 | UX Research e formas de pesquisa | 9–13 | [Descoberta](02-descoberta-e-analise.md), §§3–5 |
| 2 | Entrevistas, planejamento, roteiro e PetitChef | 14–19 | [Descoberta](02-descoberta-e-analise.md), §6; [Caso](04-estudo-de-caso-petitchef.md), §2 |
| 2 | Benchmarking e exercício comparativo | 20–22 | [Descoberta](02-descoberta-e-analise.md), §7; [Caso](04-estudo-de-caso-petitchef.md), §3 |
| 2 | Análise e mapa de afinidades | 23–24 | [Descoberta](02-descoberta-e-analise.md), §§8–9 |
| 2 | Jornada, personas, prioridades e CSD | 25–27 | [Descoberta](02-descoberta-e-analise.md), §§10–13 |
| 2 | Exercício integrado do PetitChef | 28–29 | [Caso](04-estudo-de-caso-petitchef.md), §§4–7 |
| 3 | Protótipos, evolução e fidelidade | 5–9 | [Design e testes](03-design-prototipacao-e-testes.md), §§2–3 |
| 3 | Protótipos exploratórios, validatórios e aplicações | 10–15 | [Design e testes](03-design-prototipacao-e-testes.md), §§3–4 |
| 3 | Protótipo × MVP | 16 | [Design e testes](03-design-prototipacao-e-testes.md), §5 |
| 3 | Validação e técnicas de teste | 17–22 | [Design e testes](03-design-prototipacao-e-testes.md), §6 |
| 3 | Tipos de teste, amostragem e contexto | 23–29 | [Design e testes](03-design-prototipacao-e-testes.md), §§7–8 |
| 3 | Objetivo, tarefas, seleção, moderação e PetitChef | 30–35 | [Design e testes](03-design-prototipacao-e-testes.md), §§8–9; [Caso](04-estudo-de-caso-petitchef.md), §9 |
| 3 | Coleta e relato de achados | 36–38 | [Design e testes](03-design-prototipacao-e-testes.md), §10 |
| 3 | Análise heurística e dez princípios de Nielsen | 39–44 | [Design e testes](03-design-prototipacao-e-testes.md), §§11–13 |

## 2. Principais imagens conceituais convertidas em Mermaid

| Elemento visual ou conceito visualizado | Conversão feita neste repositório |
|---|---|
| Iceberg da interface: estratégia/estrutura/interação/visual | Fluxo em camadas, Aula 1, §3.2 |
| Cinco componentes da usabilidade | Mindmap, Aula 1, §4.1 |
| Duplo Diamante (divergir/convergir duas vezes) | Fluxogramas de problema e solução, Aula 1, §5.1 |
| Processo iterativo de UX Design | Fluxo com retorno, Aula 1, §6 |
| Tríade do UX | Fluxo convergente usuário/negócio/tecnologia, Aula 1, §7 |
| Triangulação da pesquisa (fazer/perguntar/ver) | Fluxograma, Aula 2, §3 |
| Sequência pesquisa–análise–ideias | Fluxograma de síntese, Aula 2, §8 |
| Mapa de afinidades | Árvore de agrupamento, Aula 2, §9 |
| Jornada do usuário | Diagrama `journey` e fluxo AS IS → TO BE, Aula 2, §10 |
| Matriz de prioridades | Diagrama `quadrantChart`, Aula 2, §12 |
| Certezas, suposições e dúvidas | Fluxograma de validação da CSD, Aula 2, §13 |
| Evolução de protótipo | Fluxograma de sketch, wireframe, alta fidelidade e desenvolvimento, Aula 3, §3 |
| Ciclo de prototipação e teste | Fluxograma com retorno, Aula 3, §2 |
| Modalidades de teste | Árvore de decisão, Aula 3, §7 |
| Planejamento de teste e análise de resultados | Fluxos, Aula 3, §§8 e 10 |
| Dez heurísticas | Mindmap agrupado e fluxograma prevenção × recuperação, Aula 3, §12 |

**Critério visual:** quando a imagem original é uma foto de pessoas, interface ou produto, a documentação descreve o exemplo e a lição de design, em vez de fabricar um diagrama que distorça uma fotografia. Quando a imagem expressa **relacionamentos, hierarquias, sequências ou decisões**, é recriada como Mermaid.

## 3. Limites da interpretação e do aprofundamento

- **Dado e interpretação:** os quadros de persona, CSD e jornada do PetitChef foram organizados didaticamente a partir das aulas. As etapas adicionais indicadas como *exemplos ilustrativos* não representam observação empírica original.
- **Versões de produtos:** exemplos que citam Waze, Amazon, Uber e aplicativos de receitas representam a demonstração dos materiais didáticos; não constituem avaliação das interfaces atuais desses serviços.
- **Percentuais da aula:** números referentes à pandemia, retenção e pesquisa de usabilidade são referências históricas mencionadas, não previsões ou leis universais. Os documentos explicam o conceito sem generalizar indevidamente esses dados.
- **Cinco usuários:** o material apresenta essa referência como ponto de partida, e ressalta a importância da complexidade, do perfil e da capilaridade dos sistemas. A revisão torna explícito que não é garantia estatística.
- **Nomenclatura das heurísticas:** são mantidos os termos do curso e, quando útil, associados ao nome mais conhecido do mesmo princípio de Nielsen.
- **Repertório complementar:** técnicas apenas mencionadas (como blueprint e HMW) aparecem resumidas, sem atribuir à aula uma explicação extensa que não foi fornecida.

## 4. Fontes primárias incluídas no escopo da documentação

1. **Fernanda Vogt.** *Fundamentos e conceitos de UX Design*. E-book da Aula 1 e conjunto de slides correspondente. IMPACTA Digital.
2. **Fernanda Vogt.** *Etapas de descoberta e análise*. E-book da Aula 2 e conjunto de slides correspondente. IMPACTA Digital.
3. **Fernanda Vogt.** *Etapas de design & testes*. E-book da Aula 3 e conjunto de slides correspondente. IMPACTA Digital.

A documentação deve ser utilizada em conjunto com os arquivos originais para conferir imagens de tela, exemplos específicos e contextos apresentados nos slides. Não são reproduzidos integralmente os PDFs originais neste pacote.
