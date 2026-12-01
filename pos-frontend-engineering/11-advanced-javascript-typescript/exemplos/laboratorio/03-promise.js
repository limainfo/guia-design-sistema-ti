async function buscar() { return "Produto"; }
async function executar() {
  console.log("Início");
  const dado = await buscar();
  console.log(dado);
}
executar();
console.log("Fim síncrono");
