/**
 * Validacao.gs
 * RF03 – Validar campos obrigatórios e sinalizar inconsistências antes do cadastro.
 */

function textoDe(valor) {
  return valor === undefined || valor === null ? '' : String(valor).trim();
}

/** Devolve a lista de erros de um produto (lista vazia = produto válido). */
function validarProduto(produto) {
  const erros = [];

  CONFIG.CAMPOS_OBRIGATORIOS.forEach(function (campo) {
    if (textoDe(produto[campo]) === '') {
      erros.push('campo vazio: ' + campo);
    }
  });

  CONFIG.CAMPOS_NUMERICOS.forEach(function (campo) {
    const valor = produto[campo];
    if (textoDe(valor) !== '' && !(typeof valor === 'number' && valor > 0)) {
      erros.push('valor inválido: ' + campo);
    }
  });

  return erros;
}

/** Valida todas as linhas e escreve o resultado na coluna Status. */
function validarCampos() {
  const aba = obterAbaProdutos();
  if (!aba) return;

  const produtos = importarProdutos(aba);
  const colunaStatus = indiceColuna(aba, 'Status');
  let comErro = 0;

  produtos.forEach(function (produto) {
    const erros = validarProduto(produto);
    const celula = aba.getRange(produto._linha, colunaStatus);
    if (erros.length > 0) {
      comErro++;
      celula.setValue('ERRO: ' + erros.join('; ')).setBackground('#f4cccc');
    } else {
      celula.setValue('OK').setBackground('#d9ead3');
    }
  });

  SpreadsheetApp.getActiveSpreadsheet().toast(
    produtos.length + ' produtos verificados, ' + comErro + ' com erro.',
    'Validação',
    5
  );
}
