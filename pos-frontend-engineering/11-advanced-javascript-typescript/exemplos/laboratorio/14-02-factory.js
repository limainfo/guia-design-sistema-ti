function criarCanal(tipo) {
  if (tipo === "console") return { enviar: msg => `Console: ${msg}` };
  if (tipo === "visual") return { enviar: msg => `Visual: ${msg}` };
  throw new Error("Canal inválido");
}
console.log(criarCanal("console").enviar("Olá"));
console.log(criarCanal("visual").enviar("Olá"));
