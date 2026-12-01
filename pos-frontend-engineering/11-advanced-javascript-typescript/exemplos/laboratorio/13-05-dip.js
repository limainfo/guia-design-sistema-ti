class Servico {
  constructor(repo) { this.repo = repo; }
  cadastrar(nome) {
    if (!nome.trim()) throw new Error("Nome obrigatório");
    return this.repo.salvar(nome.trim());
  }
}
const memoria = { salvar: nome => `Memória: ${nome}` };
const mock = { salvar: nome => `Mock: ${nome}` };
console.log(new Servico(memoria).cadastrar("Ana"));
console.log(new Servico(mock).cadastrar("Ana"));
