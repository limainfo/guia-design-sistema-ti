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
