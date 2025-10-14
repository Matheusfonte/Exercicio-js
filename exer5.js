
// 5. Idade, peso e sexo de 10 pessoas
let idades = [20, 22, 25, 30, 18, 28, 35, 40, 23, 26];
let pesos = [60, 70, 80, 90, 55, 68, 85, 95, 62, 74];
let sexos = ['M', 'F', 'M', 'M', 'F', 'F', 'M', 'M', 'F', 'F'];

let totalHomens = 0;
let totalMulheres = 0;
let somaIdadeHomens = 0;
let somaPesoMulheres = 0;

for (let i = 0; i < idades.length; i++) {
    if (sexos[i] === 'M') {
        totalHomens++;
        somaIdadeHomens += idades[i];
    } else {
        totalMulheres++;
        somaPesoMulheres += pesos[i];
    }
}

let mediaIdadeHomens = somaIdadeHomens / totalHomens;
let mediaPesoMulheres = somaPesoMulheres / totalMulheres;

console.log("Total de homens:", totalHomens);
console.log("Total de mulheres:", totalMulheres);
console.log("Média idade dos homens:", mediaIdadeHomens.toFixed(1));
console.log("Média peso das mulheres:", mediaPesoMulheres.toFixed(1));
