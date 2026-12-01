function validar(nome) { if (!nome.trim()) throw new Error("Nome obrigatório"); return nome.trim(); }
function cadastrar(nome) { return { nome: validar(nome) }; }
function rota(body) { return { status: 201, dados: cadastrar(body.nome) }; }
console.log(JSON.stringify(rota({ nome: " Mouse " })));
