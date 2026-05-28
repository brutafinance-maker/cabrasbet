import { COMPETITORS } from "../data";
import { Brain, Star, Clock, AlertTriangle, ShieldAlert } from "lucide-react";

export default function CompetitorProfile() {
  const { iguinho, nicolau } = COMPETITORS;

  return (
    <div className="bg-[#121b26] border border-slate-800 rounded p-4 shadow-xl">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4 pb-3 border-b border-slate-800">
        <div>
          <h2 className="text-xs font-black uppercase font-mono text-white flex items-center gap-1.5 tracking-tight">
            <span className="text-[#ff5400]">📊</span>
            Análise do Confronto: Cabras do Enem 2026
          </h2>
          <p className="text-[11px] text-slate-400">
            Compare estatísticas reais e relatórios de inteligência antes de selar o seu palpite.
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-2 bg-[#0b0e11] px-2.5 py-1 rounded border border-slate-800 font-mono">
          <span className="w-2 h-2 rounded-full bg-[#ff5400] animate-pulse"></span>
          <span className="text-[9px] text-slate-400 uppercase tracking-widest font-black">Odds de Elite</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative">
        <div className="absolute inset-y-0 left-1/2 w-px bg-slate-800/80 hidden md:block" />

        {/* Competitor 1: Iguinho */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="flex items-center gap-2.5">
                <span className="text-3xl bg-[#ff5400]/10 p-2.5 rounded border border-[#ff5400]/20 block">
                  {iguinho.avatar}
                </span>
                <div>
                  <h3 className="text-sm font-black text-white">{iguinho.name}</h3>
                  <span className="inline-block text-[9px] text-[#ff5400] font-black bg-[#ff5400]/10 px-2 py-0.5 rounded border border-[#ff5400]/20 font-mono">
                    "{iguinho.nickname}"
                  </span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[8px] text-slate-500 font-mono uppercase block leading-none mb-1">Status</span>
                <span className="text-[10px] font-black text-[#ff5400] uppercase tracking-wide">CAFEÍNA 100%</span>
              </div>
            </div>

            {/* Stats list */}
            <div className="space-y-2 font-mono text-[11px]">
              <div className="bg-[#0b0e11] p-2 rounded border border-slate-800">
                <div className="flex justify-between text-slate-350 mb-1">
                  <span className="flex items-center gap-1"><Brain className="h-3 w-3 text-[#ff5400]" /> QI Estimado</span>
                  <span className="font-bold text-[#ff5400]">{iguinho.iq} pts</span>
                </div>
                <div className="w-full bg-[#121b26] h-1.5 rounded overflow-hidden">
                  <div className="bg-[#ff5400] h-full" style={{ width: `${(iguinho.iq / 150) * 100}%` }}></div>
                </div>
              </div>

              <div className="bg-[#0b0e11] p-2 rounded border border-slate-800">
                <div className="flex justify-between text-slate-350 mb-1">
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3 text-[#ff5400]" /> Dedicação de Estudo</span>
                  <span className="font-bold text-[#ff5400]">{iguinho.studyHours}h acadêmicas</span>
                </div>
                <div className="w-full bg-[#121b26] h-1.5 rounded overflow-hidden">
                  <div className="bg-[#ff5400]/80 h-full" style={{ width: `${(iguinho.studyHours / 25) * 100}%` }}></div>
                </div>
              </div>

              <div className="space-y-1.5 text-slate-300">
                <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                  <Star className="h-3 w-3 text-[#ff5400] shrink-0" />
                  <span className="strong text-slate-350 uppercase font-black text-[9px] tracking-wider">Especial:</span>
                  <span className="text-[#ff5400] font-bold">{iguinho.specialAbility}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                  <AlertTriangle className="h-3 w-3 text-red-500 shrink-0" />
                  <span className="strong text-slate-350 uppercase font-black text-[9px] tracking-wider">Fraqueza:</span>
                  <span className="text-red-400 font-bold">{iguinho.weakness}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-slate-800/80">
            <p className="text-[10px] text-slate-500 font-mono italic">
              📢 "Se eu gabaritar a primeira questão, meu irmão, o resto é história. Já combinei o código de batidinhas no pé com a galera."
            </p>
          </div>
        </div>

        {/* Competitor 2: Nicolau */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="flex items-center gap-2.5">
                <span className="text-3xl bg-[#ff5400]/10 p-2.5 rounded border border-[#ff5400]/20 block">
                  {nicolau.avatar}
                </span>
                <div>
                  <h3 className="text-sm font-black text-white">{nicolau.name}</h3>
                  <span className="inline-block text-[9px] text-[#ff5400] font-black bg-[#ff5400]/10 px-2 py-0.5 rounded border border-[#ff5400]/20 font-mono">
                    "{nicolau.nickname}"
                  </span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[8px] text-slate-500 font-mono uppercase block leading-none mb-1">Status</span>
                <span className="text-[10px] font-black text-white uppercase tracking-wide">DORMIU O DIA TODO</span>
              </div>
            </div>

            {/* Stats list */}
            <div className="space-y-2 font-mono text-[11px]">
              <div className="bg-[#0b0e11] p-2 rounded border border-slate-800">
                <div className="flex justify-between text-slate-350 mb-1">
                  <span className="flex items-center gap-1"><Brain className="h-3 w-3 text-[#ff5400]" /> QI Estimado</span>
                  <span className="font-bold text-[#ff5400]">{nicolau.iq} pts</span>
                </div>
                <div className="w-full bg-[#121b26] h-1.5 rounded overflow-hidden">
                  <div className="bg-white h-full" style={{ width: `${(nicolau.iq / 150) * 100}%` }}></div>
                </div>
              </div>

              <div className="bg-[#0b0e11] p-2 rounded border border-slate-800">
                <div className="flex justify-between text-slate-350 mb-1">
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3 text-[#ff5400]" /> Dedicação de Estudo</span>
                  <span className="font-bold text-[#ff5400]">{nicolau.studyHours}h acadêmicas</span>
                </div>
                <div className="w-full bg-[#121b26] h-1.5 rounded overflow-hidden">
                  <div className="bg-white/80 h-full" style={{ width: `${(nicolau.studyHours / 25) * 100}%` }}></div>
                </div>
              </div>

              <div className="space-y-1.5 text-slate-300">
                <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                  <Star className="h-3 w-3 text-[#ff5400] shrink-0" />
                  <span className="strong text-slate-350 uppercase font-black text-[9px] tracking-wider">Especial:</span>
                  <span className="text-[#ff5400] font-bold">{nicolau.specialAbility}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                  <ShieldAlert className="h-3 w-3 text-red-500 shrink-0" />
                  <span className="strong text-slate-350 uppercase font-black text-[9px] tracking-wider">Fraqueza:</span>
                  <span className="text-red-400 font-bold">{nicolau.weakness}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-slate-800/80">
            <p className="text-[10px] text-slate-500 font-mono italic">
              📢 "Não estudei quase nada, preferi tirar uma soneca de 14 horas pra economizar massa cinzenta. Que o galalau me guie no chute!"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
