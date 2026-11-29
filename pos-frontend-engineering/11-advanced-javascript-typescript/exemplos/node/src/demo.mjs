import { Repository, somar } from './domain.mjs';

const usuarios = new Repository();
usuarios.add({ id: 1, nome: 'Ana' });
usuarios.add({ id: 2, nome: 'Bruno' });
console.log('Usuários:', usuarios.getAll());
console.log('Soma:', somar(1, 2, 3));

console.log('inicio');
setTimeout(() => console.log('timer'), 0);
Promise.resolve().then(() => console.log('microtask'));
console.log('fim');
