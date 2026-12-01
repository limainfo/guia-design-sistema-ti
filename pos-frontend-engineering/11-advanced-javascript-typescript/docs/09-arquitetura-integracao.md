# 09 — Clean Code, SOLID, Express, Prisma, Zod e integração

**Origem:** Aula 3 — Ebook, pp. 22–31; Slides, pp. 22–37.  
**Objetivo:** separar responsabilidades e integrar frontend e backend mantendo contratos verificáveis.

## 0. Primeiro experimento — Da entrada à regra de negócio

**[APROFUNDAMENTO DIDÁTICO]** Sem servidor HTTP nem banco: a função de entrada chama a regra e devolve uma resposta. A separação permite testar a regra isoladamente.

Abra `node`, digite `.editor`, cole o bloco e pressione Ctrl+D. Ou execute `node exemplos/laboratorio/09-camadas.js` a partir da raiz do repositório.

```js
function validar(nome) { if (!nome.trim()) throw new Error("Nome obrigatório"); return nome.trim(); }
function cadastrar(nome) { return { nome: validar(nome) }; }
function rota(body) { return { status: 201, dados: cadastrar(body.nome) }; }
console.log(JSON.stringify(rota({ nome: " Mouse " })));
```

Resultado esperado:

```text
{"status":201,"dados":{"nome":"Mouse"}}
```

Para entender o ambiente e evitar conflitos de variáveis, consulte [Laboratório interativo](00-laboratorio-interativo.md). Os exemplos seguintes avançam para o ambiente próprio de cada tecnologia; não cole TS, TSX ou DOM diretamente no REPL do Node.

## 1. Aplicação do curso

A Aula 3 apresenta uma API em **Express + TypeScript**, persistência com **Prisma + SQLite** e validação com **Zod**. Em seguida, refatora uma implementação monolítica para camadas com rotas, serviço, repositório e contratos; o frontend React passa a consumir a API de produtos.

```mermaid
flowchart LR
    UI["React / Produtos"] --> HTTP["Fetch / cliente HTTP"]
    HTTP --> ROUTES["Express: rotas"]
    ROUTES --> VALID["Schema Zod"]
    VALID --> CTRL["Controller"]
    CTRL --> SERV["ProductService"]
    SERV --> PORT["ProductRepository (interface)"]
    PORT --> IMPL["PrismaProductRepository"]
    IMPL --> DB[("SQLite / banco")]
```

**Vantagem:** mudança de regra de negócio afeta preferencialmente o serviço; mudança de persistência afeta a implementação do repositório; mudanças de transporte não deveriam contaminar o domínio.

## 2. Organização sugerida

```text
api/
  src/
    server.ts                 # inicialização HTTP
    app.ts                    # configuração do Express
    routes/productRoutes.ts   # mapeamento de endpoints
    controllers/              # adaptação HTTP <-> aplicação
    services/ProductService.ts
    repositories/
      ProductRepository.ts    # contrato
      PrismaProductRepository.ts
    schemas/productSchemas.ts
    errors/                   # erros e mapeamento HTTP
  prisma/
    schema.prisma
    migrations/
```

A estrutura não é obrigatória; **defina responsabilidades antes de aumentar pastas e abstrações**. Para apps pequenas, uma camada intermediária sem benefício pode ser excesso arquitetural.

## 3. Contratos e inversão de dependência

```ts
export type Produto = { id: number; nome: string; preco: number };
export type CriarProduto = { nome: string; preco: number };

export interface ProdutoRepositorio {
  criar(dados: CriarProduto): Promise<Produto>;
  listar(): Promise<Produto[]>;
}

export class ProdutoServico {
  constructor(private readonly repositorio: ProdutoRepositorio) {}

  async cadastrar(dados: CriarProduto): Promise<Produto> {
    const nome = dados.nome.trim();
    if (!nome) throw new Error('Nome obrigatório');
    if (!Number.isFinite(dados.preco) || dados.preco <= 0)
      throw new Error('Preço inválido');
    return this.repositorio.criar({ nome, preco: dados.preco });
  }
}
```

O serviço depende do **contrato**, não de Prisma. Isso permite implementar versão em memória, CSV ou banco relacional sem reescrever a regra principal.

## 4. Validação runtime com Zod

```ts
import { z } from 'zod';

export const CriarProdutoSchema = z.object({
  nome: z.string().trim().min(2),
  preco: z.number().finite().positive()
});

export type CriarProdutoInput = z.infer<typeof CriarProdutoSchema>;

export function validarCriacao(entrada: unknown): CriarProdutoInput {
  const resultado = CriarProdutoSchema.safeParse(entrada);
  if (!resultado.success) throw new Error('Dados inválidos');
  return resultado.data;
}
```

**Validação estática** (TS) e **validação dinâmica** (Zod) resolvem problemas diferentes. O transporte HTTP, o armazenamento e serviços externos são fronteiras não confiáveis; nunca pressuponha que o cliente validou tudo.

## 5. Endpoint Express — estrutura conceitual

```ts
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import { CriarProdutoSchema } from './schemas/productSchemas.js';

const app = express();
app.use(express.json());

app.post('/produtos', async (req: Request, res: Response, next: NextFunction) => {
  const parsed = CriarProdutoSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ erro: 'Payload inválido', detalhes: parsed.error.issues });
    return;
  }
  try {
    // Injetar/use um serviço real; demonstração do limite HTTP:
    const produto = await produtoService.cadastrar(parsed.data);
    res.status(201).json(produto);
  } catch (erro) { next(erro); }
});
```

`produtoService` é dependência a ser configurada na composição da aplicação; **não é um arquivo executável isoladamente**. Em versões recentes do Express, o tratamento de rejeições assíncronas pode variar entre versões; políticas de erro devem ser explícitas e testadas.

## 6. Tratamento de erro como contrato

```ts
type ApiErro = { codigo: string; mensagem: string; detalhes?: unknown };

// Exemplos coerentes de status:
// 400 entrada malformada / validação
// 401 usuário não autenticado
// 403 acesso proibido
// 404 recurso inexistente
// 409 conflito de estado/concorrência
// 500 falha inesperada do servidor
```

Evite enviar stack traces e detalhes sensíveis ao cliente. Utilize logs estruturados e IDs de correlação para diagnóstico. **CORS não é mecanismo de autenticação ou autorização.**

## 7. Prisma e migrações

A Aula 3 demonstra `prisma/schema.prisma`, um banco SQLite local e migrações com `npx prisma migrate dev`. Migrações devem ser **versionadas no Git**, revisadas em PR e aplicadas com estratégia compatível com produção. O comando exato e o setup podem variar conforme a geração do Prisma: valide a documentação da versão do projeto.

**Não use `npm audit fix --force` automaticamente**: pode instalar alterações incompatíveis. Avalie o relatório, versões afetadas, risco, changelog e testes.

## 8. SOLID aplicado

**Trilha didática:** [Capítulo completo de SOLID: cinco princípios, traduções e laboratórios](13-solid.md).

| Princípio | Diretriz prática | Exemplo do domínio Produto |
|---|---|---|
| **S — SRP** | um motivo principal de mudança | controller adapta HTTP, serviço coordena regra, repo persiste |
| **O — OCP** | extensão por implementações | novo repositorio sem alterar serviço |
| **L — LSP** | substitutos cumprem contrato observável | CSV/Prisma não surpreendem consumidor quanto a métodos/erros |
| **I — ISP** | contratos específicos | não exigir `deletar()` de repositório somente leitura |
| **D — DIP** | módulos de alto nível dependem de abstrações | serviço injeta `ProdutoRepositorio` |

**Leitura crítica:** SOLID são heurísticas de desenho, não motivo para criar interfaces para cada função. O valor aparece na manutenção, nos testes e nos pontos de variação reais.

## 9. Clean Code e pontos de atenção

**Trilha didática:** [Capítulo completo de Clean Code: antes/depois e testes](12-clean-code.md).

- Use nomes que indiquem intenção (`buscarProdutoPorId`) e funções com efeitos previsíveis.
- Centralize regras que evoluem juntas; evite duplicidade de conhecimento e validação inconsistente.
- Reduza acoplamento a framework, ORM e transporte.
- Escreva testes de comportamento antes/depois de refatorações arriscadas.
- Mantenha logs úteis sem registrar senhas, tokens ou informações pessoais desnecessárias.
- Trate composição e imutabilidade como ferramentas, não dogmas.

## 10. Integração frontend ↔ backend

```mermaid
sequenceDiagram
    participant U as "Usuário"
    participant R as "React"
    participant F as "Fetch"
    participant A as "API Express"
    participant Z as "Zod"
    participant S as "Serviço"
    participant D as "Repositório"
    U->>R: Cadastrar produto
    R->>F: POST /produtos (JSON)
    F->>A: Requisição HTTP
    A->>Z: Validar entrada
    alt Dados válidos
        Z-->>A: DTO validado
        A->>S: cadastrar(dto)
        S->>D: criar(dto)
        D-->>S: Produto persistido
        S-->>A: Produto
        A-->>F: 201 + JSON
        F-->>R: atualizar lista e status
    else Entrada inválida
        Z-->>A: Issues de validação
        A-->>F: 400 + erro
        F-->>R: Apresentar orientação ao usuário
    end
```

### Checklist de integração

- [ ] Frontend e backend compartilham contrato coerente e versionado.
- [ ] Requisições possuem limites, timeouts e cancelamento quando aplicável.
- [ ] Validação ocorre no servidor e mensagens são úteis, sem vazar detalhes internos.
- [ ] Exceções são convertidas em respostas HTTP consistentes.
- [ ] O cliente distingue sem conexão, erro HTTP, inválido e vazio.
- [ ] Autenticação, autorização, CSRF/CORS e armazenamento sensível são revisados segundo o modelo de ameaça.
- [ ] Fluxos críticos têm testes de integração e logs de diagnóstico.

**Continuar:** [Tipos e padrões avançados](11-padroes-estado.md).
