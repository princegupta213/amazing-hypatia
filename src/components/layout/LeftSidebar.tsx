'use client';

import React from 'react';
import { useLaunch } from '../../context/LaunchContext';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Activity, ShieldAlert, Sparkles, User, Play, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LeftSidebar() {
  const { state } = useLaunch();
  const brain = state.brain;
  const plan = state.plan;
  const score = plan.launchConfidence;

  // Determine trend text deterministically
  const getTrend = () => {
    if (score === 84) return { text: 'Stable', variant: 'default' as const };
    if (score > 84) return { text: `↑ Up +${score - 84}%`, variant: 'success' as const };
    return { text: `↓ Down -${84 - score}%`, variant: 'error' as const };
  };

  // Determine top three risks deterministically
  const getRisks = () => {
    if (brain.targetAudience === 'enterprise') {
      return [
        'Pending SOC2 compliance verification (blocks contracts)',
        'Custom SLA contract reviews (procurement bottleneck)',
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

  return (
    <aside className="w-full lg:w-76 shrink-0 border-r border-zinc-900 bg-zinc-950/20 p-5 space-y-6 overflow-y-auto h-full flex flex-col justify-between scrollbar-thin select-none">
      
      <div className="space-y-6">
        
        {/* ==========================================
            1. TODAY (Greeting & Ava's Status Brief)
           ========================================== */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-6.5 h-6.5 rounded-full bg-violet-650/15 border border-violet-500/20 text-violet-400 flex items-center justify-center font-bold text-[10px]">
              A
            </div>
            <div className="space-y-0.5">
              <div className="text-[10px] text-zinc-550 font-bold uppercase tracking-wider font-mono">Teammate Board</div>
              <h2 className="text-xs font-bold text-zinc-200">Ava is Online</h2>
            </div>
          </div>
          <Card className="p-3.5 bg-zinc-900/10 border border-zinc-900/60 text-[11px] leading-relaxed">
            <div className="text-zinc-200 font-semibold mb-1">Good morning, Prince.</div>
            <p className="text-zinc-400 font-light">
              I am currently reviewing onboarding forms and compiling competitor research. I have surfaced {plan.inboxAlerts.filter(a => !a.resolved).length} decisions requiring your approval.
            </p>
          </Card>
        </div>

        {/* ==========================================
            2. CURRENTLY WORKING (Active Task Queue)
           ========================================== */}
        <div className="space-y-2.5">
          <div className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-1.5 font-mono">
            <Clock className="w-3.5 h-3.5 text-zinc-650" />
            <span>Currently Working</span>
          </div>
          <ul className="space-y-2">
            {plan.activeTasks.map((task, idx) => (
              <li key={idx} className="flex gap-2 items-start text-[10.5px] text-zinc-400 leading-relaxed font-light">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-500 shrink-0 mt-1.5 animate-pulse" />
                <span>{task}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ==========================================
            3. WAITING FOR YOU (Human approvals)
           ========================================== */}
        <div className="space-y-2.5 border-t border-zinc-900/60 pt-4">
          <div className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-1.5 font-mono">
            <User className="w-3.5 h-3.5 text-zinc-650" />
            <span>Waiting For You</span>
          </div>
          <ul className="space-y-2">
            {plan.inboxAlerts.filter(a => !a.resolved).map((alert, idx) => (
              <li key={idx} className="flex gap-2 items-start text-[10.5px] text-zinc-400 leading-relaxed font-light">
                <span className="w-4 h-4 rounded bg-amber-500/5 border border-amber-500/10 flex items-center justify-center text-[9px] text-amber-500 font-bold shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{alert.title}</span>
              </li>
            ))}
            {plan.inboxAlerts.filter(a => !a.resolved).length === 0 && (
              <li className="text-[10px] text-zinc-600 font-light italic">None. All queues resolved!</li>
            )}
          </ul>
        </div>

        {/* ==========================================
            4. CURRENT GOAL (North Star & Confidence)
           ========================================== */}
        <div className="space-y-2.5 border-t border-zinc-900/60 pt-4">
          <div className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-1.5 font-mono">
            <Activity className="w-3.5 h-3.5 text-zinc-650" />
            <span>Current Goal</span>
          </div>

          <Card className="p-4 space-y-3.5 bg-zinc-900/30 border border-zinc-900/60">
            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <div>
                <span className="text-[8px] text-zinc-550 font-bold uppercase tracking-wider font-mono">North Star KPI</span>
                <div className="text-zinc-200 font-bold mt-0.5 leading-snug">{brain.northStar}</div>
              </div>
              <div>
                <span className="text-[8px] text-zinc-550 font-bold uppercase tracking-wider font-mono">Target Metric</span>
                <div className="text-zinc-200 font-bold mt-0.5 leading-snug">{brain.successMetric}</div>
              </div>
            </div>

            <div className="border-t border-zinc-900/60 pt-3 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[8px] text-zinc-500 font-bold uppercase tracking-wider font-mono">Launch Confidence</span>
                <Badge variant={trend.variant} className="text-[8px] font-mono">
                  {trend.text}
                </Badge>
              </div>

              {/* Progress bar */}
              <div className="space-y-1">
                <div className="w-full bg-zinc-950 rounded-full h-1.5 overflow-hidden border border-zinc-900/40 relative">
                  <motion.div 
                    className="bg-gradient-to-r from-violet-650 to-violet-500 h-full rounded-full" 
                    animate={{ width: `${score}%` }} 
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
                <div className="flex justify-between text-[8px] text-zinc-650 font-bold uppercase tracking-wider">
                  <span>Confidence: {score}%</span>
                  <span>Target: 90%+</span>
                </div>
              </div>
            </div>
          </Card>
        </div>

      </div>

      {/* Hand-off info EOD */}
      <div className="pt-4 border-t border-zinc-900 text-[10px] text-zinc-500 font-light leading-relaxed">
        <span>Ava coordinates GTM documents in the background. Hand-off alerts are logged to the Timeline.</span>
      </div>

    </aside>
  );
}
