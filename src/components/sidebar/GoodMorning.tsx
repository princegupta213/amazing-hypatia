import React from 'react';
import { Bot } from 'lucide-react';

export default function GoodMorning() {
  return (
    <div className="flex items-center gap-3 border-b border-zinc-900/60 pb-4 select-none">
      <div className="w-9 h-9 rounded-xl bg-violet-600/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
        <Bot className="w-4.5 h-4.5 animate-float" />
      </div>
      <div>
        <h2 className="text-xs font-bold text-zinc-150">Good morning, Prince.</h2>
        <p className="text-[10px] text-zinc-500 font-light flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
          <span>Ava is active</span>
        </p>
      </div>
    </div>
  );
}
