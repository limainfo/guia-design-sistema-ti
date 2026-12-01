const ouvintes = new Set();
function inscrever(fn) { ouvintes.add(fn); return () => ouvintes.delete(fn); }
function emitir(valor) { for (const fn of ouvintes) fn(valor); }
inscrever(v => console.log("A:", v));
const cancelarB = inscrever(v => console.log("B:", v));
emitir(1);
cancelarB();
emitir(2);
