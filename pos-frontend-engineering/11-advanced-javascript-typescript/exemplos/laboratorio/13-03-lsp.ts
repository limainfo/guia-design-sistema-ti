interface Repositorio { buscar(id: number): string | undefined }
const memoria: Repositorio = { buscar: id => id === 1 ? "Ana" : undefined };
function exibir(repo: Repositorio, id: number): string { return repo.buscar(id) ?? "Não encontrado"; }
console.log(exibir(memoria, 99));
