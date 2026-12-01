const assert = require("node:assert/strict");
const dobro = n => n * 2;
const entrada = 4;
const resultado = dobro(entrada);
assert.equal(resultado, 8);
console.log("Teste passou");
