# Araucária Home Store – Automação de cadastro de produtos

Protótipo em Google Apps Script que automatiza o cadastro de produtos de uma loja virtual de móveis a partir de uma planilha padronizada: importa as fichas, valida os campos e gera título, descrição em HTML e campos de SEO.

Projeto de extensão da disciplina de **Engenharia de Software** (UDESC CEPLAN – Avaliação II).
A Araucária Home Store é uma **organização fictícia** e todos os dados deste repositório são simulados.

## Requisitos atendidos

| Requisito | Descrição | Arquivo |
| --- | --- | --- |
| RF01 | Importar fichas de produto de planilha padronizada | `src/Importacao.gs` |
| RF02 | Gerar descrições e SEO conforme o modelo da loja | `src/Geracao.gs` |
| RF03 | Validar campos obrigatórios e sinalizar inconsistências | `src/Validacao.gs` |
| RNF01 | Manter histórico de versões do código e das regras | Este repositório (Git) |
| RNF02 | Documentar o fluxo para reduzir a dependência de poucas pessoas | Este README e a pasta `docs/` |

## Estrutura

```
src/
  Config.gs      configurações e produtos de exemplo
  Main.gs        menu "Araucária" na planilha
  Importacao.gs  RF01 – leitura da planilha padronizada
  Validacao.gs   RF03 – validação de campos
  Geracao.gs     RF02 – geração de título, descrição e SEO
  Testes.gs      30 casos de teste automatizados
docs/            requisitos, fluxo e registros de sprint
```

## Como usar

1. Crie uma planilha no Google Planilhas.
2. Abra **Extensões > Apps Script** e crie um arquivo para cada `.gs` da pasta `src/`, colando o conteúdo.
3. Salve, volte à planilha e recarregue a página. O menu **Araucária** aparecerá.
4. Use **Criar planilha modelo** para gerar a aba `Produtos` com dados de exemplo.
5. Use **Validar campos** para verificar as fichas e **Gerar descrições e SEO** para preencher as colunas de saída.
6. Use **Executar testes** para rodar os casos e ver o resultado na aba `Testes`.

Na primeira execução, o Google pede autorização para o script acessar a planilha.

## Planilha padronizada

Colunas de entrada: `SKU`, `Nome`, `Categoria`, `Material`, `Cor`, `Largura_cm`, `Altura_cm`, `Profundidade_cm` e `Diferencial` (opcional).
Colunas de saída, preenchidas pelo script: `Titulo`, `Descricao`, `Meta_Title`, `Meta_Description`, `Tags` e `Status`.

Regras de geração: título até 70 caracteres, meta title até 60 e meta description até 155, sem cortar palavras.
Linhas com campo obrigatório vazio ou dimensão inválida recebem `ERRO` na coluna `Status` e não geram textos.

## Fluxo de trabalho

- A branch `main` só recebe código por Pull Request, revisado por outro integrante.
- Cada tarefa do quadro Kanban vira uma branch (`feature/rf01-importacao`, `feature/rf03-validacao`...).
- Mensagens de commit seguem o padrão `tipo: descrição` (`feat`, `fix`, `test`, `docs`, `chore`).
- Definição de pronto: código revisado, testes executados, alteração versionada e documentação atualizada.

## Equipe

Adriano Cardoso Junior, Yuri Ruan Pereira, Max Leopoldo Wiess da Silve e Lucas Gabriel Jungles da Silva.
