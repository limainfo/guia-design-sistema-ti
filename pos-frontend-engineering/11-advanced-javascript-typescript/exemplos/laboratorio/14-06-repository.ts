class Repository<T extends { id: number }> {
  #itens = new Map<number, T>();
  add(item: T): void { this.#itens.set(item.id, item); }
  getById(id: number): T | undefined { return this.#itens.get(id); }
  getAll(): T[] { return [...this.#itens.values()]; }
}
const repo = new Repository<{ id: number; nome: string }>();
repo.add({ id: 1, nome: "Ana" });
console.log(repo.getById(1)?.nome);
