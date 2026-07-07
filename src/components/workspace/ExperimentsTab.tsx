'use client';

import React from 'react';
import { Card } from '../ui/Card';
import { useLaunch } from '../../context/LaunchContext';

export default function ExperimentsTab() {
  const { state, updateState } = useLaunch();
  const { headlineA, headlineB, ctrA, ctrB } = state.experiments;

  const handleHeadlineChange = (field: 'headlineA' | 'headlineB', val: string) => {
    updateState(prev => ({
      ...prev,
      experiments: { ...prev.experiments, [field]: val }
    }));
  };

  return (
    <div className="space-y-4 animate-fade-in select-none">
      <div className="text-xs font-bold text-zinc-300">Onboarding & Copy Experiment Cards</div>

      <div className="space-y-4">
        <Card className="p-4 bg-zinc-900/25 border border-zinc-850 space-y-3">
          <div className="flex justify-between items-center text-[10px] font-bold text-zinc-300 border-b border-zinc-900 pb-1.5">
            <span>Landing Page Headline A/B</span>
            <span className="text-[8px] text-zinc-500 font-mono">Statistical lift</span>
          </div>
          
          <div className="space-y-3">
            {/* Version A */}
            <div className="space-y-1">
              <div className="flex justify-between text-[9px] text-zinc-500 font-mono font-bold uppercase">
                <span>Version A (Control)</span>
                <span>{ctrA}</span>
              </div>
              <input 
                type="text"
                className="w-full bg-zinc-950/40 border border-zinc-850 rounded-xl px-2.5 py-1.5 text-xs text-zinc-400 focus:outline-none focus:border-violet-500"
                value={headlineA}
                onChange={(e) => handleHeadlineChange('headlineA', e.target.value)}
              />
            </div>

            {/* Version B */}
            <div className="space-y-1">
              <div className="flex justify-between text-[9px] text-violet-400 font-mono font-bold uppercase">
                <span>Version B (Recommended)</span>
                <span>{ctrB}</span>
              </div>
              <input 
                type="text"
                className="w-full bg-zinc-950/40 border border-violet-500/20 bg-violet-600/5 rounded-xl px-2.5 py-1.5 text-xs text-violet-400 focus:outline-none focus:border-violet-500 border-l-2 border-l-violet-500 font-semibold"
                value={headlineB}
                onChange={(e) => handleHeadlineChange('headlineB', e.target.value)}
              />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
