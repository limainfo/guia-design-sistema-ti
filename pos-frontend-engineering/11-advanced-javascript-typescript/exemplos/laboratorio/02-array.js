const numeros = [1, 2, 3, 4];
console.log(numeros.map(n => n * 2));
console.log(numeros.filter(n => n > 2));
console.log(numeros.reduce((total, n) => total + n, 0));
