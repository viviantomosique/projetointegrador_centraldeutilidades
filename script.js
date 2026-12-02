const CEM = 100;
const despesas = [];

function formatarMoeda(valor) {
  return "R$ " + valor.toFixed(2);
}

function calcularPrecoFinal(precoOriginal, percentualDesconto) {
  const desconto = (precoOriginal * percentualDesconto) / CEM;
  return precoOriginal - desconto;
}

function calcularDescontoNaPagina() {
  const precoOriginal = Number(document.getElementById("preco-original").value);
  const percentualDesconto = Number(document.getElementById("percentual-desconto").value);
  const resultado = document.getElementById("resultado-desconto");

  if (!(precoOriginal > 0) || !(percentualDesconto >= 0 && percentualDesconto <= 100)) {
    resultado.textContent = "Informe um preço maior que zero e desconto entre 0 e 100.";
    return;
  }

  const precoFinal = calcularPrecoFinal(precoOriginal, percentualDesconto);
  const valorEconomizado = precoOriginal - precoFinal;

  resultado.textContent =
    "Preço original: " + formatarMoeda(precoOriginal) +
    " | Desconto (" + percentualDesconto + "%): " + formatarMoeda(valorEconomizado) +
    " | Preço final: " + formatarMoeda(precoFinal);
}

function calcularParcela(valorTotal, quantidadeParcelas) {
  return valorTotal / quantidadeParcelas;
}

function calcularParcelasNaPagina() {
  const valorTotal = Number(document.getElementById("valor-compra").value);
  const quantidadeParcelas = Number(document.getElementById("quantidade-parcelas").value);
  const resultado = document.getElementById("resultado-parcelas");

  if (!(valorTotal > 0) || !(quantidadeParcelas > 0)) {
    resultado.textContent = "Informe um valor total e uma quantidade de parcelas maiores que zero.";
    return;
  }

  const valorParcela = calcularParcela(valorTotal, quantidadeParcelas);

  resultado.textContent =
    "Valor total: " + formatarMoeda(valorTotal) +
    " | Parcelas: " + quantidadeParcelas + "x" +
    " | Valor de cada parcela: " + formatarMoeda(valorParcela);
}

function calcularSaldoInvestimento(valorInicial, aporteMensal, taxaMensalPercentual, meses) {
  let saldo = valorInicial;
  const taxaDecimal = taxaMensalPercentual / CEM;

  for (let mes = 1; mes <= meses; mes++) {
    saldo = saldo + saldo * taxaDecimal;
    saldo = saldo + aporteMensal;
  }

  return saldo;
}

function simularInvestimentoNaPagina() {
  const valorInicial = Number(document.getElementById("valor-inicial").value);
  const aporteMensal = Number(document.getElementById("aporte-mensal").value);
  const taxaMensal = Number(document.getElementById("taxa-mensal").value);
  const meses = Number(document.getElementById("periodo-meses").value);
  const resultado = document.getElementById("resultado-investimento");

  if (!(valorInicial >= 0) || !(aporteMensal >= 0) || !(taxaMensal >= 0) || !(meses > 0)) {
    resultado.textContent = "Verifique os valores e informe um período maior que zero.";
    return;
  }

  const saldoFinal = calcularSaldoInvestimento(valorInicial, aporteMensal, taxaMensal, meses);
  const totalInvestido = valorInicial + aporteMensal * meses;
  const rendimentoObtido = saldoFinal - totalInvestido;

  resultado.textContent =
    "Saldo final: " + formatarMoeda(saldoFinal) +
    " | Total investido: " + formatarMoeda(totalInvestido) +
    " | Rendimento obtido: " + formatarMoeda(rendimentoObtido);
}

function criarDespesa(descricao, valor) {
  return {
    descricao: descricao,
    valor: valor
  };
}

function somarDespesas(listaDespesas) {
  let total = 0;

  for (let i = 0; i < listaDespesas.length; i++) {
    total = total + listaDespesas[i].valor;
  }

  return total;
}

function calcularPorPessoa(totalDespesas, quantidadePessoas) {
  return totalDespesas / quantidadePessoas;
}

function atualizarListaDespesas() {
  const listaElemento = document.getElementById("lista-despesas");

  if (despesas.length === 0) {
    listaElemento.textContent = "Nenhuma despesa adicionada.";
    return;
  }

  let resumo = "";
  for (let i = 0; i < despesas.length; i++) {
    if (i > 0) {
      resumo = resumo + " | ";
    }
    resumo = resumo + despesas[i].descricao + ": " + formatarMoeda(despesas[i].valor);
  }

  listaElemento.textContent = resumo;
}

function adicionarDespesaNaPagina() {
  const campoDescricao = document.getElementById("descricao-despesa");
  const campoValor = document.getElementById("valor-despesa");
  const descricao = campoDescricao.value.trim();
  const valor = Number(campoValor.value);
  const resultado = document.getElementById("resultado-despesas");

  if (descricao === "" || !(valor > 0)) {
    resultado.textContent = "Informe uma descrição válida e um valor maior que zero.";
    return;
  }

  despesas.push(criarDespesa(descricao, valor));
  campoDescricao.value = "";
  campoValor.value = "";
  resultado.textContent = "";
  atualizarListaDespesas();
}

function dividirDespesasNaPagina() {
  const quantidadePessoas = Number(document.getElementById("quantidade-pessoas").value);
  const resultado = document.getElementById("resultado-despesas");

  if (despesas.length === 0) {
    resultado.textContent = "Adicione pelo menos uma despesa antes de dividir.";
    return;
  }

  if (!(quantidadePessoas > 0)) {
    resultado.textContent = "Informe uma quantidade de pessoas maior que zero.";
    return;
  }

  const totalDespesas = somarDespesas(despesas);
  const valorPorPessoa = calcularPorPessoa(totalDespesas, quantidadePessoas);

  resultado.textContent =
    "Total das despesas: " + formatarMoeda(totalDespesas) +
    " | Pessoas: " + quantidadePessoas +
    " | Valor por pessoa: " + formatarMoeda(valorPorPessoa);
}
