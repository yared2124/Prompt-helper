"use client";

import { BookmarkCheck, Github } from "lucide-react";

interface HeaderProps {
  savedCount: number;
  onOpenLibrary: () => void;
}

export default function Header({ savedCount, onOpenLibrary }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/90 border-b border-[#E7E2D8] backdrop-blur-md transition-colors">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        {/* Brand and Subtitle */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* "P"Icon matching reference image */}
          <div
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#121E1B] border border-[#263833] flex items-center justify-center shadow-sm shrink-0 transition-transform hover:scale-105 cursor-pointer"title="promptHelper"aria-label="promptHelper">
            <span className="font-serif font-black text-sm sm:text-base text-[#E2BA70] select-none leading-none">
              P
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
            <span className="font-bold text-xs sm:text-sm tracking-tight text-[#121E1B]">
              AI-Native Prompt Architect
            </span>
            <span className="text-[10px] sm:text-xs text-[#55635F]">
              Built by{" "}
              <a
                href="https://t.me/Techyada21"target="_blank"rel="noopener noreferrer"className="font-bold text-black hover:underline hover:text-[#1A5343] transition-colors"title="Visit @TechYada21 on Telegram">
                @TechYada21
              </a>
            </span>
            
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Library Button */}
          <button
            onClick={onOpenLibrary}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-[#E6E1D7] hover:border-[#121E1B]/30 text-xs font-semibold text-[#14201D] transition-all shadow-[0_1px_4px_rgba(20,30,25,0.03)]"title="Open Saved Prompts Library">
            <BookmarkCheck
              size={15}
              className="text-[#1B4D3E]"/>
            <span className="hidden sm:inline">Library</span>
            {savedCount > 0 && (
              <span className="bg-[#121E1B] text-white text-[10px] font-bold rounded-full min-w-5 h-5 px-1 flex items-center justify-center shadow-sm">
                {savedCount > 99 ? "99+": savedCount}
              </span>
            )}
          </button>

          {/* GitHub / Showcase link styled like the "Continue with GitHub"pill in the image */}
          <a
            href="https://github.com/yared2124/Prompt-helper"target="_blank"rel="noopener noreferrer"className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#121E1B] hover:bg-[#1E332E] text-white text-xs font-semibold shadow-sm transition-all"title="View on GitHub">
            <Github size={15} />
            <span className="hidden md:inline">GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
}
