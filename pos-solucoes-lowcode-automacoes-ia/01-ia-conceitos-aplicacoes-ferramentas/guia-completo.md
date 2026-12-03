# Guia completo de estudo — Soluções Low-Code e Automações com IA

**Versão consolidada para leitura e busca em um único arquivo.** Para navegação por módulos e exemplos executáveis, consulte o [README](README.md).

## Sumário

1. [Módulo 01 — Fundamentos e aplicações de Inteligência Artificial](docs/01-fundamentos-ia.md)
2. [Módulo 02 — Machine Learning, Deep Learning, CNN, PLN e GAN](docs/02-machine-learning-redes-neurais-pln-gans.md)
3. [Módulo 03 — Engenharia, implantação e monitoramento de soluções de IA](docs/03-implementacao-mlops.md)
4. [Módulo 04 — Futuro, ética, impacto no trabalho e desafios da IA](docs/04-futuro-etica-carreiras.md)
5. [Módulo 05 — IA generativa: texto, imagem, prompts e treinamento](docs/05-ia-generativa-ferramentas.md)
6. [Módulo 06 — APIs, low-code e automações inteligentes](docs/06-apis-low-code-automacoes.md)
7. [Glossário técnico — Inteligência Artificial, Low-Code e Automações](docs/07-glossario.md)
8. [Revisão geral — perguntas comentadas e estudos de caso](docs/08-questoes-e-estudos-de-caso.md)
9. [Referências, rastreabilidade e atualizações](docs/09-referencias-e-atualizacoes.md)

---

# Módulo 01 — Fundamentos e aplicações de Inteligência Artificial

**Origem:** `ebook.pdf`, E-book 1, páginas PDF 7–26; `slide-01.pdf`, páginas PDF 3–19.  
**Complemento histórico:** IBM Research/History, indicado no arquivo de referências.

## 1. Objetivos de aprendizagem

Ao concluir este módulo, você deverá ser capaz de explicar o que é IA, distinguir IA restrita de IA geral, situar os principais marcos históricos, identificar aplicações em setores diferentes e relacionar decisões técnicas a princípios de IA responsável.

## 2. O que é IA?

**Inteligência Artificial (IA)** é o campo da computação que estuda e constrói sistemas capazes de executar tarefas associadas a capacidades cognitivas: perceber padrões, raciocinar sobre informações, interpretar linguagem, aprender a partir de dados ou apoiar decisões. **IA não é sinônimo de consciência, intenção ou autonomia irrestrita.**

Imagine dois sistemas que identificam solicitações urgentes:

- Um programa com a regra `se texto contém "urgente" então prioridade = ALTA` é **automação por regras**. Em definições amplas, pode integrar uma solução de IA simbólica, mas não aprende.
- Um classificador treinado com centenas de solicitações históricas rotuladas aprende relações entre palavras, contexto e prioridade. É **aprendizado de máquina (ML)**.

O erro mais comum é chamar qualquer automação de inteligência artificial. A distinção prática é saber **se há apenas lógica previamente especificada ou se existe um componente que infere padrões, probabilidades ou conteúdo**.

### 2.1. Capacidades mencionadas nos slides

| Capacidade | Significado didático | Exemplo |
|---|---|---|
| Previsão e reconhecimento de padrões | Identificar relações em dados e projetar valores | Prever demanda de atendimento |
| Anomalias e tomada de decisão | Sinalizar situações diferentes do padrão | Identificar transação suspeita |
| Visão computacional | Interpretar imagens ou vídeos | Detectar objeto em fotografia |
| Linguagem natural | Processar texto e fala | Extrair o assunto de um e-mail |
| Extração de conhecimento | Transformar documentos em dados acessíveis | Indexar conteúdos de relatórios |
| IA generativa | Produzir textos, imagens, código e outros conteúdos | Elaborar rascunho de documentação |

> **Fonte da tabela:** `slide-01.pdf`, pp. 4–6. Os exemplos foram reformulados para facilitar a consulta.

### 2.2. De que a IA depende?

O material destaca três condições que viabilizaram avanços modernos: **dados**, **algoritmos/modelos** e **capacidade computacional**. A disponibilidade isolada de apenas um elemento raramente é suficiente.

```mermaid
flowchart LR
    D["Dados representativos"] --> P["Preparação e qualidade"]
    P --> M["Algoritmo e modelo"]
    C["Capacidade computacional"] --> M
    M --> V["Validação"]
    V --> I["Inferência em novos dados"]
    I --> F["Acompanhamento de resultados"]
    F -. "melhorias" .-> P
```

**Leitura:** os dados são preparados, um algoritmo ajusta os parâmetros do modelo, a validação mede se o resultado é adequado, e o modelo é aplicado a dados novos. A operação deve realimentar a melhoria.

## 3. IA restrita, geral e superinteligência

**IA restrita (ANI — Artificial Narrow Intelligence):** voltada a objetivos delimitados. Exemplos: reconhecer imagens, classificar mensagens, produzir respostas com base em contexto. Mesmo modelos muito versáteis não demonstram, por isso, todas as capacidades humanas.

**IA geral (AGI — Artificial General Intelligence):** conceito de sistema com competências cognitivas amplas e transferíveis entre muitos domínios. Não há consenso universal sobre definição e critérios de demonstração; não se deve presumir que um chatbot seja uma AGI.

**Superinteligência (ASI):** hipótese de sistemas que ultrapassariam amplamente o desempenho humano em diversos campos. É objeto de debate e de pesquisa, não uma categoria de produto comprovada no material.

```mermaid
flowchart TD
    T["Categorias por abrangência de capacidades"]
    T --> A["IA restrita"]
    T --> B["IA geral - objetivo de pesquisa"]
    T --> C["Superinteligência - hipótese"]
    A --> EX["Sistemas especializados e modelos atuais"]
    B --> Q["Generalização ampla entre tarefas"]
    C --> H["Capacidades acima das humanas em muitos domínios"]
```

## 4. Evolução histórica: o que aconteceu, e o que não aconteceu

| Marco | Importância | Observação para não memorizar errado |
|---|---|---|
| **1950** — Alan Turing | Discussão sobre máquinas e inteligência; teste de imitação | O teste não mede todas as dimensões da inteligência |
| **1956** — Dartmouth | Consolidação do termo *Artificial Intelligence* como área de pesquisa | Não é a criação de todas as ideias anteriores sobre máquinas inteligentes |
| **Décadas de 1970–80** | Períodos de retração de investimentos e expectativas, chamados invernos da IA | Não significa interrupção total das pesquisas |
| **1997** — Deep Blue vence Kasparov | Marco da IA aplicada ao xadrez | **Não é o ano de criação de ML**; Deep Blue destacou-se sobretudo por busca, heurísticas e hardware especializado |
| **2012** — resultados de Deep Learning em visão | Impulso à adoção de redes profundas em imagem | Redes neurais e DL já vinham sendo pesquisados havia décadas |
| **2021–2022 em diante** — aceleração da IA generativa | Crescimento da visibilidade e acesso público a geradores de conteúdo | **A IA generativa não surgiu em 2021**; o período é um marco de popularização |

Os slides apresentam uma linha do tempo simplificada (1956, 1997, 2012 e 2021), útil como orientação visual. As ressalvas acima corrigem uma possível interpretação equivocada das datas. Referências: `slide-01.pdf`, p. 9; `ebook-aula-pratica.pdf`, pp. 4–7; IBM Research sobre Deep Blue.

## 5. Principais campos de aplicação

### Saúde

A IA pode auxiliar triagem, análise de imagens, identificação de padrões em exames, apoio à pesquisa de medicamentos e gestão de prontuários. **Cuidado:** desempenho em laboratório não equivale a autorização para decisão clínica sem avaliação e supervisão profissionais.

### Direito

Usos possíveis: classificação documental, busca semântica, sumarização de peças, apoio à pesquisa jurídica e identificação de inconsistências. **Cuidado:** previsões e respostas geradas não substituem verificação de legislação, jurisprudência e evidência.

### Engenharia de software

Usos possíveis: assistência à escrita de código, documentação, organização de testes, análise de logs, revisão de requisitos, sugestão de correções e otimização de processos. **Cuidado:** código gerado precisa de revisão técnica, testes, validação de segurança e atenção a licenças.

### Cotidiano

Recomendações em streaming e redes sociais, assistentes por voz, filtros de spam e veículos com funções avançadas de assistência. O grau de autonomia e de uso de IA é diferente em cada solução.

```mermaid
flowchart TB
    U["Problema real"] --> A["Saúde"]
    U --> B["Direito"]
    U --> C["Engenharia de software"]
    U --> D["Cotidiano"]
    A --> A1["Apoio a diagnóstico e triagem"]
    B --> B1["Classificação de documentos"]
    C --> C1["Análise de código e testes"]
    D --> D1["Recomendação e assistentes"]
    A1 --> G["Validação humana e responsabilidade"]
    B1 --> G
    C1 --> G
    D1 --> G
```

## 6. Os seis princípios de IA responsável

O material apresenta: **imparcialidade, confiabilidade e segurança, privacidade e segurança dos dados, inclusão, transparência e responsabilidade** (`slide-01.pdf`, p. 10).

| Princípio | Pergunta de projeto | Medida concreta |
|---|---|---|
| Imparcialidade | O modelo prejudica desigualmente algum grupo? | Medir desempenho por segmentos relevantes e investigar vieses |
| Confiabilidade e segurança | O que ocorre quando a IA falha? | Testar limites, ter contingência e bloquear resultados inseguros |
| Privacidade e proteção | Que dados entram, são retidos ou expostos? | Minimização, classificação, controle de acesso e regras de retenção |
| Inclusão | Pessoas com diferentes necessidades conseguem usar? | Acessibilidade, testes com perfis diversos |
| Transparência | A pessoa entende a finalidade e as limitações? | Informação sobre uso de IA e explicação apropriada |
| Responsabilidade | Quem responde pelo uso da solução? | Responsável definido, rastreabilidade e fluxo de escalonamento |

**Exemplo:** um sistema de análise documental sugere que uma solicitação seja recusada. Uma solução responsável registra os dados utilizados, apresenta critérios verificáveis ao analista e exige decisão humana quando a recusa tiver efeito relevante sobre direitos.

```mermaid
flowchart TD
    E["Entrada de dados"] --> P["Controle de privacidade"]
    P --> M["Modelo de IA"]
    M --> V["Validação de qualidade e vieses"]
    V --> D{"Decisão com impacto relevante?"}
    D -- "Sim" --> H["Revisão humana obrigatória"]
    D -- "Não" --> R["Resposta monitorada"]
    H --> R
    R --> L["Registro e auditoria"]
```

## 7. Exemplo guiado — classificar solicitações

**Problema:** uma equipe recebe mensagens de usuários e quer encaminhar automaticamente assuntos simples, mantendo casos sensíveis para revisão.

1. A entrada é um texto fictício: `Preciso consultar o andamento do processo`.
2. Um classificador avalia a categoria provável: `consulta`.
3. Um serviço aplica regras: se a confiança for insuficiente, o caso vai para um atendente.
4. O sistema registra identificador, categoria e resultado da revisão.
5. O processo é monitorado; rótulos errados são corrigidos para análises posteriores.

**Atenção:** ML pode apoiar a classificação, mas a validação de autorização de acesso e de regras de negócio continua em código determinístico ou procedimento aprovado. O classificador não deve decidir quem pode consultar dados protegidos.

## 8. Erros comuns

- Afirmar que todo programa automatizado contém IA.
- Tratar classificação, regressão e geração de texto como tarefas equivalentes.
- Acreditar que alta acurácia elimina vieses.
- Confundir sugestões de um modelo com decisões autorizadas.
- Tomar a linha do tempo simplificada como datas de invenção das técnicas.

## 9. Checklist de assimilação

- [ ] Sei explicar IA sem afirmar que ela necessariamente pensa como humano.
- [ ] Distingo regras fixas de modelos ajustados com dados.
- [ ] Conheço o significado de ANI, AGI e ASI.
- [ ] Reconheço os três pilares: dados, algoritmos e computação.
- [ ] Consigo aplicar os seis princípios responsáveis a um exemplo concreto.

## 10. Autoavaliação

1. Um fluxo que encaminha e-mails por palavras-chave é necessariamente ML? **Não.** Pode ser uma automação por regras.
2. O que 1997 representa? **A vitória do Deep Blue contra Kasparov**, não a origem do ML.
3. Qual diferença entre transparência e responsabilidade? **Transparência** torna o funcionamento e limites compreensíveis; **responsabilidade** define quem responde por decisões e incidentes.

---

# Módulo 02 — Machine Learning, Deep Learning, CNN, PLN e GAN

**Origem:** `ebook.pdf`, E-book 2, páginas PDF 27–60; `slide-02.pdf`, páginas PDF 3–21.

## 1. Objetivos

Entender **o que** cada técnica resolve, **como** dados são usados, **quando** escolher uma abordagem e **quais limites** devem ser avaliados. Este módulo evita confundir técnica de aprendizado com tarefa ou área de aplicação.

## 2. IA, ML e DL: conjuntos relacionados, não sinônimos

- **IA — Inteligência Artificial:** área abrangente, que inclui técnicas de regras, lógica, busca, aprendizado e geração.
- **ML — Machine Learning (aprendizado de máquina):** algoritmos que ajustam seus parâmetros ou regras de decisão com base em dados.
- **DL — Deep Learning (aprendizado profundo):** família de ML que emprega redes neurais profundas, com múltiplas transformações de representação.

```mermaid
flowchart TB
    A["IA - campo geral"] --> S["Sistemas baseados em regras e busca"]
    A --> M["ML - aprende padrões dos dados"]
    M --> T["Árvores, regressão, k-NN, outros"]
    M --> D["DL - redes neurais profundas"]
    D --> C["CNN - padrões espaciais"]
    D --> R["Transformers e outras arquiteturas"]
    D --> G["GAN - gerador e discriminador"]
```

**Importante:** PLN é uma área que pode empregar regras, ML clássico ou DL; CNN é uma arquitetura de rede; GAN é um arranjo de treinamento generativo. Não se trata de categorias mutuamente excludentes.

## 3. Aprendizado de máquina: treinamento e inferência

No **treinamento**, um algoritmo examina exemplos, estima parâmetros e produz um modelo. Na **inferência**, o modelo pronto recebe novos dados e produz uma previsão. O algoritmo de treinamento não precisa ser executado novamente para cada previsão.

```mermaid
flowchart LR
    subgraph T["Treinamento"]
      A["Exemplos históricos"] --> B["Pré-processamento"]
      B --> C["Algoritmo de ML"]
      C --> D["Modelo treinado"]
      V["Rótulos esperados, quando houver"] --> C
    end
    subgraph I["Inferência"]
      X["Novo exemplo"] --> P["Mesmo pré-processamento"]
      P --> M["Modelo treinado"]
      M --> Y["Previsão"]
    end
    D -. "publicação do modelo" .-> M
```

**Exemplo:** dados antigos relacionam `tamanho`, `localização` e `preço` de imóveis. Um modelo de regressão aprende relações para estimar preços de imóveis ainda não observados. A estimativa não é um preço garantido.

## 4. Tipos de aprendizado

| Tipo | Como os exemplos chegam | Objetivo | Exemplo |
|---|---|---|---|
| **Supervisionado** | Com rótulo/saída conhecida | Prever rótulos ou valores | Spam, valor de imóvel |
| **Não supervisionado** | Sem rótulo-alvo | Encontrar estrutura ou grupos | Segmentação de clientes |
| **Semissupervisionado** | Poucos exemplos rotulados e muitos sem rótulo | Aproveitar dados adicionais | Classificação com poucas amostras anotadas |
| **Por reforço** | Interação com ambiente e recompensas | Aprender políticas de ação | Agente em simulador |

### 4.1. Supervisionado: classificação × regressão

**Classificação:** prevê uma categoria. `É fraude?` → `sim` ou `não`. Pode ser binária ou multiclasse.

**Regressão:** prevê um valor numérico. `Qual a demanda esperada?` → `135 atendimentos`.

**Classificação não é regressão só porque a saída usa números:** um rótulo `1` para fraude continua sendo uma classe.

```mermaid
flowchart TD
    D["Dados rotulados"] --> Q{"Tipo de variável alvo?"}
    Q -- "Categoria" --> C["Classificação"]
    Q -- "Quantidade" --> R["Regressão"]
    C --> C1["Spam / não spam"]
    C --> C2["Baixa / média / alta"]
    R --> R1["Preço previsto"]
    R --> R2["Tempo estimado"]
```

### 4.2. Não supervisionado: clustering

**Clustering** é a reunião de exemplos semelhantes em grupos sem rótulos prévios. O algoritmo não descobre automaticamente uma interpretação de negócio verdadeira; cabe ao especialista avaliar o que cada grupo significa e se os agrupamentos são úteis.

Exemplo: separar clientes conforme frequência e valor de compra. Resultados possíveis: clientes frequentes de baixo valor, esporádicos de alto valor e inativos. Esses nomes são **interpretações posteriores**, não necessariamente saídas nativas do algoritmo.

### 4.3. Aprendizado por reforço

O **agente** observa um **estado**, escolhe uma **ação**, recebe nova observação e uma **recompensa**. O objetivo é maximizar a soma esperada de recompensas ao longo do tempo, e não necessariamente acertar um rótulo.

```mermaid
flowchart LR
    E["Ambiente"] -->|"estado / observação"| A["Agente"]
    A -->|"ação"| E
    E -->|"recompensa e próximo estado"| A
    A --> P["Atualização da política"]
    P --> A
```

## 5. Exemplo executável: k-NN sem bibliotecas externas

O **k-NN (k-Nearest Neighbors, k vizinhos mais próximos)** é um classificador simples: compara a nova amostra com exemplos conhecidos, escolhe os `k` mais próximos e vota na classe majoritária.

Nos arquivos do repositório, execute:

```bash
python exemplos/knn-simples.py
```

**O exemplo é didático:** usa duas variáveis numéricas artificiais e distância euclidiana; não pretende produzir decisões confiáveis no mundo real.

Você aprenderá que `k=1` pode ser sensível a ruídos; `k` maior suaviza decisões, mas pode eliminar padrões locais. A escala das variáveis importa: em um problema real é comum normalizá-las.

## 6. Redes neurais artificiais

Uma rede neural possui unidades computacionais (neurônios) distribuídas em camadas:

1. **Entrada:** recebe características, como pixels ou medidas.
2. **Ocultas:** aplicam operações numéricas e funções de ativação.
3. **Saída:** apresenta uma estimativa, por exemplo probabilidades para classes.

A rede ajusta **pesos e vieses** para reduzir uma função de perda calculada sobre exemplos.

```mermaid
flowchart LR
    X1["Entrada x1"] --> H1(("H1"))
    X1 --> H2(("H2"))
    X2["Entrada x2"] --> H1
    X2 --> H2
    H1 --> O["Saída prevista"]
    H2 --> O
    O --> L["Comparação com alvo"]
    L -. "retropropagação no treino" .-> H1
    L -. "ajuste de pesos" .-> H2
```

**Termos fundamentais:**

- **Peso:** importância ajustável de uma conexão.
- **Viés (bias):** termo adicional que desloca a resposta de um neurônio.
- **Ativação:** transformação geralmente não linear da combinação de entradas.
- **Perda (loss):** mede o erro do modelo durante o treinamento.
- **Gradiente:** indica como mudanças nos parâmetros afetam a perda.
- **Época:** passagem pelo conjunto de treinamento.
- **Batch:** subconjunto de exemplos processados em uma atualização.

### 6.1. Overfitting × underfitting

- **Underfitting (subajuste):** o modelo não consegue capturar padrões nem no treinamento.
- **Overfitting (sobreajuste):** o modelo memoriza peculiaridades dos dados de treino e piora em dados novos.
- **Boa generalização:** desempenho suficientemente consistente em dados ainda não vistos.

Medidas usuais: separar treino/validação/teste, evitar vazamento de dados (*data leakage*), ajustar complexidade, fazer regularização e acompanhar o desempenho fora da amostra.

## 7. Redes Neurais Convolucionais — CNN

**CNN (Convolutional Neural Network)** é um tipo de rede útil para dados com estrutura espacial, especialmente imagens. Os **filtros ou kernels** varrem regiões e extraem características como bordas, texturas e combinações mais complexas.

**Etapas didáticas de uma CNN clássica** (e-book 2, pp. 38–43; slide 02, p. 10):

```mermaid
flowchart LR
    A["Imagem de entrada"] --> B["Convolução: filtros locais"]
    B --> C["Ativação"]
    C --> D["Pooling: redução espacial"]
    D --> E["Novas camadas de características"]
    E --> F["Agregação / classificação"]
    F --> G["Classe ou detecção"]
```

**Convolução:** aplica um filtro a pequenas regiões da imagem. **Pooling:** agrega informações locais, frequentemente reduzindo dimensões; seu uso não é obrigatório em todas as arquiteturas modernas. **Flattening:** transformação de mapas em vetor, comum em arquiteturas clássicas, mas não universal.

### 7.1. Classificação, detecção e segmentação

| Problema | Saída | Ilustração |
|---|---|---|
| Classificação | Um ou mais rótulos por imagem | `Imagem contém veículo` |
| Detecção | Objetos e suas caixas delimitadoras | `Carro na região X` |
| Segmentação semântica | Classe por pixel | Pixels de `rua` e `carro` |
| Segmentação de instâncias | Identidade de cada objeto | `Carro 1`, `Carro 2` |

**Estudo de caso do material:** uso de imagens de lesões de pele para apoiar identificação de padrões associados a diagnósticos (`ebook.pdf`, p. 42). É uma descrição educacional; não se deve convertê-la em promessa clínica ou comparar resultados com médicos sem conhecer o estudo, a população e o processo de validação.

## 8. PLN — Processamento de Linguagem Natural

**PLN (NLP em inglês)** é a área voltada ao tratamento de linguagem escrita e falada. Pode envolver tokenização, reconhecimento de entidades, classificação de intenção, tradução, busca, resumo e geração de resposta.

O material apresenta a passagem de texto bruto para pré-processamento, representação em tokens e usos como análise de opinião, tradução, resumo e interação conversacional (`slide-02.pdf`, p. 13).

```mermaid
flowchart TD
    A["Texto ou fala"] --> B["Limpeza e normalização adequadas"]
    B --> C["Tokenização / representação"]
    C --> D["Modelo de linguagem ou classificador"]
    D --> E["Classificação de assunto"]
    D --> F["Extração de entidades"]
    D --> G["Tradução ou resumo"]
    D --> H["Resposta conversacional"]
```

### 8.1. Tokens não são necessariamente palavras

Um **token** é uma unidade usada pelo sistema para representar texto. Pode corresponder a uma palavra, parte de uma palavra, pontuação ou outro fragmento, conforme o tokenizador. Não assuma que um token equivale a uma palavra.

### 8.2. Exemplo executável de PLN simples

```bash
python exemplos/classificador-texto.py
```

O exemplo normaliza textos, identifica termos relevantes e faz classificação **por regras**, não por um modelo treinado. Ele permite perceber o que falta quando se quer migrar de regras para ML: dados anotados, avaliação, limiares e controle de ambiguidade.

## 9. GANs — Redes Adversárias Generativas

Uma **GAN (Generative Adversarial Network)** combina dois componentes:

- **Gerador (G):** aprende a produzir amostras parecidas com os exemplos de treinamento.
- **Discriminador (D):** aprende a distinguir amostras reais das produzidas pelo gerador.

O treinamento é **adversarial**: melhorar o gerador torna o problema do discriminador mais difícil e vice-versa.

```mermaid
flowchart LR
    Z["Vetor aleatório / ruído"] --> G["Gerador"]
    G --> F["Amostras sintéticas"]
    R["Exemplos reais"] --> D["Discriminador"]
    F --> D
    D --> P["Probabilidade real / gerada"]
    P -. "erro para otimizar G e D" .-> G
    P -. "atualização" .-> D
```

**Exemplos de uso:** criação de amostras sintéticas, edição de imagens, aumento de dados e simulação visual. **Riscos:** resultados artificiais enganosos, uso de imagens sem direitos adequados, reprodução de vieses e dificuldade de treinamento.

**Comparação importante:** toda GAN é uma técnica generativa, mas **nem toda IA generativa é GAN**. Muitos sistemas atuais geram conteúdo por Transformers ou modelos de difusão, por exemplo.

## 10. Comparação final para escolher a técnica

| Situação | Abordagem inicial possível | Por quê |
|---|---|---|
| Prever quantidade de atendimentos | Regressão / séries temporais | Saída quantitativa |
| Identificar mensagens suspeitas | Classificação supervisionada | Exemplos com rótulo |
| Agrupar clientes sem categorias prévias | Clustering | Descoberta de grupos |
| Classificar objetos em fotos | Visão computacional / CNN | Padrões espaciais |
| Extrair nomes e datas de documentos | PLN + regras de validação | Estrutura de linguagem |
| Gerar imagem sintética | Modelo generativo | Produção de conteúdo |
| Aprender ações em simulador | Aprendizado por reforço | Interação e recompensa |

A escolha real também depende de quantidade/qualidade de dados, explicabilidade, custo, latência, privacidade e risco da decisão.

## 11. Erros frequentes e revisão

- **Erro:** "Deep Learning é diferente de ML". **Correção:** DL é uma família de ML.
- **Erro:** "Clustering prevê uma classe correta já conhecida". **Correção:** encontra grupos sem um alvo rotulado no treinamento.
- **Erro:** "CNN detecta automaticamente qualquer coisa". **Correção:** depende de dados, objetivo, arquitetura e avaliação.
- **Erro:** "GAN e chatbot são a mesma tecnologia". **Correção:** podem ambos gerar conteúdo, mas têm arquiteturas e finalidades diferentes.

**Questões rápidas:** Qual é a saída de regressão? Um valor numérico. O que torna ML supervisionado? Rótulos conhecidos. Por que reservar um conjunto de teste? Para obter uma estimativa menos enviesada do desempenho em dados novos.

---

# Módulo 03 — Engenharia, implantação e monitoramento de soluções de IA

**Origem:** `ebook.pdf`, E-book 3, páginas PDF 61–104; `slide-03.pdf`, páginas PDF 3–22.

## 1. Objetivos

Construir uma visão de ponta a ponta do ciclo de vida de uma solução de IA: problema, dados, preparação, algoritmo, treinamento, avaliação, disponibilização por API, monitoramento e governança.

## 2. Comece pelo problema, não pelo modelo

Exemplo de problema mal formulado: **"Queremos usar IA para melhorar atendimento"**.

Formulação verificável: **"Classificar inicialmente as solicitações recebidas em cinco categorias, com taxa mínima de encaminhamentos corretos definida em uma base rotulada e com revisão humana das situações incertas"**.

Antes de qualquer escolha de algoritmo, registre:

1. Processo atual e quem será beneficiado.
2. Entrada disponível: formato, origem, sensibilidade e volume.
3. Saída pretendida: classe, quantidade, resumo, recomendação.
4. Custo de falso positivo e falso negativo.
5. Critérios de sucesso e de rejeição.
6. Responsáveis pela qualidade do dado, pelo sistema e pela decisão.

**KPI (Key Performance Indicator)** é um indicador-chave usado para medir o sucesso de um objetivo, não apenas um número exibido em painel.

## 3. Ciclo de vida completo

O diagrama recria, em formato Mermaid, a sequência de seis etapas do `slide-03.pdf`, página 4, adicionando os controles que a engenharia em produção normalmente requer.

```mermaid
flowchart TD
    P["1. Definir problema e critérios"] --> C["2. Coletar dados"]
    C --> Q["3. Preparar e validar dados"]
    Q --> S["4. Selecionar técnica / algoritmo"]
    S --> T["5. Treinar e ajustar"]
    T --> V["6. Validar e testar"]
    V --> G{"Atende a critérios?"}
    G -- "Não" --> Q
    G -- "Sim" --> D["7. Implantar / integrar"]
    D --> O["8. Observar produção"]
    O --> R{"Mudança ou falha?"}
    R -- "Sim" --> C
    R -- "Não" --> O
```

**Ajuste didático:** o slide agrega seleção e integração ao processo. Aqui, a avaliação foi destacada como etapa própria para tornar os pontos de decisão explícitos.

## 4. Coleta, ingestão e preparação de dados

### 4.1. Origem e formato

Dados podem chegar via CSV, JSON, banco relacional, logs, documentos, imagens ou APIs. Antes do processamento, identifique campos obrigatórios, unidade de medida, timezone, tipo, valores nulos, regras de acesso e período de retenção.

**Exemplo fictício:**

```json
{"protocolo":"X-101", "tipo":"consulta", "data":"2026-12-01T09:30:00-03:00", "tempo_resposta_min":12}
```

**Transformação possível:** validar o JSON, normalizar tipos, remover duplicatas, anonimizar identificadores desnecessários e carregar o conjunto preparado para treinamento.

### 4.2. ETL e ELT

- **ETL — Extract, Transform, Load:** extrai, transforma e depois carrega.
- **ELT — Extract, Load, Transform:** extrai, carrega e transforma no ambiente de destino.

O e-book cita ferramentas de ingestão/integração como Talend, Apache NiFi e Informatica; o conceito é mais importante que uma ferramenta específica.

```mermaid
flowchart LR
    A["API"] --> I["Ingestão"]
    B["Banco de dados"] --> I
    C["Arquivos / documentos"] --> I
    I --> V["Validação de esquema"]
    V --> N["Limpeza / normalização"]
    N --> P["Dados prontos para uso"]
    P --> M["Treino e avaliação"]
    P --> A1["Consumo operacional"]
```

### 4.3. Erros de preparação mais graves

- **Duplicidade:** exemplos repetidos distorcem estatísticas.
- **Valor ausente:** pode exigir imputação ou rejeição da amostra.
- **Dado fora de época:** treinamento com padrão que não representa o presente.
- **Vazamento de dados:** informação disponível apenas *depois* do evento entra como característica no treinamento, produzindo avaliação irreal.
- **Inconsistência treino/produção:** a transformação aplicada no treinamento não é repetida na inferência.

**Exemplo de vazamento:** para prever se um protocolo será resolvido em 24 horas, incluir o campo `data_resolucao` na entrada. Esse dado só existe depois da resolução e torna a avaliação inválida.

## 5. Seleção de modelo

O e-book apresenta classificação, regressão, previsão temporal, visão computacional, PLN e diferentes algoritmos. A seleção depende mais da tarefa e dos requisitos do que de uma lista de modelos famosos.

| Critério | Pergunta |
|---|---|
| Natureza da saída | Categoria, número, sequência ou conteúdo? |
| Dados disponíveis | Há rótulos? Quantos e com que qualidade? |
| Interpretação | O resultado precisa ser explicável caso a caso? |
| Tempo de resposta | Inferência em lote ou tempo real? |
| Infraestrutura | Há CPU, GPU, nuvem e equipe? |
| Restrições | Privacidade, regras de negócio, auditoria? |

**Baseline:** construa primeiro uma solução simples, como regras ou regressão logística, e só depois justifique complexidade adicional.

## 6. Treino, validação e teste

Divisão conceitual:

- **Treinamento:** ajusta os parâmetros do modelo.
- **Validação:** escolhe arquitetura, limiares e hiperparâmetros.
- **Teste:** estima o desempenho final em dados não usados para escolher o modelo.

```mermaid
flowchart TD
    D["Base rotulada"] --> S["Separação adequada"]
    S --> T["Treino"]
    S --> V["Validação"]
    S --> E["Teste reservado"]
    T --> M["Ajustar parâmetros"]
    M --> H["Escolher hiperparâmetros com validação"]
    V --> H
    H --> F["Modelo candidato final"]
    F --> E
    E --> R["Métricas finais e decisão"]
```

**Observação:** em séries temporais, o particionamento precisa respeitar a ordem temporal quando o objetivo é prever o futuro. Misturar aleatoriamente dados antigos e futuros pode produzir conclusões enganosas.

### 6.1. Parâmetros versus hiperparâmetros

- **Parâmetros:** valores aprendidos diretamente pelo treino, como coeficientes de regressão ou pesos de uma rede.
- **Hiperparâmetros:** configurações escolhidas *fora* desse aprendizado, como `k` no k-NN ou a taxa de aprendizado.

Não confunda a troca do valor de um hiperparâmetro com o processo de atualizar os pesos da rede.

## 7. Métricas de classificação e sua interpretação

### 7.1. Matriz de confusão

| | Predito positivo | Predito negativo |
|---|---:|---:|
| **Real positivo** | VP — verdadeiro positivo | FN — falso negativo |
| **Real negativo** | FP — falso positivo | VN — verdadeiro negativo |

Para detectar fraude, considere `positivo = fraude`:

- **Precisão (precision)** = `VP / (VP + FP)`. Entre os alertas positivos, quantos são realmente fraude?
- **Revocação ou sensibilidade (recall)** = `VP / (VP + FN)`. Entre as fraudes reais, quantas foram encontradas?
- **Acurácia** = `(VP + VN) / total`. Parcela total de previsões corretas.
- **F1-score** = média harmônica de precisão e recall: `2 * (precisão * recall) / (precisão + recall)`.

**Exemplo com números pequenos:** em 100 operações, existem 5 fraudes reais. O modelo identifica 4 fraudes e gera 6 alertas falsos: `VP=4`, `FN=1`, `FP=6`, `VN=89`.

- Precisão = 4/10 = **40%**.
- Recall = 4/5 = **80%**.
- Acurácia = 93/100 = **93%**.

**Lição:** a acurácia elevada esconde a baixa precisão dos alertas; classes raras exigem métricas apropriadas.

### 7.2. Métricas de regressão

- **MAE — Mean Absolute Error (erro absoluto médio):** média dos valores absolutos dos erros.
- **MSE — Mean Squared Error (erro quadrático médio):** média dos erros ao quadrado; penaliza mais erros grandes.
- **RMSE — Root Mean Squared Error:** raiz de MSE; volta à escala da variável de saída.

### 7.3. Operação também precisa de métricas

Monitore tempo de resposta, taxa de erro, custo por execução, disponibilidade, mudanças de distribuição dos dados, qualidade do resultado, falhas de integração e volume de revisões humanas.

## 8. Implantação por API e microsserviços

O `slide-03.pdf`, pp. 9–10 e 17–18, ilustra uso de serviços de ML e comunicação cliente–modelo. O e-book aborda exportação de modelos, serviços de inferência, APIs e integração com sistemas legados.

```mermaid
sequenceDiagram
    actor U as Usuário
    participant W as Aplicação web
    participant B as API de negócio
    participant M as Serviço de inferência
    participant A as Auditoria
    U->>W: Envia solicitação
    W->>B: POST com dados validados
    B->>B: Autoriza operação
    B->>M: Requisita análise
    M-->>B: Categoria e confiança
    B->>B: Aplica regras de negócio
    B->>A: Registra decisão e versão do modelo
    B-->>W: Resposta tratada
    W-->>U: Exibe resultado ou revisão
```

**Por que separar a API de negócio do modelo?** A API de negócio implementa autorização, regras determinísticas e transações. O modelo produz inferências. Essa separação reduz o risco de um resultado probabilístico adquirir poderes que não deveria ter.

### 8.1. Contrato de API didático

```json
{
  "id_solicitacao": "EXEMPLO-001",
  "categoria_sugerida": "consulta",
  "confianca": 0.91,
  "modelo_versao": "demo-v1",
  "revisao_humana": false
}
```

O campo `confianca` **não é automaticamente uma probabilidade calibrada**. Para interpretá-lo como probabilidade real, é necessário avaliar a calibração do modelo e o significado da pontuação.

## 9. MLOps — operações para aprendizado de máquina

**MLOps (Machine Learning Operations)** integra práticas de engenharia de software, dados e operações para gerenciar o ciclo de vida de modelos: versionamento, experimentos, validação, entrega, observabilidade e eventual retreinamento.

```mermaid
flowchart LR
    D["Dados versionados"] --> E["Experimentos"]
    E --> V["Validação automatizada"]
    V --> REG["Registro de modelos"]
    REG --> CI["Teste e entrega"]
    CI --> API["API de inferência"]
    API --> OBS["Logs, métricas e alertas"]
    OBS -. "degradação" .-> E
```

**AIOps, por outro lado,** aplica análise avançada e IA à observabilidade e operação de ambientes de TI, por exemplo para detecção de anomalias e correlação de incidentes. MLOps e AIOps podem coexistir, mas não são a mesma prática.

## 10. Monitoramento, drift e observabilidade

- **Data drift:** mudança na distribuição das entradas. Exemplo: novas abreviações em solicitações que o modelo nunca viu.
- **Concept drift:** mudança na relação entre as entradas e o resultado correto. Exemplo: regras de classificação de prioridade mudam por política institucional.
- **Model drift (uso amplo):** degradação de desempenho ao longo do tempo; investigar se é causada por dados, conceito ou ambiente.

A solução deve informar **qual versão** do modelo gerou cada resultado e possuir condições para retreinamento, rollback e suspensão quando a qualidade cair.

## 11. Segurança e privacidade

Pontos do e-book ampliados com orientações práticas:

- Autenticar clientes e autorizar cada operação no servidor.
- Guardar chaves e credenciais em mecanismos de segredo, nunca em código ou logs.
- Classificar dados, aplicar minimização e evitar enviar dados sensíveis a terceiros sem base e proteção adequadas.
- Validar a estrutura da saída do modelo antes de persistir ou executar ações.
- Versionar artefatos e registrar origem dos dados de treinamento.
- Não permitir que o modelo execute SQL, comandos ou operações privilegiadas sem controles determinísticos.
- Aplicar proteção contra prompt injection em soluções com LLMs e usar aprovação humana para ações de maior impacto.

## 12. Checklist de implantação

- [ ] Objetivo e métrica de sucesso definidos.
- [ ] Fontes de dados e autorização de uso verificadas.
- [ ] Separação entre treino, validação e teste adequada.
- [ ] Baseline comparativo registrado.
- [ ] Erros de classificação analisados por classe relevante.
- [ ] Contrato de API e esquema de resposta definidos.
- [ ] Regras de negócio independentes da inferência.
- [ ] Observabilidade, auditoria, versão de modelo e rollback preparados.
- [ ] Revisão humana prevista para exceções.

**Questão de revisão:** por que o desempenho no treino pode ser bom e em produção ruim? Possíveis causas: overfitting, vazamento no conjunto experimental, diferenças no pré-processamento, mudança de dados, mudança de regra ou erros operacionais.

---

# Módulo 04 — Futuro, ética, impacto no trabalho e desafios da IA

**Origem:** `ebook.pdf`, E-book 4, páginas PDF 105–120; `slide-04.pdf`, páginas PDF 3–12.  
**Expansão:** controles de governança para soluções atuais, referências NIST e OWASP separadas do texto acadêmico de 2024.

## 1. Objetivos

Identificar tendências, compreender impactos profissionais e sociais, planejar governança e avaliar desafios de custo, infraestrutura, segurança, dados e sustentabilidade.

## 2. Tendências estudadas

| Tendência | Explicação | Exemplo de aplicação | Risco a administrar |
|---|---|---|---|
| Colaboração humano–máquina | IA amplia certas capacidades de análise e produção; humanos definem objetivos e verificam impacto | Assistente para revisar documentos | Automação excessiva de decisões |
| Explicabilidade | Esclarecer fatores relevantes para um resultado | Mostrar elementos que contribuíram para uma classificação | Explicações falsas ou incompletas |
| IA responsável | Definir controles de justiça, privacidade, segurança e responsabilidade | Revisão e auditoria de recomendações | Discriminação e vazamento de dados |
| Personalização | Adaptar a experiência conforme contexto e preferências autorizados | Recomendar materiais de estudo | Perfilamento indevido |
| Realidade aumentada e virtual | Integrar IA a interfaces imersivas | Instruções de manutenção assistidas | Confiabilidade e segurança física |
| Sustentabilidade | Diminuir desperdício e melhorar decisões sobre recursos | Previsão de consumo energético | Custo energético do próprio sistema |

**Origem:** slide 04, p. 4, e E-book 4, pp. 105–108. Tendência não é garantia de implantação ou benefício; cada aplicação depende de viabilidade e avaliação.

## 3. IA e o mercado de trabalho

O material discute tanto a **automação de tarefas** quanto o surgimento de **novas funções**, a mudança das habilidades valorizadas e o risco de aprofundamento de desigualdades (`slide-04.pdf`, p. 6; e-book 4, pp. 108–112).

A pergunta correta não é apenas "a IA vai substituir uma profissão?", mas **quais tarefas serão automatizadas, quais precisam de supervisão, quais exigirão novas competências e quem ficará responsável pelos resultados?**

```mermaid
flowchart TD
    T["Atividades de uma função"] --> A{"Natureza da tarefa?"}
    A -- "Repetitiva, padronizada e validável" --> B["Candidata à automação"]
    A -- "Apoio cognitivo com incerteza" --> C["Assistência por IA"]
    A -- "Alto impacto ou responsabilidade institucional" --> D["Decisão humana responsável"]
    B --> Q["Controle de qualidade"]
    C --> Q
    D --> Q
    Q --> R["Requalificação e melhoria contínua"]
```

### 3.1. Caminhos profissionais citados na disciplina

- Engenharia e desenvolvimento de modelos de IA.
- Engenharia de dados e integração.
- Segurança cibernética com IA.
- Automação industrial.
- MLOps e operacionalização de modelos.
- Consultoria e estratégia.
- Ética e governança de IA.
- IA generativa e aplicações.

O slide 04, p. 8 apresenta esses campos em um esquema visual. **Eles são alternativas ou campos complementares, não etapas obrigatórias de uma carreira.**

### 3.2. Habilidades úteis para engenharia de software

Além de conhecimento em modelos e prompts, destacam-se: APIs, contratos de dados, testes, arquitetura, integração assíncrona, observabilidade, segurança, bancos de dados, governança, conhecimento de domínio e capacidade de avaliar resultados incertos.

## 4. Desafios técnicos e organizacionais

O e-book destaca custos de infraestrutura, disponibilidade de profissionais, grandes volumes de dados, nuvem e consumo de energia. Isso se conecta a uma preocupação prática: **não treinar um modelo próprio quando um mecanismo simples ou um serviço já validado resolve o problema de forma mais segura e econômica.**

| Desafio | Possível resposta de engenharia | Limitação |
|---|---|---|
| Escassez de competências | Equipe multidisciplinar e capacitação | Dependência de terceiros não elimina responsabilidade |
| Infraestrutura cara | Serviços gerenciados e modelos menores | Custos variáveis e dependência de provedor |
| Dados heterogêneos | Validação, catálogos, ETL/ELT e governança | Dados ruins não são corrigidos só por um modelo melhor |
| Escalabilidade | Arquitetura desacoplada e filas | Maior complexidade operacional |
| Consumo de energia | Reuso, cache e dimensionamento | Métrica de eficiência deve considerar custo completo |
| Mudanças rápidas | Versionamento, testes de regressão e observabilidade | Modelos novos podem quebrar comportamentos existentes |

## 5. Governança de IA em camadas

Uma solução confiável não depende de uma única instrução no prompt. É preciso combinar política institucional, arquitetura, validação, monitoramento, supervisão e segurança.

```mermaid
flowchart TD
    N["Objetivo e regras institucionais"] --> D["Dados autorizados e minimizados"]
    D --> M["Modelo ou serviço de IA"]
    M --> F["Filtros e validação determinística"]
    F --> H{"Ação de alto impacto?"}
    H -- "Sim" --> AP["Aprovação humana"]
    H -- "Não" --> A["Execução limitada"]
    AP --> A
    A --> L["Logs, auditoria e métricas"]
    L --> R["Revisão contínua"]
```

### 5.1. Risco não é apenas erro de resposta

Considere também:

- **Vieses:** desempenho desigual por segmentos relevantes.
- **Alucinação:** produção de informação incorreta ou sem respaldo suficiente.
- **Prompt injection:** instruções maliciosas inseridas em conteúdo de entrada ou fontes consultadas.
- **Excesso de privilégios:** agente com permissão para modificar, excluir ou compartilhar informações sem necessidade.
- **Dependência operacional:** indisponibilidade de API, custos imprevistos, mudanças de modelo e limites de requisição.
- **Privacidade e propriedade intelectual:** entrada e saída de dados sem permissões adequadas.

Fontes complementares: NIST AI RMF — perfil de IA generativa (2024); OWASP Top 10 para aplicações com LLMs. Links em [Referências](docs/09-referencias-e-atualizacoes.md).

## 6. Caso aplicado — automação de triagem administrativa

**Objetivo:** apoiar a equipe no encaminhamento de pedidos.

**Risco:** um modelo pode classificar incorretamente um pedido urgente como comum. Se a classificação causar bloqueio automático, o dano é maior que se o sistema apenas sugerir uma fila.

**Política recomendada para o exercício:**

1. Usar dados de teste sem informações pessoais reais.
2. Permitir apenas sugestão de categoria na fase inicial.
3. Exigir confirmação humana para urgências, recusas e encaminhamentos sensíveis.
4. Guardar identificador do caso, sugestão, versão, decisão final e motivo da correção.
5. Medir erros por classe, especialmente casos urgentes não identificados.

## 7. Checklist e autoavaliação

- [ ] Sei diferenciar automação de tarefa de substituição integral de uma função.
- [ ] Entendo que governança exige controles técnicos e institucionais.
- [ ] Consigo identificar erro, viés, vazamento e excesso de privilégio.
- [ ] Consigo definir papéis para aprovar mudanças e revisar incidentes.
- [ ] Sei justificar por que modelo menor ou regras podem ser melhores em casos simples.

**Questão:** por que a explicabilidade isolada não garante uma IA justa? Porque uma explicação pode descrever parte do mecanismo sem demonstrar desempenho equitativo, qualidade dos dados ou responsabilidade institucional.

---

# Módulo 05 — IA generativa: texto, imagem, prompts e treinamento

**Origem:** `ebook.pdf`, E-book 5, páginas PDF 121–142; `slide-05.pdf`, páginas PDF 3–12.

## 1. Objetivos

Entender o que são modelos generativos, como funcionam geradores de texto e imagem, como escrever solicitações verificáveis, o que significa treinar ou ajustar um modelo e quais controles são indispensáveis.

## 2. O que torna uma IA generativa?

A **IA generativa** produz conteúdo novo — texto, código, imagens, áudio e outros formatos — a partir de padrões aprendidos. Diferentemente de um classificador, que pode escolher uma classe entre alternativas conhecidas, um gerador produz uma sequência ou representação cuja combinação final não estava necessariamente pronta na base de treinamento.

| Sistema | Entrada | Saída principal |
|---|---|---|
| Classificador de spam | E-mail | `spam` ou `não spam` |
| Previsor de demanda | Série numérica | Valor futuro estimado |
| Gerador de texto | Solicitação e contexto | Sequência de texto |
| Gerador de imagem | Descrição textual e condições | Imagem produzida |

**Atenção:** gerar texto convincente não prova que ele esteja correto. Modelos gerativos podem completar lacunas com informações falsas ou não verificadas.

## 3. ChatGPT, GPT, LLM e Transformer

- **ChatGPT:** produto/interface de conversação que permite usar modelos de IA em várias tarefas. A descrição exata de modelos e recursos disponíveis pode mudar.
- **GPT — Generative Pre-trained Transformer:** família de modelos baseados em arquitetura Transformer e treinamento prévio generativo.
- **LLM — Large Language Model (modelo de linguagem de grande porte):** modelo treinado em grandes conjuntos de dados linguísticos, geralmente para prever/gerar sequências de tokens.
- **Transformer:** arquitetura de redes neurais que utiliza mecanismos de atenção para representar relações entre elementos de uma sequência.

A apresentação `slide-05.pdf` trata geradores de texto e imagem em linhas gerais. O e-book 5 acrescenta histórico do ChatGPT, funcionamento, arquitetura e exemplos de uso (pp. 122–127).

### 3.1. Fluxo simplificado de geração de texto

```mermaid
sequenceDiagram
    actor U as Usuário
    participant A as Aplicação
    participant T as Tokenizador
    participant M as Modelo de linguagem
    U->>A: Fornece instrução e contexto
    A->>T: Prepara texto de entrada
    T->>M: Envia sequência de tokens
    loop Geração
       M->>M: Estima distribuição do próximo token
       M->>M: Seleciona token conforme configuração
    end
    M-->>A: Sequência gerada
    A-->>U: Resposta apresentada
```

**Como interpretar:** em uma simplificação didática, o modelo usa o contexto anterior para estimar novos tokens. A aplicação pode incluir ferramentas, buscas, validações e múltiplas etapas; o texto gerado não se torna automaticamente verdadeiro.

## 4. O que é um prompt e como escrevê-lo bem?

**Prompt** é o conjunto de instruções e contexto fornecidos a um modelo. A qualidade da solicitação melhora quando objetivo, dados, limites e formato de resposta estão explícitos.

### 4.1. Estrutura recomendada

```text
PAPEL: Atue como revisor técnico de documentação de APIs.
OBJETIVO: Identificar ambiguidades no contrato de uma API fictícia.
CONTEXTO: O endpoint recebe uma solicitação e devolve um status.
DADOS: [cole aqui o contrato sem dados sensíveis].
RESTRIÇÕES: Não invente endpoints ou campos. Marque lacunas como "não informado".
SAÍDA: Tabela com campo, problema, impacto e sugestão.
CRITÉRIOS: Separe problemas comprovados de hipóteses.
```

### 4.2. Exemplo fraco versus adequado

**Fraco:** `Explique MLOps.`

**Adequado:** `Explique MLOps para um desenvolvedor Java com experiência em APIs, começando por definição e motivação, seguindo com um fluxo em Mermaid, diferenciando CI/CD tradicional de entrega de modelos; inclua métricas e três falhas típicas; use português técnico claro.`

**Lembrete:** prompts claros reduzem ambiguidades, **mas não garantem veracidade**. É indispensável verificar fatos sensíveis e testar código produzido.

## 5. RAG, ajuste fino e treinamento: três conceitos diferentes

Estes termos não são equivalentes:

**RAG — Retrieval-Augmented Generation (geração aumentada por recuperação):** uma aplicação busca documentos relevantes em uma base e insere trechos de contexto na solicitação ao gerador. É especialmente útil para responder com base em documentação atualizada ou interna. A recuperação não garante que o modelo cite ou interprete corretamente a fonte.

**Fine-tuning (ajuste fino):** modifica parâmetros de um modelo pré-treinado utilizando um conjunto adicional de exemplos para objetivos específicos, quando a plataforma e o tipo de modelo o permitem.

**Treinamento do zero:** aprende parâmetros do modelo com dados e infraestrutura de treinamento próprios, em geral exigindo investimento e conhecimento muito maiores.

```mermaid
flowchart TD
    U["Pergunta do usuário"] --> Q{"Estratégia"}
    Q --> R["RAG - consultar documentos"]
    Q --> F["Fine-tuning - ajustar parâmetros"]
    Q --> T["Treinar do zero"]
    R --> D["Localizar fontes relevantes"]
    D --> L["Gerador + contexto recuperado"]
    F --> M["Modelo pré-treinado + exemplos de ajuste"]
    T --> N["Arquitetura, muitos dados e treino completo"]
    L --> S["Resposta sujeita a verificação"]
    M --> S
    N --> S
```

**Importante:** RAG é uma **complementação didática moderna** que amplia o e-book de 2024; não é apresentado como um tópico detalhado do material-base.

## 6. Geração de imagens

O material apresenta DALL·E e Midjourney como exemplos de ferramentas (`slide-05.pdf`, pp. 5–6; e-book 5, pp. 128–134).

**Exemplo de solicitação para imagem de estudo (autoral):**

```text
Crie uma ilustração técnica de uma API REST sendo consumida
por um serviço de classificação de documentos. Mostre apenas
componentes genéricos, sem logotipos, sem pessoas reais e sem
dados privados. Estilo esquemático, fundo claro, poucos elementos.
```

**Boa prática:** quando a saída exigida é um diagrama de arquitetura **editável, versionável e validável**, prefira Mermaid ou outra linguagem de diagrama. Uma imagem gerada não substitui fonte estruturada nem contrato de API.

## 7. Quando usar cada modalidade?

| Objetivo | Melhor ponto de partida |
|---|---|
| Explicar documentação existente | LLM + fontes de referência verificáveis |
| Automatizar regra de negócio clara | Código determinístico / fluxo low-code |
| Extrair campos previsíveis de formulário | Parser, OCR ou extração estruturada com validação |
| Classificar textos em classes conhecidas | Regras ou classificador supervisionado |
| Criar rascunho criativo | IA generativa com revisão |
| Produzir arquitetura versionável | Texto + Mermaid em repositório |

## 8. Limites, riscos e controles

- **Alucinação:** conteúdo plausível mas incorreto; mitigue com evidências, testes e validação.
- **Prompt injection:** texto recuperado pode conter instruções maliciosas; não trate documentos externos como autoridade de sistema.
- **Dados confidenciais:** valide política de uso e retenção antes de enviar qualquer documento a um serviço externo.
- **Código inseguro:** não execute comandos gerados sem revisão.
- **Mudança de comportamento:** altere modelos/prompts com testes de regressão e versionamento.
- **Ações externas:** agente só deve utilizar ferramentas com permissões mínimas e aprovação em operações sensíveis.

## 9. Exemplo de trabalho profissional — documentação de API

**Meta:** produzir uma minuta de documentação a partir de um contrato já existente.

1. Forneça o contrato sem dados protegidos.
2. Instrua o gerador a **não inventar atributos**, e a marcar omissões.
3. Peça exemplos de solicitações e respostas **fictícios e consistentes**.
4. Compare manualmente cada campo com o contrato de origem.
5. Gere um diagrama Mermaid do fluxo de integração.
6. Execute testes de contrato e publique somente a versão revisada.

**Critério de aceitação:** documentação correta, sem parâmetros inventados, com comportamento de erro descrito e rastreabilidade até o contrato.

## 10. Autoavaliação

1. **O que distingue um chatbot gerativo de uma regra fixa?** O primeiro gera saídas a partir de padrões e contexto; a segunda aplica condições determinísticas.
2. **RAG treina novamente o modelo?** Não necessariamente; normalmente adiciona contexto recuperado à geração.
3. **Uma resposta com aparência técnica está validada?** Não; deve ser confrontada com fontes e testes.
4. **Por que separar documentação gerada e decisões de negócio?** A geração é probabilística; autorização e efeitos externos exigem regras e controles próprios.

---

# Módulo 06 — APIs, low-code e automações inteligentes

**Base acadêmica:** `ebook-aula-pratica.pdf`, páginas PDF 7–14: IA em APIs, gestão de APIs, AIOps, microsserviços, IAM, segurança, integração e desafios.  
**Natureza do módulo:** **complementação prática** para o tema maior “Soluções Low-Code e Automações com IA”. Plataformas, cenários e exemplos a seguir não devem ser atribuídos ao e-book como se constituíssem tutoriais originais dele.

## 1. Objetivos

Conceber uma automação visual confiável, conectar uma API a uma etapa de IA e aplicar controles comuns à engenharia de software: autenticação, autorização, revisão humana, validação de esquema, idempotência, repetição segura, auditoria e observabilidade.

## 2. Low-code, no-code, automação e IA: limites

**Low-code:** desenvolvimento de aplicativos/fluxos com blocos, formulários e conectores visuais, permitindo código pontual quando necessário.

**No-code:** construção orientada a configurações visuais, procurando evitar código personalizado.

**Automação de workflow:** execução de uma sequência de passos a partir de evento, agenda ou solicitação. Pode ser inteiramente determinística.

**Automação com IA:** workflow que incorpora uma ou mais inferências, classificações ou gerações do modelo. **A presença de IA não transforma automaticamente todo o fluxo em agente autônomo.**

**Agente de IA:** sistema que pode selecionar ações ou ferramentas para alcançar uma meta sob restrições e controles. O grau de autonomia varia; nem toda aplicação de IA deve permitir execução de ações externas.

```mermaid
flowchart LR
    E["Evento de entrada"] --> W["Workflow visual low-code"]
    W --> D{"A etapa exige inferência?"}
    D -- "Não" --> R["Regras determinísticas"]
    D -- "Sim" --> AI["Serviço de IA"]
    AI --> V["Validar saída e limites"]
    R --> V
    V --> H{"Precisa de aprovação?"}
    H -- "Sim" --> A["Humano revisa"]
    H -- "Não" --> X["Executar ação autorizada"]
    A --> X
    X --> L["Auditoria e monitoramento"]
```

## 3. Ferramentas: o que cada uma faz

| Ferramenta / abordagem | Capacidade central | Uso didático | Atenção |
|---|---|---|---|
| **n8n** | Orquestração de workflows por nós, integrações, HTTP e recursos de IA | Webhook → classificação → aprovação → API | Segurança dos conectores, permissões e dados nos logs |
| **Power Automate** | Automação de processos e integração em ecossistema Microsoft | Novo documento → extração → validação → encaminhamento | Licenças, permissões, identidade e conectores |
| **AI Builder** | Capacidades de IA integradas à Power Platform | Reconhecimento/extração de dados e classificação | Cobertura dos modelos e política de dados |
| **API REST própria** | Contratos e regras determinísticas em serviço desenvolvido | Validação centralizada, persistência e autorização | Desenvolvimento, teste e operação |
| **Fila de mensagens** | Desacoplar etapas assíncronas e reprocessar falhas | Processar lotes e controlar picos | Entrega duplicada, ordenação e mensagens inválidas |
| **Observabilidade** | Métricas, logs, rastros e alertas | Medir erros, custo e tempo | Proteção de dados nos logs |

**Fontes atualizadas:** documentação oficial n8n sobre agentes e aprovação humana; documentação Microsoft Learn sobre AI Builder com Power Automate (links no módulo de referências). Verifique recursos, limites e licenciamento no momento da implantação.

## 4. Arquitetura de referência — triagem assistida por IA

**Cenário fictício:** uma equipe recebe solicitações por formulário e deseja encaminhá-las à área competente, sem automatizar decisões sensíveis.

```mermaid
flowchart TD
    F["Formulário de solicitação"] --> W["Webhook / trigger"]
    W --> J["Validação do JSON e identidade"]
    J --> I["Classificação via IA ou regras"]
    I --> S["Validação do esquema da saída"]
    S --> P{"Categoria e risco aceitáveis?"}
    P -- "Não" --> H["Fila de revisão humana"]
    P -- "Sim" --> B["API de negócio com autorização"]
    H --> B
    B --> DB[("Banco de solicitações")]
    B --> N["Notificar resultado"]
    DB --> OBS["Auditoria, métricas e rastreamento"]
    N --> OBS
```

### 4.1. O que cada componente protege

1. **Webhook/trigger:** define o início do fluxo; não é, por si só, um mecanismo de autenticação.
2. **Validação de entrada:** rejeita campos ausentes, formatos inesperados e cargas muito grandes.
3. **IA/classificador:** sugere categoria; não autoriza acesso nem altera o estado final.
4. **Validação de saída:** confere campos, tipo, tamanho e categorias permitidas.
5. **Revisão humana:** recebe casos ambíguos e ações com impacto relevante.
6. **API de negócio:** revalida identidade e executa transação autorizada.
7. **Auditoria:** registra o que ocorreu e permite investigar falhas.

## 5. Passo a passo conceitual em n8n

Este roteiro descreve **nós e responsabilidades**, não um export JSON universal — os nomes e parâmetros da interface podem evoluir conforme a versão instalada.

1. **Webhook (gatilho):** receba um JSON fictício contendo `id_solicitacao` e `texto`.
2. **Validação:** verifique campos e tamanho; rejeite inválidos com mensagem controlada.
3. **HTTP Request:** chame a API local de demonstração `/analisar` descrita em `exemplos/api-simulada.py`.
4. **IF/Switch:** examine `categoria_sugerida` e `revisao_humana`; não decida por texto livre do modelo.
5. **Human review:** encaminhe a revisão para pessoa autorizada quando necessário.
6. **HTTP Request para API de negócio:** envie somente os campos aprovados e um identificador idempotente.
7. **Notificação:** informe conclusão ao operador, sem divulgar conteúdo protegido.
8. **Logs e acompanhamento:** registre duração, erro e identificador correlacionável.

**Nota de segurança:** um fluxo visual pode conter segredos de produção e dados pessoais; nunca compartilhe exportações sem revisar credenciais, payloads e logs.

## 6. Passo a passo conceitual no Power Automate + AI Builder

1. Crie um fluxo **automatizado** com gatilho correspondente ao evento de negócio (por exemplo, novo documento em local autorizado).
2. Defina o conjunto mínimo de campos necessários para processamento.
3. Utilize uma ação do **AI Builder**, conforme os modelos oferecidos na plataforma, para obter texto ou atributos do documento.
4. Trate o retorno com condições explícitas; exija campos presentes e formatos aceitos.
5. Encaminhe casos incertos a um responsável para aprovação.
6. Somente após a aprovação, chame o serviço de negócio para registrar ou atualizar informações.
7. Monitore falhas e volume de execuções; respeite políticas e licenciamento da organização.

**Importante:** a Microsoft descreve o AI Builder como capacidade integrada ao Power Apps/Power Automate; não é necessário treinar um LLM próprio para todo caso de extração documental. Veja a documentação oficial no arquivo de referências.

## 7. API demonstrativa com Python, sem bibliotecas externas

O arquivo [api-simulada.py](exemplos/api-simulada.py) usa apenas a biblioteca padrão de Python e escuta em **`127.0.0.1:8765`** para testes locais.

### 7.1. Inicie o servidor

```bash
python exemplos/api-simulada.py
```

### 7.2. Envie uma solicitação

Linux/macOS ou terminal que possua `curl`:

```bash
curl -X POST http://127.0.0.1:8765/analisar \
  -H 'Content-Type: application/json' \
  -d '{"texto":"Preciso reimprimir o documento"}'
```

PowerShell:

```powershell
$body = @{ texto = 'Preciso reimprimir o documento' } | ConvertTo-Json
Invoke-RestMethod -Uri 'http://127.0.0.1:8765/analisar' `
  -Method Post -ContentType 'application/json' -Body $body
```

**Resultado esperado (sem depender de IA externa):** JSON com `categoria_sugerida`, `confianca` (pontuação demonstrativa), `revisao_humana` e `modelo_versao`. O classificador usa **regras explícitas** — isso é intencional. Assim, a mecânica de integração pode ser estudada primeiro, antes de ligar uma API de IA real.

### 7.3. Testes de contrato

- Campo `texto` faltando: retornar **400**.
- Campo com tipo diferente de string: retornar **400**.
- Texto acima do limite: retornar **400**.
- JSON inválido: retornar **400**.
- Método desconhecido/rota não cadastrada: retornar código HTTP de erro.
- Texto fora das categorias: enviar para **revisão humana**.

Não exponha o servidor à internet: ele não implementa autenticação, rate limit, criptografia de transporte ou persistência segura.

## 8. Automação robusta: idempotência, retries e exceções

### 8.1. Idempotência

Uma operação é **idempotente** quando reaplicar a mesma solicitação, com a mesma identidade operacional, não repete o efeito de negócio indevidamente.

Exemplo: um evento é entregue duas vezes. Sem proteção, podem ser criados dois protocolos. Com **chave idempotente**, a API reconhece que a mesma operação já foi aplicada e devolve o resultado correspondente.

### 8.2. Repetição controlada

Falhas temporárias de rede podem justificar *retry*, mas não uma repetição infinita. Use limite de tentativas, intervalo crescente (*backoff*) e análise de códigos de erro. **Não repita automaticamente operações com efeitos externos sem idempotência**.

### 8.3. Dead-letter e intervenção

Mensagens que falham reiteradamente podem ser enviadas para uma **fila de quarentena (DLQ — Dead Letter Queue)**, com motivo da falha e alerta para suporte.

```mermaid
stateDiagram-v2
    [*] --> Recebida
    Recebida --> Validada: esquema correto
    Recebida --> Rejeitada: entrada inválida
    Validada --> Processando
    Processando --> Concluida: operação bem-sucedida
    Processando --> AguardandoRetry: falha transitória
    AguardandoRetry --> Processando: tentar novamente
    AguardandoRetry --> Intervencao: excedeu tentativas
    Processando --> RevisaoHumana: baixa confiança ou alto risco
    RevisaoHumana --> Concluida: aprovada
    RevisaoHumana --> Rejeitada: recusada
    Concluida --> [*]
    Rejeitada --> [*]
    Intervencao --> [*]
```

## 9. Orquestração de agente com acesso a ferramentas

Um **agente** pode escolher ferramentas, o que amplia possibilidades e riscos. Seu acesso deve ser estritamente delimitado por escopo, tipo de operação e identidade.

```mermaid
sequenceDiagram
    actor U as Operador
    participant WF as Workflow
    participant AG as Agente IA
    participant T as Ferramenta de consulta
    participant H as Aprovador
    participant API as API de negócio
    U->>WF: Solicita análise de caso
    WF->>AG: Objetivo + dados mínimos
    AG->>T: Consulta autorizada (leitura)
    T-->>AG: Resultado factual
    AG-->>WF: Sugestão estruturada
    WF->>H: Solicita aprovação para alteração
    H-->>WF: Autoriza ou rejeita
    alt Autorizado
      WF->>API: Operação com escopo limitado
      API-->>WF: Resultado com ID
    else Rejeitado
      WF-->>U: Não executado
    end
```

**Regra central:** a aprovação não pode ser simulada por texto produzido pelo próprio modelo. Ela precisa resultar de um mecanismo externo confiável com identidade e registro próprios.

## 10. IAM, APIs e segurança

O e-book prático destaca IAM (*Identity and Access Management*), segurança de APIs, microsserviços e integração de plataformas (pp. 10–12).

**Checklist mínimo para sistemas reais:**

- Autenticação e autorização no serviço, independentemente da plataforma low-code.
- Privilégio mínimo para tokens e conectores.
- Segredos armazenados em gerenciador apropriado.
- Validação de tipos, tamanhos, valores permitidos e limites do payload.
- Proteção contra injeção de comandos e contra instruções maliciosas em documentos/links externos.
- Logs com correlação, **sem** armazenar credenciais ou dados sensíveis desnecessários.
- Controles de custo, limite de chamadas, timeout e circuito de proteção quando provedores falham.
- Revisão humana para ações financeiras, jurídicas, administrativas ou de alto impacto.
- Plano de rollback e de desligamento seguro.

## 11. AIOps versus MLOps versus DevOps

| Prática | Foco |
|---|---|
| **DevOps** | Ciclo de desenvolvimento e operação de software |
| **MLOps** | Ciclo de vida de modelos e dados de ML em produção |
| **AIOps** | Aplicação de análise/IA para operar e observar serviços de TI |

Exemplo combinado: uma aplicação é implantada por práticas DevOps; seu classificador é versionado com MLOps; a equipe usa AIOps para detectar anomalias em latência e disponibilidade.

## 12. Exemplo aplicado à engenharia de software

**Cenário:** monitorar falhas de integração entre aplicações. Uma requisição falha após uma mudança de contrato.

- **Etapa 1 (determinística):** coletar HTTP status, timestamp e identificador de correlação.
- **Etapa 2 (análise):** agrupar erros similares e sugerir uma explicação com base em logs sanitizados e documentação.
- **Etapa 3 (humana):** analista confirma a causa; o texto gerado é uma hipótese, não evidência final.
- **Etapa 4 (opcional):** abrir tarefa com dados verificados, sem dar ao agente permissão de alterar produção.
- **Etapa 5 (pós-incidente):** criar teste de regressão para evitar recorrência.

**Critérios de sucesso:** reduzir o tempo de triagem sem ocultar erros, aumentar rastreabilidade e impedir execução de ações não autorizadas.

## 13. Perguntas de revisão

1. **Qual diferença entre workflow e agente?** Workflow segue uma sequência definida; um agente pode selecionar próximos passos ou ferramentas dentro de uma política.
2. **Quando a aprovação humana deve ser requerida?** Quando há alto impacto, incerteza relevante ou operações privilegiadas.
3. **O que impede dupla criação com retries?** Um contrato idempotente e tratamento correto no serviço de negócio.
4. **Por que não confiar no texto livre produzido pela IA?** Porque não garante esquema, verdade nem autorização.
5. **O que torna uma API segura?** Autenticação, autorização, validação, limites, observabilidade, proteção de dados e governança operacional — não apenas ter HTTPS.

---

**Fontes técnicas complementares:** documentação n8n (AI Agent e human review), Microsoft Learn (AI Builder / Power Automate), NIST AI RMF e OWASP LLM Security. URLs e diferenças em relação ao e-book estão em [Referências](docs/09-referencias-e-atualizacoes.md).

---

# Glossário técnico — Inteligência Artificial, Low-Code e Automações

O termo em inglês aparece entre parênteses quando ajuda a leitura de documentação técnica. Definições são deliberadamente curtas; consulte os módulos para explicações e exemplos.

| Sigla / termo | Nome expandido e significado |
|---|---|
| **AGI** | *Artificial General Intelligence*: IA geral, noção de capacidade ampla de transferência entre domínios |
| **AIOps** | *Artificial Intelligence for IT Operations*: uso de análise/IA para observar e operar infraestrutura e serviços de TI |
| **ANI** | *Artificial Narrow Intelligence*: IA restrita, especializada em certas tarefas |
| **API** | *Application Programming Interface*: contrato de comunicação entre componentes ou sistemas |
| **ASI** | *Artificial Superintelligence*: hipótese de superinteligência artificial |
| **Acurácia** | Fração de previsões corretas sobre todas as previsões analisadas |
| **Backoff** | Aumento do intervalo entre novas tentativas de operação após falha |
| **Baseline** | Resultado de referência simples para comparar soluções posteriores |
| **Batch** | Subconjunto de dados processado em uma etapa de treino |
| **Bias / Viés** | *Bias* pode significar parâmetro matemático de neurônio ou distorção injusta nos resultados; interpretar pelo contexto |
| **Calibração** | Correspondência entre scores previstos e frequências reais observadas |
| **CNN** | *Convolutional Neural Network*: rede neural convolucional, usual em visão computacional |
| **Concept drift** | Mudança na relação entre entrada e resposta correta ao longo do tempo |
| **Data drift** | Mudança na distribuição dos dados de entrada |
| **DL** | *Deep Learning*: aprendizado profundo por redes neurais com múltiplas camadas |
| **DLQ** | *Dead Letter Queue*: fila para mensagens que não puderam ser processadas com sucesso |
| **ELT** | *Extract, Load, Transform*: extrair, carregar e transformar dados |
| **ETL** | *Extract, Transform, Load*: extrair, transformar e carregar dados |
| **Época (epoch)** | Ciclo de passagem pelo conjunto de treinamento |
| **F1-score** | Média harmônica entre precisão e recall |
| **Fine-tuning** | Ajuste de parâmetros de um modelo pré-treinado com dados adicionais |
| **FN / FP** | Falso negativo / falso positivo em uma classificação |
| **GAN** | *Generative Adversarial Network*: rede adversária generativa com gerador e discriminador |
| **GPT** | *Generative Pre-trained Transformer*: família de modelos generativos pré-treinados baseados em Transformer |
| **Gradiente** | Indicação matemática de como a perda muda em função dos parâmetros |
| **Hiperparâmetro** | Configuração do treino/algoritmo escolhida externamente ao ajuste dos parâmetros |
| **IAM** | *Identity and Access Management*: gestão de identidades, autenticação e autorização |
| **Idempotência** | Propriedade de não repetir efeitos de negócio indevidos ao reaplicar uma operação equivalente |
| **Inferência** | Aplicação de um modelo já ajustado a dados novos |
| **JSON** | *JavaScript Object Notation*: formato de dados estruturados usado frequentemente em APIs |
| **KPI** | *Key Performance Indicator*: indicador de desempenho associado a objetivo |
| **k-NN** | *k-Nearest Neighbors*: método baseado nos `k` exemplos mais próximos |
| **LLM** | *Large Language Model*: modelo de linguagem de grande porte |
| **Low-code** | Construção de soluções por interfaces visuais com uso limitado de código manual |
| **MAE / MSE / RMSE** | Erro absoluto médio / quadrático médio / raiz do erro quadrático médio |
| **ML** | *Machine Learning*: aprendizado de máquina com ajuste de padrões a partir de dados |
| **MLOps** | *Machine Learning Operations*: engenharia do ciclo de vida de modelos de ML |
| **No-code** | Construção visual priorizando configurações sem código manual |
| **Overfitting** | Sobreajuste a características peculiares dos dados de treinamento |
| **PLN / NLP** | Processamento de Linguagem Natural / *Natural Language Processing* |
| **Pooling** | Agregação local de características, frequentemente para reduzir dimensão espacial |
| **Precision** | Precisão = VP / (VP + FP); mede a qualidade dos positivos previstos |
| **Prompt** | Instrução e contexto enviados a um modelo generativo |
| **Prompt injection** | Tentativa de alterar o comportamento do sistema por instruções maliciosas inseridas em entradas ou fontes |
| **RAG** | *Retrieval-Augmented Generation*: geração de resposta usando contexto documental recuperado |
| **Recall** | Revocação = VP / (VP + FN); mede cobertura dos positivos reais |
| **REST** | *Representational State Transfer*: estilo arquitetural de APIs baseado em recursos e operações HTTP |
| **Retry** | Nova tentativa de execução após falha, idealmente com limites e política explícita |
| **Token** | Unidade de representação textual usada por modelos; não equivale necessariamente a uma palavra |
| **Transformer** | Arquitetura de rede neural baseada em mecanismos de atenção |
| **Underfitting** | Subajuste: modelo incapaz de capturar adequadamente padrões do problema |
| **VP / VN** | Verdadeiro positivo / verdadeiro negativo em uma classificação |
| **Webhook** | Endpoint HTTP acionado por evento para iniciar integração |
| **Workflow** | Fluxo de etapas e condições que executa um processo |
|
## Mapa rápido das relações

```mermaid
flowchart TD
    IA["IA"] --> ML["ML"]
    ML --> DL["DL"]
    DL --> CNN["CNN"]
    DL --> GAN["GAN"]
    IA --> PLN["PLN - área de aplicação"]
    PLN --> MOD["Modelos de linguagem"]
    MOD --> LLM["LLM"]
    IA --> AUT["Automação com IA"]
    AUT --> WF["Workflow / low-code"]
    AUT --> OPS["MLOps / AIOps"]
```

> Este mapa simplifica interseções: PLN também pode utilizar ML clássico e DL; LLMs são frequentemente baseados em Transformers; MLOps e AIOps são práticas operacionais com focos diferentes, não subconjuntos algorítmicos de IA.

---

# Revisão geral — perguntas comentadas e estudos de caso

**Orientação:** responda antes de abrir o comentário. Questões autorais inspiradas pelos temas dos PDFs; não são transcrição das questões do ambiente acadêmico.

## Módulo 1 — Fundamentos

**1. Uma aplicação que contém uma lista fixa de expressões para encaminhar documentos necessariamente emprega ML?**  
**Resposta:** Não. Pode ser somente automação por regras. Um classificador de ML precisa ter sido ajustado a partir de dados por algoritmo apropriado.

**2. Qual marco de 1956 é frequentemente citado como o nascimento da IA como campo de pesquisa?**  
**Resposta:** A reunião de Dartmouth e a consolidação do termo Inteligência Artificial. Isso não significa que estudos anteriores não existissem.

**3. A vitória do Deep Blue em 1997 prova que o ML foi inventado nesse ano?**  
**Resposta:** Não. Deep Blue é marco histórico da IA em xadrez; as técnicas de aprendizado de máquina são anteriores.

**4. Por que a privacidade é um princípio de IA responsável?**  
**Resposta:** Porque dados pessoais e confidenciais podem ser expostos na coleta, no processamento, nos logs, no treinamento e no uso de fornecedores externos.

## Módulo 2 — Técnicas

**5. Qual diferença essencial entre classificação e regressão?**  
**Resposta:** A classificação estima categorias; a regressão, valores numéricos contínuos.

**6. Uma base com classes conhecidas é usada para ensinar um modelo a identificar spam. Qual é o tipo de aprendizado?**  
**Resposta:** Supervisionado, pois cada exemplo possui rótulo-alvo.

**7. Por que um algoritmo de clustering não sabe naturalmente o nome comercial de cada grupo criado?**  
**Resposta:** Porque encontra semelhanças sem rótulos semânticos. A interpretação dos agrupamentos exige análise do domínio.

**8. Qual o papel do pooling em uma CNN clássica?**  
**Resposta:** Agregar informação local, muitas vezes reduzindo a dimensão espacial da representação. Nem toda CNN precisa de pooling.

**9. Quais são os dois componentes clássicos de uma GAN?**  
**Resposta:** Gerador, que cria amostras, e discriminador, que tenta distinguir amostras reais de geradas.

**10. Uma saída de LLM é necessariamente uma previsão factual correta?**  
**Resposta:** Não. Uma sequência plausível pode conter informação falsa e precisa ser validada.

## Módulo 3 — Engenharia

**11. Para avaliar um modelo, por que não usar o mesmo conjunto que otimizou seus parâmetros?**  
**Resposta:** Isso introduz viés otimista; é preciso medir generalização em dados reservados e representativos.

**12. Qual problema existe ao usar `data_resolucao` para prever se um chamado será resolvido no futuro?**  
**Resposta:** Vazamento de dados: a informação só está disponível após o resultado que se pretende prever.

**13. Em 100 ocorrências há 5 fraudes. O modelo identifica 4 e cria 6 alertas falsos. Qual é a precisão?**  
**Resposta:** 4/(4+6) = **40%**. A taxa global de acertos é 93%, o que ilustra a importância de escolher métricas adequadas.

**14. Quem deve aplicar a autorização de negócio: classificador ou API de negócio?**  
**Resposta:** A API de negócio, por regras determinísticas e identidade válida. Classificador apenas fornece informação para a decisão.

**15. O que MLOps acrescenta ao desenvolvimento de modelos?**  
**Resposta:** Processos de versionamento, validação, implantação, monitoramento, rastreabilidade e operação ao longo do ciclo de vida.

## Módulos 4 e 5 — Governança e IA generativa

**16. Um modelo gera uma explicação convincente para uma recomendação. Isso basta para dizer que é responsável?**  
**Resposta:** Não. É preciso avaliar dados, riscos, vieses, privacidade, desempenho e quem tem responsabilidade decisória.

**17. RAG e fine-tuning são sinônimos?**  
**Resposta:** Não. RAG adiciona contexto recuperado durante a geração; fine-tuning altera parâmetros do modelo.

**18. Por que a revisão humana precisa estar fora do prompt?**  
**Resposta:** Porque uma mensagem gerada pelo modelo não demonstra a identidade nem a autorização de uma pessoa real.

## Módulo 6 — Integração e low-code

**19. Qual característica reduz o risco de duplicidade quando o webhook entrega o mesmo evento duas vezes?**  
**Resposta:** Idempotência sustentada pela API de negócio com uma chave operacional apropriada.

**20. O que difere um agente de um workflow rigidamente definido?**  
**Resposta:** O agente pode escolher ações/ferramentas dentro de uma política; o workflow segue uma sequência e decisões explicitamente modeladas. Ambos precisam de controles.

## Estudo de caso A — Classificação de documentos

**Cenário:** órgão fictício recebe solicitações com anexos em PDF e deseja encaminhá-las a categorias de atendimento.

**Tarefas:**

1. Defina categorias e exemplos de cada categoria.
2. Explique quando usar regras e quando treinar classificador supervisionado.
3. Modele situação em que o arquivo contém dados pessoais.
4. Desenhe uma integração na qual a IA não determina autorização de acesso.
5. Defina como medir falsos negativos em pedidos urgentes.

### Resolução orientativa

- Comece com taxonomia validada pela equipe, conjunto de exemplos fictícios e baseline por regras.
- Use classificador somente se houver volume de dados rotulados, benefício mensurável e critérios claros.
- Valide arquivos, restrinja acesso e remova atributos desnecessários antes de compartilhar com qualquer modelo.
- Separe saída de inferência e API de negócio.
- Registre matriz de confusão por categoria, especialmente pedidos urgentes.

```mermaid
flowchart TD
    A["Documento autorizado"] --> B["Extração de texto"]
    B --> C["Normalização / proteção de dados"]
    C --> D["Classificador"]
    D --> E{"Resultado confiável e permitido?"}
    E -- "Não" --> H["Analista revisa"]
    E -- "Sim" --> R["Regra de encaminhamento"]
    H --> R
    R --> API["API de negócio valida permissões"]
    API --> LOG["Registro auditável"]
```

## Estudo de caso B — Detecção de anomalias em operações

**Cenário:** uma API apresenta picos de erros HTTP e aumento de latência após uma implantação.

**Solução comentada:**

- Primeiro, estabelecer telemetria e correlação de requisições (observabilidade comum).
- Depois, detectar mudanças de padrão em taxas de erro e latência (estatística e eventualmente ML/AIOps).
- Sugerir hipóteses para a equipe com base em logs sanitizados e mudanças implantadas.
- Não permitir que um agente altere diretamente parâmetros de produção apenas por identificar uma anomalia.
- Registrar ação tomada e comparar desempenho antes/depois.

**Por que isso é AIOps e não MLOps?** Porque a finalidade é melhorar a operação de sistemas. MLOps seria necessário se a própria equipe gerenciasse o modelo de detecção ao longo do tempo.

## Estudo de caso C — Assistente de documentação técnica

**Cenário:** equipe de desenvolvimento possui contratos OpenAPI e documentos internos para gerar documentação em português.

**Solução:**

1. Tratar especificação OpenAPI como fonte de verdade técnica.
2. Recuperar trechos relevantes (RAG) quando a documentação estiver indexada.
3. Gerar descrição, tabela de campos e diagrama Mermaid.
4. Identificar lacunas como "não informado" e impedir invenção de endpoints.
5. Revisar com testes de contrato e responsável técnico antes de publicar.

**Critérios de aprovação:** nenhum campo fictício; todos os status HTTP conferidos; diagramas representam o contrato; alterações ficam rastreáveis em Git.

## Roteiro final de revisão

- [ ] Consigo explicar o problema antes de escolher uma técnica.
- [ ] Sei distinguir as categorias supervisionado, não supervisionado e reforço.
- [ ] Sei interpretar uma matriz de confusão.
- [ ] Consigo desenhar um pipeline de dados e uma API de inferência.
- [ ] Distingo uma inferência de uma regra de autorização.
- [ ] Consigo criar um workflow com validação e revisão humana.
- [ ] Sei identificar os controles de proteção de dados e de auditoria.

---

# Referências, rastreabilidade e atualizações

## 1. Arquivos recebidos e uso na documentação

| Fonte | Identificação do material | Seções aproveitadas |
|---|---|---|
| `ebook.pdf` | *Inteligência Artificial: conceitos, ferramentas e aplicações*, WBA1549 v1.0, 2024, 142 páginas | Base conceitual dos módulos 01–05 |
| `slide-01.pdf` | Introdução à IA, 23 páginas | Definição, histórico, IA responsável, áreas e recomendações |
| `slide-02.pdf` | Tipos, ferramentas e plataformas, 26 páginas | ML, CNN, PLN, GAN e diagramas de aprendizagem |
| `slide-03.pdf` | Implementação de soluções de IA, 26 páginas | Etapas de projeto, dados, modelos, monitoramento |
| `slide-04.pdf` | Futuro e desafios, 16 páginas | Tendências, profissões, impactos e infraestrutura |
| `slide-05.pdf` | Uso de IA no dia a dia, 15 páginas | ChatGPT, imagem, treinamentos, ferramentas |
| `ebook-aula-pratica.pdf` | *Inteligência artificial e suas aplicações em tecnologias*, EWBA0482 v1.0, 2024, 21 páginas | APIs, microsserviços, AIOps, MLOps, segurança e IAM |
| `ebook-aula-pratica-saiba-mais.pdf` | Material de divulgação/apresentação do videocast, EWBA0482 v1.0, 7 páginas | Identificação do videocast e de participantes; **não é transcrição das falas** |

**Detalhe importante:** os números de página acima representam páginas **do PDF**, não necessariamente a numeração impressa no e-book. Os materiais são protegidos por direitos autorais; este repositório oferece síntese e exemplos autorais, e não republicação integral das fontes.

## 2. Relação entre as figuras originais e diagramas Mermaid

| Figura/processo na fonte | Referência | Substituição didática na documentação |
|---|---|---|
| Três pilares de funcionamento da IA | `slide-01.pdf`, p. 5 | Módulo 01: dados → modelo → inferência |
| Evolução IA/ML/DL/IA generativa | `slide-01.pdf`, p. 9 | Módulo 01: cronologia comentada com ressalvas |
| Princípios de IA responsável | `slide-01.pdf`, p. 10 | Módulo 01: fluxo de validação e decisão humana |
| Treinamento e inferência | `slide-02.pdf`, p. 4 | Módulo 02: diagrama treinamento/inferência |
| Regressão e classificação | `slide-02.pdf`, p. 5 | Módulo 02: árvore de decisão por tipo de alvo |
| Agrupamento não supervisionado | `slide-02.pdf`, p. 6 | Módulo 02: explicação sobre clustering |
| Camadas de rede neural | `slide-02.pdf`, p. 7 | Módulo 02: rede com entradas, ocultas, saída e retorno de erro |
| Convolução → pooling → classificação | `slide-02.pdf`, p. 10 | Módulo 02: pipeline CNN |
| Texto bruto → tokens → tarefas de PLN | `slide-02.pdf`, p. 13 | Módulo 02: pipeline de PLN |
| Gerador e discriminador | `slide-02.pdf`, pp. 17–18 | Módulo 02: diagrama de GAN |
| Definição → dados → treino → integração → monitoramento | `slide-03.pdf`, p. 4 | Módulo 03: ciclo de vida completo |
| Coleta e preparo | `slide-03.pdf`, pp. 7–8 | Módulo 03: ingestão e preparação |
| Treinamento/validação | `slide-03.pdf`, pp. 13–15 | Módulo 03: separação treino/validação/teste |
| Implantação e integração | `slide-03.pdf`, pp. 17–18 | Módulo 03: sequência API negócio/serviço de IA |
| Carreiras e impactos sociais | `slide-04.pdf`, pp. 6–8 | Módulo 04: atividade → automação/assistência/decisão humana |
| Geradores de texto e imagem | `slide-05.pdf`, pp. 3–10 | Módulo 05: sequência de geração e diagrama RAG/ajuste |
| Integração IA e APIs | `ebook-aula-pratica.pdf`, pp. 7–12 | Módulo 06: workflow low-code e sequência de agente |

**Critério editorial:** imagens conceituais foram convertidas em **diagramas de processo e arquitetura semanticamente equivalentes quando possível**, em vez de tentar reproduzir fotografias, logotipos ou ilustrações decorativas como Mermaid. Os diagramas acrescentam observabilidade, segurança e validação quando essas preocupações são necessárias à aplicação prática, sem insinuar que a figura original já as continha.

## 3. Atualizações e ressalvas históricas

### 3.1. Data de nascimento de ML

**No material:** a linha do tempo usa **1997** como marco da evolução de Machine Learning, associando-o a Deep Blue.  
**Ressalva histórica:** o aprendizado de máquina já existia antes de 1997, e o IBM Deep Blue obteve seus resultados principalmente por busca sofisticada, heurísticas, avaliação e hardware especializado. A formulação correta é que a vitória de 1997 é um **marco da IA**, não o nascimento do ML.  
**Referências:** [IBM — Deep Blue](https://www.ibm.com/history/deep-blue), [IBM Research — Deep Blue](https://research.ibm.com/publications/deep-blue).

### 3.2. Data de surgimento da IA generativa

**No material:** 2021 é usado como marco da IA generativa.  
**Ressalva:** métodos generativos precedem 2021, incluindo GANs introduzidas em 2014. O intervalo de 2021–2022 pode ser tratado como fase de aceleração e popularização de ferramentas generativas, não data de invenção.

### 3.3. Low-code e agentes

O material de 2024 enfoca IA, APIs e sistemas. O módulo 06 adiciona exemplos conceituais de orquestração visual e de aprovação humana: conteúdos complementares que devem ser revalidados nas documentações de produto em cada implantação.

### 3.4. RAG

O e-book trata principalmente geradores de texto, visão computacional e treinamento. RAG foi acrescentado como conceito prático de aplicações de IA apoiadas em bases documentais, sem atribuição ao texto original.

## 4. Referências técnicas atuais consultadas

- **IBM.** [Deep Blue: história e funcionamento](https://www.ibm.com/history/deep-blue). Referência à vitória de 1997 e aos fatores da solução de xadrez.
- **IBM Research.** [Deep Blue](https://research.ibm.com/publications/deep-blue). Detalhamento da pesquisa, mecanismos de busca e arquitetura.
- **Microsoft Learn.** [Usar AI Builder no Power Automate](https://learn.microsoft.com/pt-br/power-automate/use-ai-builder). Integração da Power Platform com recursos de IA.
- **Microsoft Learn.** [Visão geral do AI Builder em fluxos](https://learn.microsoft.com/pt-br/ai-builder/use-in-flow-overview). Exemplos de ações de IA em automações.
- **n8n.** [AI Agent — Tools Agent](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/tools-agent/). Agentes e integração com ferramentas.
- **n8n.** [Human-in-the-loop para uso de ferramentas](https://github.com/n8n-io/n8n-docs/blob/main/docs/build/integrate-ai/ai-examples/human-in-the-loop-for-tools.md). Referência à documentação oficial mantida no repositório de n8n; aprovação de ações sensíveis.
- **NIST.** [AI Risk Management Framework — Generative AI Profile](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence), 2024. Gestão de riscos de IA generativa.
- **OWASP.** [Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/). Riscos como prompt injection, exposição de informações e privilégios excessivos. Consulte a edição vigente antes de adotar códigos e classificações de riscos.

## 5. Bibliografia acadêmica mencionada no material-base

O e-book e as apresentações referem-se, entre outros, a:

- Russell, S.; Norvig, P. *Artificial Intelligence: A Modern Approach*.
- Goodfellow, I.; Bengio, Y.; Courville, A. *Deep Learning*. MIT Press, 2016.
- Sutton, R.; Barto, A. *Reinforcement Learning: An Introduction*.
- Szeliski, R. *Computer Vision: Algorithms and Applications*.
- Bishop, C. M. *Pattern Recognition and Machine Learning*.
- Domingos, P. *The Master Algorithm*.
- Suleyman, M.; Bhaskar, M. *A Próxima Onda: Inteligência Artificial, Poder e o Maior Dilema do Século XXI*.
- Bostrom, N. *Superinteligência: caminhos, perigos, estratégias*.

A relação não substitui as listas bibliográficas completas dos documentos originais.

## 6. Recomendação de manutenção no GitHub

A cada atualização substantiva, registre no histórico: **data**, **seção afetada**, **motivação**, **fonte de evidência** e **compatibilidade dos exemplos**. Evite alterar silenciosamente conceitos ou exemplos executáveis. Sempre execute os testes locais e revise a renderização Mermaid no GitHub.

---

