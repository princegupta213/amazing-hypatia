'use client';

import React from 'react';
import { Sparkles } from 'lucide-react';
import { Card } from '../ui/Card';
import { useLaunch } from '../../context/LaunchContext';

export default function BeforeYouLeave() {
  const { state } = useLaunch();

  return (
    <Card className="p-3 bg-violet-600/5 border-violet-500/10 space-y-2 select-none">
      <div className="flex items-center gap-1.5 text-[9px] font-bold text-violet-400 uppercase tracking-wider">
        <Sparkles className="w-3 h-3" />
        <span>Before you leave today</span>
      </div>
      <p className="text-[10px] text-zinc-400 font-light leading-relaxed">
        {state.beforeYouLeaveToday}
      </p>
    </Card>
  );
}
