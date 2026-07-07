'use client';

import React from 'react';
import { Card } from '../ui/Card';
import { useLaunch } from '../../context/LaunchContext';

export default function ResearchTab() {
  const { state, updateState } = useLaunch();
  const { competitors, swot, gap, tam } = state.brain.research;

  const handleCompetitorsChange = (val: string) => {
    updateState(prev => ({
      ...prev,
      brain: {
        ...prev.brain,
        research: { ...prev.brain.research, competitors: val }
      }
    }));
  };

  const handleSwotChange = (val: string) => {
    updateState(prev => ({
      ...prev,
      brain: {
        ...prev.brain,
        research: { ...prev.brain.research, swot: val }
      }
    }));
  };

  return (
    <div className="space-y-4 animate-fade-in select-none">
      <div className="text-xs font-bold text-zinc-300">Competitor Matrix & SWOT Details</div>
      
      <div className="space-y-3">
        <div className="space-y-1">
          <label className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider block">Competitor Landscape</label>
          <input 
            type="text"
            className="w-full bg-zinc-950/50 border border-zinc-850 rounded-xl px-3 py-2 text-xs text-zinc-300 focus:outline-none focus:border-violet-500"
            value={competitors}
            onChange={(e) => handleCompetitorsChange(e.target.value)}
          />
        </div>

        <div className="space-y-1">
          <label className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider block">SWOT Analysis Profile</label>
          <textarea 
            className="w-full h-32 bg-zinc-950/50 border border-zinc-850 rounded-xl p-3 text-xs text-zinc-300 focus:outline-none focus:border-violet-500 font-mono resize-none leading-relaxed"
            value={swot}
            onChange={(e) => handleSwotChange(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-1">
        <Card className="p-3 bg-zinc-900/20 text-[10px] space-y-1 border border-zinc-850/60">
          <div className="font-bold text-zinc-350">Underserved Segment Gap</div>
          <div className="text-zinc-500">{gap}</div>
        </Card>
        <Card className="p-3 bg-zinc-900/20 text-[10px] space-y-1 border border-zinc-850/60">
          <div className="font-bold text-zinc-350">Market Opportunity Size</div>
          <div className="text-zinc-500">{tam}</div>
        </Card>
      </div>
    </div>
  );
}
