function adicionarAntes(itens, item) { itens.push(item); return itens; }
function adicionar(itens, item) { return [...itens, item]; }
const a = ["Teclado"];
const b = adicionar(a, "Mouse");
console.log(a.length, b.length, a === b);
console.log(adicionarAntes(a, "Mouse") === a);
