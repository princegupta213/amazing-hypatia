'use client';

import React from 'react';
import { Circle } from 'lucide-react';
import { useLaunch } from '../../context/LaunchContext';

export default function WaitingForYou() {
  const { state } = useLaunch();

  return (
    <div className="space-y-2 select-none">
      <h3 className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-1.5">
        <Circle className="w-2.5 h-2.5 text-amber-500 fill-amber-500" />
        <span>Waiting For You</span>
      </h3>
      <ul className="space-y-1.5 pl-1">
        {state.waitingForYou.map((task, i) => (
          <li key={i} className="text-[11px] text-zinc-300 font-bold flex items-center gap-2">
            <Circle className="w-3 h-3 text-amber-500 shrink-0" />
            <span>{task}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
