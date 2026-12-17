const opcoes = {
  temperatura: [
    { valor: "C", label: "Celsius (°C)" },
    { valor: "F", label: "Fahrenheit (°F)" },
    { valor: "K", label: "Kelvin (K)" }
  ],
  distancia: [
    { valor: "m", label: "Metros (m)" },
    { valor: "km", label: "Quilômetros (km)" },
    { valor: "cm", label: "Centímetros (cm)" },
    { valor: "mi", label: "Milhas (mi)" }
  ],
  bases: [
    { valor: "10", label: "Decimal (base 10)" },
    { valor: "2", label: "Binário (base 2)" },
    { valor: "16", label: "Hexadecimal (base 16)" }
  ]
};

let abaAtual = "temperatura";
const historico = [];

const tabs = document.querySelectorAll(".tab");
const inputValor = document.getElementById("valor");
const selectOrigem = document.getElementById("origem");
const selectDestino = document.getElementById("destino");
const btnInverter = document.getElementById("inverter");
const btnConverter = document.getElementById("converter");
const btnLimpar = document.getElementById("limpar-historico");
const divResultado = document.getElementById("resultado");
const listaHistorico = document.getElementById("lista-historico");

function carregarOpcoes(aba) {
  const itens = opcoes[aba];
  selectOrigem.innerHTML = itens
    .map((i) => `<option value="${i.valor}">${i.label}</option>`)
    .join("");
  selectDestino.innerHTML = itens
    .map((i) => `<option value="${i.valor}">${i.label}</option>`)
    .join("");
  if (itens.length > 1) selectDestino.selectedIndex = 1;
}

carregarOpcoes(abaAtual);
