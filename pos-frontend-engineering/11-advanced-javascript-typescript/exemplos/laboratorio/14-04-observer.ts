type Ouvinte<T> = (valor: T) => void;
class Evento<T> {
  private ouvintes = new Set<Ouvinte<T>>();
  inscrever(fn: Ouvinte<T>): () => void { this.ouvintes.add(fn); return () => { this.ouvintes.delete(fn); }; }
  emitir(valor: T): void { for (const fn of this.ouvintes) fn(valor); }
}
const evento = new Evento<number>();
evento.inscrever(v => console.log("A:", v));
evento.emitir(1);
