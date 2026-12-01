function reducer(estado, acao) {
  if (acao.tipo === "incrementar") return { count: estado.count + 1 };
  return estado;
}
const antes = { count: 0 };
const depois = reducer(antes, { tipo: "incrementar" });
console.log(antes.count, depois.count, antes === depois);
