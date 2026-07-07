'use client';

import React, { useState } from 'react';
import { Sparkles, ArrowRight, X, ShieldAlert, Award } from 'lucide-react';
import { useLaunch } from '../../context/LaunchContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

export default function AvaAdvisor() {
  const { state } = useLaunch();
  const [showAdvice, setShowAdvice] = useState(false);

  // Helper to generate deterministic recommendations based on audience & preference
  const getAvaAdvice = () => {
    const aud = state.brain.targetAudience;
    const pref = state.brain.decisionPreference;

    if (aud === 'smb') {
      if (pref === 'growth') {
        return {
          recommendation: 'Deploy onboarding flow revision B & run freemium copy tests.',
          reasoning: 'SMB growth requires rapid user activation. Step 4 onboarding friction is currently reducing conversions. Resolving this should take priority before optimizing pricing margins.',
          tradeoffs: 'Slightly higher customer support ticket volume due to freemium tier signups.',
          impact: 'Activation rate increase of +11%, Launch Confidence lift from 84% to 91%.'
        };
      } else if (pref === 'reliability') {
        return {
          recommendation: 'Schedule 10% Canary Uptime rollout & execute GDPR database audits.',
          reasoning: 'Reliability-first focus requires safeguarding system performance for self-serve users. Slower rollout isolates incidents before broad user impact.',
          tradeoffs: 'Launch timeline delayed by 5 days, slowing down initial market feedback loops.',
          impact: 'Zero broad-scale outages, Canary Uptime Uptime > 99.99%.'
        };
      } else {
        // profit
        return {
          recommendation: 'Transition to upfront subscription paywall & add seat-based expansion gates.',
          reasoning: 'SMB profit margins scale with higher average pricing. Enforcing upfront billing filters out high-overhead support accounts.',
          tradeoffs: 'Initial activation rates will drop by ~15% due to upfront credit card requirement.',
          impact: 'Average pricing metrics increase from $29 to $79/mo, margin optimization.'
        };
      }
    } else {
      // enterprise
      if (pref === 'growth') {
        return {
          recommendation: 'Launch invitation-only beta & deploy direct executive sales campaigns.',
          reasoning: 'Enterprise growth is driven by early high-value customer testimonials. Lock in 3 pilot logo reference accounts before broad rollout.',
          tradeoffs: 'Requires high manual engineering support to custom-onboard early pilot contracts.',
          impact: '3 reference customer case studies, pipeline value boost.'
        };
      } else if (pref === 'reliability') {
        return {
          recommendation: 'Complete SOC2 compliance verification & postpone release by 15 days.',
          reasoning: 'Enterprise buyers are blocked by security compliance audits. Securing SOC2 certification solves the primary conversion gate.',
          tradeoffs: 'Postpones immediate Q3 rollout targets and delays contract billing cycles.',
          impact: 'Compliance verified, security risk reduced to zero.'
        };
      } else {
        // profit
        return {
          recommendation: 'Enforce custom ACV contract floors & upsell premium SLA support tiers.',
          reasoning: 'Enterprise profitability is maximized through SLA expansion. Custom contracts enable pricing based on corporate capacity.',
          tradeoffs: 'Longer sales cycles due to corporate legal and procurement review queues.',
          impact: 'Average contract values increase to $35,000/year.'
        };
      }
    }
  };

  const advice = getAvaAdvice();

  return (
    <Card className="p-4 bg-violet-650/5 border border-violet-500/10 space-y-3 relative overflow-hidden select-none">
      <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-violet-500/5 blur-2xl -z-10" />
      
      <div className="flex justify-between items-center">
        <div className="text-[10px] font-bold text-violet-400 uppercase tracking-wider flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Advisor: What would Ava do?</span>
        </div>
        {showAdvice && (
          <button 
            onClick={() => setShowAdvice(false)}
            className="text-zinc-500 hover:text-zinc-300 p-0.5 rounded transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!showAdvice ? (
          <motion.div
            key="button-prompt"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.15 }}
            className="space-y-3"
          >
            <p className="text-[11px] text-zinc-400 font-light leading-relaxed">
              Ask Ava for recommendation plans aligned with your active Target Audience (<strong className="text-zinc-300 capitalize">{state.brain.targetAudience}</strong>) and Preference (<strong className="text-zinc-300 capitalize">{state.brain.decisionPreference}</strong>).
            </p>
            <Button 
              variant="primary" 
              className="w-full gap-1.5 group py-2"
              onClick={() => setShowAdvice(true)}
            >
              <span>What would Ava do?</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Button>
          </motion.div>
        ) : (
          <motion.div
            key="advice-details"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-3 overflow-hidden text-[11px] leading-relaxed pt-1"
          >
            {/* Recommendation statement */}
            <div className="space-y-0.5">
              <span className="text-[8px] text-zinc-550 font-bold uppercase tracking-wider font-mono">Ava&apos;s Recommendation</span>
              <p className="text-zinc-200 font-bold leading-relaxed">{advice.recommendation}</p>
            </div>

            {/* Reasoning details */}
            <div className="space-y-0.5">
              <span className="text-[8px] text-zinc-550 font-bold uppercase tracking-wider font-mono">Reasoning</span>
              <p className="text-zinc-400 font-light leading-relaxed">{advice.reasoning}</p>
            </div>

            {/* Tradeoffs */}
            <div className="space-y-0.5">
              <span className="text-[8px] text-zinc-550 font-bold uppercase tracking-wider font-mono flex items-center gap-1">
                <ShieldAlert className="w-3 h-3 text-amber-500" />
                <span>Tradeoffs</span>
              </span>
              <p className="text-zinc-400 font-light leading-relaxed">{advice.tradeoffs}</p>
            </div>

            {/* Expected Impact */}
            <div className="p-2.5 bg-violet-650/15 border border-violet-500/20 rounded-xl space-y-0.5">
              <span className="text-[8px] text-violet-400 font-bold uppercase tracking-wider font-mono flex items-center gap-1">
                <Award className="w-3 h-3 text-violet-400" />
                <span>Expected Impact</span>
              </span>
              <p className="text-violet-300 font-semibold leading-relaxed">{advice.impact}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </Card>
  );
}
