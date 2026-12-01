class Conta {
  #saldo = 0;
  depositar(valor) { this.#saldo += valor; }
  get saldo() { return this.#saldo; }
}
const a = new Conta();
const b = new Conta();
a.depositar(50);
console.log(a.saldo, b.saldo);
