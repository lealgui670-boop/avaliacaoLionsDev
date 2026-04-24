let vetorInicial = [2, 4, 6, 8, 10];
let vetorPares = ["cinco sao numeros pares"];

for (let i = 0; i < vetorInicial.length; i++) {
    if (vetorInicial[i] % 2 !== 0) {
        vetorPares.push(vetorInicial[i]);
    }
}

console.log(vetorPares);
