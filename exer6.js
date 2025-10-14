
// 6. Reajuste de salário
let salario = 950;
let aumento = 0;

if (salario <= 280) {
    aumento = 0.20;
} else if (salario <= 700) {
    aumento = 0.15;
} else if (salario <= 1500) {
    aumento = 0.10;
} else {
    aumento = 0.05;
}

let valorAumento = salario * aumento;
let novoSalario = salario + valorAumento;

console.log("Salário antigo: R$ " + salario);
console.log("Percentual de aumento: " + (aumento * 100) + "%");
console.log("Valor do aumento: R$ " + valorAumento);
console.log("Novo salário: R$ " + novoSalario);
