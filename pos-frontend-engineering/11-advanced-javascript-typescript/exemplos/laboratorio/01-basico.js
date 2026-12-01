const produto = { nome: "Mouse", preco: 50 };
const { nome, preco } = produto;
const oferta = { ...produto, preco: 40 };
console.log(nome, preco, oferta.preco);
console.log(0 ?? 10);
