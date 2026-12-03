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
