'use client';

import React from 'react';
import { Card } from '../ui/Card';
import { useLaunch } from '../../context/LaunchContext';

export default function LaunchStrategyTab() {
  const { state, updateState } = useLaunch();
  const { valueProp, personas, pricingModel, channels } = state.launchStrategy;

  const isPersonasHighlighted = state.highlightedFields.includes('personas');
  const isPricingHighlighted = state.highlightedFields.includes('pricing');

  const handleStrategyChange = (field: 'valueProp' | 'personas', val: string) => {
    updateState(prev => ({
      ...prev,
      launchStrategy: { ...prev.launchStrategy, [field]: val }
    }));
  };

  return (
    <div className="space-y-4 animate-fade-in select-none">
      <div className="text-xs font-bold text-zinc-300 font-sans">Launch & Positioning Strategy</div>

      <div className="space-y-3">
        <div className="space-y-1">
          <label className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider block">Value Proposition</label>
          <textarea 
            className={`w-full h-16 bg-zinc-950/50 border border-zinc-850 rounded-xl p-3 text-xs text-zinc-300 focus:outline-none focus:border-violet-500 font-sans resize-none transition-all duration-300 ${
              isPersonasHighlighted ? 'highlight-updated' : ''
            }`}
            value={valueProp}
            onChange={(e) => handleStrategyChange('valueProp', e.target.value)}
          />
        </div>

        <div className="space-y-1">
          <label className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider block">Target Personas Details</label>
          <textarea 
            className={`w-full h-24 bg-zinc-950/50 border border-zinc-850 rounded-xl p-3 text-xs text-zinc-300 focus:outline-none focus:border-violet-500 font-sans resize-none transition-all duration-300 ${
              isPersonasHighlighted ? 'highlight-updated' : ''
            }`}
            value={personas}
            onChange={(e) => handleStrategyChange('personas', e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-1">
        <Card className={`p-3 bg-zinc-900/20 text-[10px] space-y-1 border border-zinc-850/60 transition-all duration-300 ${
          isPricingHighlighted ? 'highlight-updated' : ''
        }`}>
          <div className="font-bold text-zinc-350">Pricing Model Recommended</div>
          <div className="text-zinc-500">{pricingModel}</div>
        </Card>
        <Card className={`p-3 bg-zinc-900/20 text-[10px] space-y-1 border border-zinc-850/60 transition-all duration-300 ${
          isPersonasHighlighted ? 'highlight-updated' : ''
        }`}>
          <div className="font-bold text-zinc-350">Strategic Channels</div>
          <div className="text-zinc-500">{channels}</div>
        </Card>
      </div>
    </div>
  );
}
