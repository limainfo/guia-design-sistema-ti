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
