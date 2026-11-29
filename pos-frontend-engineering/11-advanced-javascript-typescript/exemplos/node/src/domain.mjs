export class Repository {
  #items = new Map();

  add(item) {
    if (typeof item !== 'object' || item === null || !Number.isInteger(item.id)) {
      throw new TypeError('Item precisa ter id inteiro');
    }
    if (this.#items.has(item.id)) throw new Error(`ID duplicado: ${item.id}`);
    this.#items.set(item.id, { ...item });
  }

  getById(id) {
    const value = this.#items.get(id);
    return value ? { ...value } : undefined;
  }

  getAll() {
    return [...this.#items.values()].map(item => ({ ...item }));
  }

  remove(id) {
    return this.#items.delete(id);
  }
}

export function somar(...numeros) {
  return numeros.reduce((soma, numero) => soma + numero, 0);
}

export async function processarEmParalelo(operacoes) {
  return Promise.all(operacoes.map(fn => fn()));
}
