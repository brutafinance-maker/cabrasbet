import { useState, useEffect } from "react";
import Header from "./components/Header";
import CompetitorProfile from "./components/CompetitorProfile";
import BettingMarkets from "./components/BettingMarkets";
import BetSlip from "./components/BetSlip";
import SimulationModal from "./components/SimulationModal";
import { ActiveBet, BetOption } from "./types";
import { Info, HelpCircle, RefreshCw, Sparkles, TrendingUp, Award, CheckCircle2 } from "lucide-react";

export default function App() {
  // Fictional account balance: initial state R$ 500.00
  const [balance, setBalance] = useState<number>(() => {
    const saved = localStorage.getItem("cabrasbet_balance");
    return saved ? parseFloat(saved) : 500.00;
  });

  // State mapping marketId: { marketTitle, selectedOption }
  const [selectedSelections, setSelectedSelections] = useState<{
    [marketId: string]: { marketTitle: string; option: BetOption };
  }>({});

  // Active bets history
  const [activeBets, setActiveBets] = useState<ActiveBet[]>(() => {
    const saved = localStorage.getItem("cabrasbet_bets");
    return saved ? JSON.parse(saved) : [];
  });

  const [showSimulationModal, setShowSimulationModal] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);

  // Sync state to local storage when changed
  useEffect(() => {
    localStorage.setItem("cabrasbet_balance", balance.toString());
  }, [balance]);

  useEffect(() => {
    localStorage.setItem("cabrasbet_bets", JSON.stringify(activeBets));
  }, [activeBets]);

  // Refill balance / add PIX cash
  const handleAddFunds = (amount: number) => {
    setBalance((prev) => prev + amount);
  };

  // Select / deselect options for slips
  const handleSelectOption = (marketId: string, marketTitle: string, option: BetOption) => {
    setSelectedSelections((prev) => {
      const updated = { ...prev };
      
      // If clicking already selected option, remove it
      if (updated[marketId] && updated[marketId].option.id === option.id) {
        delete updated[marketId];
      } else {
        // Overwrite market slot with new selected odd
        updated[marketId] = { marketTitle, option };
      }
      
      return updated;
    });
  };

  // Remove single selection
  const handleRemoveSelection = (marketId: string) => {
    setSelectedSelections((prev) => {
      const updated = { ...prev };
      delete updated[marketId];
      return updated;
    });
  };

  // Clear entire slip selections
  const handleClearSelections = () => {
    setSelectedSelections({});
  };

  // Placing bets and deducting balance
  const handlePlaceBets = (
    betsToPlace: { marketId: string; marketTitle: string; option: BetOption; stake: number }[]
  ) => {
    let totalWager = 0;
    const newBets: ActiveBet[] = betsToPlace.map((b) => {
      totalWager += b.stake;
      const payout = b.stake * b.option.odds;
      
      return {
        id: `bet-${Date.now()}-${b.option.id}-${Math.floor(Math.random() * 1000)}`,
        marketId: b.marketId,
        marketTitle: b.marketTitle,
        optionId: b.option.id,
        optionLabel: b.option.name,
        odds: b.option.odds,
        stake: b.stake,
        payout: payout,
        status: "Pendente",
        placedAt: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      };
    });

    setBalance((prev) => prev - totalWager);
    setActiveBets((prev) => [...prev, ...newBets]);
    setSelectedSelections({}); // Clear ticket on success
  };

  // Clear total site cache to start fresh
  const handleResetApp = () => {
    if (confirm("Deseja resetar todo o seu histórico e recomeçar com R$ 500,00?")) {
      setBalance(500.00);
      setActiveBets([]);
      setSelectedSelections({});
      localStorage.clear();
    }
  };

  // Resolves pending bets on simulation completation
  const handleSimulationComplete = (
    iguinhoScore: number,
    nicolauScore: number,
    specialFlags: { expelled: boolean; q1_iguinho_ok: boolean; q1_nicolau_ok: boolean }
  ) => {
    setIsSimulating(false);
    let totalPayout = 0;

    const resolved = activeBets.map((bet) => {
      if (bet.status !== "Pendente") return bet;

      let won = false;

      switch (bet.optionId) {
        // Result Winner Line
        case "v_iguinho":
          won = !specialFlags.expelled && (iguinhoScore > nicolauScore);
          break;
        case "v_nicolau":
          won = !specialFlags.expelled && (nicolauScore > iguinhoScore);
          break;
        case "v_empate":
          won = !specialFlags.expelled && (iguinhoScore === nicolauScore);
          break;

        // Iguinho score line
        case "ig_mais_75":
          won = iguinhoScore > 7.5;
          break;
        case "ig_menos_75":
          won = iguinhoScore < 7.5;
          break;
        case "ig_mais_105":
          won = iguinhoScore > 10.5;
          break;
        case "ig_menos_45":
          won = iguinhoScore < 4.5;
          break;

        // Nicolau score line
        case "nic_mais_85":
          won = nicolauScore > 8.5;
          break;
        case "nic_menos_85":
          won = nicolauScore < 8.5;
          break;
        case "nic_mais_115":
          won = nicolauScore > 11.5;
          break;
        case "nic_menos_55":
          won = nicolauScore < 5.5;
          break;

        // Handicap line
        case "h_iguinho_plus":
          won = (iguinhoScore + 1.5) > nicolauScore;
          break;
        case "h_nicolau_minus":
          won = (nicolauScore - 1.5) > iguinhoScore;
          break;
        case "h_nicolau_plus":
          won = (nicolauScore + 1.5) > iguinhoScore;
          break;
        case "h_iguinho_minus":
          won = (iguinhoScore - 1.5) > nicolauScore;
          break;

        // Special Lines
        case "esp_primeira_iguinho":
          won = specialFlags.q1_iguinho_ok;
          break;
        case "esp_primeira_nicolau":
          won = specialFlags.q1_nicolau_ok;
          break;
        case "esp_erro_nicolau_q1":
          won = !specialFlags.q1_nicolau_ok;
          break;
        case "esp_colar_expulso":
          won = specialFlags.expelled;
          break;
        case "esp_gabarito_iguinho":
          won = iguinhoScore === 15;
          break;
        case "esp_zero_nicolau":
          won = nicolauScore === 0;
          break;

        default:
          break;
      }

      if (won) {
        totalPayout += bet.payout;
      }

      return {
        ...bet,
        status: won ? ("Ganhou" as const) : ("Perdeu" as const),
        simulatedScore: { iguinho: iguinhoScore, nicolau: nicolauScore },
      };
    });

    setActiveBets(resolved);
    setBalance((prev) => prev + totalPayout);
  };

  // Format mapping of selected options
  const flatSelectedMap: { [marketId: string]: string } = {};
  Object.keys(selectedSelections).forEach((marketId) => {
    flatSelectedMap[marketId] = selectedSelections[marketId].option.id;
  });  return (
    <div id="root-app" className="min-h-screen bg-[#0b0e11] text-slate-100 flex flex-col font-mono selection:bg-yellow-500 selection:text-black">
      
      {/* Dynamic Header */}
      <Header
        balance={balance}
        onAddFunds={handleAddFunds}
        isSimulating={isSimulating}
        onOpenSimulation={() => setShowSimulationModal(true)}
      />

      {/* Main Container Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-3.5 space-y-4">
        
        {/* Banner Hero Mock */}
        <div className="relative rounded bg-[#1a1d23] border border-slate-800 p-5 md:p-6 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/5 blur-[120px] rounded-full pointer-events-none"></div>

          <div className="space-y-2 z-10 text-center md:text-left max-w-xl">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-1.5">
              <span className="text-[9px] bg-yellow-500/10 text-yellow-500 font-black px-2 py-0.5 rounded border border-yellow-500/20 tracking-wider uppercase">
                👑 Super Desafio
              </span>
              <span className="text-[9px] bg-yellow-500/10 text-yellow-500 font-black px-2 py-0.5 rounded border border-yellow-500/20 tracking-wider uppercase">
                PIX Grátis e Ilimitado
              </span>
            </div>
            <h1 className="text-xl md:text-2xl font-black text-white tracking-tight leading-none uppercase">
              A Provona de Férias: <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-650 font-black">
                Iguinho do Job 69 x Nicolau Galalau
              </span>
            </h1>
            <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
              Os dois lendários cabras disputam quem pontua mais na Provona de 15 questões. O gênio contra o mestre da colagem! Escolha suas odds exclusivas abaixo antes de rodar o simulador oficial. Estude os dados e comece a forrar!
            </p>
          </div>

          <div className="flex flex-col items-center gap-2.5 shrink-0 z-10 w-full md:w-auto bg-[#0b0e11] p-3.5 rounded border border-slate-800 font-mono">
            <span className="text-[9px] text-slate-500 uppercase tracking-widest font-black">Sessão Simulada Ativa</span>
            
            <div className="flex items-center gap-1.5 bg-[#1a1d23] border border-slate-800 px-3 py-1 rounded text-[10px] font-black text-yellow-500">
              <TrendingUp className="h-3.5 w-3.5 text-yellow-500" />
              <span>Multiplicadores Turbinados</span>
            </div>
            
            <button
               onClick={() => {
                 setIsSimulating(true);
                 setShowSimulationModal(true);
               }}
               className="w-full text-center px-4 py-2 bg-yellow-500 hover:bg-yellow-400 text-[#0b0e11] font-black text-xs uppercase rounded transition shadow-lg shadow-yellow-500/10 active:scale-95"
            >
              Simular Resultado ⚡
            </button>
          </div>
        </div>

        {/* Triple Grid Panel Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          
          {/* LEFT: Game and Betting Lines Info */}
          <div className="lg:col-span-8 space-y-4">
            
            {/* Detailed Head to Head Stats Card */}
            <CompetitorProfile />

            {/* Markets Categories Title Header */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-1.5 h-3 bg-yellow-500 rounded-full"></span>
                    Mercados Disponíveis para Palpite
                  </h2>
                  <p className="text-[10px] text-slate-500">
                    Selecione as linhas de apostas desejadas para compor o seu bilhete de aposta individual.
                  </p>
                </div>
              </div>

              {/* Core Options component */}
              <BettingMarkets
                onSelectOption={handleSelectOption}
                selectedSelections={flatSelectedMap}
              />
            </div>

            {/* How It Works Guide and FAQ section */}
            <div className="bg-[#1a1d23] border border-slate-800 rounded p-4 space-y-3">
              <h3 className="text-[10px] font-black uppercase font-mono tracking-wider text-yellow-500 flex items-center gap-1.5 border-b border-slate-850 pb-2">
                <HelpCircle className="h-4 w-4" />
                Regulamento Oficial da Provona - Os CabrasBet
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[10px] text-slate-400 font-mono leading-relaxed">
                <div className="space-y-2">
                  <p>
                    <span className="font-black text-slate-200">1. O EXAME:</span> Consiste em 15 questões marcadas em sala de prova supervisionada. Cada acerto individual soma um ponto líquido ao concorrente.
                  </p>
                  <p>
                    <span className="font-black text-slate-200">2. HANDICAP DE PONTOS (+/-):</span> Soma ou subtrai pontos artificiais do placar final. Um handicap de <span className="text-yellow-500 font-bold">Iguinho +1.5</span> ganha a aposta se o score do Iguinho somado a 1.5 pontos for rigorosamente maior que a pontuação total do Nicolau.
                  </p>
                </div>
                <div className="space-y-2">
                  <p>
                    <span className="font-black text-slate-200">3. CASOS ESPECIAIS:</span> Flags como flagrante de cola geram nota zero catastrófica por desqualificação imediata, resolvendo a aposta de expulsão como vencedora para aquela linha.
                  </p>
                  <p>
                    <span className="font-black text-slate-200">4. SALDO FICTÍCIO SEGURO:</span> No rodapé ou no botão depositar no cabeçalho superior, você pode recarregar grátis e sem limites. Divirta-se jogando sem risco financeiro real!
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT: Bet Slip Container */}
          <div className="lg:col-span-4 lg:sticky lg:top-[70px] space-y-3">
            
            <BetSlip
              selectedSelections={selectedSelections}
              onRemoveSelection={handleRemoveSelection}
              onClearSelections={handleClearSelections}
              balance={balance}
              onPlaceBets={handlePlaceBets}
              activeBets={activeBets}
              onOpenSimulation={() => {
                setIsSimulating(true);
                setShowSimulationModal(true);
              }}
            />

            {/* Clean utilities cache reset */}
            <div className="text-center">
              <button
                onClick={handleResetApp}
                className="text-[9px] font-mono text-slate-550 hover:text-red-400 hover:bg-red-500/10 hover:border-red-500/20 transition bg-[#0b0e11] px-3 py-1.5 rounded border border-slate-800"
              >
                Resetar Dados (Reiniciar Saldo e Histórico)
              </button>
            </div>

          </div>

        </div>
      </main>

      {/* Main Simulation Modal overlay */}
      {showSimulationModal && (
        <SimulationModal
          onClose={() => {
            setShowSimulationModal(false);
            setIsSimulating(false);
          }}
          onSimulationComplete={handleSimulationComplete}
          activeBetsCount={activeBets.filter((b) => b.status === "Pendente").length}
        />
      )}

      {/* Footer copyright */}
      <footer className="border-t border-slate-800 bg-[#0b0e11] py-4 text-center px-4 mt-auto">
        <p className="text-[9px] text-slate-600 font-mono tracking-wider">
          © {new Date().getFullYear()} OS CABRASBET ENTERTAINMENT DO BRASIL LTDA. PLATAFORMA INTEGRALMENTE FICTÍCIA E DE SIMULAÇÃO DE JOGO.
        </p>
      </footer>
    </div>
  );
}
