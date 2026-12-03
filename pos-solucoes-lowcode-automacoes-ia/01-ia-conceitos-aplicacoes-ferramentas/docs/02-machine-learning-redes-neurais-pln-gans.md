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
