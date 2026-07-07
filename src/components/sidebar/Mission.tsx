'use client';

import React from 'react';
import { Target } from 'lucide-react';
import { useLaunch } from '../../context/LaunchContext';

export default function Mission() {
  const { state } = useLaunch();

  return (
    <div className="space-y-1.5 select-none">
      <h3 className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-1">
        <Target className="w-3 h-3 text-zinc-650" />
        <span>Mission</span>
      </h3>
      <div className="text-xs font-bold text-zinc-200 pl-1">
        {state.mission}
      </div>
    </div>
  );
}
