const assert = require("node:assert/strict");
function calcularTotal(preco, quantidade) {
  if (quantidade < 1) throw new Error("Quantidade inválida");
  return preco * quantidade;
}
assert.equal(calcularTotal(20, 3), 60);
assert.throws(() => calcularTotal(20, 0), /Quantidade inválida/);
console.log("2 verificações passaram");
