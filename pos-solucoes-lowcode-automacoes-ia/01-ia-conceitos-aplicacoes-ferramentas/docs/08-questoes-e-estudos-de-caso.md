# Revisão geral — perguntas comentadas e estudos de caso

**Orientação:** responda antes de abrir o comentário. Questões autorais inspiradas pelos temas dos PDFs; não são transcrição das questões do ambiente acadêmico.

## Módulo 1 — Fundamentos

**1. Uma aplicação que contém uma lista fixa de expressões para encaminhar documentos necessariamente emprega ML?**  
**Resposta:** Não. Pode ser somente automação por regras. Um classificador de ML precisa ter sido ajustado a partir de dados por algoritmo apropriado.

**2. Qual marco de 1956 é frequentemente citado como o nascimento da IA como campo de pesquisa?**  
**Resposta:** A reunião de Dartmouth e a consolidação do termo Inteligência Artificial. Isso não significa que estudos anteriores não existissem.

**3. A vitória do Deep Blue em 1997 prova que o ML foi inventado nesse ano?**  
**Resposta:** Não. Deep Blue é marco histórico da IA em xadrez; as técnicas de aprendizado de máquina são anteriores.

**4. Por que a privacidade é um princípio de IA responsável?**  
**Resposta:** Porque dados pessoais e confidenciais podem ser expostos na coleta, no processamento, nos logs, no treinamento e no uso de fornecedores externos.

## Módulo 2 — Técnicas

**5. Qual diferença essencial entre classificação e regressão?**  
**Resposta:** A classificação estima categorias; a regressão, valores numéricos contínuos.

**6. Uma base com classes conhecidas é usada para ensinar um modelo a identificar spam. Qual é o tipo de aprendizado?**  
**Resposta:** Supervisionado, pois cada exemplo possui rótulo-alvo.

**7. Por que um algoritmo de clustering não sabe naturalmente o nome comercial de cada grupo criado?**  
**Resposta:** Porque encontra semelhanças sem rótulos semânticos. A interpretação dos agrupamentos exige análise do domínio.

**8. Qual o papel do pooling em uma CNN clássica?**  
**Resposta:** Agregar informação local, muitas vezes reduzindo a dimensão espacial da representação. Nem toda CNN precisa de pooling.

**9. Quais são os dois componentes clássicos de uma GAN?**  
**Resposta:** Gerador, que cria amostras, e discriminador, que tenta distinguir amostras reais de geradas.

**10. Uma saída de LLM é necessariamente uma previsão factual correta?**  
**Resposta:** Não. Uma sequência plausível pode conter informação falsa e precisa ser validada.

## Módulo 3 — Engenharia

**11. Para avaliar um modelo, por que não usar o mesmo conjunto que otimizou seus parâmetros?**  
**Resposta:** Isso introduz viés otimista; é preciso medir generalização em dados reservados e representativos.

**12. Qual problema existe ao usar `data_resolucao` para prever se um chamado será resolvido no futuro?**  
**Resposta:** Vazamento de dados: a informação só está disponível após o resultado que se pretende prever.

**13. Em 100 ocorrências há 5 fraudes. O modelo identifica 4 e cria 6 alertas falsos. Qual é a precisão?**  
**Resposta:** 4/(4+6) = **40%**. A taxa global de acertos é 93%, o que ilustra a importância de escolher métricas adequadas.

**14. Quem deve aplicar a autorização de negócio: classificador ou API de negócio?**  
**Resposta:** A API de negócio, por regras determinísticas e identidade válida. Classificador apenas fornece informação para a decisão.

**15. O que MLOps acrescenta ao desenvolvimento de modelos?**  
**Resposta:** Processos de versionamento, validação, implantação, monitoramento, rastreabilidade e operação ao longo do ciclo de vida.

## Módulos 4 e 5 — Governança e IA generativa

**16. Um modelo gera uma explicação convincente para uma recomendação. Isso basta para dizer que é responsável?**  
**Resposta:** Não. É preciso avaliar dados, riscos, vieses, privacidade, desempenho e quem tem responsabilidade decisória.

**17. RAG e fine-tuning são sinônimos?**  
**Resposta:** Não. RAG adiciona contexto recuperado durante a geração; fine-tuning altera parâmetros do modelo.

**18. Por que a revisão humana precisa estar fora do prompt?**  
**Resposta:** Porque uma mensagem gerada pelo modelo não demonstra a identidade nem a autorização de uma pessoa real.

## Módulo 6 — Integração e low-code

**19. Qual característica reduz o risco de duplicidade quando o webhook entrega o mesmo evento duas vezes?**  
**Resposta:** Idempotência sustentada pela API de negócio com uma chave operacional apropriada.

**20. O que difere um agente de um workflow rigidamente definido?**  
**Resposta:** O agente pode escolher ações/ferramentas dentro de uma política; o workflow segue uma sequência e decisões explicitamente modeladas. Ambos precisam de controles.

## Estudo de caso A — Classificação de documentos

**Cenário:** órgão fictício recebe solicitações com anexos em PDF e deseja encaminhá-las a categorias de atendimento.

**Tarefas:**

1. Defina categorias e exemplos de cada categoria.
2. Explique quando usar regras e quando treinar classificador supervisionado.
3. Modele situação em que o arquivo contém dados pessoais.
4. Desenhe uma integração na qual a IA não determina autorização de acesso.
5. Defina como medir falsos negativos em pedidos urgentes.

### Resolução orientativa

- Comece com taxonomia validada pela equipe, conjunto de exemplos fictícios e baseline por regras.
- Use classificador somente se houver volume de dados rotulados, benefício mensurável e critérios claros.
- Valide arquivos, restrinja acesso e remova atributos desnecessários antes de compartilhar com qualquer modelo.
- Separe saída de inferência e API de negócio.
- Registre matriz de confusão por categoria, especialmente pedidos urgentes.

```mermaid
flowchart TD
    A["Documento autorizado"] --> B["Extração de texto"]
    B --> C["Normalização / proteção de dados"]
    C --> D["Classificador"]
    D --> E{"Resultado confiável e permitido?"}
    E -- "Não" --> H["Analista revisa"]
    E -- "Sim" --> R["Regra de encaminhamento"]
    H --> R
    R --> API["API de negócio valida permissões"]
    API --> LOG["Registro auditável"]
```

## Estudo de caso B — Detecção de anomalias em operações

**Cenário:** uma API apresenta picos de erros HTTP e aumento de latência após uma implantação.

**Solução comentada:**

- Primeiro, estabelecer telemetria e correlação de requisições (observabilidade comum).
- Depois, detectar mudanças de padrão em taxas de erro e latência (estatística e eventualmente ML/AIOps).
- Sugerir hipóteses para a equipe com base em logs sanitizados e mudanças implantadas.
- Não permitir que um agente altere diretamente parâmetros de produção apenas por identificar uma anomalia.
- Registrar ação tomada e comparar desempenho antes/depois.

**Por que isso é AIOps e não MLOps?** Porque a finalidade é melhorar a operação de sistemas. MLOps seria necessário se a própria equipe gerenciasse o modelo de detecção ao longo do tempo.

## Estudo de caso C — Assistente de documentação técnica

**Cenário:** equipe de desenvolvimento possui contratos OpenAPI e documentos internos para gerar documentação em português.

**Solução:**

1. Tratar especificação OpenAPI como fonte de verdade técnica.
2. Recuperar trechos relevantes (RAG) quando a documentação estiver indexada.
3. Gerar descrição, tabela de campos e diagrama Mermaid.
4. Identificar lacunas como "não informado" e impedir invenção de endpoints.
5. Revisar com testes de contrato e responsável técnico antes de publicar.

**Critérios de aprovação:** nenhum campo fictício; todos os status HTTP conferidos; diagramas representam o contrato; alterações ficam rastreáveis em Git.

## Roteiro final de revisão

- [ ] Consigo explicar o problema antes de escolher uma técnica.
- [ ] Sei distinguir as categorias supervisionado, não supervisionado e reforço.
- [ ] Sei interpretar uma matriz de confusão.
- [ ] Consigo desenhar um pipeline de dados e uma API de inferência.
- [ ] Distingo uma inferência de uma regra de autorização.
- [ ] Consigo criar um workflow com validação e revisão humana.
- [ ] Sei identificar os controles de proteção de dados e de auditoria.
