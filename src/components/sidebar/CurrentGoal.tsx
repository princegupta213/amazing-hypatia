'use client';

import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { useLaunch } from '../../context/LaunchContext';

export default function CurrentGoal() {
  const { state } = useLaunch();
  const { targetMetric, deadline, progress, blockedBy } = state.currentGoal;

  const isHighlighted = state.highlightedFields.includes('kpis') || state.highlightedFields.includes('risks');

  return (
    <div className="space-y-2 select-none">
      <div className="flex justify-between items-center">
        <h3 className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider">Current Goal</h3>
        <Badge variant="violet" className="text-[8px] py-0">{progress}% Progress</Badge>
      </div>
      <Card className={`p-3.5 space-y-3 bg-zinc-900/30 transition-all duration-300 ${isHighlighted ? 'highlight-updated' : ''}`}>
        <div className="space-y-0.5">
          <div className="text-xs font-bold text-zinc-200">Target Metric</div>
          <div className="text-[10px] text-zinc-400 font-light leading-snug">{targetMetric}</div>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-zinc-950 rounded-full h-1.5 overflow-hidden">
          <div className="bg-violet-600 h-full rounded-full" style={{ width: `${progress}%` }} />
        </div>
        
        <div className="flex justify-between text-[9px] text-zinc-500 font-mono pt-0.5">
          <span>Deadline: {deadline}</span>
          <span className="text-amber-500 font-bold">Blocked: {blockedBy}</span>
        </div>
      </Card>
    </div>
  );
}
