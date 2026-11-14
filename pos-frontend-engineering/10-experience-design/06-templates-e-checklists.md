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
