'use client';

import React from 'react';
import { useLaunch } from '../../context/LaunchContext';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { ShieldAlert, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LaunchConfidence() {
  const { state } = useLaunch();
  const score = state.launchConfidence;

  // Determine trend text deterministically
  const getTrend = () => {
    if (score === 84) {
      return { text: 'Stable', color: 'text-zinc-500' };
    }
    if (score > 84) {
      return { text: `↑ Up +${score - 84}%`, color: 'text-emerald-400 font-bold' };
    }
    return { text: `↓ Down -${84 - score}%`, color: 'text-red-400 font-bold' };
  };

  // Determine top three risks deterministically
  const getRisks = () => {
    if (state.targetAudience === 'enterprise') {
      return [
        'Pending SOC2 Type II compliance audit verification',
        'Executive custom SLA pricing review agreement',
        'Sales enablement training workshop checklist'
      ];
    }
    return [
      'Step 4 checkout onboarding friction drop-off (18%)',
      'Unresolved self-serve pricing model decision',
      'Customer support GDPR keys training readiness (76%)'
    ];
  };

  const trend = getTrend();
  const risks = getRisks();
  const isHighlighted = state.highlightedFields.includes('kpis') || state.highlightedFields.includes('risks');

  return (
    <Card className={`p-4 space-y-3.5 bg-zinc-900/30 transition-all duration-350 ${
      isHighlighted ? 'highlight-updated' : ''
    }`}>
      
      {/* Header & Score */}
      <div className="flex justify-between items-center select-none">
        <div className="space-y-0.5">
          <div className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider">Launch Confidence</div>
          <motion.div 
            key={score}
            initial={{ scale: 0.96, opacity: 0.8 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="text-2xl font-black text-zinc-100 tracking-tight flex items-baseline gap-1"
          >
            <span>{score}%</span>
            <span className="text-[10px] font-normal text-zinc-550">score</span>
          </motion.div>
        </div>
        <Badge variant={score > 84 ? 'success' : score < 84 ? 'error' : 'default'} className="text-[9px] font-mono">
          {trend.text}
        </Badge>
      </div>

      {/* Animated progress bar with framer-motion */}
      <div className="space-y-1 select-none">
        <div className="w-full bg-zinc-950 rounded-full h-2 overflow-hidden border border-zinc-900/40 relative">
          <motion.div 
            className="bg-gradient-to-r from-violet-650 to-violet-500 h-full rounded-full" 
            animate={{ width: `${score}%` }} 
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
        <div className="flex justify-between text-[8px] text-zinc-650 font-bold uppercase tracking-wider pt-0.5">
          <span>Min: 50%</span>
          <span className="flex items-center gap-1">
            <TrendingUp className="w-3 h-3 text-zinc-650" />
            <span>Target: 90%+</span>
          </span>
        </div>
      </div>

      {/* Top Three Risks list */}
      <div className="space-y-2 border-t border-zinc-900/60 pt-3 select-none">
        <div className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-1.5">
          <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
          <span>Top Three Risks</span>
        </div>
        <ul className="space-y-2">
          {risks.map((risk, idx) => (
            <li key={idx} className="flex gap-2 items-start text-[10px] text-zinc-400 font-light leading-relaxed">
              <span className="w-4 h-4 rounded bg-amber-500/5 border border-amber-500/10 flex items-center justify-center text-[9px] text-amber-500 font-bold shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <span>{risk}</span>
            </li>
          ))}
        </ul>
      </div>

    </Card>
  );
}
