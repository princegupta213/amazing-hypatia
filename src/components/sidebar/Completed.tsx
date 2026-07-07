'use client';

import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useLaunch } from '../../context/LaunchContext';

export default function Completed() {
  const { state } = useLaunch();

  return (
    <div className="space-y-2 select-none">
      <h3 className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-1.5">
        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
        <span>Completed</span>
      </h3>
      <ul className="space-y-1.5 pl-1">
        {state.completed.map((task, i) => (
          <li key={i} className="text-[11px] text-zinc-500 font-light flex items-center gap-2 line-through">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500/60 shrink-0" />
            <span>{task}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
