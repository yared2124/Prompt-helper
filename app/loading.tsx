import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-[#FAF7F2] text-[#121E1B]">
      <div className="relative mb-4">
        <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 opacity-70 blur-[12px] animate-pulse"/>
        <div className="relative w-14 h-14 rounded-2xl bg-[#121E1B] p-[1px] shadow-lg flex items-center justify-center">
          <div className="w-full h-full rounded-[15px] bg-gradient-to-b from-white/30 to-transparent flex items-center justify-center border border-white/30 backdrop-blur-sm">
            <span className="font-serif font-black text-2xl text-[#E2BA70] select-none leading-none">
              P
            </span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 text-sm font-semibold text-[#485450]">
        <Loader2 size={16} className="animate-spin text-[#121E1B]"/>
        <span>Initializing promptHelper studio...</span>
      </div>
    </div>
  );
}
