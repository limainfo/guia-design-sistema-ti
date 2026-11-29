import test from 'node:test';
import assert from 'node:assert/strict';
import { Repository, somar, processarEmParalelo } from '../src/domain.mjs';

test('somar utiliza reduce com valor inicial', () => {
  assert.equal(somar(1, 2, 3), 6);
  assert.equal(somar(), 0);
});

test('Repository persiste e encontra um item', () => {
  const repo = new Repository();
  repo.add({ id: 1, nome: 'Ana' });
  assert.deepEqual(repo.getById(1), { id: 1, nome: 'Ana' });
  assert.equal(repo.getById(999), undefined);
});

test('Repository protege contra ID duplicado', () => {
  const repo = new Repository();
  repo.add({ id: 1, nome: 'Ana' });
  assert.throws(() => repo.add({ id: 1, nome: 'Outra' }), /duplicado/);
});

test('Repository remove item', () => {
  const repo = new Repository();
  repo.add({ id: 1, nome: 'Ana' });
  assert.equal(repo.remove(1), true);
  assert.equal(repo.remove(1), false);
});

test('Repository retorna cópia rasa de leitura', () => {
  const repo = new Repository();
  repo.add({ id: 1, nome: 'Ana' });
  const copia = repo.getById(1);
  copia.nome = 'Editada';
  assert.equal(repo.getById(1).nome, 'Ana');
});

test('Promise.all preserva ordem dos resultados', async () => {
  const resultados = await processarEmParalelo([
    async () => 'A',
    async () => 'B'
  ]);
  assert.deepEqual(resultados, ['A', 'B']);
});
