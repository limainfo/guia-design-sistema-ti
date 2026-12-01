const assert = require("node:assert/strict");
const memoria = { buscar: id => id === 1 ? "Ana" : undefined };
const csvSimulado = { buscar: id => ({ 1: "Ana" })[id] };
const ruim = { buscar(id) { if (id !== 1) throw new Error("Ausente"); return "Ana"; } };
function testar(repo) {
  assert.equal(repo.buscar(1), "Ana");
  assert.equal(repo.buscar(99), undefined);
}
testar(memoria); testar(csvSimulado);
console.log("Dois substitutos válidos");
try { testar(ruim); } catch (e) { console.log("Contrato violado:", e.message); }
