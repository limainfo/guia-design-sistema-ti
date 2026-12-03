# Soluções Low-Code e Automações com IA

**Disciplina-base:** Inteligência Artificial: Conceitos, Ferramentas e Aplicações (`WBA1549_v1.0`)  
**Formação:** MBA Anhanguera | **Formato:** Markdown compatível com GitHub  
**Material-base:** e-book de 2024 (142 páginas), cinco apresentações, e-book prático de aplicações em tecnologia (21 páginas) e material de apoio ao videocast (7 páginas).  
**Revisão editorial da documentação:** dezembro de 2026.

> **Escopo e fidelidade:** Os módulos 1 a 5 sistematizam o conteúdo dos PDFs recebidos, com explicações e exemplos autorais para facilitar o aprendizado. O módulo 6 expande a parte prática sobre APIs, low-code e automação, pois os PDFs abordam integração, APIs, AIOps e MLOps, mas não apresentam um tutorial específico de plataformas low-code. Complementações e correções históricas estão explicitadas nas seções pertinentes.

## Como estudar

1. Leia o **objetivo** e o **mapa mental** de cada módulo.
2. Percorra os conceitos e os exemplos do mais simples ao mais complexo.
3. Estude os diagramas Mermaid: os blocos e suas conexões representam o funcionamento da solução, não somente uma imagem ilustrativa.
4. Execute os pequenos exemplos na sua máquina; não há necessidade de plataforma paga para os primeiros exercícios.
5. Responda às questões de revisão e retorne ao glossário quando houver siglas desconhecidas.
6. Use o módulo de low-code e a lista de verificação de segurança antes de automatizar sistemas reais.

## Índice

| Arquivo | O que você aprenderá | Origem |
|---|---|---|
| [01 — Fundamentos](docs/01-fundamentos-ia.md) | Conceitos, história, formas de IA, princípios responsáveis e aplicações | E-book 1, pp. 7–26; slides 01 |
| [02 — Técnicas e ferramentas](docs/02-machine-learning-redes-neurais-pln-gans.md) | ML, aprendizagem, DL, CNN, PLN e GAN | E-book 2, pp. 27–60; slides 02 |
| [03 — Engenharia de soluções](docs/03-implementacao-mlops.md) | Dados, modelos, validação, métricas, APIs, MLOps e observabilidade | E-book 3, pp. 61–104; slides 03 |
| [04 — Futuro e desafios](docs/04-futuro-etica-carreiras.md) | Impactos profissionais, governança, vieses, sustentabilidade e desafios | E-book 4, pp. 105–120; slides 04 |
| [05 — IA generativa](docs/05-ia-generativa-ferramentas.md) | ChatGPT, prompts, imagens, treinamento e limites | E-book 5, pp. 121–142; slides 05 |
| [06 — APIs, low-code e automação](docs/06-apis-low-code-automacoes.md) | Integrações, orquestração, workflows e aprovação humana | E-book prático, pp. 7–14, **mais complementação** |
| [Glossário](docs/07-glossario.md) | Definições e siglas em ordem alfabética | Síntese dos materiais |
| [Revisão e exercícios](docs/08-questoes-e-estudos-de-caso.md) | Questões comentadas e estudos guiados | Exercícios autorais baseados no conteúdo |
| [Referências e rastreabilidade](docs/09-referencias-e-atualizacoes.md) | Fontes, páginas dos PDFs, atualizações externas e ressalvas | Fontes acadêmicas + técnicas |

## Arquitetura do conhecimento

```mermaid
flowchart TD
    IA["Inteligência Artificial"] --> SIM["IA simbólica e regras"]
    IA --> ML["Aprendizado de máquina - ML"]
    ML --> SUP["Supervisionado"]
    ML --> UNS["Não supervisionado"]
    ML --> REI["Por reforço"]
    ML --> DL["Deep Learning - DL"]
    DL --> CNN["CNN - visão computacional"]
    DL --> TR["Transformers - linguagem"]
    DL --> GAN["GAN - geração adversarial"]
    IA --> GEN["IA generativa"]
    GEN --> TXT["Texto e código"]
    GEN --> IMG["Imagem e outros conteúdos"]
    IA --> AUT["Soluções integradas"]
    AUT --> API["APIs e microsserviços"]
    AUT --> FLUX["Low-code e automações"]
    AUT --> OPS["MLOps e governança"]
```

**Como interpretar:** IA é o campo maior. ML é uma de suas abordagens; DL é parte de ML. CNN e GAN são famílias arquiteturais dentro do universo de redes neurais; PLN e visão computacional são áreas de aplicação, não níveis exclusivos de uma única árvore. A IA generativa tem forte interseção com DL, mas o desenho separa *finalidade* de *técnica* para fins didáticos.

## Conceitos que não devem ser confundidos

| Conceito | Pergunta que responde | Exemplo |
|---|---|---|
| IA | Como sistemas realizam tarefas que exigem capacidades cognitivas? | Detectar padrões em documentos |
| ML | Como aprender padrões a partir de dados? | Classificar solicitações por exemplos rotulados |
| DL | Como aprender representações complexas por redes multicamadas? | Reconhecer objetos em imagens |
| IA generativa | Como produzir novos conteúdos a partir de padrões aprendidos? | Gerar um resumo de ocorrência |
| Automação | Como executar etapas de um processo com pouca intervenção? | Enviar alerta após evento |
| Low-code | Como construir software/fluxos principalmente por recursos visuais? | Orquestrar gatilho, API e revisão humana |
| MLOps | Como gerenciar modelos de ML com qualidade em produção? | Versionar, monitorar e reavaliar modelo |
| AIOps | Como empregar análise/IA em operações de TI? | Detectar anomalias em métricas |

## Padrão da documentação

Cada módulo apresenta: **objetivos → explicação progressiva → comparações → diagrama Mermaid → exemplo concreto → limites/erros comuns → checklist → perguntas de revisão**.

## Executar os exemplos

Com Python 3 instalado, a partir da raiz do projeto:

```bash
python exemplos/knn-simples.py
python exemplos/classificador-texto.py
python exemplos/api-simulada.py
```

Em outro terminal, com o servidor local ativo:

```bash
curl -X POST http://127.0.0.1:8765/analisar \
  -H 'Content-Type: application/json' \
  -d '{"texto":"Preciso reimprimir o documento"}'
```

A API é **somente uma simulação didática**, com dados fictícios, e não deve ser publicada na internet sem autenticação, controles de acesso, limitação de requisições e demais medidas adequadas.

## Sobre direitos e atualizações

Esta documentação é uma **síntese autoral para estudo**: não reproduz integralmente o e-book nem suas ilustrações comerciais. Diagramas Mermaid são reinterpretações didáticas de conceitos e fluxos, com referência às páginas de origem. Quando fontes técnicas mais recentes alteram a compreensão de um ponto histórico ou operacional, o fato é marcado como atualização, sem atribuí-lo indevidamente aos PDFs.

## Publicar no GitHub

Crie um repositório vazio no GitHub e execute estes comandos na pasta extraída:

```bash
git init
git add README.md docs exemplos .gitignore
git commit -m "docs: estudo completo sobre IA, APIs e low-code"
git branch -M main
git remote add origin URL_DO_SEU_REPOSITORIO
git push -u origin main
```

Substitua `URL_DO_SEU_REPOSITORIO` pela URL HTTPS ou SSH do repositório criado. Não inclua os PDFs comerciais originais no repositório público sem verificar a permissão de redistribuição.
