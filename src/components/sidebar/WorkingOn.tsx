'use client';

import React from 'react';
import { Clock } from 'lucide-react';
import { useLaunch } from '../../context/LaunchContext';

export default function WorkingOn() {
  const { state } = useLaunch();

  return (
    <div className="space-y-2 select-none">
      <h3 className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-1.5">
        <Clock className="w-3 h-3 text-violet-400" />
        <span>Working On</span>
      </h3>
      <ul className="space-y-1.5 pl-1">
        {state.workingOn.map((task, i) => (
          <li key={i} className="text-[11px] text-zinc-300 font-light flex items-start gap-2">
            <span className="w-1 h-1 bg-violet-400 rounded-full mt-1.5 animate-pulse shrink-0"></span>
            <span>{task}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
