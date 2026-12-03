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
