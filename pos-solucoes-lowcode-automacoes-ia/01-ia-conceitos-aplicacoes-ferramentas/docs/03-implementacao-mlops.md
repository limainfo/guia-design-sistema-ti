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
