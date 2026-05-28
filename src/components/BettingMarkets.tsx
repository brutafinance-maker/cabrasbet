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
                  ? "bg-[#ff5400] text-white border-[#ff5400] font-black shadow-lg shadow-[#ff5400]/15"
                  : "bg-[#121b26] text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700"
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
              className="bg-[#121b26] border border-slate-800 rounded overflow-hidden shadow-md transition-all hover:border-slate-705"
            >
              {/* Market Header */}
              <div className="px-4 py-2.5 bg-[#18222d] border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[8px] uppercase tracking-wider font-mono font-black text-[#ff5400] bg-[#ff5400]/8 border border-[#ff5400]/20 px-1.5 py-0.5 rounded">
                      {market.category}
                    </span>
                    <h3 className="text-xs font-black text-white uppercase font-mono tracking-tight">{market.title}</h3>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-0.5 leading-tight font-sans">
                    {market.description}
                  </p>
                </div>
              </div>

              {/* Selection Options Buttons Grid */}
              <div className="p-3 bg-[#0b0e11]/30">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5">
                  {market.options.map((option: BetOption) => {
                    const isSelected = selectedOptionId === option.id;

                    return (
                      <button
                        key={option.id}
                        onClick={() => onSelectOption(market.id, market.title, option)}
                        className={`group relative flex items-center justify-between px-3 py-2.5 rounded border font-mono transition-all duration-100 text-left cursor-pointer ${
                          isSelected
                            ? "bg-[#ff5400] border-[#ff5400] text-white font-black scale-[1.01] shadow-md shadow-[#ff5400]/10"
                            : "bg-[#18222d] border-slate-800 text-slate-300 hover:bg-[#1f2c3a] hover:border-slate-700 hover:text-white"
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
                                ? "bg-black/30 text-white text-[12px]" 
                                : "text-[#ff5400] group-hover:scale-105"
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
