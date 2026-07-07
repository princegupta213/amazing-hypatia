'use client';

import React from 'react';
import { useLaunch } from '../../context/LaunchContext';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Sparkles, TrendingUp, HelpCircle } from 'lucide-react';
import { Button } from '../ui/Button';

export default function GrowthWorkspace() {
  const { state, updateState, triggerToast } = useLaunch();
  const plan = state.plan;

  const isMsgHighlighted = state.highlightedFields.includes('messaging');
  const isKpiHighlighted = state.highlightedFields.includes('kpis');

  const updateCopy = (field: 'headline' | 'emailSubject', value: string) => {
    updateState(prev => ({
      ...prev,
      plan: {
        ...prev.plan,
        messaging: {
          ...prev.plan.messaging,
          [field]: value
        }
      }
    }));
  };

  const updateExp = (field: 'headlineA' | 'headlineB', value: string) => {
    updateState(prev => ({
      ...prev,
      plan: {
        ...prev.plan,
        experiments: {
          ...prev.plan.experiments,
          [field]: value
        }
      }
    }));
  };

  const handleSuggestCopy = () => {
    triggerToast('Ava is drafting marketing copy optimizations...', 'info');
    setTimeout(() => {
      updateCopy('headline', 'Instantly unlock emergency credit limits from your asset portfolio.');
      triggerToast('Ava completed marketing copy rewrite.', 'success');
    }, 800);
  };

  return (
    <div className="space-y-4 animate-fade-in select-none">
      
      {/* SECTION 1: ACTIVE GTM COPY */}
      <div className={`space-y-3 transition-all duration-300 ${isMsgHighlighted ? 'highlight-updated' : ''}`}>
        <div className="flex justify-between items-center">
          <div className="text-[10px] font-bold text-zinc-300 uppercase tracking-wider font-mono">Active GTM Copy</div>
          <Button variant="ghost" className="text-[9px] py-0 text-violet-400 cursor-pointer" onClick={handleSuggestCopy}>
            + Propose Copy Rewrite
          </Button>
        </div>

        <Card className="p-4 bg-zinc-900/10 border border-zinc-850 space-y-3">
          <div className="space-y-1.5">
            <label className="text-[8px] text-zinc-550 font-bold uppercase tracking-wider block">Landing Page Headline</label>
            <input 
              type="text"
              className="w-full bg-zinc-950/40 border border-zinc-850 rounded-xl px-2.5 py-1.5 text-xs text-zinc-200 font-semibold focus:outline-none focus:border-violet-500"
              value={plan.messaging.headline}
              onChange={(e) => updateCopy('headline', e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[8px] text-zinc-550 font-bold uppercase tracking-wider block">Email Subject Line</label>
            <input 
              type="text"
              className="w-full bg-zinc-950/40 border border-zinc-850 rounded-xl px-2.5 py-1.5 text-xs text-zinc-350 focus:outline-none focus:border-violet-500"
              value={plan.messaging.emailSubject}
              onChange={(e) => updateCopy('emailSubject', e.target.value)}
            />
          </div>
        </Card>
      </div>

      {/* SECTION 2: A/B EXPERIMENTS */}
      <div className={`space-y-3 pt-2 border-t border-zinc-900 transition-all duration-300 ${isKpiHighlighted ? 'highlight-updated' : ''}`}>
        <div className="text-[10px] font-bold text-zinc-300 uppercase tracking-wider font-mono flex items-center gap-1">
          <TrendingUp className="w-3.5 h-3.5 text-zinc-650" />
          <span>Active A/B Experiments</span>
        </div>

        <div className="grid grid-cols-2 gap-3 text-[11px]">
          {/* Variant A */}
          <Card className="p-3.5 bg-zinc-900/10 border border-zinc-850 space-y-2">
            <div className="flex justify-between items-center">
              <Badge variant="default" className="text-[8px] font-mono py-0">Variant A</Badge>
              <span className="text-[9px] font-bold text-zinc-400">{plan.experiments.ctrA}</span>
            </div>
            <textarea
              className="w-full bg-zinc-950/40 border border-zinc-850 rounded-lg p-2 text-[10.5px] text-zinc-300 font-light focus:outline-none focus:border-violet-500 resize-none h-14"
              value={plan.experiments.headlineA}
              onChange={(e) => updateExp('headlineA', e.target.value)}
            />
          </Card>

          {/* Variant B */}
          <Card className="p-3.5 bg-zinc-900/10 border border-zinc-850 space-y-2 border-l-2 border-l-violet-500">
            <div className="flex justify-between items-center">
              <Badge variant="violet" className="text-[8px] font-mono py-0">Variant B (Winner)</Badge>
              <span className="text-[9px] font-bold text-violet-400">{plan.experiments.ctrB}</span>
            </div>
            <textarea
              className="w-full bg-zinc-950/40 border border-zinc-850 rounded-lg p-2 text-[10.5px] text-zinc-300 font-light focus:outline-none focus:border-violet-500 resize-none h-14"
              value={plan.experiments.headlineB}
              onChange={(e) => updateExp('headlineB', e.target.value)}
            />
          </Card>
        </div>
      </div>

    </div>
  );
}
