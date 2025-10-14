
// 1. Altura e sexo de 15 pessoas
let alturas = [1.80, 1.60, 1.75, 1.90, 1.50, 1.67, 1.72, 1.58, 1.82, 1.77, 1.55, 1.63, 1.70, 1.68, 1.85];
let sexos = ['M', 'F', 'M', 'M', 'F', 'F', 'M', 'F', 'M', 'M', 'F', 'F', 'M', 'F', 'M'];

let maior = alturas[0];
let menor = alturas[0];
let somaMulheres = 0;
let contMulheres = 0;
let contHomens = 0;

for (let i = 0; i < alturas.length; i++) {
    if (alturas[i] > maior) maior = alturas[i];
    if (alturas[i] < menor) menor = alturas[i];

    if (sexos[i] === 'F') {
        somaMulheres += alturas[i];
        contMulheres++;
    } else if (sexos[i] === 'M') {
        contHomens++;
    }
}

let mediaMulheres = somaMulheres / contMulheres;

console.log("Maior altura: " + maior);
console.log("Menor altura: " + menor);
console.log("Média altura das mulheres: " + mediaMulheres.toFixed(2));
console.log("Número de homens: " + contHomens);
