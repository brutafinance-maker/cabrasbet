import { useState } from "react";
import { ActiveBet, BetOption } from "../types";
import { DollarSign, Trash2, FolderSync, CheckCircle2, Ticket, PlaySquare } from "lucide-react";

interface BetSlipProps {
  selectedSelections: { [marketId: string]: { marketTitle: string; option: BetOption } };
  onRemoveSelection: (marketId: string) => void;
  onClearSelections: () => void;
  balance: number;
  onPlaceBets: (bets: { marketId: string; marketTitle: string; option: BetOption; stake: number }[]) => void;
  activeBets: ActiveBet[];
  onOpenSimulation: () => void;
}

export default function BetSlip({
  selectedSelections,
  onRemoveSelection,
  onClearSelections,
  balance,
  onPlaceBets,
  activeBets,
  onOpenSimulation
}: BetSlipProps) {
  const [activeTab, setActiveTab] = useState<"boletim" | "minhas_apostas">("boletim");
  const [historyFilter, setHistoryFilter] = useState<"todas" | "abertas" | "resolvidas">("todas");
  const [stakes, setStakes] = useState<{ [marketId: string]: string }>({});
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const selectionKeys = Object.keys(selectedSelections);
  const hasSelections = selectionKeys.length > 0;

  // Handle individual stake change
  const handleStakeChange = (marketId: string, val: string) => {
    // allow only decimals and numbers
    if (val === "" || /^\d*\.?\d*$/.test(val)) {
      setStakes((prev) => ({ ...prev, [marketId]: val }));
    }
  };

  // Preset button click
  const applyPreset = (marketId: string, amount: number) => {
    const current = parseFloat(stakes[marketId] || "0");
    setStakes((prev) => ({ ...prev, [marketId]: (current + amount).toString() }));
  };

  // Submit all bets
  const handlePlaceBetsSubmit = () => {
    setErrorMessage(null);
    setSuccessMessage(null);

    const betsToPlace: { marketId: string; marketTitle: string; option: BetOption; stake: number }[] = [];
    let totalCost = 0;

    for (const marketId of selectionKeys) {
      const stakeVal = parseFloat(stakes[marketId] || "0");
      if (isNaN(stakeVal) || stakeVal <= 0) {
        setErrorMessage("Insira um valor de aposta válido maior que zero!");
        return;
      }
      totalCost += stakeVal;
      betsToPlace.push({
        marketId,
        marketTitle: selectedSelections[marketId].marketTitle,
        option: selectedSelections[marketId].option,
        stake: stakeVal,
      });
    }

    if (totalCost > balance) {
      setErrorMessage(`Saldo insuficiente! Você precisa de R$ ${totalCost.toFixed(2)} mas possui apenas R$ ${balance.toFixed(2)}.`);
      return;
    }

    // Trigger parent place bets
    onPlaceBets(betsToPlace);
    setStakes({});
    setSuccessMessage("Apostas registradas com sucesso! Boa sorte, cabra!");
    setTimeout(() => {
      setSuccessMessage(null);
    }, 4000);
  };

  const filteredHistory = activeBets.filter((bet) => {
    if (historyFilter === "todas") return true;
    if (historyFilter === "abertas") return bet.status === "Pendente";
    if (historyFilter === "resolvidas") return bet.status !== "Pendente";
    return true;
  });  return (
    <div className="bg-[#121b26] border border-slate-800 rounded overflow-hidden shadow-2xl flex flex-col h-[580px]">
      
      {/* Upper Navigation Tabs */}
      <div className="grid grid-cols-2 border-b border-slate-800 bg-[#0b0e11]/50">
        <button
          onClick={() => setActiveTab("boletim")}
          className={`py-3 text-xs font-black font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-2 border-b-2 ${
            activeTab === "boletim"
              ? "text-[#ff5400] border-[#ff5400] bg-[#121b26]"
              : "text-slate-400 border-transparent hover:text-slate-200"
          }`}
        >
          <Ticket className="h-3.5 w-3.5" />
          Boletim ({selectionKeys.length})
        </button>
        <button
          onClick={() => setActiveTab("minhas_apostas")}
          className={`py-3 text-xs font-black font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-2 border-b-2 ${
            activeTab === "minhas_apostas"
              ? "text-[#ff5400] border-[#ff5400] bg-[#121b26]"
              : "text-slate-400 border-transparent hover:text-slate-200"
          }`}
        >
          <FolderSync className="h-3.5 w-3.5" />
          Minhas Apostas ({activeBets.length})
        </button>
      </div>

      {/* Slip Content Container */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-3.5">
        
        {activeTab === "boletim" ? (
          /* =====================================
             TAB: CURRENT BET SELECTIONS
             ===================================== */
          <div className="space-y-3 h-full flex flex-col justify-between">
            {hasSelections ? (
              <div className="space-y-2 overflow-y-auto max-h-[380px] pr-1">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] text-slate-500 font-mono uppercase font-black tracking-wide">Seleções Ativas</span>
                  <button
                    onClick={onClearSelections}
                    className="text-[9px] text-red-400 hover:text-red-300 transition font-mono flex items-center gap-1 bg-red-500/10 px-2 py-0.5 rounded border border-red-500/25"
                  >
                    <Trash2 className="h-3 w-3" /> Limpar tudo
                  </button>
                </div>

                {selectionKeys.map((marketId) => {
                  const { marketTitle, option } = selectedSelections[marketId];
                  const stakeStr = stakes[marketId] || "";
                  const stakeNum = parseFloat(stakeStr) || 0;
                  const possiblePayout = stakeNum * option.odds;

                  return (
                    <div
                      key={marketId}
                      className="bg-[#0b0e11] border border-slate-800 rounded p-2.5 space-y-1.5 relative"
                    >
                      <button
                        onClick={() => onRemoveSelection(marketId)}
                        className="absolute top-2 right-2 text-slate-550 hover:text-slate-350 text-xs transition font-bold"
                      >
                        ✕
                      </button>

                      <div className="pr-4">
                        <span className="text-[9px] text-slate-500 font-mono block truncate uppercase font-bold leading-none mb-1">
                          {marketTitle}
                        </span>
                        <span className="text-xs font-black text-white block">
                          {option.name}
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-0.5">
                        <span className="text-[9px] text-slate-450 font-mono font-bold uppercase">Cotação</span>
                        <span className="text-xs font-black text-[#ff5400] font-mono bg-[#ff5400]/10 px-1.5 py-0.5 rounded border border-[#ff5400]/20">
                          @{option.odds.toFixed(2)}
                        </span>
                      </div>

                      {/* Stake input box */}
                      <div className="pt-1 space-y-1">
                        <div className="relative rounded border border-slate-800 flex items-center bg-[#121b26]">
                          <span className="pl-2 text-xs font-mono text-slate-400 font-bold">R$</span>
                          <input
                            type="text"
                            placeholder="Valor da Aposta"
                            value={stakeStr}
                            onChange={(e) => handleStakeChange(marketId, e.target.value)}
                            className="bg-transparent text-xs text-white font-mono h-7 px-2 w-full focus:outline-none font-bold"
                          />
                        </div>

                        {/* Presets row */}
                        <div className="flex gap-1">
                          {[10, 50, 100].map((amt) => (
                            <button
                              key={amt}
                              onClick={() => applyPreset(marketId, amt)}
                              className="text-[9px] font-mono text-slate-300 font-bold bg-[#18222d] hover:bg-slate-755 px-2 py-0.5 rounded border border-slate-750 transition"
                            >
                              +{amt}
                            </button>
                          ))}
                          <button
                            onClick={() => {
                              // evaluate max remaining possible
                              const keysExceptThis = selectionKeys.filter(k => k !== marketId);
                              let otherStakesSum = 0;
                              keysExceptThis.forEach(k => {
                                otherStakesSum += (parseFloat(stakes[k] || "0") || 0);
                              });
                              const rem = Math.max(0, balance - otherStakesSum);
                              setStakes((prev) => ({ ...prev, [marketId]: rem.toFixed(2) }));
                            }}
                            className="text-[9px] font-mono text-[#ff5400] font-black bg-[#ff5400]/10 hover:bg-[#ff5400]/20 px-2 py-0.5 rounded border border-[#ff5400]/20 transition ml-auto"
                          >
                            MÁX
                          </button>
                        </div>
                      </div>

                      {/* Possible payout indicator */}
                      <div className="flex justify-between items-center text-[10px] pt-1.5 border-t border-slate-800/60 font-mono">
                        <span className="text-slate-500 uppercase font-bold leading-none">Retorno Máximo</span>
                        <span className="font-black text-[#ff5400]">R$ {possiblePayout.toFixed(2)}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-6 bg-[#0b0e11]/60 border border-dashed border-slate-805 rounded">
                <Ticket className="h-8 w-8 text-slate-600 mb-1.5 opacity-60" />
                <h4 className="text-[10px] font-black text-slate-300 font-mono uppercase tracking-widest">Boletim Vazio</h4>
                <p className="text-[10px] text-slate-500 mt-0.5 max-w-[200px] font-mono leading-tight">
                  Selecione as cotações desejadas para compor o seu bilhete de aposta!
                </p>
              </div>
            )}

            {/* Error & Success Toasts inside the card */}
            <div className="space-y-1.5 mt-auto">
              {errorMessage && (
                <div className="p-2 text-[10px] font-bold text-red-400 bg-red-950/20 border border-red-900/30 rounded leading-snug">
                  ⚠ {errorMessage}
                </div>
              )}
              {successMessage && (
                <div className="p-2 text-[11px] font-black text-[#ff5400] bg-[#ff5400]/10 border border-[#ff5400]/20 rounded flex items-center gap-1.5 leading-snug">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  {successMessage}
                </div>
              )}

              {/* Confirm stake action */}
              {hasSelections && (
                <button
                  onClick={handlePlaceBetsSubmit}
                  className="w-full py-3 bg-[#ff5400] hover:bg-[#ff6a1a] text-white rounded font-black font-mono text-xs uppercase tracking-wider shadow-lg shadow-[#ff5400]/20 transition active:scale-95 cursor-pointer"
                >
                  Registrar {selectionKeys.length === 1 ? "Aposta" : "Apostas de Cabra"}
                </button>
              )}
            </div>
          </div>
        ) : (
          /* =====================================
             TAB: MY PLACED BETS (HISTÒRICO)
             ===================================== */
          <div className="space-y-3 h-full flex flex-col justify-start">
            <div className="flex items-center gap-1 overflow-x-auto pb-1 border-b border-slate-800">
              {(["todas", "abertas", "resolvidas"] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setHistoryFilter(filter)}
                  className={`text-[9px] font-mono font-black uppercase tracking-wider px-2 py-0.5 rounded transition-all shrink-0 border ${
                    historyFilter === filter
                      ? "bg-slate-800 text-white border-slate-700"
                      : "bg-transparent text-slate-500 border-transparent hover:text-slate-350"
                  }`}
                >
                  {filter === "todas" ? "Todas" : filter === "abertas" ? "Abertas" : "Resolvidas"}
                </button>
              ))}
            </div>

            {/* List */}
            <div className="space-y-2 overflow-y-auto max-h-[460px] pr-1">
              {filteredHistory.length > 0 ? (
                filteredHistory.slice().reverse().map((bet) => (
                  <div
                    key={bet.id}
                    className={`p-2.5 rounded border font-mono space-y-1 ${
                      bet.status === "Pendente"
                        ? "bg-[#0b0e11] border-slate-800"
                        : bet.status === "Ganhou"
                        ? "bg-[#ff5400]/5 border-[#ff5400]/15 text-[#ff5400]"
                        : "bg-red-500/5 border-red-500/15 text-red-500"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[9px] text-slate-500 uppercase truncate max-w-[70%] font-bold font-sans">
                        {bet.marketTitle}
                      </span>
                      <span
                        className={`text-[8px] font-black uppercase px-1.5 py-0.5 rounded ${
                          bet.status === "Pendente"
                            ? "bg-blue-500/10 text-blue-400 border border-blue-500/20 animate-pulse"
                            : bet.status === "Ganhou"
                            ? "bg-[#ff5400]/10 text-[#ff5400] border border-[#ff5400]/20"
                            : "bg-red-500/10 text-red-500 border border-red-500/20"
                        }`}
                      >
                        {bet.status}
                      </span>
                    </div>

                    <div className="text-[11px] font-bold text-white leading-tight">
                      Palpite: <span className="text-[#ff5400] font-extrabold">{bet.optionLabel}</span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-1 border-t border-slate-850 text-[9px] text-slate-450">
                      <div>
                        <span className="block text-slate-500 text-[8px] uppercase">Aposta</span>
                        <span className="font-bold text-slate-300">R$ {bet.stake.toFixed(2)}</span>
                      </div>
                      <div>
                        <span className="block text-slate-500 text-[8px] uppercase">Odds</span>
                        <span className="font-bold text-slate-300">@{bet.odds.toFixed(2)}</span>
                      </div>
                      <div className="text-right">
                        <span className="block text-slate-500 text-[8px] uppercase">
                          {bet.status === "Ganhou" ? "Pago" : "Pagamento"}
                        </span>
                        <span
                          className={`font-black ${
                            bet.status === "Ganhou"
                              ? "text-[#ff5400] text-[11px]"
                              : bet.status === "Perdeu"
                              ? "text-slate-650 line-through"
                              : "text-slate-300"
                          }`}
                        >
                          R$ {bet.payout.toFixed(2)}
                        </span>
                      </div>
                    </div>

                    {/* Show score detail if resolved */}
                    {bet.simulatedScore && (
                      <div className="text-[8px] bg-black/40 p-1 rounded border border-slate-850 text-slate-450 mt-1 flex items-center justify-between">
                        <span>Placar Oficial:</span>
                        <span className="font-black text-white">
                          Iguinho {bet.simulatedScore.iguinho} x {bet.simulatedScore.nicolau} Nicolau
                        </span>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-center py-10 text-slate-500 text-xs font-mono">
                  Nenhuma aposta registrada.
                </div>
              )}
            </div>

            {/* Quick simulation helper if pending bets exist */}
            {activeBets.some(b => b.status === "Pendente") && (
              <div className="bg-gradient-to-r from-[#ff5400]/5 to-[#ff5400]/10 border border-[#ff5400]/20 p-2.5 rounded mt-auto">
                <span className="text-[9px] font-black text-[#ff5400] block mb-1 font-mono uppercase">⚠ Palpites Pendentes Ativos!</span>
                <p className="text-[9px] text-slate-400 leading-tight mb-2 font-mono">
                  Deseja descobrir o resultado final? Inicie o simulador da Provona para resolver suas apostas.
                </p>
                <button
                  onClick={onOpenSimulation}
                  className="w-full py-2 bg-[#ff5400] hover:bg-[#ff6a1a] text-white font-black font-mono text-[9px] uppercase rounded flex items-center justify-center gap-1 cursor-pointer transition"
                >
                  <PlaySquare className="h-3.5 w-3.5" /> Começar Simulador da Prova
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
