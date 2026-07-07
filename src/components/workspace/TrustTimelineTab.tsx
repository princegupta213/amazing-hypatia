'use client';

import React from 'react';
import { useLaunch } from '../../context/LaunchContext';
import { Badge } from '../ui/Badge';
import { Calendar, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TrustTimelineTab() {
  const { state } = useLaunch();

  const isHighlighted = state.highlightedFields.includes('timeline');

  return (
    <div className="space-y-4 animate-fade-in select-none">
      <div className="flex justify-between items-center">
        <div className="text-xs font-bold text-zinc-300">Decision Trust Timeline</div>
        <span className="text-[10px] text-zinc-500 font-mono">Newest First</span>
      </div>
      
      {state.trustTimeline.length === 0 ? (
        <div className="h-32 border border-dashed border-zinc-900 rounded-xl flex flex-col items-center justify-center text-zinc-650 space-y-2 p-5 text-center">
          <Calendar className="w-6 h-6 text-zinc-850" />
          <div className="text-xs font-bold text-zinc-500">No decisions logged yet</div>
          <div className="text-[10px]">Your approved recommendations will populate this timeline.</div>
        </div>
      ) : (
        <div className={`relative border-l-2 border-zinc-900 ml-4 pl-6 space-y-5 transition-all duration-300 ${
          isHighlighted ? 'highlight-updated' : ''
        }`}>
          <AnimatePresence initial={false}>
            {state.trustTimeline.map((ev) => (
              <motion.div 
                key={ev.id} 
                initial={{ opacity: 0, x: -15, height: 0 }}
                animate={{ opacity: 1, x: 0, height: 'auto' }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="relative group overflow-hidden pb-1"
              >
                
                {/* Timeline Bullet Node */}
                <div className={`absolute w-3 h-3 rounded-full -left-[31px] top-1.5 border border-zinc-950 flex items-center justify-center ${
                  ev.decision === 'Accepted' 
                    ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.3)]' 
                    : 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.3)]'
                }`} />

                {/* Timeline Card */}
                <div className="space-y-2">
                  {/* Meta details header */}
                  <div className="flex flex-wrap items-center gap-2 text-[10px]">
                    <span className="text-zinc-500 font-mono font-medium">{ev.timestamp}</span>
                    <Badge variant={ev.decision === 'Accepted' ? 'success' : 'error'}>
                      {ev.decision}
                    </Badge>
                    <Badge variant="violet" className="text-[8px] py-0 font-mono">
                      {ev.accuracy}
                    </Badge>
                  </div>

                  {/* Recommendation statement */}
                  <div className="text-xs font-bold text-zinc-200">
                    {ev.recommendation}
                  </div>

                  {/* Simulated Outcome values */}
                  <div className="p-2.5 bg-zinc-900/30 rounded-xl border border-zinc-900/60 text-[10.5px] font-light leading-relaxed text-zinc-400">
                    <div className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider font-mono mb-0.5">Outcome Result</div>
                    <div>{ev.outcome}</div>
                    <div className="text-[9px] text-zinc-500 font-mono mt-1 italic flex items-center gap-1">
                      {ev.decision === 'Accepted' ? (
                        <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                      ) : (
                        <AlertCircle className="w-3 h-3 text-red-500" />
                      )}
                      <span>Result code: {ev.result}</span>
                    </div>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
