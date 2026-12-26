// Gera o index.html a partir de projetos.json. Uso: node gerar.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const aqui = (nome) => new URL(nome, import.meta.url);
const dados = JSON.parse(readFileSync(aqui('projetos.json'), 'utf8'));

const site = (repo) => `https://welyngton.github.io/${repo}/`;
const codigo = (repo) => `https://github.com/welyngton/${repo}`;
const seguro = (texto) => texto.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const cartao = (verbo) => (p) => `
      <li class="cartao">
        <a class="tela" href="${site(p.repo)}" tabindex="-1" aria-hidden="true"><img src="img/${p.repo}.webp" alt="" width="1120" height="700" loading="lazy"></a>
        <h3><a href="${site(p.repo)}">${seguro(p.nome)}</a>${p.selo ? ` <span class="selo">${seguro(p.selo)}</span>` : ''}</h3>${p.antes ? `
        <p class="antes">${seguro(p.antes)} <span aria-hidden="true">→</span><span class="oculto">, hoje</span> no navegador</p>` : ''}
        <p>${seguro(p.texto)}</p>
        <p class="feito">${seguro(p.feito)}${p.credito ? `<br>${seguro(p.credito)}` : ''}</p>
        <p class="acoes"><a class="botao" href="${site(p.repo)}" aria-label="${verbo} ${seguro(p.nome)}">${verbo}</a><a href="${codigo(p.repo)}" aria-label="Código de ${seguro(p.nome)}">Código</a></p>
      </li>`;

const linha = (p) => `
      <li><h3><a href="${codigo(p.repo)}">${seguro(p.nome)}</a></h3><p>${seguro(p.texto)}</p><span>${seguro(p.feito)}</span></li>`;

const nome = (repo) => `<li><a href="${codigo(repo)}">${seguro(repo)}</a></li>`;

const grupoDeJogos = (g) => `
      <div class="grupo" id="${g.id}" style="--colunas:${g.jogos.length};--largura:${g.jogos.length < 3 ? 2 : 4}">
        <h3 class="sub">${seguro(g.nome)}</h3>
        <ul class="grade">${g.jogos.map(cartao('Jogar')).join('')}
        </ul>
      </div>`;

const grupoDoTabuleiro = (g) => `
        <div id="${g.id}">
          <h4>${seguro(g.nome)}</h4>
          <ul class="pecas">${g.jogos.map((j) => `
            <li><a href="${site('tabuleiro')}#/jogar/${j.jogo}"><img src="img/tabuleiro/${j.jogo}.svg" alt="" width="56" height="56" loading="lazy">${seguro(j.nome)}</a></li>`).join('')}
          </ul>
        </div>`;

const blocos = {
  TABULEIRO_TEXTO: seguro(dados.tabuleiro.texto),
  TABULEIRO_FEITO: seguro(dados.tabuleiro.feito),
  TABULEIRO: dados.tabuleiro.grupos.map(grupoDoTabuleiro).join(''),
  JOGOS: dados.jogos.map(grupoDeJogos).join(''),
  UFPR: dados.ufpr.map(cartao('Abrir')).join(''),
  UFPR_CODIGO: dados.ufprCodigo.map(linha).join(''),
  UNB: dados.unb.map(cartao('Abrir')).join(''),
  UNB_CODIGO: dados.unbCodigo.map(linha).join(''),
  PESSOAIS: dados.pessoais.map(cartao('Abrir')).join(''),
  PESSOAIS_CODIGO: dados.pessoaisCodigo.map(linha).join(''),
  FORKS: dados.forks.map(nome).join(''),
  VAZIOS: dados.vazios.map(nome).join(''),
};

const html = readFileSync(aqui('modelo.html'), 'utf8').replace(/<!-- ([A-Z_]+) -->/g, (marca, chave) => {
  if (!(chave in blocos)) throw new Error(`Marca desconhecida no modelo.html: ${marca}`);
  return blocos[chave];
});
writeFileSync(aqui('index.html'), html);
