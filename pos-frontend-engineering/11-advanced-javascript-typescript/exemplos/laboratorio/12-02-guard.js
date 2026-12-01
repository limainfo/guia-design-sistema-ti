function validarAntes(nome) {
  if (typeof nome === "string") {
    if (nome.trim() !== "") return true;
  }
  return false;
}
function validarNome(nome) {
  if (typeof nome !== "string") return false;
  return nome.trim() !== "";
}
console.log(validarAntes("Ana"), validarNome("Ana"));
console.log(validarAntes(" "), validarNome(" "));
