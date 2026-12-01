const anterior = { nome: "Ana", ativo: false };
const novo = { ...anterior, ativo: true };
console.log(anterior.ativo, novo.ativo, anterior === novo);
