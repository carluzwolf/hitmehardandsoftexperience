// ============================================================
// quiz.js — lógica do Quiz Diário
// Hoje usa o banco estático em data/quiz-questions.json.
// Quando AI_FEATURES_ENABLED (ai-config.js) virar true, passa a
// tentar buscar perguntas geradas por IA primeiro.
// ============================================================

let perguntas = [];
let indiceAtual = 0;
let acertos = 0;

async function carregarPerguntas() {
  const geradasPorIA = await gerarQuizComIA();
  if (geradasPorIA && Array.isArray(geradasPorIA.perguntas)) {
    return geradasPorIA.perguntas;
  }

  const resposta = await fetch('data/quiz-questions.json');
  const dados = await resposta.json();
  return dados.perguntas;
}

function renderizarPergunta() {
  const container = document.getElementById('quiz-container');
  const total = perguntas.length;

  if (indiceAtual >= total) {
    container.innerHTML = `
      <div class="quiz-progress">Quiz finalizado</div>
      <h2 class="quiz-question">Você acertou ${acertos} de ${total}!</h2>
      <div class="quiz-footer">
        <span class="quiz-score">Volte amanhã para um novo quiz.</span>
        <button class="btn btn-primary" id="btn-refazer">Refazer</button>
      </div>
    `;
    document.getElementById('btn-refazer').addEventListener('click', reiniciarQuiz);
    return;
  }

  const pergunta = perguntas[indiceAtual];
  container.innerHTML = `
    <div class="quiz-progress">Pergunta ${indiceAtual + 1} de ${total}</div>
    <h2 class="quiz-question">${pergunta.pergunta}</h2>
    <div class="quiz-options" id="quiz-options"></div>
    <div class="quiz-footer">
      <span class="quiz-score">Acertos: ${acertos}</span>
    </div>
  `;

  const opcoesEl = document.getElementById('quiz-options');
  pergunta.opcoes.forEach((opcao, i) => {
    const botao = document.createElement('button');
    botao.className = 'quiz-option';
    botao.type = 'button';
    botao.textContent = opcao;
    botao.addEventListener('click', () => responder(i, pergunta.correta, botao, opcoesEl));
    opcoesEl.appendChild(botao);
  });
}

function responder(escolhida, correta, botaoClicado, opcoesEl) {
  const botoes = opcoesEl.querySelectorAll('.quiz-option');
  botoes.forEach(b => b.disabled = true);

  if (escolhida === correta) {
    botaoClicado.classList.add('correct');
    acertos++;
  } else {
    botaoClicado.classList.add('incorrect');
    botoes[correta].classList.add('correct');
  }

  setTimeout(() => {
    indiceAtual++;
    renderizarPergunta();
  }, 1200);
}

function reiniciarQuiz() {
  indiceAtual = 0;
  acertos = 0;
  renderizarPergunta();
}

document.addEventListener('DOMContentLoaded', async () => {
  perguntas = await carregarPerguntas();
  renderizarPergunta();
});
