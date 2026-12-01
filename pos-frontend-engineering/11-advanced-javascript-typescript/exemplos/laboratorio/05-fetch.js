const resposta = new Response(JSON.stringify({ nome: "Mouse" }), { status: 200 });
const falha = new Response(null, { status: 404 });
console.log(resposta.ok, falha.ok);
resposta.json().then(dados => console.log(dados.nome));
