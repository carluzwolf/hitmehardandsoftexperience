# HIT ME HARD AND SOFT: Experience
### By Billie Global BR

Site completo sobre o álbum HIT ME HARD AND SOFT, de Billie Eilish.
Fundação atual: **Home + Álbum + Quiz Diário + Charts**.

---

## 📁 O que tem em cada pasta

- `index.html` → Página inicial
- `album.html` → As 10 faixas do álbum
- `quiz.html` → Quiz diário
- `charts.html` → Streams e posições em paradas
- `css/style.css` → Todo o visual (tema azul/fundo do mar)
- `js/` → Toda a lógica (bolhas animadas, quiz, charts, menu mobile)
- `data/` → Onde ficam as informações (faixas, perguntas do quiz, streams)
- `server.js` + `package.json` → Servidor simples pra rodar no Railway
- `.env.example` → Modelo de onde entra a key de IA no futuro

Tudo hoje funciona **sem nenhuma key de IA**. Os dados de streams/charts e
as perguntas do quiz estão em arquivos JSON de exemplo, fáceis de editar
à mão em `data/quiz-questions.json` e `data/streams-data.json`.

---

## 🚀 Passo a passo: subir pro GitHub

1. Entre no GitHub pelo navegador do celular e crie um repositório novo
   (ex: `hit-me-hard-and-soft-experience`).
2. Dentro do repositório, use o botão **"Add file" → "Upload files"**.
3. Envie todos os arquivos e pastas deste zip, mantendo a mesma estrutura
   (ou seja, a pasta `css` continua se chamando `css`, `js` continua `js`, etc.).
4. Clique em **"Commit changes"** para salvar.

Se preferir usar o **GitHub Codespaces** (que você já usa): abra o
Codespace, arraste os arquivos do zip pra dentro dele, depois faça
`commit` e `push` pelo próprio painel do Codespaces (sem precisar de
terminal).

---

## 🚂 Passo a passo: subir pro Railway

1. Entre em [railway.app](https://railway.app) e faça login com o GitHub.
2. Clique em **"New Project" → "Deploy from GitHub repo"**.
3. Escolha o repositório que você acabou de criar.
4. O Railway vai identificar o `package.json` e rodar `npm start`
   automaticamente — não precisa configurar nada a mais por enquanto.
5. Em alguns segundos o Railway te dá uma URL pública (algo como
   `seu-projeto.up.railway.app`) — é o seu site no ar.

Se um dia você quiser conectar o domínio `billieglobalbr.com.br` a esse
projeto, isso se faz na aba **"Settings" → "Domains"** do próprio Railway.

---

## 🤖 Quando você tiver a key de IA

A estrutura já está pronta pra isso, sem precisar redesenhar nada:

1. No Railway, vá em **"Variables"** e adicione `AI_API_KEY` com o valor
   da sua key (o `.env.example` mostra o nome esperado).
2. Em `server.js`, crie as rotas comentadas (`/api/quiz/gerar` e
   `/api/charts/atualizar`) chamando a IA escolhida.
3. Em `js/ai-config.js`, mude `AI_FEATURES_ENABLED` para `true`.

A partir daí, o quiz e os charts passam a tentar buscar dados novos
automaticamente, e caem de volta pros arquivos JSON estáticos caso a IA
esteja indisponível — o site nunca quebra por causa disso.

---

## ✏️ Editar conteúdo sem mexer em código

- **Perguntas do quiz** → edite `data/quiz-questions.json`
- **Streams e posições em charts** → edite `data/streams-data.json`
- **Textos sobre cada faixa** → edite `data/album-data.js`

---

## 🎨 Sobre o visual

Tema construído em volta da própria ideia da capa do álbum (Billie
afundando na água): fundo azul-abissal, bolhas subindo em CSS puro e
uma silhueta original balançando no hero da Home — tudo desenhado do
zero, sem usar a arte oficial do álbum ou fotos reais.

Próximas páginas que podem ser adicionadas depois: Sobre a Billie,
Linha do tempo da carreira, Galeria de fãs, Curiosidades por faixa.
