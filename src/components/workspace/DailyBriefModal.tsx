'use client';

import React from 'react';
import { useLaunch } from '../../context/LaunchContext';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, CheckCircle2, AlertTriangle, Activity, Coffee } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export default function DailyBriefModal() {
  const { state, updateState } = useLaunch();
  const isOpen = state.dailyBriefOpen;
  const plan = state.plan;
  const brain = state.brain;
  const score = plan.launchConfidence;

  const handleClose = () => {
    updateState(prev => ({
      ...prev,
      dailyBriefOpen: false
    }));
  };

  const activeAlertsCount = plan.inboxAlerts.filter(a => !a.resolved).length;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm select-none">
          {/* Backdrop Closer */}
          <div className="absolute inset-0" onClick={handleClose} />

          {/* Modal Panel */}
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 240 }}
            className="w-full max-w-md bg-zinc-950 border border-zinc-900 rounded-3xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.9)] relative overflow-hidden"
          >
            {/* Background glow highlights */}
            <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-violet-600/5 blur-3xl -z-10" />

            {/* Header */}
            <div className="flex justify-between items-center border-b border-zinc-900 pb-3 mb-5">
              <div className="flex items-center gap-2">
                <Coffee className="w-5 h-5 text-violet-400" />
                <h3 className="text-sm font-bold text-zinc-150">Ava&apos;s Daily Briefing</h3>
              </div>
              <button 
                onClick={handleClose}
                className="p-1 rounded-lg text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900 transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content */}
            <div className="space-y-4 text-[11px] leading-relaxed mb-6">
              
              {/* Product context greeting */}
              <p className="text-zinc-400 font-light pl-2 border-l border-violet-500">
                Good morning! I have processed the latest requirements for <strong className="text-zinc-200">{brain.productName}</strong>. Here is the operational summary before we begin today&apos;s cycle.
              </p>

              {/* Grid: Health Status & Decisions Counter */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-zinc-900/20 border border-zinc-900 rounded-2xl flex flex-col justify-between h-20">
                  <span className="text-[8px] text-zinc-550 font-bold uppercase tracking-wider font-mono flex items-center gap-1">
                    <Activity className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Project Health</span>
                  </span>
                  <div className="font-bold text-zinc-200 text-sm mt-1">{score}% Confidence</div>
                </div>

                <div className="p-3 bg-zinc-900/20 border border-zinc-900 rounded-2xl flex flex-col justify-between h-20">
                  <span className="text-[8px] text-zinc-550 font-bold uppercase tracking-wider font-mono flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                    <span>Decisions Waiting</span>
                  </span>
                  <div className="font-bold text-zinc-200 text-sm mt-1">{activeAlertsCount} pending approval</div>
                </div>
              </div>

              {/* Tasks Completed Today */}
              <div className="space-y-1.5 pt-2">
                <span className="text-zinc-550 font-bold uppercase text-[9px] tracking-wider font-mono">Tasks I completed today</span>
                <ul className="space-y-1">
                  {plan.completedTasks.map((task, i) => (
                    <li key={i} className="text-zinc-450 font-light flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Currently Working */}
              <div className="space-y-1.5 pt-2 border-t border-zinc-900">
                <span className="text-zinc-550 font-bold uppercase text-[9px] tracking-wider font-mono">What I&apos;m actively working on</span>
                <ul className="space-y-1">
                  {plan.activeTasks.map((task, i) => (
                    <li key={i} className="text-zinc-400 font-light flex items-start gap-1.5 leading-snug">
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-500 shrink-0 mt-1.5 animate-pulse" />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Close Button */}
            <div className="flex gap-2">
              <Button variant="primary" className="flex-1 py-2.5" onClick={handleClose}>
                Acknowledge Handoff & Start Day
              </Button>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
