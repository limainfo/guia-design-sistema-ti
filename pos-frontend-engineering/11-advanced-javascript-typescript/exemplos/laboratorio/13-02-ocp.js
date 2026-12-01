function totalAntes(preco, tipo) {
  if (tipo === "vip") return preco * 0.9;
  return preco;
}
function total(preco, estrategia) { return estrategia(preco); }
const vip = preco => preco * 0.9;
const promocao = preco => preco * 0.8;
console.log(totalAntes(100, "vip"));
console.log(total(100, vip));
console.log(total(100, promocao));
