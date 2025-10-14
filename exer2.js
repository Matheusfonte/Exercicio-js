
// 2. Idade e opinião de 15 espectadores
let idades = [20, 25, 30, 22, 28, 18, 35, 40, 21, 19, 27, 33, 26, 24, 29];
let opinioes = [3, 2, 1, 3, 2, 2, 1, 3, 2, 1, 2, 3, 1, 2, 3]; // 3=ótimo, 2=bom, 1=regular

let somaOtimo = 0;
let contOtimo = 0;
let contRegular = 0;
let contBom = 0;

for (let i = 0; i < opinioes.length; i++) {
    if (opinioes[i] === 3) {
        somaOtimo += idades[i];
        contOtimo++;
    } else if (opinioes[i] === 1) {
        contRegular++;
    } else if (opinioes[i] === 2) {
        contBom++;
    }
}

let mediaOtimo = somaOtimo / contOtimo;
let porcentagemBom = (contBom / opinioes.length) * 100;

console.log("Média idade (ótimo): " + mediaOtimo.toFixed(1));
console.log("Qtd regular: " + contRegular);
console.log("Porcentagem bom: " + porcentagemBom.toFixed(1) + "%");
