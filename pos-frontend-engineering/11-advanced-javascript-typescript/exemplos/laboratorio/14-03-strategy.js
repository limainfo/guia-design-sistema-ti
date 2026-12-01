class Carrinho {
  constructor(estrategia) { this.estrategia = estrategia; }
  total(valor) { return this.estrategia(valor); }
}
const carrinho = new Carrinho(valor => valor);
console.log(carrinho.total(100));
carrinho.estrategia = valor => valor * 0.9;
console.log(carrinho.total(100));
