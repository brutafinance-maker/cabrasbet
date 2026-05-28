export interface BetOption {
  id: string;
  name: string; // e.g. "Iguinho do Job 69" or "Mais de 8.5"
  odds: number;
}

export interface BetMarket {
  id: string;
  category: "Geral" | "Gols/Acertos" | "Handicap" | "Especiais";
  title: string;
  description: string;
  options: BetOption[];
}

export interface ActiveBet {
  id: string;
  marketId: string;
  marketTitle: string;
  optionId: string;
  optionLabel: string;
  odds: number;
  stake: number;
  payout: number;
  status: 'Pendente' | 'Ganhou' | 'Perdeu';
  placedAt: string;
  simulatedScore?: { iguinho: number; nicolau: number };
}

export interface CompetitorStats {
  name: string;
  nickname: string;
  avatar: string;
  iq: number;
  studyHours: number;
  specialAbility: string;
  weakness: string;
  historicalOdds: string;
}

export interface SimulationStep {
  questionNumber: number;
  iguinhoAnswer: 'Correto' | 'Incorreto';
  nicolauAnswer: 'Correto' | 'Incorreto';
  commentary: string;
  currentIguinhoScore: number;
  currentNicolauScore: number;
}
