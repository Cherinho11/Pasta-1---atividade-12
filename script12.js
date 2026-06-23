let distânciaPercorrida // entrada - input
let tempoGasto // entrada - input
let velocidadeMédia // saída - output

distânciaPercorrida = prompt("Informe a distância percorrida em km:");
tempoGasto = prompt("Informe o tempo gasto em horas");

distânciaPercorrida = parseFloat(distânciaPercorrida);
tempoGasto = parseFloat(tempoGasto);

velocidadeMédia = parseFloat(distânciaPercorrida) / parseFloat(tempoGasto);

alert("A velocidade média do areonave é de " + velocidadeMédia + " km/h.");