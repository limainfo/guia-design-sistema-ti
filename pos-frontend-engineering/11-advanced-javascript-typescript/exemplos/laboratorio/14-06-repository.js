class Repository {
  #itens = new Map();
  add(item) { this.#itens.set(item.id, item); }
  getById(id) { return this.#itens.get(id); }
  getAll() { return [...this.#itens.values()]; }
}
const repo = new Repository();
repo.add({ id: 1, nome: "Ana" });
console.log(repo.getById(1).nome);
console.log(repo.getById(2));
console.log(repo.getAll().length);
