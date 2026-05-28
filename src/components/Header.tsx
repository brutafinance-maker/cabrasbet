import { useState, useEffect } from "react";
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
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
    <header className={`sticky top-0 z-40 w-full border-b border-slate-800 bg-[#121b26] transition-all duration-300 ${isScrolled ? "py-2 px-4 shadow-xl bg-[#121b26]/95 backdrop-blur-sm" : "px-4 md:px-6 py-3"}`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo and Brand */}
        <div className="flex items-center gap-2.5">
          <div className="text-white font-black text-xl md:text-2xl tracking-tighter uppercase shrink-0 flex items-center">
            <span>CABRAS</span>
            <span className="bg-[#ff5400] text-white px-1.5 py-0.5 rounded ml-1 text-base md:text-lg font-black tracking-widest shadow-sm">BET</span>
          </div>
          {!isScrolled && (
            <>
              <div className="h-6 w-px bg-slate-700 hidden sm:block ml-2"></div>
              <div className="hidden sm:flex items-center gap-2">
                <span className="bg-[#ff5400] text-white text-[9px] font-black px-1.5 py-0.5 rounded uppercase animate-pulse">
                  Ao Vivo
                </span>
                <p className="text-[10px] text-slate-400 font-mono tracking-tight font-bold">
                  PROVA DO SÉCULO
                </p>
              </div>
            </>
          )}
        </div>

        {isScrolled ? (
          /* Scrolled compact balance display */
          <div className="flex items-center gap-2 font-mono">
            <div className="bg-[#0b0e11] border border-slate-800 px-3.5 py-1 rounded flex items-center gap-1.5">
              <span className="text-[9px] block text-slate-500 font-bold uppercase leading-none">Saldo:</span>
              <span className="text-xs md:text-sm font-black text-[#ff5400]">
                R$ {balance.toFixed(2)}
              </span>
            </div>
          </div>
        ) : (
          /* Live Simulator Trigger Alert and Balance Controls */
          <div className="flex flex-wrap items-center justify-between md:justify-end gap-3 flex-1 md:flex-initial">
            
            {/* Live quick trigger */}
            <button
              onClick={onOpenSimulation}
              disabled={isSimulating}
              className={`flex items-center gap-2 px-4 py-2 rounded font-black text-[11px] uppercase tracking-wider transition-all duration-200 ${
                isSimulating
                  ? "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-800"
                  : "bg-[#ff5400] hover:bg-[#ff6a1a] text-white shadow-lg shadow-[#ff5400]/20 active:scale-95 cursor-pointer"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              {isSimulating ? "Prova Acontecendo..." : "Simulação Live ⚡"}
            </button>

            {/* Desktop Balance Controls */}
            <div className="hidden md:flex items-center gap-2">
              <div className="bg-[#0b0e11] border border-slate-800 px-3 py-1.5 rounded flex flex-col items-end min-w-[110px]">
                <span className="text-[9px] text-slate-505 font-mono uppercase tracking-wider font-bold leading-none">SALDO FICTÍCIO</span>
                <span className="text-sm font-black text-[#ff5400] font-mono leading-tight">
                  R$ {balance.toFixed(2)}
                </span>
              </div>
              
              <button
                onClick={() => setShowDepositModal(true)}
                className="flex items-center gap-1.5 px-3 py-2 bg-[#1e2a39] hover:bg-[#253547] text-slate-250 border border-slate-700/65 rounded text-xs font-bold transition-all active:scale-95 cursor-pointer"
              >
                <Wallet className="h-3.5 w-3.5 text-[#ff5400]" />
                Depositar PIX
              </button>
            </div>

            {/* Mobile view Deposit Shortcut Button only */}
            <button
              onClick={() => setShowDepositModal(true)}
              className="md:hidden flex items-center justify-center gap-1.5 w-full py-2 bg-[#1e2a39] border border-slate-750 text-slate-200 rounded text-xs font-black transition-all cursor-pointer"
            >
              <Wallet className="h-3.5 w-3.5 text-[#ff5400]" />
              Recarregar Saldo via PIX Grátis
            </button>

          </div>
        )}
      </div>

      {/* Floating alert ticker */}
      {!isScrolled && (
        <div className="bg-[#0b0e11] border-t border-b border-slate-850 mt-2.5 -mx-4 px-4 py-1 flex items-center overflow-hidden">
          <div className="flex items-center gap-1.5 text-[#ff5400] animate-pulse shrink-0 mr-4">
            <AlertCircle className="h-3 w-3" />
            <span className="text-[9px] font-black uppercase tracking-widest font-mono">Informativo:</span>
          </div>
          <div className="text-[10px] text-slate-300 font-medium tracking-wide truncate">
            Provona de 120 questões entre <span className="font-bold text-[#ff5400]">Iguinho do Job (Lado Malandro)</span> e <span className="font-bold text-white">Nicolau Galalau (Lado Teórico)</span> começará a qualquer momento. Faça suas apostas antes de rodar o simulador! Saldo adicionável grátis e ilimitado para brincar à vontade.
          </div>
        </div>
      )}

      {/* Deposit Modal */}
      {showDepositModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
          <div className="relative w-full max-w-md bg-[#1a1d23] rounded-lg border border-slate-800 p-6 overflow-hidden">
            {/* Header decor */}
            <div className="absolute top-0 left-0 w-full h-1 bg-[#ff5400]"></div>

            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2">
                <Coins className="text-[#ff5400] h-5 w-5" />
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
              Deseja recarregar a sua carteira de apostador? Escolha o valor fictício abaixo e confirme o PIX para ganhar instantaneamente seu saldo de testes.
            </p>

            {/* Money selector */}
            <div className="grid grid-cols-4 gap-2 mb-4">
              {[50, 100, 500, 2000].map((val) => (
                <button
                  key={val}
                  onClick={() => setDepositAmount(val)}
                  className={`py-2 rounded font-mono font-bold text-xs border transition ${
                    depositAmount === val
                      ? "bg-[#ff5400] text-white border-[#ff5400] font-black"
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
                  <span className="text-[7px] bg-[#ff5400] px-1 py-0.5 rounded font-mono font-extrabold text-white">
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
                    className="p-2 rounded bg-slate-800 hover:bg-slate-705 text-slate-300 transition border border-slate-705"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-[#ff5400]" /> : <Copy className="h-3.5 w-3.5 text-slate-400" />}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setShowDepositModal(false)}
                className="w-1/2 py-2 rounded bg-slate-805 hover:bg-slate-800 text-slate-350 text-xs font-bold transition border border-slate-800"
              >
                Cancelar
              </button>
              <button
                onClick={executeDeposit}
                className="w-1/2 py-2 rounded bg-[#ff5400] hover:bg-[#ff6a1a] text-white text-xs font-black transition shadow-lg shadow-[#ff5400]/20 active:scale-95"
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
