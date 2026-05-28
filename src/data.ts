import { BetMarket, CompetitorStats } from "./types";

export const COMPETITORS: { iguinho: CompetitorStats; nicolau: CompetitorStats } = {
  iguinho: {
    name: "Iguinho do Job",
    nickname: "Guerreiro do 69",
    avatar: "🐐",
    iq: 95,
    studyHours: 4, // studying? only studying life hacks
    specialAbility: "Lábia & Cola Suprema (Malandragem 99)",
    weakness: "Acorda às 14h (Prova começa às 13h)",
    historicalOdds: "Últimos desafios: 3 Vitórias, 1 Derrota por WO"
  },
  nicolau: {
    name: "Nicolau Galalau",
    nickname: "O Cabeça do Saber",
    avatar: "🧠",
    iq: 95,
    studyHours: 5, // gave up studying, went to sleep
    specialAbility: "Malandragem Oculta (Tentativa de Preguiça)",
    weakness: "Crises existenciais com matemática básica",
    historicalOdds: "Últimos desafios: 2 Vitórias consecutivas por exaustão psicológica"
  }
};

export const INITIAL_MARKETS: BetMarket[] = [
  {
    id: "vencedor_1x2",
    category: "Geral",
    title: "Vencedor do Confronto (Quem acerta mais?)",
    description: "Palpite em qual dos dois cabras vai obter a maior nota líquida (mais acertos de 120 questões).",
    options: [
      { id: "v_iguinho", name: "Iguinho do Job 69", odds: 1.85 },
      { id: "v_empate", name: "Empate Clássico (Mesma Nota)", odds: 4.80 },
      { id: "v_nicolau", name: "Nicolau Galalau", odds: 1.95 }
    ]
  },
  {
    id: "total_iguinho",
    category: "Gols/Acertos",
    title: "Total de Acertos - Iguinho do Job",
    description: "Aposte se a pontuação final de Iguinho será acima ou abaixo da linha estabelecida.",
    options: [
      { id: "ig_mais_605", name: "Mais de 60.5 Acertos", odds: 1.62 },
      { id: "ig_menos_605", name: "Menos de 60.5 Acertos", odds: 2.15 },
      { id: "ig_mais_845", name: "Mais de 84.5 Acertos (Ultra Gênio)", odds: 3.40 },
      { id: "ig_menos_365", name: "Menos de 36.5 Acertos (Tragédia Total)", odds: 4.50 }
    ]
  },
  {
    id: "total_nicolau",
    category: "Gols/Acertos",
    title: "Total de Acertos - Nicolau Galalau",
    description: "Aposte se a pontuação final de Nicolau ultrapassará a barreira do saber.",
    options: [
      { id: "nic_mais_685", name: "Mais de 68.5 Acertos", odds: 1.70 },
      { id: "nic_menos_685", name: "Menos de 68.5 Acertos", odds: 1.98 },
      { id: "nic_mais_925", name: "Mais de 92.5 Acertos (Devorador de Matéria)", odds: 3.10 },
      { id: "nic_menos_445", name: "Menos de 44.5 Acertos (A caneta falhou)", odds: 2.95 }
    ]
  },
  {
    id: "handicap_acertos",
    category: "Handicap",
    title: "Handicap Asiático de Acertos",
    description: "Vantagens e desvantagens virtuais adicionadas ao placar final de acertos.",
    options: [
      { id: "h_iguinho_plus", name: "Iguinho do Job +1.5", odds: 1.42 },
      { id: "h_nicolau_minus", name: "Nicolau Galalau -1.5", odds: 2.45 },
      { id: "h_nicolau_plus", name: "Nicolau Galalau +1.5", odds: 1.48 },
      { id: "h_iguinho_minus", name: "Iguinho do Job -1.5", odds: 2.35 }
    ]
  },
  {
    id: "especiais_cabras",
    category: "Especiais",
    title: "Apostas Extras do Submundo Acadêmico",
    description: "Múltiplas opções de entretenimento com alto teor de loucura e odds insanas.",
    options: [
      { id: "esp_primeira_iguinho", name: "Iguinho acerta a primeira questão", odds: 1.72 },
      { id: "esp_primeira_nicolau", name: "Nicolau acerta a primeira questão", odds: 1.85 },
      { id: "esp_erro_nicolau_q1", name: "Nicolau erra a Questão 1 e xinga a banca", odds: 3.20 },
      { id: "esp_colar_expulso", name: "Flagrado colando com fiscais (Expulsão WO)", odds: 69.00 },
      { id: "esp_gabarito_iguinho", name: "Iguinho gabarita (120/120 acertos no chute)", odds: 150.00 },
      { id: "esp_zero_nicolau", name: "Nicolau chora, anula a prova e tira 0", odds: 250.00 }
    ]
  }
];

// Commentaries used inside the simulator to give a colorful Brazilian voice to the test match
export const COMMENTARIES_POOL = {
  right_iguinho: [
    "Iguinho olha pro lado, pisca pro fiscal e marca o gabarito correto clássico!",
    "Incrível o chute guiado de Iguinho! Ele dominou a técnica do uni-duni-tê!",
    "Iguinho lembrou de um meme no TikTok que ensinava justamente essa questão de história!",
    "Utilizando técnicas proibidas de leitura de rastro de grafite, Iguinho gabarita mais uma!",
    "Ele fez de novo! Iguinho do Job acerta sob os mais fortes holofotes da banca!"
  ],
  wrong_iguinho: [
    "Iguinho viajou total, pensou no Job 69 dele e assinalou a alternativa inexistente E.",
    "O sono bateu forte! Iguinho bocejou, babou na mesa e errou bizarramente.",
    "Bateu a paranoia! Ele tentou colar do Nicolau, mas leu a resposta de cabeça para baixo...",
    "Ignorou todas as leis da física e marcou que a gravidade empurra pra cima. Erro grave do homem!",
    "Iguinho tentou argumentar com a folha de respostas, mas a banca foi implacável. Errado!"
  ],
  right_nicolau: [
    "Nicolau Galalau ajusta os óculos, cita três filósofos alemães e marca a alternativa correta com elegância.",
    "Seus 145 pontos de QI brilharam intensamente! Nicolau resolveu em 2 segundos.",
    "Usando a famosa 'Teoria do Galalau de Equilíbrio das Massas', Nicolau não teve dúvidas na resposta.",
    "A caneta desliza como manteiga quente. Outra bola dentro de Nicolau!",
    "Ele sorri discretamente. Nicolau sabe que o conhecimento é poder. Correto!"
  ],
  wrong_nicolau: [
    "Overthink absurdo! Nicolau problematizou tanto a questão de matemática básica que errou o 2+2.",
    "O nervoso atacou! A cabeça grande de Nicolau pesou e ele acabou cochilando em cima da folha.",
    "Nicolau discordou do enunciado da banca e marcou uma opção errada de propósito como protesto!",
    "Crise existencial bateu forte na questão 8. Ele começou a choramingar sobre Nietzsche e errou.",
    "Nicolau errou por excesso de teoria! Tentou justificar física quântica numa conta de somar."
  ]
};
