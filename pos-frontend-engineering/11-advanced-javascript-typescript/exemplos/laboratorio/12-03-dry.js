function frete(total) { return total >= 200 ? 0 : 20; }
function totalCarrinho(total) { return total + frete(total); }
function resumo(total) { return `Frete: ${frete(total)}`; }
console.log(totalCarrinho(100));
console.log(resumo(200));
