type Estrategia = (valor: number) => number;
class Carrinho {
  constructor(public estrategia: Estrategia) {}
  total(valor: number): number { return this.estrategia(valor); }
}
const c = new Carrinho(v => v);
console.log(c.total(100));
c.estrategia = v => v * 0.9;
console.log(c.total(100));
