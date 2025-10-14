
// 7. Data por extenso
let data = "22/04/1983";
let partes = data.split("/");

let dia = partes[0];
let mes = partes[1];
let ano = partes[2];

let nomesMeses = ["janeiro", "fevereiro", "março", "abril", "maio", "junho",
    "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

let mesNome = nomesMeses[Number(mes) - 1];
console.log(dia + " de " + mesNome + " de " + ano);
