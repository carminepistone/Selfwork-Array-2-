let numeri = [3, 5, 10, 2, 8]

let somma = numeri.reduce((acc, n) => acc + n);
console.log(somma);

let media = somma / numeri.length
console.log(media);

let valoriMinori = numeri.filter(n => n < media)
console.log(valoriMinori);


