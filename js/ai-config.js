// ============================================================
// ai-config.js
// ------------------------------------------------------------
// Ponto único de integração com IA para:
//   1) Gerar o quiz diário automaticamente
//   2) Buscar/atualizar dados de streams e charts na internet
//
// NADA aqui é chamado ainda em produção — é só a estrutura.
// Quando você tiver uma key de IA (ex: API da Anthropic, OpenAI etc.),
// implemente essas funções no BACKEND (nunca exponha a key no
// front-end/navegador). O ideal é criar rotas no server.js, tipo:
//
//   POST /api/quiz/gerar   -> chama a IA e devolve um JSON de perguntas
//   POST /api/charts/atualizar -> chama a IA/API externa e atualiza
//                                  data/streams-data.json
//
// Este arquivo front-end só sabe CHAMAR essas rotas, quando existirem.
// Por enquanto, as funções abaixo são "no-op" (não fazem nada) e o
// site usa os arquivos JSON estáticos em /data como fallback.
// ============================================================

const AI_FEATURES_ENABLED = false; // troque para true quando o backend estiver pronto

async function gerarQuizComIA() {
  if (!AI_FEATURES_ENABLED) return null;

  try {
    const resposta = await fetch('/api/quiz/gerar', { method: 'POST' });
    if (!resposta.ok) throw new Error('Falha ao gerar quiz via IA');
    return await resposta.json();
  } catch (erro) {
    console.warn('IA indisponível, usando quiz estático:', erro);
    return null;
  }
}

async function atualizarChartsComIA() {
  if (!AI_FEATURES_ENABLED) return null;

  try {
    const resposta = await fetch('/api/charts/atualizar', { method: 'POST' });
    if (!resposta.ok) throw new Error('Falha ao atualizar charts via IA');
    return await resposta.json();
  } catch (erro) {
    console.warn('IA indisponível, usando dados estáticos:', erro);
    return null;
  }
}
