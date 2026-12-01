function calc(x) { return x * 0.9; }
const TAXA_DESCONTO = 0.10;
function calcularPrecoComDesconto(preco) {
  return preco * (1 - TAXA_DESCONTO);
}
console.log(calc(100));
console.log(calcularPrecoComDesconto(100));
