'use client';

import React from 'react';
import { useLaunch } from '../../context/LaunchContext';

export default function PrdTab() {
  const { state, updateState } = useLaunch();
  const { objectives, userStories, criteria } = state.brain.prd;

  const handlePrdChange = (field: 'objectives' | 'userStories' | 'criteria', val: string) => {
    updateState(prev => ({
      ...prev,
      brain: {
        ...prev.brain,
        prd: { ...prev.brain.prd, [field]: val }
      }
    }));
  };

  return (
    <div className="space-y-4 animate-fade-in select-none">
      <div className="text-xs font-bold text-zinc-300">Product Requirement Document (PRD)</div>
      
      <div className="space-y-3">
        <div className="space-y-1">
          <label className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider block">Objectives</label>
          <input 
            type="text"
            className="w-full bg-zinc-950/50 border border-zinc-850 rounded-xl px-3 py-2 text-xs text-zinc-300 focus:outline-none focus:border-violet-500"
            value={objectives}
            onChange={(e) => handlePrdChange('objectives', e.target.value)}
          />
        </div>

        <div className="space-y-1">
          <label className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider block">User Stories</label>
          <textarea 
            className="w-full h-24 bg-zinc-950/50 border border-zinc-850 rounded-xl p-3 text-xs text-zinc-350 focus:outline-none focus:border-violet-500 font-sans resize-none"
            value={userStories}
            onChange={(e) => handlePrdChange('userStories', e.target.value)}
          />
        </div>

        <div className="space-y-1">
          <label className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider block">Acceptance Criteria</label>
          <textarea 
            className="w-full h-24 bg-zinc-950/50 border border-zinc-850 rounded-xl p-3 text-xs text-zinc-350 focus:outline-none focus:border-violet-500 font-sans resize-none"
            value={criteria}
            onChange={(e) => handlePrdChange('criteria', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
