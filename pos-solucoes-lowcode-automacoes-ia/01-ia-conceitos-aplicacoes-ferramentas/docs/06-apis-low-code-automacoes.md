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

O arquivo [api-simulada.py](../exemplos/api-simulada.py) usa apenas a biblioteca padrão de Python e escuta em **`127.0.0.1:8765`** para testes locais.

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

**Fontes técnicas complementares:** documentação n8n (AI Agent e human review), Microsoft Learn (AI Builder / Power Automate), NIST AI RMF e OWASP LLM Security. URLs e diferenças em relação ao e-book estão em [Referências](09-referencias-e-atualizacoes.md).
