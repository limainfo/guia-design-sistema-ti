type Desconto = (preco: number) => number;
function total(preco: number, estrategia: Desconto): number { return estrategia(preco); }
const vip: Desconto = preco => preco * 0.9;
console.log(total(100, vip));
