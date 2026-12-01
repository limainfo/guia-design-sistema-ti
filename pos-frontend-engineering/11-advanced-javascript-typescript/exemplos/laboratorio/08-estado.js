function render(estado) { return `Contador: ${estado.count}`; }
const antes = { count: 0 };
const depois = { ...antes, count: antes.count + 1 };
console.log(render(antes));
console.log(render(depois));
