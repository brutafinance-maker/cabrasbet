import { useState } from "react";
import { Coins, Wallet, Sparkles, AlertCircle, Copy, Check } from "lucide-react";

interface HeaderProps {
  balance: number;
  onAddFunds: (amount: number) => void;
  isSimulating: boolean;
  onOpenSimulation: () => void;
}

export default function Header({ balance, onAddFunds, isSimulating, onOpenSimulation }: HeaderProps) {
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [depositAmount, setDepositAmount] = useState(100);

  const pixKey = "pix.gratis.iguinho.ou.nicolau.69.cabrasbet@org.br";

  const handleCopy = () => {
    navigator.clipboard.writeText(pixKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const executeDeposit = () => {
    onAddFunds(depositAmount);
    setShowDepositModal(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800 bg-[#1a1d23] px-6 py-2.5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        
        {/* Logo and Brand */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-yellow-500 font-black text-2xl tracking-tighter uppercase shrink-0">
              OS CABRAS<span className="text-white">BET</span>
            </div>
            <div className="h-6 w-px bg-slate-700 hidden sm:block"></div>
            <div className="hidden sm:flex items-center gap-2">
              <span className="bg-red-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded uppercase animate-pulse">
                Ao Vivo
              </span>
              <p className="text-[10px] text-slate-400 font-mono tracking-tight font-bold">
                PROVA DO SÉCULO
              </p>
            </div>
          </div>
          
          {/* Mobile Balance Display Only */}
          <div className="flex items-center gap-2 md:hidden">
            <div className="bg-[#0b0e11] border border-slate-800 px-3 py-1 rounded-lg">
              <span className="text-[9px] block text-slate-450 font-mono font-bold leading-none uppercase">Saldo</span>
              <span className="text-xs font-bold text-yellow-400 font-mono">
                R$ {balance.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Live Simulator Trigger Alert and Balance Controls */}
        <div className="flex flex-wrap items-center justify-between md:justify-end gap-3">
          
          {/* Live quick trigger */}
          <button
            onClick={onOpenSimulation}
            disabled={isSimulating}
            className={`flex items-center gap-2 px-4 py-1.5 rounded font-black text-[11px] uppercase tracking-wider transition-all duration-200 ${
              isSimulating
                ? "bg-slate-800 text-slate-550 cursor-not-allowed border border-slate-705"
                : "bg-yellow-500 hover:bg-yellow-400 text-[#0b0e11] shadow-lg shadow-yellow-500/10 active:scale-95"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            {isSimulating ? "Prova Acontecendo..." : "Simular Provona ⚡"}
          </button>

          {/* Desktop Balance Controls */}
          <div className="hidden md:flex items-center gap-2">
            <div className="bg-[#0b0e11]/90 border border-slate-800 px-3 py-1 rounded flex flex-col items-end min-w-[110px]">
              <span className="text-[9px] text-slate-500 font-mono uppercase tracking-widest font-bold leading-none">SALDO FICTÍCIO</span>
              <span className="text-sm font-black text-yellow-400 font-mono leading-tight">
                R$ {balance.toFixed(2)}
              </span>
            </div>
            
            <button
              onClick={() => setShowDepositModal(true)}
              className="flex items-center gap-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded text-xs font-bold transition-all active:scale-95"
            >
              <Wallet className="h-3.5 w-3.5 text-yellow-400" />
              Depositar PIX
            </button>
          </div>

          {/* Mobile view Deposit Shortcut Button only */}
          <button
            onClick={() => setShowDepositModal(true)}
            className="md:hidden flex items-center justify-center gap-1 w-full py-2 bg-yellow-500 hover:bg-yellow-400 text-black rounded text-xs font-bold transition-all"
          >
            <Wallet className="h-3.5 w-3.5" />
            Recarregar Saldo via PIX Grátis
          </button>

        </div>
      </div>

      {/* Floating alert ticker */}
      <div className="bg-[#0b0e11] border-t border-b border-slate-850 mt-2 -mx-6 px-6 py-1 flex items-center overflow-hidden">
        <div className="flex items-center gap-1.5 text-yellow-500 animate-pulse shrink-0 mr-4">
          <AlertCircle className="h-3 w-3" />
          <span className="text-[9px] font-black uppercase tracking-widest font-mono">Informativo:</span>
        </div>
        <div className="text-[10px] text-slate-300 font-medium tracking-wide truncate">
          Provona de 15 questões entre <span className="font-bold text-yellow-400">Iguinho do Job (Guerreiro)</span> e <span className="font-bold text-slate-100">Nicolau Galalau (O Mestre)</span> começará a qualquer momento. Faça suas apostas antes de rodar o simulador! Saldo adicionável grátis e ilimitado para brincar à vontade.
        </div>
      </div>

      {/* Deposit Modal */}
      {showDepositModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
          <div className="relative w-full max-w-md bg-[#1a1d23] rounded-lg border border-slate-800 p-6 overflow-hidden">
            {/* Header decor */}
            <div className="absolute top-0 left-0 w-full h-1 bg-yellow-500"></div>

            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2">
                <Coins className="text-yellow-450 h-5 w-5" />
                <h3 className="text-base font-bold text-white uppercase tracking-wider font-mono">Fazer Depósito Fictício</h3>
              </div>
              <button
                onClick={() => setShowDepositModal(false)}
                className="text-slate-400 hover:text-white transition text-xs p-1 rounded hover:bg-slate-805"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-450 mb-4 leading-relaxed font-sans">
              Deseja recarregar a sua carteira de apostador? Escolha o valor abaixo e confirme o PIX falso para ganhar instantaneamente seu saldo.
            </p>

            {/* Money selector */}
            <div className="grid grid-cols-4 gap-2 mb-4">
              {[50, 100, 500, 2000].map((val) => (
                <button
                  key={val}
                  onClick={() => setDepositAmount(val)}
                  className={`py-2 rounded font-mono font-bold text-xs border transition ${
                    depositAmount === val
                      ? "bg-yellow-500 text-[#0b0e11] border-yellow-400 font-black"
                      : "bg-[#0b0e11] text-slate-300 border-slate-800 hover:border-slate-700"
                  }`}
                >
                  R$ {val}
                </button>
              ))}
            </div>

            {/* Simulated PIX QR Code */}
            <div className="bg-[#0b0e11] border border-slate-800 rounded p-4 flex flex-col items-center justify-center mb-4">
              <div className="w-32 h-32 bg-white p-2 rounded mb-2 relative">
                {/* Fake QR columns vector using CSS */}
                <div className="w-full h-full grid grid-cols-4 gap-1 opacity-80">
                  <div className="bg-slate-900 rounded-sm"></div>
                  <div className="bg-slate-900 rounded-sm col-span-2"></div>
                  <div className="bg-slate-900 rounded-sm"></div>
                  <div className="bg-slate-900 rounded-sm col-span-3"></div>
                  <div className="bg-slate-900 rounded-sm"></div>
                  <div className="bg-slate-900 rounded-sm"></div>
                  <div className="bg-slate-900 rounded-sm col-span-2"></div>
                  <div className="bg-slate-900 rounded-sm"></div>
                  <div className="bg-slate-900 rounded-sm col-span-2"></div>
                  <div className="bg-slate-900 rounded-sm"></div>
                </div>
                <div className="absolute inset-x-0 bottom-1 flex justify-center">
                  <span className="text-[7px] bg-yellow-500 px-1 py-0.5 rounded font-mono font-extrabold text-[#0b0e11]">
                    CABRA-PIX INVALID
                  </span>
                </div>
              </div>

              <div className="w-full">
                <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block mb-1">Copia e Cola (Chave PIX)</span>
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    readOnly
                    value={pixKey}
                    className="bg-[#1a1d23] text-[10px] text-slate-400 font-mono px-2.5 py-1.5 rounded border border-slate-800 w-full focus:outline-none"
                  />
                  <button
                    onClick={handleCopy}
                    className="p-2 rounded bg-slate-800 hover:bg-slate-705 text-slate-300 transition border border-slate-700"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-yellow-400" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setShowDepositModal(false)}
                className="w-1/2 py-2 rounded bg-slate-805 hover:bg-slate-800 text-slate-300 text-xs font-bold transition border border-slate-800"
              >
                Cancelar
              </button>
              <button
                onClick={executeDeposit}
                className="w-1/2 py-2 rounded bg-yellow-500 hover:bg-yellow-400 text-[#0b0e11] text-xs font-black transition shadow-lg shadow-yellow-500/20 active:scale-95"
              >
                Confirmar PIX Falso
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
