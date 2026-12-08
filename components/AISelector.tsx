"use client";

import { useState, useMemo } from "react";
import { AIModel } from "@/types";
import { Check, Search, Cpu } from "lucide-react";
import IconRenderer from "@/components/IconRenderer";

interface AISelectorProps {
  models: AIModel[];
  selected: AIModel | null;
  onSelect: (model: AIModel) => void;
  onSelectVariant?: (variant: string) => void;
  selectedVariant?: string;
}

export default function AISelector({
  models,
  selected,
  onSelect,
  onSelectVariant,
  selectedVariant,
}: AISelectorProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredModels = useMemo(() => {
    return models.filter((model) => {
      const matchesCategory =
        activeCategory === "all"|| model.category === activeCategory;
      const matchesSearch =
        model.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        model.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
        model.strengths.some((s) =>
          s.toLowerCase().includes(searchQuery.toLowerCase())
        );
      return matchesCategory && matchesSearch;
    });
  }, [models, activeCategory, searchQuery]);

  const categories = [
    { id: "all", label: "All Models" },
    { id: "frontier", label: "Frontier (Claude / GPT / Gemini)" },
    { id: "reasoning", label: "Deep Reasoning" },
    { id: "opensource", label: "Open Weights" },
    { id: "specialized", label: "Specialized (Perplexity / Cohere)" },
  ];

  return (
    <div className="space-y-4">
      {/* Header & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#121E1B] flex items-center gap-2 font-serif">
            <span className="w-6 h-6 rounded-lg bg-[#121E1B] text-white flex items-center justify-center text-xs font-sans font-bold shadow-sm">
              1
            </span>
            Target AI Model
          </h2>
          <p className="text-xs text-[#717E7A] mt-0.5">
            Choose the model you&apos;re targeting. We&apos;ll format specifically for its native idioms and strengths.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-60">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#838F8B]"/>
          <input
            type="text"placeholder="Search AI models..."value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 rounded-xl text-xs bg-white border border-[#E7E2D8] text-[#121E1B] placeholder-[#98A6A2] focus:outline-none focus:border-[#121E1B] transition-colors shadow-[0_1px_4px_rgba(20,30,25,0.02)]"/>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`text-xs px-3 py-1 rounded-lg font-medium whitespace-nowrap transition-all ${
              activeCategory === cat.id
                ? "bg-[#121E1B] text-white shadow-sm font-semibold": "bg-white border border-[#E7E2D8] text-[#4E5B57] hover:bg-[#F5F2EA]"}`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Models Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
        {filteredModels.map((model) => {
          const isSelected = selected?.id === model.id;

          return (
            <button
              key={model.id}
              onClick={() => onSelect(model)}
              className={`relative group text-left p-3 rounded-xl border transition-all duration-200 ${
                isSelected
                  ? "bg-[#F6F3EC] border-[#121E1B] shadow-md scale-[1.02]"
                  : "bg-white border-[#E7E2D8] hover:border-[#121E1B]/40 hover:scale-[1.01] shadow-[0_2px_8px_-2px_rgba(20,30,25,0.03)]"
              }`}
            >
              {isSelected && (
                <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-[#121E1B] flex items-center justify-center shadow-sm">
                  <Check size={10} className="text-white" />
                </div>
              )}

              <div className="flex items-center gap-2.5 mb-2">
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all ${
                    isSelected
                      ? "bg-[#121E1B] text-white shadow-sm"
                      : "bg-[#F4EFE6] border border-[#E5DFD4] text-[#14201D] group-hover:bg-[#ECE5D8]"
                  }`}
                >
                  <IconRenderer name={model.iconName} size={17} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-sm text-[#121E1B] truncate">
                    {model.name}
                  </div>
                  <div className="text-[11px] text-[#717E7A] truncate">
                    {model.provider}
                  </div>
                </div>
              </div>

              <div className="text-[11px] text-[#55635F] line-clamp-2 leading-tight min-h-[28px]">
                {model.description}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Model Focus & Variant Bar */}
      {selected && (
        <div className="p-3.5 rounded-xl bg-white border border-[#E7E2D8] flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-in shadow-[0_2px_10px_-2px_rgba(20,30,25,0.03)]">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#121E1B] border border-[#121E1B] flex items-center justify-center text-white shrink-0 shadow-sm">
              <IconRenderer name={selected.iconName} size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-sm text-[#121E1B]">
                  {selected.name}
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#EFECE4] text-[#1A4B3C]">
                  {selected.category}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                {selected.strengths.map((str) => (
                  <span
                    key={str}
                    className="text-[10px] px-2 py-0.5 rounded-md bg-[#FAF7F2] border border-[#E7E2D8] text-[#44524E] flex items-center gap-1 font-medium">
                    <Check
                      size={10}
                      className="text-[#1A5343]"
                    />
                    <span>{str}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Model Variant Selector */}
          {selected.models.length > 1 && onSelectVariant && (
            <div className="flex items-center gap-2 shrink-0">
              <Cpu size={14} className="text-[#758480]"/>
              <select
                value={selectedVariant || selected.selectedModel}
                onChange={(e) => onSelectVariant(e.target.value)}
                className="text-xs px-2.5 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#E7E2D8] text-[#121E1B] focus:outline-none focus:border-[#121E1B] font-mono">
                {selected.models.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
