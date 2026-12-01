type Config = { url: string; metodo: "GET" | "POST" };
class RequisicaoBuilder {
  private dados: Partial<Config> = { metodo: "GET" };
  url(valor: string): this { this.dados.url = valor; return this; }
  metodo(valor: Config["metodo"]): this { this.dados.metodo = valor; return this; }
  build(): Config {
    if (!this.dados.url) throw new Error("URL obrigatória");
    return { url: this.dados.url, metodo: this.dados.metodo ?? "GET" };
  }
}
const req = new RequisicaoBuilder().url("/produtos").metodo("POST").build();
console.log(req.metodo, req.url);
