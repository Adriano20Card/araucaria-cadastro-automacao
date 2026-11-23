/**
 * Importacao.gs
 * RF01 – Importar as fichas de produto a partir de uma planilha padronizada.
 */

/** Cria a aba "Produtos" com o cabeçalho padrão e produtos de exemplo. */
function criarPlanilhaModelo() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let aba = ss.getSheetByName(CONFIG.ABA_PRODUTOS);

  if (aba) {
    const ui = SpreadsheetApp.getUi();
    const resposta = ui.alert(
      'A aba "' + CONFIG.ABA_PRODUTOS + '" já existe. Substituir pelos dados de exemplo?',
      ui.ButtonSet.YES_NO
    );
    if (resposta !== ui.Button.YES) return;
    aba.clear();
  } else {
    aba = ss.insertSheet(CONFIG.ABA_PRODUTOS);
  }

  const cabecalho = CONFIG.COLUNAS_ENTRADA.concat(CONFIG.COLUNAS_SAIDA);
  aba.getRange(1, 1, 1, cabecalho.length)
    .setValues([cabecalho])
    .setFontWeight('bold')
    .setBackground('#d9ead3');
  aba.getRange(2, 1, PRODUTOS_EXEMPLO.length, CONFIG.COLUNAS_ENTRADA.length)
    .setValues(PRODUTOS_EXEMPLO);
  aba.setFrozenRows(1);
  aba.autoResizeColumns(1, CONFIG.COLUNAS_ENTRADA.length);
}

/** Retorna a aba de produtos ou null (com aviso) se ela ou suas colunas não existirem. */
function obterAbaProdutos() {
  const aba = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.ABA_PRODUTOS);
  const ui = SpreadsheetApp.getUi();

  if (!aba) {
    ui.alert('Aba "' + CONFIG.ABA_PRODUTOS + '" não encontrada. Use o menu Araucária > Criar planilha modelo.');
    return null;
  }

  const cabecalho = aba.getRange(1, 1, 1, aba.getLastColumn()).getValues()[0].map(String);
  const esperadas = CONFIG.COLUNAS_ENTRADA.concat(CONFIG.COLUNAS_SAIDA);
  const faltando = esperadas.filter(function (coluna) { return cabecalho.indexOf(coluna) === -1; });

  if (faltando.length > 0) {
    ui.alert('Colunas ausentes na planilha: ' + faltando.join(', '));
    return null;
  }
  return aba;
}

/** Número (base 1) da coluna com o nome informado. */
function indiceColuna(aba, nome) {
  const cabecalho = aba.getRange(1, 1, 1, aba.getLastColumn()).getValues()[0].map(String);
  return cabecalho.indexOf(nome) + 1;
}

/** Lê as linhas da aba e devolve uma lista de objetos { _linha, SKU, Nome, ... }. */
function importarProdutos(aba) {
  const valores = aba.getDataRange().getValues();
  if (valores.length < 2) return [];

  const cabecalho = valores[0].map(String);
  return valores.slice(1)
    .map(function (linha, i) {
      const produto = { _linha: i + 2 };
      cabecalho.forEach(function (nome, j) { produto[nome] = linha[j]; });
      return produto;
    })
    .filter(function (produto) {
      return CONFIG.COLUNAS_ENTRADA.some(function (coluna) {
        return String(produto[coluna] === undefined || produto[coluna] === null ? '' : produto[coluna]).trim() !== '';
      });
    });
}

/** Converte uma linha de exemplo (lista) em objeto de produto. */
function exemploComoObjeto(linha) {
  const produto = {};
  CONFIG.COLUNAS_ENTRADA.forEach(function (nome, i) { produto[nome] = linha[i]; });
  return produto;
}
