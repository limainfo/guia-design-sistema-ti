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
