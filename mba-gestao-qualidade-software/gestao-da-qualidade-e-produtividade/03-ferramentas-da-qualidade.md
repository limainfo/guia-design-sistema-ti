# Tema 3 — Ferramentas da qualidade aplicadas à análise, ao controle e à melhoria

Fonte: e-book-03.pdf, pp. 2–6; slides-03.pdf.

| Ferramenta | Finalidade | Limitação |
|---|---|---|
| Folha de verificação | Coletar ocorrências de modo padronizado | Não explica causas |
| Estratificação | Separar dados por origem, turno, operador ou fornecedor | Depende de registrar a origem |
| Pareto | Ordenar categorias por frequência ou impacto | Prioridade não comprova causa |
| Ishikawa | Estruturar hipóteses de causas | Hipóteses precisam ser verificadas |
| Histograma | Mostrar distribuição de frequências | Não preserva ordem temporal |
| Dispersão | Investigar associação entre duas variáveis | Correlação não implica causalidade |
| Carta de controle | Monitorar estabilidade ao longo do tempo | Estabilidade não garante conformidade |

## Folha e estratificação
A folha padroniza o registro. A estratificação revela diferenças entre grupos que uma média global pode ocultar. Exemplo complementar: registrar defeitos por módulo, ambiente, versão e tipo.

## Pareto
Ordenar categorias decrescentemente; calcular percentual individual = frequência / total × 100; acumular os percentuais. Construir barras e curva acumulada. A regra 80/20 é uma referência aproximada, não uma obrigação matemática. Consulte o estudo de caso para os dados reais do material.

## Ishikawa — causa e efeito
O efeito ocupa a extremidade do diagrama. Categorias organizam hipóteses; os 6M são método, mão de obra, máquina, material, medição e meio ambiente. Adaptar categorias ao contexto.

```mermaid
flowchart LR
 M1[Método] --> E[Problema]
 M2[Mão de obra] --> E
 M3[Máquina] --> E
 M4[Material] --> E
 M5[Medição] --> E
 M6[Meio ambiente] --> E
```

## Histograma
Distribui valores em intervalos de classe. Permite avaliar concentração, amplitude, dispersão, assimetria e possíveis agrupamentos. Diferentemente de um gráfico de barras categórico, representa intervalos quantitativos.

## Dispersão
Cada ponto representa um par de observações. Relações podem ser positivas, negativas ou sem padrão aparente. O coeficiente de correlação linear varia de -1 a +1; valores próximos de zero não descartam relações não lineares.

## Cartas de controle e CEP
Linha central representa a média; LSC e LIC refletem a variabilidade. No modelo geral apresentado, limites são média ± 3 desvios padrão (a fórmula específica depende da carta e da estatística monitorada).

- Causas comuns: variação inerente ao sistema.
- Causas especiais: acontecimentos específicos que alteram o comportamento.
- Pontos fora dos limites, tendências e deslocamentos requerem investigação.
- Limites de controle são estatísticos; limites de especificação decorrem dos requisitos.

## Sequência complementar de aplicação
```mermaid
flowchart TD
 A[Registrar ocorrências] --> B[Estratificar] --> C[Priorizar com Pareto] --> D[Investigar com Ishikawa] --> E[Validar hipóteses com dados] --> F[Implementar ações] --> G[Monitorar com cartas de controle]
```

**Para a prova:** Pareto prioriza; Ishikawa investiga possíveis causas; histograma mostra distribuição; dispersão relaciona variáveis; carta de controle acompanha estabilidade temporal.
