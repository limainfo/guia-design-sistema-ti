# Aplicação complementar — Desenvolvimento de software

Exemplos didáticos elaborados para o contexto de manutenção de sistemas e demandas Mantis; não representam medições reais nem conteúdo literal dos PDFs.

## Processo de atendimento
```mermaid
flowchart LR
 A[Demanda] --> B[Análise de requisitos] --> C[Implementação] --> D[Testes e revisão] --> E[Homologação] --> F[Entrega] --> G[Monitoramento]
 E -->|Reprovado| C
```

## PDCA aplicado a regressões
Plan: levantar defeitos por módulo, analisar causas e definir meta de redução de regressões. Do: executar revisão de escopo, testes e comparação de alterações. Check: comparar taxa de reabertura e defeitos após entrega. Act: incorporar verificações eficazes ao processo ou ajustar a abordagem.

## Indicadores propostos
| Indicador | Fórmula ou medida | Sentido desejado |
|---|---|---|
| Reabertura | Tickets reabertos / tickets encerrados × 100 | Reduzir |
| Aprovação inicial | Demandas aprovadas na primeira homologação / demandas homologadas × 100 | Aumentar |
| Retrabalho | Horas de retrabalho / horas totais × 100 | Reduzir |
| Tempo de ciclo | Tempo entre início e conclusão da demanda | Reduzir sem perder qualidade |
| Produtividade | Entregas aceitas / horas de trabalho | Aumentar com controle de complexidade |

Evitar metas isoladas de quantidade de commits, linhas de código ou tickets; podem estimular volume sem valor. Segmentar por complexidade e tipo de demanda.

## Checklist complementar de qualidade de entrega
- [ ] Requisitos e escopo confirmados.
- [ ] Alterações alheias à demanda identificadas e excluídas.
- [ ] Testes positivos, negativos e de regressão executados.
- [ ] Evidências e critérios de aceite registrados.
- [ ] Revisão de código e plano de rollback quando aplicável.
- [ ] Resultados homologados e incidentes acompanhados.
