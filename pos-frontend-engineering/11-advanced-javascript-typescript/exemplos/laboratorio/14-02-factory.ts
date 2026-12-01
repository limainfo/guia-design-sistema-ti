interface Canal { enviar(msg: string): string }
function criarCanal(tipo: "console" | "visual"): Canal {
  return tipo === "console" ? { enviar: msg => `Console: ${msg}` } : { enviar: msg => `Visual: ${msg}` };
}
console.log(criarCanal("visual").enviar("Olá"));
