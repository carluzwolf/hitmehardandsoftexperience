// ============================================================
// charts.js — renderiza streams e posições em paradas
// Lê hoje de data/streams-data.json (placeholder).
// Quando atualizarChartsComIA() (ai-config.js) estiver ativa,
// os dados vindos da IA/API externa têm prioridade.
// ============================================================

async function carregarDadosDeStreams() {
  const viaIA = await atualizarChartsComIA();
  if (viaIA) return viaIA;

  const resposta = await fetch('data/streams-data.json');
  return await resposta.json();
}

function renderizarBarras(dados) {
  const container = document.getElementById('bar-chart');
  const maiorValor = Math.max(...dados.faixas.map(f => f.streamsMilhoes), 1);

  container.innerHTML = dados.faixas.map(faixa => {
    const percentual = Math.round((faixa.streamsMilhoes / maiorValor) * 100);
    return `
      <div class="bar-row">
        <span class="label">${faixa.nome}</span>
        <div class="bar-track"><div class="bar-fill" style="width:${percentual}%"></div></div>
        <span class="value">${faixa.streamsMilhoes}M</span>
      </div>
    `;
  }).join('');
}

function renderizarCharts(dados) {
  const container = document.getElementById('charts-posicoes');
  container.innerHTML = dados.posicoesCharts.map(item => `
    <div class="card stat-card">
      <span class="stat-value">${item.posicao}</span>
      <span class="stat-label">${item.parada}</span>
    </div>
  `).join('');
}

function renderizarAtualizacao(dados) {
  const el = document.getElementById('atualizado-em');
  if (el) el.textContent = `Última atualização dos dados: ${dados.atualizadoEm}`;
}

document.addEventListener('DOMContentLoaded', async () => {
  const dados = await carregarDadosDeStreams();
  renderizarBarras(dados);
  renderizarCharts(dados);
  renderizarAtualizacao(dados);
});
