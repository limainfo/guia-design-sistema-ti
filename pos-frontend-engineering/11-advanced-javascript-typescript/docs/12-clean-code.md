# 12 — Clean Code: escrever código que outra pessoa consegue manter

**Origem:** Aula 3, Ebook pp. 25–28. **[APROFUNDAMENTO DIDÁTICO]** Exemplos próprios, independentes do projeto Express.

Clean Code (código limpo) não é uma biblioteca, arquitetura ou regra de formatação. É um conjunto de práticas para tornar a intenção do código legível, reduzir o risco de alteração e permitir testes. Código curto não é automaticamente código limpo. Um programa que funciona mas exige investigação para qualquer alteração tem um custo de manutenção alto.

## 1. Nomes significativos e números mágicos

Antes, `x`, `p` e `0.9` obrigam o leitor a deduzir a regra. Depois, nomes revelam a intenção. Um nome de função deve indicar o que ela faz; booleanos como `isActive` ou `ativo` deixam condições legíveis.

### Antes e depois: cálculo de desconto

As duas funções retornam o mesmo valor; a segunda explicita a política comercial.

**JavaScript — cole o bloco no REPL (`.editor`) ou execute `node exemplos/laboratorio/12-01-nomes.js`.**

```js
function calc(x) { return x * 0.9; }
const TAXA_DESCONTO = 0.10;
function calcularPrecoComDesconto(preco) {
  return preco * (1 - TAXA_DESCONTO);
}
console.log(calc(100));
console.log(calcularPrecoComDesconto(100));
```

Resultado esperado:

```text
90
90
```

## 2. Funções pequenas, coesas e guard clauses

Uma função coesa reúne operações que pertencem ao mesmo objetivo. Uma guard clause é um retorno ou erro antecipado que elimina níveis de `if`. Não existe limite universal de linhas; divida quando houver responsabilidades distintas, não apenas para encurtar.

### Antes e depois: validação de formulário

As duas versões aceitam apenas nomes não vazios. A segunda elimina aninhamento e deixa explícito o caminho inválido.

**JavaScript — cole o bloco no REPL (`.editor`) ou execute `node exemplos/laboratorio/12-02-guard.js`.**

```js
function validarAntes(nome) {
  if (typeof nome === "string") {
    if (nome.trim() !== "") return true;
  }
  return false;
}
function validarNome(nome) {
  if (typeof nome !== "string") return false;
  return nome.trim() !== "";
}
console.log(validarAntes("Ana"), validarNome("Ana"));
console.log(validarAntes(" "), validarNome(" "));
```

Resultado esperado:

```text
true true
false false
```

## 3. DRY, KISS e YAGNI

DRY (Don't Repeat Yourself — não repita conhecimento) significa manter uma regra de negócio em um único lugar. KISS (Keep It Simple — mantenha simples) e YAGNI (You Aren't Gonna Need It — não implemente antes de precisar) são complementos didáticos: não antecipe abstrações sem demanda real. Duplicação de duas linhas semelhantes não significa necessariamente duplicação de uma regra.

### Regra de frete centralizada

Se o limite de frete grátis mudar, apenas uma função precisa ser atualizada.

**JavaScript — cole o bloco no REPL (`.editor`) ou execute `node exemplos/laboratorio/12-03-dry.js`.**

```js
function frete(total) { return total >= 200 ? 0 : 20; }
function totalCarrinho(total) { return total + frete(total); }
function resumo(total) { return `Frete: ${frete(total)}`; }
console.log(totalCarrinho(100));
console.log(resumo(200));
```

Resultado esperado:

```text
120
Frete: 0
```

## 4. Efeitos colaterais e funções puras

Uma função pura retorna o mesmo resultado para os mesmos argumentos e não altera dados externos. Efeitos colaterais (HTTP, persistência, logs, DOM) são necessários, mas devem ser identificáveis e isolados. Imutabilidade é especialmente útil no React, que usa identidades de referência para determinadas comparações.

### Antes e depois: atualizar carrinho

Na versão mutável, o chamador perde o estado anterior. Na versão pura, pode comparar estados.

**JavaScript — cole o bloco no REPL (`.editor`) ou execute `node exemplos/laboratorio/12-04-pureza.js`.**

```js
function adicionarAntes(itens, item) { itens.push(item); return itens; }
function adicionar(itens, item) { return [...itens, item]; }
const a = ["Teclado"];
const b = adicionar(a, "Mouse");
console.log(a.length, b.length, a === b);
console.log(adicionarAntes(a, "Mouse") === a);
```

Resultado esperado:

```text
1 2 false
true
```

## 5. Erros, comentários e testes

Comentários devem explicar o porquê de uma decisão não óbvia, não narrar a sintaxe. Evite capturar e ignorar exceções. Testes devem verificar comportamento observável, não a organização interna de uma função. Refatoração muda a estrutura preservando comportamento; alterar regra de negócio é outra atividade.

### Teste de uma regra sem framework

`node:assert/strict` já vem no Node. Se a expectativa falhar, uma exceção será exibida.

**JavaScript — cole o bloco no REPL (`.editor`) ou execute `node exemplos/laboratorio/12-05-teste.js`.**

```js
const assert = require("node:assert/strict");
function calcularTotal(preco, quantidade) {
  if (quantidade < 1) throw new Error("Quantidade inválida");
  return preco * quantidade;
}
assert.equal(calcularTotal(20, 3), 60);
assert.throws(() => calcularTotal(20, 0), /Quantidade inválida/);
console.log("2 verificações passaram");
```

Resultado esperado:

```text
2 verificações passaram
```

```mermaid
flowchart TD
    A[Código funcionando] --> B[Testes de comportamento]
    B --> C[Melhorar nomes e separar responsabilidades]
    C --> D[Executar testes novamente]
    D --> E{Comportamento preservado?}
    E -->|Sim| F[Refatoração concluída]
    E -->|Não| C
```

## 6. Aplicação profissional

Em uma tela de produtos, deixe cálculos e validação em funções testáveis; deixe o componente cuidar da interação e apresentação; encapsule HTTP no cliente de API. Evite tanto um componente de centenas de linhas com todas as responsabilidades quanto dezenas de funções que apenas repassam argumentos.

**Exercício:** extraia a regra de frete do exemplo DRY para uma função que recebe o limite e a tarifa. Verifique 199, 200 e 201. Gabarito: com limite 200 e tarifa 20, as saídas são 20, 0 e 0.

**Próximo:** [SOLID](13-solid.md).
