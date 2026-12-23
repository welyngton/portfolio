# Portfólio de Welyngton Jose Vinicius Dal Pra

Jogos, trabalhos da UFPR e da UnB e projetos pessoais publicados no GitHub.

**Acesse:** https://welyngton.github.io/portfolio/

## Como atualizar

O site é estático e não tem dependências. Os textos dos projetos ficam em `projetos.json`.

1. Edite `projetos.json`. Para um projeto com página publicada, coloque uma captura de tela em `img/<repositório>.webp` (1120 × 700).
2. Rode `node gerar.mjs`, que junta `projetos.json` e `modelo.html` no `index.html`.
3. Faça o commit dos arquivos, incluindo o `index.html`. O GitHub Pages publica a branch `main`.

As fontes em `fontes/` são distribuídas pelas licenças que estão na mesma pasta.
