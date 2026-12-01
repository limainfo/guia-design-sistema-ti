const obterLogger = (() => {
  let instancia;
  return () => instancia ??= { log: msg => console.log(msg) };
})();
const a = obterLogger();
const b = obterLogger();
console.log(a === b);
a.log("Aplicação iniciada");
