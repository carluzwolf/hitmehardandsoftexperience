// ============================================================
// main.js — comportamento compartilhado entre todas as páginas
// ============================================================

// --- Campo de bolhas decorativo ---
function criarBolhas(qtd = 22) {
  const campo = document.querySelector('.bubble-field');
  if (!campo) return;

  for (let i = 0; i < qtd; i++) {
    const bolha = document.createElement('div');
    bolha.className = 'bubble';

    const tamanho = Math.random() * 46 + 10; // 10px a 56px
    const esquerda = Math.random() * 100;    // %
    const duracao = Math.random() * 14 + 10; // 10s a 24s
    const atraso = Math.random() * 20;       // s
    const deriva = (Math.random() * 60 - 30) + 'px';

    bolha.style.width = `${tamanho}px`;
    bolha.style.height = `${tamanho}px`;
    bolha.style.left = `${esquerda}%`;
    bolha.style.animationDuration = `${duracao}s`;
    bolha.style.animationDelay = `${atraso}s`;
    bolha.style.setProperty('--drift', deriva);

    campo.appendChild(bolha);
  }
}

// --- Menu mobile ---
function configurarMenuMobile() {
  const botao = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (!botao || !nav) return;

  botao.addEventListener('click', () => {
    const aberto = nav.classList.toggle('open');
    botao.setAttribute('aria-expanded', String(aberto));
  });
}

// --- Marca o link ativo no menu conforme a página atual ---
function marcarPaginaAtual() {
  const caminho = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav.main-nav a').forEach(link => {
    const alvo = link.getAttribute('href');
    if (alvo === caminho) {
      link.setAttribute('aria-current', 'page');
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  criarBolhas();
  configurarMenuMobile();
  marcarPaginaAtual();
});
