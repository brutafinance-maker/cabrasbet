import { useState, useEffect, useRef } from "react";
import { COMMENTARIES_POOL } from "../data";
import { SimulationStep, BetOption, ActiveBet } from "../types";
import { Play, FastForward, CheckCircle, RefreshCw, Trophy, Brain, Flame } from "lucide-react";

interface SimulationModalProps {
  onClose: () => void;
  onSimulationComplete: (iguinhoScore: number, nicolauScore: number, specialFlags: { expelled: boolean; q1_iguinho_ok: boolean; q1_nicolau_ok: boolean }) => void;
  activeBetsCount: number;
}

export default function SimulationModal({ onClose, onSimulationComplete, activeBetsCount }: SimulationModalProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [iguinhoScore, setIguinhoScore] = useState(0);
  const [nicolauScore, setNicolauScore] = useState(0);
  const [steps, setSteps] = useState<SimulationStep[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<"normal" | "fast" | "instant">("normal");
  const [isCompleted, setIsCompleted] = useState(false);
  
  // Special flags for exotic/special markets
  const [cheatingExpelled, setCheatingExpelled] = useState(false);
  const [expelledStudent, setExpelledStudent] = useState<"iguinho" | "nicolau" | null>(null);

  const logsEndRef = useRef<HTMLDivElement>(null);

  // Initialize simulation steps on mount
  useEffect(() => {
    // Determine random expulsion beforehand (e.g. 3% chance)
    const deservesExpulsion = Math.random() < 0.04;
    const expelledWho = deservesExpulsion ? (Math.random() < 0.5 ? "iguinho" : "nicolau") : null;
    
    let tempIguinhoScore = 0;
    let tempNicolauScore = 0;
    const generatedSteps: SimulationStep[] = [];

    // 120 questions
    for (let q = 1; q <= 120; q++) {
      // Cheating expulsion trigger at question 80
      if (expelledWho && q >= 80) {
        generatedSteps.push({
          questionNumber: q,
          iguinhoAnswer: expelledWho === "iguinho" ? "Incorreto" : (Math.random() < 0.65 ? "Correto" : "Incorreto"),
          nicolauAnswer: expelledWho === "nicolau" ? "Incorreto" : (Math.random() < 0.70 ? "Correto" : "Incorreto"),
          commentary: q === 80 
            ? `🚨 ESCÂNDALO! O fiscal pegou o ${expelledWho === "iguinho" ? "Iguinho do Job com uma cola gigante colada na coxa" : "Nicolau com fones de ouvido invisíveis transmitindo fórmulas"}! EXPULSO DA PROVA COM NOTA ZERO!`
            : `Faltando na sala de prova. Prova encerrada por exclusão forçada catastrófica.`,
          currentIguinhoScore: expelledWho === "iguinho" ? 0 : tempIguinhoScore,
          currentNicolauScore: expelledWho === "nicolau" ? 0 : tempNicolauScore,
        });
        if (expelledWho === "iguinho") tempIguinhoScore = 0;
        if (expelledWho === "nicolau") tempNicolauScore = 0;
        continue;
      }

      // Calculate answers using probabilities
      // Iguinho correct probability: 55% (has cola)
      // Nicolau correct probability: 60% (has high IQ but gets anxious)
      const igOk = Math.random() < 0.55;
      const nicOk = Math.random() < 0.60;

      if (igOk) tempIguinhoScore++;
      if (nicOk) tempNicolauScore++;

      // Pick random comment
      const igPool = igOk ? COMMENTARIES_POOL.right_iguinho : COMMENTARIES_POOL.wrong_iguinho;
      const nicPool = nicOk ? COMMENTARIES_POOL.right_nicolau : COMMENTARIES_POOL.wrong_nicolau;

      const randomCommentIg = igPool[Math.floor(Math.random() * igPool.length)];
      const randomCommentNic = nicPool[Math.floor(Math.random() * nicPool.length)];

      generatedSteps.push({
        questionNumber: q,
        iguinhoAnswer: igOk ? "Correto" : "Incorreto",
        nicolauAnswer: nicOk ? "Correto" : "Incorreto",
        commentary: `Questão ${q}: ${randomCommentIg} | ${randomCommentNic}`,
        currentIguinhoScore: tempIguinhoScore,
        currentNicolauScore: tempNicolauScore,
      });
    }

    setSteps(generatedSteps);
    if (expelledWho) {
      setCheatingExpelled(true);
      setExpelledStudent(expelledWho);
    }
  }, []);

  // Scroll live events log
  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [currentQuestion]);

  // Simulation runner effect
  useEffect(() => {
    let timer: any;
    if (isPlaying && !isCompleted && steps.length > 0) {
      const delay = speed === "normal" ? 400 : speed === "fast" ? 100 : 0;
      
      if (delay === 0) {
        // Instant speed: jump to question 120 instantly
        const finalStep = steps[steps.length - 1];
        setIguinhoScore(finalStep.currentIguinhoScore);
        setNicolauScore(finalStep.currentNicolauScore);
        setCurrentQuestion(120);
        setIsCompleted(true);
        setIsPlaying(false);
      } else {
        timer = setInterval(() => {
          setCurrentQuestion((prev) => {
            if (prev >= 120) {
              clearInterval(timer);
              setIsCompleted(true);
              setIsPlaying(false);
              return 120;
            }
            const nextQ = prev + 1;
            const currentStep = steps[nextQ - 1];
            setIguinhoScore(currentStep.currentIguinhoScore);
            setNicolauScore(currentStep.currentNicolauScore);
            return nextQ;
          });
        }, delay);
      }
    }
    return () => clearInterval(timer);
  }, [isPlaying, currentQuestion, speed, steps]);

  // Final Action submit
  const finishReview = () => {
    // Decide Q1 flags based on generated step 1
    const q1Step = steps[0];
    const q1_iguinho_ok = q1Step ? q1Step.iguinhoAnswer === "Correto" : false;
    const q1_nicolau_ok = q1Step ? q1Step.nicolauAnswer === "Correto" : false;

    onSimulationComplete(iguinhoScore, nicolauScore, {
      expelled: cheatingExpelled,
      q1_iguinho_ok,
      q1_nicolau_ok
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#121b26] border border-slate-800 rounded shadow-2xl my-8">
        
        {/* Top border decor strip */}
        <div className="h-1 w-full bg-[#ff5400]"></div>

        <div className="p-5 space-y-4">
          {/* Header */}
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[9px] text-[#ff5400] font-mono font-black uppercase tracking-widest block bg-[#ff5400]/10 w-fit px-2 py-0.5 rounded border border-[#ff5400]/20">
                PROVONA DE CABRAS 2026
              </span>
              <h2 className="text-base font-black text-white uppercase mt-1 tracking-tight font-mono">
                Simulador do Combate Intelectual
              </h2>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white transition font-mono border border-slate-800 bg-[#0b0e11]/80 px-2 py-0.5 rounded text-xs font-bold"
            >
              Fechar
            </button>
          </div>

          {/* Core Arena Display */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 items-center bg-[#0b0e11] p-4 rounded border border-slate-800">
            {/* Competitor Left: Iguinho */}
            <div className="flex flex-col items-center justify-center text-center">
              <div className="relative">
                <span className="text-4xl block bg-[#ff5400]/15 p-3 rounded border border-[#ff5400]/25 shadow-md">
                  🐐
                </span>
                {expelledStudent === "iguinho" && currentQuestion >= 80 && (
                  <span className="absolute inset-0 bg-red-650/85 border border-red-500 text-white rounded flex items-center justify-center font-mono font-black text-[9px] uppercase">
                    EXPULSO
                  </span>
                )}
              </div>
              <h3 className="text-xs font-black text-white mt-1.5 truncate w-full">Iguinho do Job</h3>
              <p className="text-[9px] text-slate-500 font-mono uppercase font-bold">{cheatingExpelled && expelledStudent === "iguinho" ? "Desqualificado" : "Lado Malandro"}</p>
            </div>

            {/* Live scoring centers */}
            <div className="flex flex-col items-center justify-center text-center py-1.5 md:py-0 border-y md:border-y-0 md:border-x border-slate-800 px-3">
              <span className="text-[9px] text-slate-450 font-mono uppercase tracking-wider block mb-1 font-bold">
                {currentQuestion === 0 ? "Aguardando" : currentQuestion === 120 ? "Finalizado" : `Questão ${currentQuestion} / 120`}
              </span>
              <div className="flex items-center gap-2.5 font-mono">
                <span className="text-3xl font-black text-[#ff5400]">{iguinhoScore}</span>
                <span className="text-slate-700 text-xl font-bold">x</span>
                <span className="text-3xl font-black text-white">{nicolauScore}</span>
              </div>
              
              <div className="w-full bg-[#121b26] h-1.5 rounded mt-2 overflow-hidden border border-slate-850">
                <div 
                  className="bg-[#ff5400] h-full transition-all duration-300"
                  style={{ width: `${(currentQuestion / 120) * 100}%` }}
                />
              </div>
            </div>

            {/* Competitor Right: Nicolau */}
            <div className="flex flex-col items-center justify-center text-center">
              <div className="relative">
                <span className="text-4xl block bg-cyan-500/10 p-3 rounded border border-cyan-500/20 shadow-md">
                  🧠
                </span>
                {expelledStudent === "nicolau" && currentQuestion >= 80 && (
                  <span className="absolute inset-0 bg-red-650/85 border border-red-500 text-white rounded flex items-center justify-center font-mono font-black text-[9px] uppercase">
                    EXPULSO
                  </span>
                )}
              </div>
              <h3 className="text-xs font-black text-white mt-1.5 truncate w-full">Nicolau Galalau</h3>
              <p className="text-[9px] text-slate-500 font-mono uppercase font-bold">{cheatingExpelled && expelledStudent === "nicolau" ? "Desqualificado" : "Lado Teórico"}</p>
            </div>
          </div>

          {/* Simulator Speed controller */}
          <div className="flex flex-wrap items-center justify-between gap-1.5 p-2 bg-[#0b0e11] border border-slate-800 rounded">
            <span className="text-[10px] text-zinc-400 font-mono font-bold uppercase">Velocidade:</span>
            <div className="flex gap-1 font-mono text-[9px] font-black uppercase">
              {(["normal", "fast", "instant"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setSpeed(s)}
                  className={`px-2 py-0.5 rounded border transition cursor-pointer ${
                    speed === s 
                      ? "bg-[#ff5400] text-white border-[#ff5400] font-black"
                      : "bg-[#121b26] text-slate-400 border-slate-800 hover:border-[#334155]"
                  }`}
                >
                  {s === "normal" ? "Normal" : s === "fast" ? "Rápido" : "Instantâneo ⚡"}
                </button>
              ))}
            </div>
          </div>

          {/* Simulated Commentary Stream logs */}
          <div className="space-y-1">
            <span className="text-[9px] text-slate-500 uppercase font-mono font-black block tracking-wider">Histórico e Relatos da Provona</span>
            <div className="h-40 bg-[#0b0e11] border border-slate-800 rounded p-3 overflow-y-auto space-y-2.5">
              {currentQuestion === 0 ? (
                <div className="h-full flex items-center justify-center text-center text-[10px] text-slate-500 font-mono">
                  Selecione "Iniciar Simulação" para começar a ler os relatos.
                </div>
              ) : (
                steps.slice(0, currentQuestion).map((step, idx) => (
                  <div key={idx} className="font-mono text-[10px] leading-tight pb-2 border-b border-slate-850/65 last:border-b-0 space-y-0.5">
                    <div className="flex justify-between text-[8px] text-slate-505 uppercase font-bold leading-none">
                      <span>QUESTÃO {step.questionNumber}</span>
                      <span>
                        Iguinho: <span className={step.iguinhoAnswer === "Correto" ? "text-[#ff5400] font-black" : "text-red-400"}>{step.iguinhoAnswer}</span> | Nicolau: <span className={step.nicolauAnswer === "Correto" ? "text-slate-100 font-black" : "text-red-400"}>{step.nicolauAnswer}</span>
                      </span>
                    </div>
                    <p className="text-slate-300 font-sans text-xs leading-normal">{step.commentary}</p>
                    <div className="text-[8px] text-slate-500 text-right font-black uppercase">
                      Parcial: Iguinho {step.currentIguinhoScore} - {step.currentNicolauScore} Nicolau
                    </div>
                  </div>
                ))
              )}
              <div ref={logsEndRef} />
            </div>
          </div>

          {/* Action Footer */}
          <div className="flex gap-2 pt-1">
            {!isCompleted ? (
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-full py-3 rounded bg-[#ff5400] hover:bg-[#ff6a1a] text-white font-black font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-lg shadow-[#ff5400]/20 active:scale-95 cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                    Pausar Simulação
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    Iniciar Simulação Live
                  </>
                )}
              </button>
            ) : (
              <button
                onClick={finishReview}
                className="w-full py-3 rounded bg-[#ff5400] hover:bg-[#ff6a1a] text-white font-black font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-lg shadow-[#ff5400]/25 transition active:scale-95 cursor-pointer"
              >
                <Trophy className="h-4 w-4" />
                Processar Apostas do Boletim
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
