// Antes: listar, salvar e excluir eram exigidos de todos.
interface RepositorioCompleto { listar(): string[]; salvar(nome: string): void; excluir(id: number): void }
// Depois: o consumidor depende apenas da leitura.
interface Leitor { listar(): string[] }
interface Escritor { salvar(nome: string): void }
function renderizarLista(fonte: Leitor): string { return fonte.listar().join(", "); }
const leitura: Leitor = { listar: () => ["Teclado", "Mouse"] };
console.log(renderizarLista(leitura));
