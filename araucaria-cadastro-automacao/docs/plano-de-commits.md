# Plano de commits e Pull Requests

Cada integrante deve fazer os commits com a própria conta do GitHub, em uma branch própria, e abrir um Pull Request que seja revisado por outra pessoa da equipe. Assim, o histórico do repositório mostra o trabalho real de cada um e a revisão em pares citada nos relatórios.

## Ordem sugerida

| Ordem | Integrante | Branch | Arquivos | Mensagens de commit | Revisão por |
| --- | --- | --- | --- | --- | --- |
| 1 | Adriano | `main` | `README.md` inicial, `docs/backlog.md` | `chore: cria repositório e estrutura de pastas` / `docs: adiciona backlog e definição de pronto` | Adriano |
| 2 | Adriano | `feature/rf01-importacao` | `src/Config.gs`, `src/Main.gs`, `src/Importacao.gs` | `feat: importa fichas da planilha padronizada (RF01)` | Adriano |
| 3 | Adriano | `feature/rf03-validacao` | `src/Validacao.gs` | `feat: valida campos obrigatórios e dimensões (RF03)` | Adriano |
| 4 | Adriano | `feature/rf02-geracao` | `src/Geracao.gs` | `feat: gera título, descrição e SEO pelo modelo da loja (RF02)` | Adriano |
| 5 | Adriano | `feature/testes` | `src/Testes.gs` | `test: adiciona 30 casos de teste automatizados` | Adriano |
| 6 | Adriano | `docs/readme-e-fluxo` | `README.md`, `docs/fluxo-to-be.md` | `docs: documenta uso, requisitos e fluxo desejado` | Adriano |
| 7 | Adriano | `docs/retrospectivas` | `docs/sprints.md` | `docs: registra retrospectivas das sprints` | Adriano |

Para a ordem 1, suba primeiro o README e a estrutura na branch `main`; nas demais, use Pull Requests.

## Comandos

```
git clone <url-do-repositorio>
git checkout -b feature/rf01-importacao
git add src/Config.gs src/Main.gs src/Importacao.gs
git commit -m "feat: importa fichas da planilha padronizada (RF01)"
git push -u origin feature/rf01-importacao
```

Depois, abra o Pull Request no GitHub, peça a revisão e faça o merge na `main`.

## O que mostrar no vídeo

Abra a aba **Pull Requests** (com ao menos um PR revisado e aprovado) e a aba **Commits**, mostrando autores diferentes. Se quiser, comente uma revisão feita entre dois integrantes.
