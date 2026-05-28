import { useState } from "react";
import { INITIAL_MARKETS } from "../data";
import { BetMarket, BetOption } from "../types";
import { Award, Layers, Hash, Sparkles } from "lucide-react";

interface BettingMarketsProps {
  onSelectOption: (marketId: string, marketTitle: string, option: BetOption) => void;
  selectedSelections: { [marketId: string]: string }; // maps marketId to optionId
}

type MarketCategory = "Todos" | "Geral" | "Gols/Acertos" | "Handicap" | "Especiais";

export default function BettingMarkets({ onSelectOption, selectedSelections }: BettingMarketsProps) {
  const [activeCategory, setActiveCategory] = useState<MarketCategory>("Todos");

  const categories: { label: MarketCategory; icon: any }[] = [
    { label: "Todos", icon: Layers },
    { label: "Geral", icon: Award },
    { label: "Gols/Acertos", icon: Hash },
    { label: "Handicap", icon: Hash },
    { label: "Especiais", icon: Sparkles },
  ];

  const filteredMarkets = activeCategory === "Todos" 
    ? INITIAL_MARKETS 
    : INITIAL_MARKETS.filter(m => m.category === activeCategory);

  return (
    <div className="space-y-4">
      {/* Category Navigation Menu */}
      <div className="flex items-center gap-1 overflow-x-auto pb-1.5 scrollbar-none scroll-smooth">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isSelected = activeCategory === cat.label;

          return (
            <button
              key={cat.label}
              onClick={() => setActiveCategory(cat.label)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-black font-mono uppercase whitespace-nowrap tracking-wide border transition-all duration-150 shrink-0 ${
                isSelected
                  ? "bg-yellow-500 text-[#0b0e11] border-yellow-400 font-black shadow-lg shadow-yellow-500/10"
                  : "bg-[#1a1d23] text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Markets Grid */}
      <div className="space-y-3">
        {filteredMarkets.map((market: BetMarket) => {
          const selectedOptionId = selectedSelections[market.id];

          return (
            <div 
              key={market.id}
              className="bg-[#1a1d23] border border-slate-800 rounded overflow-hidden shadow-md transition-all hover:border-slate-700"
            >
              {/* Market Header */}
              <div className="px-4 py-2.5 bg-[#1a1d23] border-b border-slate-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[8px] uppercase tracking-wider font-mono font-black text-yellow-500 bg-yellow-500/10 border border-yellow-500/20 px-1.5 py-0.5 rounded">
                      {market.category}
                    </span>
                    <h3 className="text-xs font-black text-white uppercase font-mono tracking-tight">{market.title}</h3>
                  </div>
                  <p className="text-[10px] text-slate-450 mt-0.5 leading-tight font-sans">
                    {market.description}
                  </p>
                </div>
              </div>

              {/* Selection Options Buttons Grid */}
              <div className="p-3 bg-[#0b0e11]/40">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5">
                  {market.options.map((option: BetOption) => {
                    const isSelected = selectedOptionId === option.id;

                    return (
                      <button
                        key={option.id}
                        onClick={() => onSelectOption(market.id, market.title, option)}
                        className={`group relative flex items-center justify-between px-3 py-2 rounded border font-mono transition-all duration-100 text-left cursor-pointer ${
                          isSelected
                            ? "bg-yellow-500 border-yellow-400 text-black font-black scale-[1.01]"
                            : "bg-[#1a1d23]/80 border-slate-800 text-slate-300 hover:bg-[#1a1d23] hover:border-slate-705 hover:text-white"
                        }`}
                      >
                        {/* Option label */}
                        <div className="truncate max-w-[75%]">
                          <span className="text-[11px] block truncate tracking-wide font-bold">
                            {option.name}
                          </span>
                        </div>

                        {/* Odds Badge */}
                        <div className="text-right shrink-0">
                          <span 
                            className={`text-xs font-black font-mono transition-all px-1.5 py-0.5 rounded ${
                              isSelected 
                                ? "bg-black text-yellow-400 text-[12px]" 
                                : "text-yellow-450 group-hover:bg-[#1a1d23] group-hover:scale-105"
                            }`}
                          >
                            {option.odds.toFixed(2)}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
