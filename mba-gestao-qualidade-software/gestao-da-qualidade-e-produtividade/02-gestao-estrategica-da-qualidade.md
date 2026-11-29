# Tema 2 — Gestão estratégica da qualidade, gestão por processos e melhoria contínua

Fonte: e-book-02.pdf, pp. 2–5; slides-02.pdf.

## TQM — Total Quality Management
Filosofia gerencial que envolve toda a organização. Qualidade deixa de ser responsabilidade exclusiva de um departamento. Seus fundamentos incluem foco no cliente, envolvimento total, processos, sistema integrado, abordagem estratégica sistemática, melhoria contínua, decisões baseadas em fatos e comunicação eficaz. Resultados dependem da liderança, maturidade e integração das áreas; não são automáticos.

## Custos da qualidade
| Categoria | Definição | Exemplo complementar em TI |
|---|---|---|
| Prevenção | Evitar falhas | Capacitação e planejamento de testes |
| Avaliação | Verificar conformidade | Revisão de código e execução de testes |
| Falhas internas | Detectadas antes da entrega | Correção de defeito em homologação |
| Falhas externas | Detectadas após a entrega | Incidente em produção e perda de confiança |

Prevenção e avaliação são custos de conformidade; falhas internas e externas são custos de não conformidade. Investimento adequado em prevenção tende a reduzir perdas.

## Gestão por processos
Processos transformam entradas em saídas destinadas a clientes internos ou externos. A gestão horizontal integra áreas, ao contrário da visão funcional isolada. Mapeamento, responsáveis, recursos, indicadores e monitoramento dão suporte à melhoria.

```mermaid
flowchart LR
 A[Entradas] --> B[Atividades e recursos] --> C[Saídas] --> D[Cliente]
 D --> E[Feedback e indicadores] --> B
```

| Tipo | Função | Exemplo |
|---|---|---|
| Primário | Geração direta de valor | Venda ou entrega de serviço |
| Apoio | Sustentação das operações | RH e contabilidade |
| Gerencial | Planejamento e controle | Estratégia e controle da qualidade |

Hierarquia: processos → subprocessos → atividades → tarefas.

## SGQ e família ISO 9000
SGQ é o conjunto de processos, práticas e responsabilidades que organiza a qualidade.

| Norma | Finalidade |
|---|---|
| NBR ISO 9000 | Fundamentos e vocabulário |
| NBR ISO 9001 | Requisitos certificáveis do SGQ |
| NBR ISO 9004 | Orientações para sucesso sustentado |

### Evolução conforme o material didático
1987: documentação e garantia; 1994: ajustes; 2000: abordagem por processos; 2008: ajustes técnicos; 2015: estrutura de alto nível, riscos e estratégia; Emenda 1:2024: consideração das mudanças climáticas no contexto (4.1) e nota sobre requisitos de partes interessadas (4.2).

A certificação é realizada por organismo independente; o material indica ciclo usual de três anos com auditorias de manutenção normalmente anuais e recertificação. A norma de referência neste estudo é a edição 2015 adotada pela disciplina, sem verificação externa de revisões posteriores.

### Sete elementos da estrutura ISO 9001:2015
| Cláusula | Elemento |
|---|---|
| 4 | Contexto da organização |
| 5 | Liderança |
| 6 | Planejamento |
| 7 | Apoio |
| 8 | Operação |
| 9 | Avaliação de desempenho |
| 10 | Melhoria |

### Sete princípios
Foco no cliente; liderança; engajamento das pessoas; abordagem por processos; melhoria; decisão baseada em evidências; gestão de relacionamentos.

## Melhoria contínua
Kaizen enfatiza pequenas melhorias acumuladas. Mudanças radicais são outra forma de melhoria, mas não equivalem à rotina incremental.

```mermaid
flowchart LR
 P[Plan: planejar] --> D[Do: executar] --> C[Check: verificar] --> A[Act: agir e padronizar] --> P
```

| Etapa | Atividade |
|---|---|
| Plan | Identificar problema, causas, metas e plano |
| Do | Executar ações e coletar evidências |
| Check | Comparar resultados com metas |
| Act | Padronizar o que funcionou ou corrigir e reiniciar |

MASP é um desdobramento estruturado da solução de problemas: identificação, observação, análise, plano de ação, ação, verificação, padronização e conclusão.

**Para a prova:** TQM é filosofia ampla; SGQ é sistema estruturado; ISO 9001 define requisitos; PDCA é método cíclico de melhoria.
