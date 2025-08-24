import CountDown from "./countdown.js";

const tempoParaONatal = new CountDown("24 December 2025 23:59:59 GMT-0300");
const tempoParaOAnoNovo = new CountDown("31 December 2025 23:59:59 GMT-0300");

setInterval(() => {
  console.log(tempoParaOAnoNovo.total);
}, 1000);
