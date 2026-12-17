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

function converterTemperatura(valor, de, para) {
  let celsius;
  if (de === "C") celsius = valor;
  else if (de === "F") celsius = ((valor - 32) * 5) / 9;
  else celsius = valor - 273.15;

  if (para === "C") return celsius;
  if (para === "F") return (celsius * 9) / 5 + 32;
  return celsius + 273.15;
}

function converterDistancia(valor, de, para) {
  const paraMetros = { m: 1, km: 1000, cm: 0.01, mi: 1609.344 };
  const emMetros = valor * paraMetros[de];
  return emMetros / paraMetros[para];
}

function converterBase(texto, deBase, paraBase) {
  const limpo = texto.trim().toUpperCase();
  const regex = {
    2: /^[01]+$/,
    10: /^[0-9]+$/,
    16: /^[0-9A-F]+$/
  };

  if (!regex[deBase].test(limpo)) {
    return null;
  }

  const decimal = parseInt(limpo, Number(deBase));
  return decimal.toString(Number(paraBase)).toUpperCase();
}

function atualizarHistorico(texto) {
  historico.unshift(texto);
  if (historico.length > 5) historico.pop();

  listaHistorico.innerHTML = historico
    .map((item) => `<li>${item}</li>`)
    .join("");
}

function executarConversao() {
  const bruto = inputValor.value.trim();
  const de = selectOrigem.value;
  const para = selectDestino.value;

  if (!bruto) {
    divResultado.textContent = "Por favor, digite um valor para converter.";
    return;
  }

  let textoFinal = "";

  if (abaAtual === "bases") {
    const convertido = converterBase(bruto, de, para);
    if (convertido === null) {
      divResultado.textContent = `Valor inválido para a base ${de}.`;
      return;
    }
    textoFinal = `${bruto.toUpperCase()} (base ${de}) = ${convertido} (base ${para})`;
  } else {
    const numero = Number(bruto.replace(",", "."));
    if (Number.isNaN(numero)) {
      divResultado.textContent = "Digite um número válido.";
      return;
    }

    const res =
      abaAtual === "temperatura"
        ? converterTemperatura(numero, de, para)
        : converterDistancia(numero, de, para);

    const formatado = Number(res.toFixed(4));
    textoFinal = `${numero} ${de} = ${formatado} ${para}`;
  }

  divResultado.innerHTML = `<strong>${textoFinal}</strong>`;
  atualizarHistorico(textoFinal);
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    abaAtual = tab.dataset.tab;
    carregarOpcoes(abaAtual);
    inputValor.value = "";
    divResultado.innerHTML = 'Digite um valor e clique em <strong>Converter</strong>.';
  });
});

btnInverter.addEventListener("click", () => {
  const temp = selectOrigem.value;
  selectOrigem.value = selectDestino.value;
  selectDestino.value = temp;
});

btnConverter.addEventListener("click", executarConversao);

inputValor.addEventListener("keydown", (e) => {
  if (e.key === "Enter") executarConversao();
});

btnLimpar.addEventListener("click", () => {
  historico.length = 0;
  listaHistorico.innerHTML = '<li class="empty">Nenhuma conversão realizada ainda.</li>';
});

carregarOpcoes(abaAtual);
