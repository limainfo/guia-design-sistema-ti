# 06 — Testes unitários, mocks, spies e integração

**Origem:** Aula 2 — Ebook, pp. 28–30; Slides, pp. 35–39. Complemento: Aula 3 — Slides, pp. 36–37.  
**Objetivo:** impedir regressões e testar contratos sem tornar a suíte frágil.

## 0. Primeiro experimento — Teste de comportamento

**[APROFUNDAMENTO DIDÁTICO]** Arrange: preparar os dados. Act: executar a função. Assert: conferir resultado. Não é preciso instalar Jest para este primeiro teste.

Abra `node`, digite `.editor`, cole o bloco e pressione Ctrl+D. Ou execute `node exemplos/laboratorio/06-assert.js` a partir da raiz do repositório.

```js
const assert = require("node:assert/strict");
const dobro = n => n * 2;
const entrada = 4;
const resultado = dobro(entrada);
assert.equal(resultado, 8);
console.log("Teste passou");
```

Resultado esperado:

```text
Teste passou
```

Para entender o ambiente e evitar conflitos de variáveis, consulte [Laboratório interativo](00-laboratorio-interativo.md). Os exemplos seguintes avançam para o ambiente próprio de cada tecnologia; não cole TS, TSX ou DOM diretamente no REPL do Node.

## 1. Pirâmide de testes

```mermaid
flowchart TB
    E2E["E2E: fluxos principais e reais"]
    INT["Integração: fronteiras entre módulos"]
    UNIT["Unidade: regras e funções isoladas"]
    UNIT --> INT --> E2E
```

O diagrama ilustra **camadas**, não quantidades obrigatórias. Testes unitários são rápidos e verificam lógica; testes de integração verificam a comunicação entre partes; E2E observam jornadas reais. Prefira uma distribuição coerente com o risco do produto.

## 2. Runner nativo do Node.js

**`math.mjs`**
```js
export function somar(a, b) { return a + b; }
export function dividir(a, b) {
  if (b === 0) throw new RangeError('Divisão por zero');
  return a / b;
}
```

**`math.test.mjs`**
```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { somar, dividir } from './math.mjs';

test('soma dois números', () => {
  assert.equal(somar(2, 3), 5);
});

test('rejeita divisor zero', () => {
  assert.throws(() => dividir(10, 0), /Divisão por zero/);
});
```

```bash
node --test
node --test --experimental-test-coverage
```

O `node:test` foi apresentado com Node 22, mas continua válido em linhas de Node suportadas. APIs e flags de cobertura evoluem: verifique a documentação do Node da versão utilizada.

## 3. Teste assíncrono

```js
import test from 'node:test';
import assert from 'node:assert/strict';

test('aguarda Promise', async () => {
  const resultado = await Promise.resolve({ ok: true });
  assert.deepEqual(resultado, { ok: true });
});
```

Se esquecer `await`/`return` em uma asserção assíncrona, o teste pode terminar antes de verificar o resultado.

## 4. Mocks, spies e snapshots

- **Mock:** substitui uma dependência real por comportamento controlado.
- **Spy:** registra como uma função foi chamada, útil para interações observáveis.
- **Stub:** fornece respostas previamente definidas.
- **Snapshot:** compara uma representação atual com uma referência versionada; é útil, mas snapshots enormes podem mascarar regressões se aprovados sem revisão.

```ts
interface ConsultaProdutos {
  buscarPorId(id: number): Promise<{ id: number; nome: string } | null>;
}

class ProdutoService {
  constructor(private readonly consulta: ConsultaProdutos) {}
  async nomeProduto(id: number): Promise<string> {
    const produto = await this.consulta.buscarPorId(id);
    return produto?.nome ?? 'Não encontrado';
  }
}

const fake: ConsultaProdutos = {
  buscarPorId: async id => id === 1 ? { id, nome: 'Livro' } : null
};
// No teste: new ProdutoService(fake).nomeProduto(1) === 'Livro'
```

Injetar dependências por interfaces torna o teste independente de banco, rede e relógio.

## 5. Testando Fetch sem rede

```ts
interface HttpClient {
  get(url: string): Promise<{ ok: boolean; status: number; json(): Promise<unknown> }>;
}

async function carregarNomes(http: HttpClient): Promise<string[]> {
  const resposta = await http.get('/users');
  if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
  const dados = await resposta.json();
  if (!Array.isArray(dados) || !dados.every(x => typeof x === 'string')) {
    throw new Error('Payload inválido');
  }
  return dados;
}

const httpFake: HttpClient = {
  get: async () => ({ ok: true, status: 200, json: async () => ['Ana', 'Bia'] })
};
```

Aqui, a unidade testa o **comportamento do consumidor**, não a infraestrutura de Fetch. Testes separados verificam a integração HTTP real ou seu contrato simulado.

## 6. Jest no curso e ferramentas equivalentes

O curso demonstra Jest, `jest.fn()`, mocks e snapshots. Em projetos Vite, ferramentas como Vitest podem integrar-se ao ecossistema com mais naturalidade; avalie compatibilidade e política do projeto antes de migrar.

**Exemplo conceitual com Jest**
```ts
const consultar = jest.fn().mockResolvedValue({ id: 1 });
await consultar();
expect(consultar).toHaveBeenCalledTimes(1);
```

Use o framework configurado no projeto e mantenha utilitários de teste consistentes. Não assuma que uma API de mocking do Jest esteja disponível automaticamente no runner nativo do Node.

## 7. Testes de frontend e integração com backend

Cenário típico da Aula 3:

```mermaid
sequenceDiagram
    participant T as "Teste"
    participant UI as "Componente React"
    participant HTTP as "Cliente HTTP"
    participant Fake as "API simulada"
    T->>UI: Renderizar tela de produtos
    UI->>HTTP: GET /produtos
    HTTP->>Fake: Requisição
    Fake-->>HTTP: JSON de produtos
    HTTP-->>UI: Resposta validada
    UI-->>T: Lista renderizada
    T->>T: Assert de conteúdo e estado
```

O teste deve incluir os estados `loading`, `success`, `empty` e `error`; um teste E2E deve cobrir uma jornada crítica no browser, incluindo acessibilidade básica.

## 8. Checklist de testes sustentáveis

- [ ] Nome do teste comunica comportamento esperado.
- [ ] Teste não depende de ordem de execução entre casos.
- [ ] Tempo e rede são controlados por abstrações ou mocks.
- [ ] Testes cobrem erro e vazio, não apenas sucesso.
- [ ] Mocks não reproduzem internamente a mesma lógica do código testado.
- [ ] Integração verifica contrato de ponta a ponta quando necessário.
- [ ] Snapshot é revisado semanticamente, não atualizado automaticamente.
- [ ] Pipeline inclui lint, typecheck e testes.

**Continuar:** [Arquitetura e integração](09-arquitetura-integracao.md).
