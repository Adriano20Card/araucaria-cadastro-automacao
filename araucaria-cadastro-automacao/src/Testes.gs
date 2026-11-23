/**
 * Testes.gs
 * Testes automatizados dos requisitos RF02 e RF03.
 * Resultado escrito na aba "Testes".
 */

function montarCasosDeTeste() {
  const casos = [];
  const base = exemploComoObjeto(PRODUTOS_EXEMPLO[0]);

  // RF03 – validação (6 casos)
  casos.push({
    nome: 'RF03: produto completo é válido',
    esperado: 0,
    executar: function () { return validarProduto(base).length; }
  });
  ['Nome', 'Material', 'Cor'].forEach(function (campo) {
    casos.push({
      nome: 'RF03: ' + campo + ' vazio é rejeitado',
      esperado: true,
      executar: function () {
        const p = Object.assign({}, base);
        p[campo] = '';
        return validarProduto(p).indexOf('campo vazio: ' + campo) !== -1;
      }
    });
  });
  casos.push({
    nome: 'RF03: largura igual a zero é rejeitada',
    esperado: true,
    executar: function () {
      const p = Object.assign({}, base, { Largura_cm: 0 });
      return validarProduto(p).indexOf('valor inválido: Largura_cm') !== -1;
    }
  });
  casos.push({
    nome: 'RF03: altura em texto é rejeitada',
    esperado: true,
    executar: function () {
      const p = Object.assign({}, base, { Altura_cm: 'abc' });
      return validarProduto(p).indexOf('valor inválido: Altura_cm') !== -1;
    }
  });

  // RF02 – geração (3 casos por produto de exemplo)
  PRODUTOS_EXEMPLO.forEach(function (linha) {
    const p = exemploComoObjeto(linha);
    casos.push({
      nome: 'RF02: título até ' + CONFIG.LIMITE_TITULO + ' caracteres (' + p.SKU + ')',
      esperado: true,
      executar: function () { return gerarTitulo(p).length <= CONFIG.LIMITE_TITULO; }
    });
    casos.push({
      nome: 'RF02: meta title até ' + CONFIG.LIMITE_META_TITLE + ' caracteres (' + p.SKU + ')',
      esperado: true,
      executar: function () { return gerarMetaTitle(p).length <= CONFIG.LIMITE_META_TITLE; }
    });
    casos.push({
      nome: 'RF02: meta description entre 50 e ' + CONFIG.LIMITE_META_DESCRIPTION + ' caracteres (' + p.SKU + ')',
      esperado: true,
      executar: function () {
        const n = gerarMetaDescription(p).length;
        return n >= 50 && n <= CONFIG.LIMITE_META_DESCRIPTION;
      }
    });
  });

  return casos;
}

/** Executa os casos e devolve [[nome, esperado, obtido, resultado], ...]. */
function rodarCasosDeTeste(casos) {
  return casos.map(function (caso) {
    let obtido;
    let aprovado;
    try {
      obtido = caso.executar();
      aprovado = obtido === caso.esperado;
    } catch (erro) {
      obtido = 'exceção: ' + erro.message;
      aprovado = false;
    }
    return [caso.nome, String(caso.esperado), String(obtido), aprovado ? 'APROVADO' : 'REPROVADO'];
  });
}

function executarTestes() {
  const resultados = rodarCasosDeTeste(montarCasosDeTeste());
  const aprovados = resultados.filter(function (r) { return r[3] === 'APROVADO'; }).length;

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let aba = ss.getSheetByName(CONFIG.ABA_TESTES);
  if (aba) { aba.clear(); } else { aba = ss.insertSheet(CONFIG.ABA_TESTES); }

  aba.getRange(1, 1, 1, 4).setValues([['Caso de teste', 'Esperado', 'Obtido', 'Resultado']])
    .setFontWeight('bold').setBackground('#d9ead3');
  aba.getRange(2, 1, resultados.length, 4).setValues(resultados);

  const cores = resultados.map(function (r) {
    return [r[3] === 'APROVADO' ? '#d9ead3' : '#f4cccc'];
  });
  aba.getRange(2, 4, resultados.length, 1).setBackgrounds(cores);
  aba.getRange(resultados.length + 3, 1)
    .setValue('Total: ' + resultados.length + ' casos | Aprovados: ' + aprovados + ' | Reprovados: ' + (resultados.length - aprovados))
    .setFontWeight('bold');
  aba.autoResizeColumns(1, 4);

  ss.toast(aprovados + ' de ' + resultados.length + ' casos aprovados.', 'Testes', 5);
}
