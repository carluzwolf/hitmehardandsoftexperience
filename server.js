// ============================================================
// server.js
// Servidor simples para servir o site estático no Railway.
// Quando você tiver a key de IA, este é o lugar certo para
// adicionar rotas como /api/quiz/gerar e /api/charts/atualizar,
// chamando a IA aqui no backend (nunca no navegador).
// ============================================================

const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve todos os arquivos estáticos da raiz do projeto
app.use(express.static(path.join(__dirname)));

// Exemplo de onde a rota de IA vai entrar no futuro:
//
// app.post('/api/quiz/gerar', async (req, res) => {
//   const key = process.env.AI_API_KEY;
//   // chamar a IA aqui usando "key" e devolver res.json({ perguntas: [...] })
// });

app.listen(PORT, () => {
  console.log(`HIT ME HARD AND SOFT: Experience rodando na porta ${PORT}`);
});
