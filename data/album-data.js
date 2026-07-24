// ============================================================
// album-data.js — dados estruturados do álbum HIT ME HARD AND SOFT
// Nenhuma letra é reproduzida aqui — apenas descrições e temas
// gerais, escritos pela comunidade Billie Global BR.
// Edite livremente ou substitua por uma fonte automatizada.
// ============================================================

const ALBUM_INFO = {
  title: "HIT ME HARD AND SOFT",
  artist: "Billie Eilish",
  releaseDate: "2024-05-17",
  producer: "FINNEAS",
  trackCount: 10,
};

const TRACKS = [
  {
    num: 1,
    name: "SKINNY",
    duration: "3:16",
    theme: "Faixa de abertura, intimista e vulnerável, sobre imagem corporal, fama e a pressão de ser observada constantemente.",
  },
  {
    num: 2,
    name: "LUNCH",
    duration: "3:52",
    theme: "Faixa de ritmo mais dançante e groove pesado de baixo, com letras diretas sobre desejo.",
  },
  {
    num: 3,
    name: "CHIHIRO",
    duration: "5:05",
    theme: "Nome inspirado na protagonista do filme 'A Viagem de Chihiro', com uma batida eletrônica que se transforma ao longo da faixa.",
  },
  {
    num: 4,
    name: "BIRDS OF A FEATHER",
    duration: "3:30",
    theme: "Uma das faixas mais celebradas do álbum, sobre devoção e conexão intensa entre duas pessoas.",
  },
  {
    num: 5,
    name: "WILDFLOWER",
    duration: "4:04",
    theme: "Melodia suave e acústica que aborda relações complicadas e o peso emocional de amizades e romances entrelaçados.",
  },
  {
    num: 6,
    name: "THE GREATEST",
    duration: "4:20",
    theme: "Balada que cresce em intensidade, sobre dar mais em um relacionamento do que se recebe de volta.",
  },
  {
    num: 7,
    name: "L'AMOUR DE MA VIE",
    duration: "4:35",
    theme: "Faixa dividida em duas partes distintas: uma introspectiva e outra que se transforma completamente no final, com uma virada estilística marcante.",
  },
  {
    num: 8,
    name: "THE DINER",
    duration: "3:34",
    theme: "Narrativa em primeira pessoa sob a perspectiva de um personagem obsessivo, com clima tenso e cinematográfico.",
  },
  {
    num: 9,
    name: "BITTERSUITE",
    duration: "5:05",
    theme: "Faixa em múltiplas partes, atmosférica e experimental, que costura diferentes seções sonoras.",
  },
  {
    num: 10,
    name: "BLUE",
    duration: "5:08",
    theme: "Faixa de encerramento que retoma temas e melodias de músicas anteriores do álbum, fechando o ciclo conceitual do disco.",
  },
];

// Exporta para uso em outras páginas (album.html, quiz.js, etc.)
if (typeof module !== 'undefined') {
  module.exports = { ALBUM_INFO, TRACKS };
}
