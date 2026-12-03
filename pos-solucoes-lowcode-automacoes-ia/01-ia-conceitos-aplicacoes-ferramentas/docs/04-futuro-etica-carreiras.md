# Módulo 04 — Futuro, ética, impacto no trabalho e desafios da IA

**Origem:** `ebook.pdf`, E-book 4, páginas PDF 105–120; `slide-04.pdf`, páginas PDF 3–12.  
**Expansão:** controles de governança para soluções atuais, referências NIST e OWASP separadas do texto acadêmico de 2024.

## 1. Objetivos

Identificar tendências, compreender impactos profissionais e sociais, planejar governança e avaliar desafios de custo, infraestrutura, segurança, dados e sustentabilidade.

## 2. Tendências estudadas

| Tendência | Explicação | Exemplo de aplicação | Risco a administrar |
|---|---|---|---|
| Colaboração humano–máquina | IA amplia certas capacidades de análise e produção; humanos definem objetivos e verificam impacto | Assistente para revisar documentos | Automação excessiva de decisões |
| Explicabilidade | Esclarecer fatores relevantes para um resultado | Mostrar elementos que contribuíram para uma classificação | Explicações falsas ou incompletas |
| IA responsável | Definir controles de justiça, privacidade, segurança e responsabilidade | Revisão e auditoria de recomendações | Discriminação e vazamento de dados |
| Personalização | Adaptar a experiência conforme contexto e preferências autorizados | Recomendar materiais de estudo | Perfilamento indevido |
| Realidade aumentada e virtual | Integrar IA a interfaces imersivas | Instruções de manutenção assistidas | Confiabilidade e segurança física |
| Sustentabilidade | Diminuir desperdício e melhorar decisões sobre recursos | Previsão de consumo energético | Custo energético do próprio sistema |

**Origem:** slide 04, p. 4, e E-book 4, pp. 105–108. Tendência não é garantia de implantação ou benefício; cada aplicação depende de viabilidade e avaliação.

## 3. IA e o mercado de trabalho

O material discute tanto a **automação de tarefas** quanto o surgimento de **novas funções**, a mudança das habilidades valorizadas e o risco de aprofundamento de desigualdades (`slide-04.pdf`, p. 6; e-book 4, pp. 108–112).

A pergunta correta não é apenas "a IA vai substituir uma profissão?", mas **quais tarefas serão automatizadas, quais precisam de supervisão, quais exigirão novas competências e quem ficará responsável pelos resultados?**

```mermaid
flowchart TD
    T["Atividades de uma função"] --> A{"Natureza da tarefa?"}
    A -- "Repetitiva, padronizada e validável" --> B["Candidata à automação"]
    A -- "Apoio cognitivo com incerteza" --> C["Assistência por IA"]
    A -- "Alto impacto ou responsabilidade institucional" --> D["Decisão humana responsável"]
    B --> Q["Controle de qualidade"]
    C --> Q
    D --> Q
    Q --> R["Requalificação e melhoria contínua"]
```

### 3.1. Caminhos profissionais citados na disciplina

- Engenharia e desenvolvimento de modelos de IA.
- Engenharia de dados e integração.
- Segurança cibernética com IA.
- Automação industrial.
- MLOps e operacionalização de modelos.
- Consultoria e estratégia.
- Ética e governança de IA.
- IA generativa e aplicações.

O slide 04, p. 8 apresenta esses campos em um esquema visual. **Eles são alternativas ou campos complementares, não etapas obrigatórias de uma carreira.**

### 3.2. Habilidades úteis para engenharia de software

Além de conhecimento em modelos e prompts, destacam-se: APIs, contratos de dados, testes, arquitetura, integração assíncrona, observabilidade, segurança, bancos de dados, governança, conhecimento de domínio e capacidade de avaliar resultados incertos.

## 4. Desafios técnicos e organizacionais

O e-book destaca custos de infraestrutura, disponibilidade de profissionais, grandes volumes de dados, nuvem e consumo de energia. Isso se conecta a uma preocupação prática: **não treinar um modelo próprio quando um mecanismo simples ou um serviço já validado resolve o problema de forma mais segura e econômica.**

| Desafio | Possível resposta de engenharia | Limitação |
|---|---|---|
| Escassez de competências | Equipe multidisciplinar e capacitação | Dependência de terceiros não elimina responsabilidade |
| Infraestrutura cara | Serviços gerenciados e modelos menores | Custos variáveis e dependência de provedor |
| Dados heterogêneos | Validação, catálogos, ETL/ELT e governança | Dados ruins não são corrigidos só por um modelo melhor |
| Escalabilidade | Arquitetura desacoplada e filas | Maior complexidade operacional |
| Consumo de energia | Reuso, cache e dimensionamento | Métrica de eficiência deve considerar custo completo |
| Mudanças rápidas | Versionamento, testes de regressão e observabilidade | Modelos novos podem quebrar comportamentos existentes |

## 5. Governança de IA em camadas

Uma solução confiável não depende de uma única instrução no prompt. É preciso combinar política institucional, arquitetura, validação, monitoramento, supervisão e segurança.

```mermaid
flowchart TD
    N["Objetivo e regras institucionais"] --> D["Dados autorizados e minimizados"]
    D --> M["Modelo ou serviço de IA"]
    M --> F["Filtros e validação determinística"]
    F --> H{"Ação de alto impacto?"}
    H -- "Sim" --> AP["Aprovação humana"]
    H -- "Não" --> A["Execução limitada"]
    AP --> A
    A --> L["Logs, auditoria e métricas"]
    L --> R["Revisão contínua"]
```

### 5.1. Risco não é apenas erro de resposta

Considere também:

- **Vieses:** desempenho desigual por segmentos relevantes.
- **Alucinação:** produção de informação incorreta ou sem respaldo suficiente.
- **Prompt injection:** instruções maliciosas inseridas em conteúdo de entrada ou fontes consultadas.
- **Excesso de privilégios:** agente com permissão para modificar, excluir ou compartilhar informações sem necessidade.
- **Dependência operacional:** indisponibilidade de API, custos imprevistos, mudanças de modelo e limites de requisição.
- **Privacidade e propriedade intelectual:** entrada e saída de dados sem permissões adequadas.

Fontes complementares: NIST AI RMF — perfil de IA generativa (2024); OWASP Top 10 para aplicações com LLMs. Links em [Referências](09-referencias-e-atualizacoes.md).

## 6. Caso aplicado — automação de triagem administrativa

**Objetivo:** apoiar a equipe no encaminhamento de pedidos.

**Risco:** um modelo pode classificar incorretamente um pedido urgente como comum. Se a classificação causar bloqueio automático, o dano é maior que se o sistema apenas sugerir uma fila.

**Política recomendada para o exercício:**

1. Usar dados de teste sem informações pessoais reais.
2. Permitir apenas sugestão de categoria na fase inicial.
3. Exigir confirmação humana para urgências, recusas e encaminhamentos sensíveis.
4. Guardar identificador do caso, sugestão, versão, decisão final e motivo da correção.
5. Medir erros por classe, especialmente casos urgentes não identificados.

## 7. Checklist e autoavaliação

- [ ] Sei diferenciar automação de tarefa de substituição integral de uma função.
- [ ] Entendo que governança exige controles técnicos e institucionais.
- [ ] Consigo identificar erro, viés, vazamento e excesso de privilégio.
- [ ] Consigo definir papéis para aprovar mudanças e revisar incidentes.
- [ ] Sei justificar por que modelo menor ou regras podem ser melhores em casos simples.

**Questão:** por que a explicabilidade isolada não garante uma IA justa? Porque uma explicação pode descrever parte do mecanismo sem demonstrar desempenho equitativo, qualidade dos dados ou responsabilidade institucional.
