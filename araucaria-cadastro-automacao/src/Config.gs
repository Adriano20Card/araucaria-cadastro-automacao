/**
 * Config.gs
 * Configurações gerais e dados de exemplo.
 *
 * Projeto de extensão – Engenharia de Software – UDESC CEPLAN
 * Organização fictícia: Araucária Home Store (dados simulados).
 */

const CONFIG = {
  LOJA: 'Araucária Home Store',
  ABA_PRODUTOS: 'Produtos',
  ABA_TESTES: 'Testes',
  LIMITE_TITULO: 70,
  LIMITE_META_TITLE: 60,
  LIMITE_META_DESCRIPTION: 155,
  COLUNAS_ENTRADA: [
    'SKU', 'Nome', 'Categoria', 'Material', 'Cor',
    'Largura_cm', 'Altura_cm', 'Profundidade_cm', 'Diferencial'
  ],
  COLUNAS_SAIDA: [
    'Titulo', 'Descricao', 'Meta_Title', 'Meta_Description', 'Tags', 'Status'
  ],
  CAMPOS_OBRIGATORIOS: [
    'SKU', 'Nome', 'Categoria', 'Material', 'Cor',
    'Largura_cm', 'Altura_cm', 'Profundidade_cm'
  ],
  CAMPOS_NUMERICOS: ['Largura_cm', 'Altura_cm', 'Profundidade_cm']
};

// Produtos simulados, na ordem de CONFIG.COLUNAS_ENTRADA.
const PRODUTOS_EXEMPLO = [
  ['MOV-001', 'Mesa de Jantar 6 Lugares', 'Mesa de jantar', 'Madeira maciça', 'Freijó', 180, 78, 90, 'Tampo com acabamento em verniz fosco resistente a riscos'],
  ['MOV-002', 'Rack para TV até 65 Polegadas', 'Rack', 'MDF', 'Branco', 180, 50, 40, 'Possui nichos para equipamentos e passagem de cabos'],
  ['MOV-003', 'Guarda-Roupa 6 Portas', 'Guarda-roupa', 'MDF', 'Carvalho', 240, 220, 52, 'Conta com gavetas internas e cabideiros amplos'],
  ['MOV-004', 'Poltrona Decorativa Giratória', 'Poltrona', 'Tecido', 'Cinza', 78, 95, 80, 'Base giratória que facilita o uso em qualquer ambiente'],
  ['MOV-005', 'Estante com Nichos', 'Estante', 'MDF', 'Nogueira', 90, 180, 30, 'Prateleiras com ótimo aproveitamento de espaço'],
  ['MOV-006', 'Aparador Buffet 3 Portas', 'Aparador', 'Madeira maciça', 'Natural', 150, 85, 40, 'Ideal para salas de jantar e halls de entrada'],
  ['MOV-007', 'Cadeira de Jantar Estofada', 'Cadeira', 'Madeira e linho', 'Bege', 45, 95, 50, 'Assento estofado que garante conforto nas refeições'],
  ['MOV-008', 'Mesa de Centro Redonda', 'Mesa de centro', 'Madeira e metal', 'Preto', 80, 40, 80, 'Design compacto que combina com diversos estilos de sala']
];
