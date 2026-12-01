class RequisicaoBuilder {
  dados = { metodo: "GET" };
  url(valor) { this.dados.url = valor; return this; }
  metodo(valor) { this.dados.metodo = valor; return this; }
  build() {
    if (!this.dados.url) throw new Error("URL obrigatória");
    return { ...this.dados };
  }
}
const req = new RequisicaoBuilder().url("/produtos").metodo("POST").build();
console.log(req.metodo, req.url);
