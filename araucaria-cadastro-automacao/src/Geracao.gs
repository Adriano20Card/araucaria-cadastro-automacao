/**
 * Geracao.gs
 * RF02 – Gerar descrições e campos de SEO seguindo o modelo definido pela loja.
 */

/** Corta o texto em um limite de caracteres, sem quebrar palavras. */
function truncar(texto, limite) {
  const t = String(texto).trim();
  if (t.length <= limite) return t;
  const corte = t.slice(0, limite - 1);
  const ultimoEspaco = corte.lastIndexOf(' ');
  return (ultimoEspaco > 0 ? corte.slice(0, ultimoEspaco) : corte).trim() + '…';
}

function escaparHtml(texto) {
  return String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function medidas(p) {
  return p.Largura_cm + ' x ' + p.Altura_cm + ' x ' + p.Profundidade_cm + ' cm';
}

function gerarTitulo(p) {
  return truncar(p.Nome + ' – ' + p.Material + ', ' + p.Cor, CONFIG.LIMITE_TITULO);
}

function gerarMetaTitle(p) {
  return truncar(p.Nome + ' ' + p.Cor + ' | ' + CONFIG.LOJA, CONFIG.LIMITE_META_TITLE);
}

function gerarMetaDescription(p) {
  const partes = [
    'Compre ' + p.Nome + ' em ' + p.Material + ', cor ' + textoDe(p.Cor).toLowerCase() +
      ', medindo ' + medidas(p) + '.'
  ];
  if (textoDe(p.Diferencial) !== '') partes.push(textoDe(p.Diferencial) + '.');
  partes.push('Na ' + CONFIG.LOJA + '.');
  return truncar(partes.join(' '), CONFIG.LIMITE_META_DESCRIPTION);
}

function gerarDescricao(p) {
  const paragrafos = [
    p.Nome + ' é uma peça da categoria ' + textoDe(p.Categoria).toLowerCase() +
      ' da ' + CONFIG.LOJA + ', feita em ' + p.Material + ' na cor ' + textoDe(p.Cor).toLowerCase() + '.',
    textoDe(p.Diferencial) !== '' ? textoDe(p.Diferencial) + '.' : '',
    'Medidas (L x A x P): ' + medidas(p) + '.',
    'Uma escolha que une funcionalidade e design para valorizar o seu ambiente.'
  ].filter(function (t) { return t !== ''; });

  return paragrafos.map(function (t) { return '<p>' + escaparHtml(t) + '</p>'; }).join('');
}

function gerarTags(p) {
  const tags = [p.Categoria, p.Material, p.Cor, 'móveis', 'são bento do sul']
    .map(function (t) { return textoDe(t).toLowerCase(); });
  return tags.filter(function (t, i) { return t !== '' && tags.indexOf(t) === i; }).join(', ');
}

/** Valida o produto e, se estiver correto, gera todos os campos de saída. */
function processarProduto(p) {
  const erros = validarProduto(p);
  if (erros.length > 0) {
    return ['', '', '', '', '', 'ERRO: ' + erros.join('; ')];
  }
  return [
    gerarTitulo(p),
    gerarDescricao(p),
    gerarMetaTitle(p),
    gerarMetaDescription(p),
    gerarTags(p),
    'OK'
  ];
}

/** Gera título, descrição e SEO para todas as linhas da aba de produtos. */
function gerarDescricoesESEO() {
  const aba = obterAbaProdutos();
  if (!aba) return;

  const produtos = importarProdutos(aba);
  const ultimaLinha = aba.getLastRow();
  if (ultimaLinha < 2) return;

  const colunaInicial = indiceColuna(aba, 'Titulo');
  const saida = [];
  for (let i = 0; i < ultimaLinha - 1; i++) saida.push(['', '', '', '', '', '']);

  produtos.forEach(function (p) { saida[p._linha - 2] = processarProduto(p); });

  aba.getRange(2, colunaInicial, saida.length, CONFIG.COLUNAS_SAIDA.length).setValues(saida);

  const cores = saida.map(function (linha) {
    const status = linha[5];
    return [status === 'OK' ? '#d9ead3' : (status !== '' ? '#f4cccc' : '#ffffff')];
  });
  aba.getRange(2, colunaInicial + 5, saida.length, 1).setBackgrounds(cores);

  const comErro = saida.filter(function (l) { return l[5] !== '' && l[5] !== 'OK'; }).length;
  SpreadsheetApp.getActiveSpreadsheet().toast(
    (produtos.length - comErro) + ' produtos gerados, ' + comErro + ' com erro.',
    'Geração de descrições e SEO',
    5
  );
}
