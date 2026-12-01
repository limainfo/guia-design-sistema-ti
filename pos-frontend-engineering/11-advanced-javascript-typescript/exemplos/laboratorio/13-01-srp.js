const banco = [];
function cadastrarAntes(nome) {
  if (!nome.trim()) throw new Error("Nome obrigatório");
  banco.push(nome.trim());
  return `Cadastrado: ${nome.trim()}`;
}
function validar(nome) {
  if (!nome.trim()) throw new Error("Nome obrigatório");
  return nome.trim();
}
function salvar(nome) { banco.push(nome); }
function mensagem(nome) { return `Cadastrado: ${nome}`; }
function cadastrar(nome) {
  const valido = validar(nome);
  salvar(valido);
  return mensagem(valido);
}
console.log(cadastrarAntes("Ana"));
console.log(cadastrar("Bia"));
console.log(banco.join(", "));
