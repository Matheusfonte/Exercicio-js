
// 3. Soma dos números pares e primos
let numeros = [2, 3, 4, 5, 6, 7, 9, 11, 12, 13];
let somaPares = 0;
let somaPrimos = 0;

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] % 2 === 0) somaPares += numeros[i];

    let divisores = 0;
    for (let j = 1; j <= numeros[i]; j++) {
        if (numeros[i] % j === 0) divisores++;
    }
    if (divisores === 2) somaPrimos += numeros[i];
}

console.log("Soma dos pares: " + somaPares);
console.log("Soma dos primos: " + somaPrimos);
