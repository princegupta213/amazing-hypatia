'use client';

import React from 'react';
import { useLaunch } from '../../context/LaunchContext';
import { Badge } from '../ui/Badge';
import { Calendar, CheckCircle2, AlertCircle, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '../ui/Card';

export default function HistoryWorkspace() {
  const { state } = useLaunch();
  const plan = state.plan;

  const isHighlighted = state.highlightedFields.includes('timeline');

  return (
    <div className="space-y-4 animate-fade-in select-none">
      
      {/* SECTION 1: TRUST TIMELINE */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <div className="text-[10px] font-bold text-zinc-300 uppercase tracking-wider font-mono">Decision Trust History</div>
          <span className="text-[9px] text-zinc-550 font-mono">Newest First</span>
        </div>

        {plan.trustTimeline.length === 0 ? (
          <div className="h-28 border border-dashed border-zinc-900 rounded-xl flex flex-col items-center justify-center text-zinc-650 space-y-1.5 p-4 text-center">
            <Calendar className="w-5 h-5 text-zinc-800" />
            <div className="text-xs font-bold text-zinc-550">No decisions logged yet</div>
          </div>
        ) : (
          <div className={`relative border-l-2 border-zinc-900 ml-4 pl-6 space-y-5 transition-all duration-300 ${
            isHighlighted ? 'highlight-updated' : ''
          }`}>
            <AnimatePresence initial={false}>
              {plan.trustTimeline.map((ev) => (
                <motion.div 
                  key={ev.id} 
                  initial={{ opacity: 0, x: -10, height: 0 }}
                  animate={{ opacity: 1, x: 0, height: 'auto' }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="relative group overflow-hidden pb-1"
                >
                  {/* Timeline Bullet Node */}
                  <div className={`absolute w-3 h-3 rounded-full -left-[31px] top-1.5 border border-zinc-950 flex items-center justify-center ${
                    ev.decision === 'Accepted' 
                      ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.3)]' 
                      : 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.3)]'
                  }`} />

                  {/* Timeline Card */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-[9px]">
                      <span className="text-zinc-500 font-mono font-medium">{ev.timestamp}</span>
                      <Badge variant={ev.decision === 'Accepted' ? 'success' : 'error'}>
                        {ev.decision}
                      </Badge>
                      <Badge variant="default" className="text-[8px] py-0 font-mono">
                        {ev.accuracy}
                      </Badge>
                    </div>

                    <div className="text-xs font-bold text-zinc-200">
                      {ev.recommendation}
                    </div>

                    <div className="p-2.5 bg-zinc-900/30 rounded-xl border border-zinc-900/60 text-[10.5px] font-light leading-relaxed text-zinc-400">
                      <div>{ev.outcome}</div>
                      <div className="text-[9px] text-zinc-550 font-mono mt-1 italic flex items-center gap-1">
                        {ev.decision === 'Accepted' ? (
                          <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                        ) : (
                          <AlertCircle className="w-3 h-3 text-red-500" />
                        )}
                        <span>Result status: {ev.result}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* SECTION 2: COMPLETED WORK LOGS */}
      <div className="space-y-3 pt-3 border-t border-zinc-900">
        <div className="text-[10px] font-bold text-zinc-300 uppercase tracking-wider font-mono flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-zinc-650" />
          <span>Completed Task Logs</span>
        </div>

        <Card className="p-3.5 bg-zinc-900/10 border border-zinc-850">
          <ul className="space-y-2">
            {plan.completedTasks.map((task, idx) => (
              <li key={idx} className="flex gap-2 items-center text-[10.5px] text-zinc-400 font-light">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>{task}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

    </div>
  );
}
