/**
 * Main.gs
 * Ponto de entrada: cria o menu "Araucária" na planilha.
 */

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Araucária')
    .addItem('1. Criar planilha modelo', 'criarPlanilhaModelo')
    .addItem('2. Validar campos', 'validarCampos')
    .addItem('3. Gerar descrições e SEO', 'gerarDescricoesESEO')
    .addItem('4. Executar testes', 'executarTestes')
    .addToUi();
}
