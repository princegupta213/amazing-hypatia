'use client';

import React from 'react';
import { useLaunch } from '../../context/LaunchContext';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Award, ShieldAlert, CheckCircle2, AlertTriangle, Play } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface FounderBriefModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function FounderBriefModal({ isOpen, onClose }: FounderBriefModalProps) {
  const { state } = useLaunch();
  const score = state.launchConfidence;
  const aud = state.targetAudience;
  const pref = state.decisionPreference;

  // 1. Launch Status calculation
  const getLaunchStatus = () => {
    if (score >= 90) return { text: 'Optimal (Low Risk)', variant: 'success' as const };
    if (score >= 80) return { text: 'Healthy (Medium Risk)', variant: 'violet' as const };
    return { text: 'Friction Alert (High Risk)', variant: 'warning' as const };
  };

  // 2. Risks mapping
  const getRisks = () => {
    if (aud === 'enterprise') {
      return [
        'Pending SOC2 compliance verification (blocks contracts)',
        'Custom SLA contract reviews (procurement bottleneck)'
      ];
    }
    return [
      'Step 4 onboarding checkout drop-off rate (18%)',
      'Unresolved self-serve pricing decision'
    ];
  };

  // 3. Opportunity mapping
  const getOpportunity = () => {
    if (aud === 'enterprise') {
      return 'Unlock $15k/yr enterprise contracts by clearing SOC2 compliance audits.';
    }
    return 'Bypass step 4 checkout fields to instantly lift conversions (+11% activation).';
  };

  // 4. Waiting decisions list
  const getWaitingDecisions = () => {
    const active = state.inboxAlerts.filter(a => !a.resolved);
    if (active.length === 0) return ['None (Inbox fully resolved)'];
    return active.map(a => a.type + ': ' + a.title.substring(0, 45) + '...');
  };

  // 5. Next recommended action (matches AvaAdvisor)
  const getNextAction = () => {
    if (aud === 'smb') {
      if (pref === 'growth') return 'Deploy onboarding revision B to bypass step 4 checkout.';
      if (pref === 'reliability') return 'Deploy 10% Canary rollout check.';
      return 'Adopt seat-based subscription gates.';
    } else {
      if (pref === 'growth') return 'Confirm pilot logo contracts.';
      if (pref === 'reliability') return 'Approve SOC2 compliance audit.';
      return 'Enforce custom SLA ACV tiers.';
    }
  };

  const status = getLaunchStatus();
  const risks = getRisks();
  const opportunity = getOpportunity();
  const decisions = getWaitingDecisions();
  const nextAction = getNextAction();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm select-none">
          {/* Backdrop Closer */}
          <div className="absolute inset-0" onClick={onClose} />

          {/* Modal Panel */}
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="w-full max-w-lg bg-zinc-950 border border-zinc-900 rounded-3xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.9)] relative overflow-hidden"
          >
            {/* Background highlights */}
            <div className="absolute top-0 right-0 w-36 h-36 rounded-full bg-violet-600/5 blur-3xl -z-10" />

            {/* Header */}
            <div className="flex justify-between items-center border-b border-zinc-900 pb-3 mb-5">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-violet-400" />
                <h3 className="text-sm font-bold text-zinc-150">Founder Briefing (60s Summary)</h3>
              </div>
              <button 
                onClick={onClose}
                className="p-1 rounded-lg text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900 transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body Sections */}
            <div className="space-y-4 text-[11px] leading-relaxed mb-6">
              
              {/* Row 1: Launch Status */}
              <div className="flex justify-between items-center bg-zinc-900/20 p-3 rounded-2xl border border-zinc-900">
                <span className="text-zinc-500 font-bold uppercase text-[9px] tracking-wider font-mono">Launch Status</span>
                <div className="flex items-center gap-2">
                  <Badge variant={status.variant}>{status.text}</Badge>
                  <span className="font-bold text-zinc-300">{score}% Confidence</span>
                </div>
              </div>

              {/* Row 2: Next Recommended Action */}
              <div className="space-y-1 p-3.5 bg-violet-600/5 border border-violet-500/10 rounded-2xl">
                <span className="text-violet-400 font-bold uppercase text-[9px] tracking-wider font-mono flex items-center gap-1">
                  <Play className="w-3 h-3 text-violet-400 fill-violet-400" />
                  <span>Next Recommended Action</span>
                </span>
                <p className="text-zinc-200 font-bold leading-relaxed">{nextAction}</p>
              </div>

              {/* Grid: Risks & Opportunity */}
              <div className="grid grid-cols-2 gap-4">
                {/* Major Risks */}
                <div className="space-y-1.5">
                  <span className="text-zinc-550 font-bold uppercase text-[9px] tracking-wider font-mono flex items-center gap-1">
                    <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
                    <span>Major Risks</span>
                  </span>
                  <ul className="space-y-1.5">
                    {risks.map((risk, i) => (
                      <li key={i} className="text-zinc-400 font-light pl-2 border-l border-zinc-800 leading-snug">
                        {risk}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Biggest Opportunity */}
                <div className="space-y-1.5">
                  <span className="text-zinc-550 font-bold uppercase text-[9px] tracking-wider font-mono flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Biggest Opportunity</span>
                  </span>
                  <p className="text-zinc-400 font-light leading-snug">
                    {opportunity}
                  </p>
                </div>
              </div>

              {/* Decisions Waiting */}
              <div className="space-y-1.5 pt-2 border-t border-zinc-900">
                <span className="text-zinc-550 font-bold uppercase text-[9px] tracking-wider font-mono flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5 text-violet-400" />
                  <span>Human Decisions Waiting</span>
                </span>
                <ul className="space-y-1 pl-2">
                  {decisions.map((dec, i) => (
                    <li key={i} className="text-zinc-400 font-light font-mono text-[10px]">
                      • {dec}
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Footer Action */}
            <div className="flex gap-2">
              <Button variant="primary" className="flex-1 py-2" onClick={onClose}>
                Acknowledge Handoff
              </Button>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
