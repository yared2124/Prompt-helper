"use client";

import { PromptStrategy } from "@/types";
import { PROMPT_STRATEGIES } from "@/data/aiModels";
import IconRenderer from "@/components/IconRenderer";

interface StrategySelectorProps {
  selectedId: string;
  onSelect: (strategyId: string) => void;
}

export default function StrategySelector({
  selectedId,
  onSelect,
}: StrategySelectorProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold uppercase tracking-wider text-[#758480]">
          Optimization Strategy
        </label>
        <span className="text-[11px] text-[#1B4D3E] font-semibold">
          {PROMPT_STRATEGIES.find((s) => s.id === selectedId)?.benefit}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {PROMPT_STRATEGIES.map((strat) => {
          const isSelected = selectedId === strat.id;

          return (
            <button
              key={strat.id}
              type="button"
              onClick={() => onSelect(strat.id)}
              className={`text-left p-2.5 rounded-xl border transition-all duration-200 ${
                isSelected
                  ? "bg-[#F6F3EC] border-[#121E1B] shadow-sm text-[#121E1B]"
                  : "bg-white border-[#E7E2D8] hover:border-[#121E1B]/30 text-[#4E5C58] shadow-[0_1px_4px_rgba(20,30,25,0.02)]"
              }`}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <div
                  className={`w-5 h-5 rounded-md flex items-center justify-center transition-all ${
                    isSelected ? "bg-[#121E1B] text-white" : ""
                  }`}
                >
                  <IconRenderer
                    name={strat.iconName}
                    size={12}
                    className={
                      isSelected
                        ? "text-white"
                        : "text-[#121E1B]"
                    }
                  />
                </div>
                <span className="text-xs font-bold truncate">
                  {strat.name}
                </span>
              </div>
              <p className="text-[11px] text-[#6E7D79] line-clamp-2 leading-relaxed">
                {strat.description}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
