type Todo = { userId: number; id: number; title: string; completed: boolean };

export {};

function exigirElemento<T extends Element>(seletor: string): T {
  const elemento = document.querySelector<T>(seletor);
  if (!elemento) throw new Error(`Elemento obrigatório não encontrado: ${seletor}`);
  return elemento;
}

const entrada = exigirElemento<HTMLInputElement>('#busca');
const lista = exigirElemento<HTMLUListElement>('#lista');
const statusEl = exigirElemento<HTMLParagraphElement>('#status');

let controlador: AbortController | undefined;
let debounce: ReturnType<typeof setTimeout> | undefined;
let requisicao = 0;

function validarTodos(dado: unknown): Todo[] {
  if (!Array.isArray(dado)) throw new Error('Resposta não é array');
  return dado.map((valor: unknown) => {
    if (typeof valor !== 'object' || valor === null ||
        !('id' in valor) || typeof valor.id !== 'number' ||
        !('title' in valor) || typeof valor.title !== 'string' ||
        !('completed' in valor) || typeof valor.completed !== 'boolean' ||
        !('userId' in valor) || typeof valor.userId !== 'number') {
      throw new Error('TODO inválido recebido da API');
    }
    return { id: valor.id, title: valor.title,
      completed: valor.completed, userId: valor.userId };
  });
}

async function buscar(termo: string): Promise<void> {
  controlador?.abort();
  controlador = new AbortController();
  const atual = ++requisicao;
  statusEl.textContent = 'Carregando...';
  try {
    const resposta = await fetch('https://jsonplaceholder.typicode.com/todos', {
      signal: controlador.signal
    });
    if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
    const todos = validarTodos(await resposta.json() as unknown);
    if (atual !== requisicao) return;
    const filtrados = todos.filter(t => t.title.toLocaleLowerCase('pt-BR')
      .includes(termo.toLocaleLowerCase('pt-BR')));
    lista.replaceChildren();
    for (const todo of filtrados.slice(0, 30)) {
      const li = document.createElement('li');
      li.textContent = `${todo.completed ? '✓' : '○'} ${todo.title}`;
      lista.append(li);
    }
    statusEl.textContent = `${filtrados.length} tarefa(s) encontrada(s)`;
  } catch (erro: unknown) {
    if (atual !== requisicao) return;
    if (erro instanceof Error && erro.name === 'AbortError') return;
    statusEl.textContent = erro instanceof Error ? erro.message : 'Erro inesperado';
  }
}

entrada.addEventListener('input', () => {
  if (debounce !== undefined) clearTimeout(debounce);
  const termo = entrada.value.trim();
  debounce = setTimeout(() => { void buscar(termo); }, 300);
});

void buscar('');
