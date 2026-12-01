interface Repositorio { salvar(nome: string): string }
class Servico {
  constructor(private readonly repo: Repositorio) {}
  cadastrar(nome: string): string {
    if (!nome.trim()) throw new Error("Nome obrigatório");
    return this.repo.salvar(nome.trim());
  }
}
const mock: Repositorio = { salvar: nome => `Mock: ${nome}` };
console.log(new Servico(mock).cadastrar("Ana"));
