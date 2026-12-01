const leitura = { listar: () => ["Teclado", "Mouse"] };
function renderizarLista(fonte) { return fonte.listar().join(", "); }
console.log(renderizarLista(leitura));
