'use client';

import React, { useState } from 'react';
import { 
  AlertOctagon, CheckCircle2, ShieldAlert, 
  MessageSquare, AlertCircle, RefreshCw, X, Send, Loader2, Sparkles 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardTitle } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { useLaunch, InboxAlert } from '../../context/LaunchContext';

export default function CenterInbox() {
  const { state, updateState, triggerToast } = useLaunch();
  const [activeDiscussAlert, setActiveDiscussAlert] = useState<InboxAlert | null>(null);
  const [mockMessage, setMockMessage] = useState('');
  const [loadingAlertId, setLoadingAlertId] = useState<number | null>(null);

  // Handle resolving alerts with side effects (Consistency Engine simulations)
  const handleResolveAlert = (id: number) => {
    updateState(prev => {
      // Find the alert
      const targetAlert = prev.plan.inboxAlerts.find(a => a.id === id);
      if (!targetAlert) return prev;

      // Prepare updates
      const updatedStrategy = { ...prev.plan.launchStrategy };
      const updatedTimeline = [...prev.plan.trustTimeline];
      let updatedConfidence = prev.plan.launchConfidence;
      let updatedChecklist = [...prev.plan.checklist];

      const getFormattedTime = () => {
        return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      };

      if (id === 1) {
        // Onboarding Anomaly Resolution
        updatedConfidence = 91;
        updatedTimeline.unshift({
          id: Date.now(),
          recommendation: 'Deploy onboarding flow layout revision',
          decision: 'Accepted',
          result: 'Success Match',
          outcome: 'Launch success improved (+11% activation lift)',
          accuracy: 'Prediction matched outcome',
          timestamp: getFormattedTime()
        });
      } else if (id === 2) {
        // Pricing Conflict Resolution
        updatedStrategy.pricingModel = 'Enterprise Pricing Model ($499/mo)';
        updatedTimeline.unshift({
          id: Date.now(),
          recommendation: 'Switch pricing model to match Enterprise segment',
          decision: 'Accepted',
          result: 'Success Match',
          outcome: 'GTM deliverables synchronized and pricing aligned',
          accuracy: 'Prediction matched outcome',
          timestamp: getFormattedTime()
        });
      } else if (id === 3) {
        // Escalate Pricing Selection
        updatedStrategy.pricingModel = 'Strategy B: Usage-based (High Adoption)';
        updatedTimeline.unshift({
          id: Date.now(),
          recommendation: 'Adopt pricing Strategy B (High Adoption)',
          decision: 'Accepted',
          result: 'Success Match',
          outcome: 'Average contract values optimized for market adoption',
          accuracy: 'Prediction matched outcome',
          timestamp: getFormattedTime()
        });
      } else if (id === 4) {
        // Timeline shift approval
        updatedChecklist = prev.plan.checklist.map(item => ({
          ...item,
          task: item.task + ' (Delayed +5d)'
        }));
        updatedTimeline.unshift({
          id: Date.now(),
          recommendation: 'Delay rollout by 5 days',
          decision: 'Accepted',
          result: 'Success Match',
          outcome: 'Checklists and departmental targets rescheduled',
          accuracy: 'Prediction matched outcome',
          timestamp: getFormattedTime()
        });
      }

      return {
        ...prev,
        plan: {
          ...prev.plan,
          launchConfidence: updatedConfidence,
          launchStrategy: updatedStrategy,
          trustTimeline: updatedTimeline,
          checklist: updatedChecklist,
          inboxAlerts: prev.plan.inboxAlerts.map(a => a.id === id ? { ...a, resolved: true } : a)
        }
      };
    });

    // Close discuss modal if open
    if (activeDiscussAlert?.id === id) {
      setActiveDiscussAlert(null);
    }
  };

  // Coordinated resolution loading loop
  const handleResolveAlertWithLoading = (id: number) => {
    setLoadingAlertId(id);
    setTimeout(() => {
      handleResolveAlert(id);
      setLoadingAlertId(null);

      // Trigger user-facing success notifications
      const messages: Record<number, string> = {
        1: 'Ava updated onboarding flow layouts to bypass step 4.',
        2: 'Ava aligned GTM assets to Custom Tiers.',
        3: 'Ava applied Strategy B (Usage-based pricing).',
        4: 'Ava delayed project rollout and shifted timelines (+5d).'
      };
      triggerToast(messages[id] || 'Ava has completed the requested changes.', 'success');
    }, 750);
  };

  const handleIgnoreAlert = (id: number) => {
    updateState(prev => {
      // Find the alert
      const targetAlert = prev.plan.inboxAlerts.find(a => a.id === id);
      if (!targetAlert) return prev;

      const updatedTimeline = [...prev.plan.trustTimeline];
      const getFormattedTime = () => {
        return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      };

      if (id === 1) {
        // Ignoring onboarding fix reduces conversion/activation
        updatedTimeline.unshift({
          id: Date.now(),
          recommendation: 'Deploy onboarding flow layout revision',
          decision: 'Rejected',
          result: 'Conversion dropped',
          outcome: 'Activation fell (-6% conversion drop-off)',
          accuracy: 'Prediction matched outcome',
          timestamp: getFormattedTime()
        });
      }

      return {
        ...prev,
        plan: {
          ...prev.plan,
          trustTimeline: updatedTimeline,
          inboxAlerts: prev.plan.inboxAlerts.map(a => a.id === id ? { ...a, resolved: true } : a)
        }
      };
    });

    triggerToast('Recommendation ignored. Ava logged result to Trust Timeline.', 'info');
  };

  const activeAlerts = state.plan.inboxAlerts.filter(a => !a.resolved);

  return (
    <section className="flex-1 border-r border-zinc-900 bg-zinc-950/10 p-5 space-y-6 overflow-y-auto h-full scrollbar-thin select-none relative">
      
      {/* Section Header */}
      <div className="flex justify-between items-center border-b border-zinc-900/60 pb-4">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-violet-400" />
          <h2 className="text-sm font-bold text-zinc-100">Escalations Pending Your Sign-off</h2>
        </div>
        <span className="text-[10px] text-zinc-500 font-mono">
          {activeAlerts.length} Decisions Required
        </span>
      </div>

      {state.consistencyImpact && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="p-4 rounded-2xl bg-violet-650/5 border border-violet-500/10 space-y-2 text-[11px] leading-relaxed text-zinc-350 relative overflow-hidden"
        >
          <div className="text-[9px] font-bold text-violet-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ava Recalculated Alignment</span>
          </div>
          <div>
            <strong className="text-zinc-200">Alignment Action:</strong> {state.consistencyImpact.what}
          </div>
          <div>
            <strong className="text-zinc-200">Ava&apos;s Rationale:</strong> {state.consistencyImpact.why}
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1.5 items-center">
            <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider font-mono mr-1">Updated Workspaces:</span>
            {state.consistencyImpact.affected.map((doc, idx) => (
              <Badge key={idx} variant="violet" className="text-[8px] py-0">{doc}</Badge>
            ))}
          </div>
        </motion.div>
      )}

      {/* Inbox Cards list */}
      <div className="space-y-4 overflow-hidden">
        <AnimatePresence initial={false}>
          {activeAlerts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="h-48 border border-dashed border-zinc-900 rounded-2xl flex flex-col items-center justify-center text-zinc-650 space-y-2 p-5 text-center"
            >
              <CheckCircle2 className="w-8 h-8 text-zinc-800" />
              <div className="text-xs font-bold text-zinc-500">All task logs fully resolved</div>
              <div className="text-[10px] font-light">I have completed everything I can. Ava is working in the background.</div>
            </motion.div>
          ) : (
            activeAlerts.map((alert) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, y: 15, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ 
                  opacity: 0, 
                  height: 0, 
                  marginBottom: 0, 
                  scale: 0.96, 
                  transition: { duration: 0.2, ease: 'easeInOut' } 
                }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <Card 
                  className={`hover:border-zinc-850 transition-all border-l-4 bg-zinc-950/20 mb-4 ${
                    alert.variant === 'danger' ? 'border-l-red-500 font-medium' :
                    alert.variant === 'warning' ? 'border-l-amber-500 font-medium' :
                    alert.variant === 'violet' ? 'border-l-violet-650 font-medium' : 'border-l-zinc-700'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                          alert.variant === 'danger' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                          alert.variant === 'warning' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                          alert.variant === 'violet' ? 'bg-violet-500/10 text-violet-400 border-violet-500/20' :
                          'bg-zinc-900 text-zinc-400 border-zinc-800'
                        }`}>
                          {alert.type === 'Anomaly' ? <AlertOctagon className="w-4.5 h-4.5" /> :
                           alert.type === 'Conflict' ? <AlertCircle className="w-4.5 h-4.5" /> :
                           alert.type === 'Escalate' ? <ShieldAlert className="w-4.5 h-4.5" /> :
                           <RefreshCw className="w-4.5 h-4.5" />}
                        </div>
                        <div className="space-y-1">
                          <div className="text-[10px] text-zinc-500 font-mono">{alert.time}</div>
                          <CardTitle className="text-zinc-200">{alert.title}</CardTitle>
                        </div>
                      </div>
                      <Badge variant={alert.variant === 'danger' ? 'error' : alert.variant}>{alert.type}</Badge>
                    </div>

                    {/* Diagnostic Details */}
                    <div className="p-3.5 bg-zinc-900/40 rounded-xl border border-zinc-900 text-[11px] space-y-2">
                      <div className="text-zinc-450 font-bold uppercase text-[9px] tracking-wider font-mono">Ava&apos;s reasoning & diagnostic evidence</div>
                      <p className="text-zinc-350 font-light leading-relaxed">{alert.description}</p>
                      <div className="flex gap-4 font-mono text-[9px] text-zinc-550 pt-1">
                        <span>• Evidence: {alert.evidence}</span>
                        <span>• Confidence: {alert.confidence}%</span>
                      </div>
                    </div>

                    {/* Pricing Strategies option grids if present */}
                    {alert.options && (
                      <div className="grid grid-cols-3 gap-2">
                        <div 
                          onClick={() => handleResolveAlertWithLoading(alert.id)}
                          className="p-2.5 rounded-xl border border-zinc-900 bg-zinc-950/50 text-center cursor-pointer hover:border-zinc-800"
                        >
                          <div className="text-[10px] text-zinc-450 font-bold">Strategy A</div>
                          <div className="text-[8px] text-zinc-650 mt-0.5">High Margin</div>
                        </div>
                        <div 
                          onClick={() => handleResolveAlertWithLoading(alert.id)}
                          className="p-2.5 rounded-xl border border-violet-500/20 bg-violet-600/5 text-center cursor-pointer hover:border-violet-500/30 border-l-2 border-l-violet-500"
                        >
                          <div className="text-[10px] text-violet-400 font-bold">Strategy B</div>
                          <div className="text-[8px] text-violet-500/60 mt-0.5">High Adoption</div>
                        </div>
                        <div 
                          onClick={() => handleResolveAlertWithLoading(alert.id)}
                          className="p-2.5 rounded-xl border border-zinc-900 bg-zinc-950/50 text-center cursor-pointer hover:border-zinc-800"
                        >
                          <div className="text-[10px] text-zinc-450 font-bold">Strategy C</div>
                          <div className="text-[8px] text-zinc-650 mt-0.5">Enterprise</div>
                        </div>
                      </div>
                    )}

                    {/* Action buttons */}
                    <div className="flex gap-2 pt-1">
                      <Button 
                        variant="primary" 
                        onClick={() => handleResolveAlertWithLoading(alert.id)}
                        disabled={loadingAlertId !== null}
                      >
                        {loadingAlertId === alert.id ? (
                          <span className="flex items-center gap-1.5 justify-center">
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            <span>
                              {alert.type === 'Anomaly' ? 'Ava is deploying onboarding fix...' :
                               alert.type === 'Conflict' ? 'Ava is aligning pricing models...' :
                               alert.type === 'Escalate' ? 'Ava is writing pricing Strategy B...' :
                               'Ava is rescheduling checklists...'}
                            </span>
                          </span>
                        ) : (
                          <span>
                            {alert.type === 'Anomaly' ? 'Approve Onboarding Fix' :
                             alert.type === 'Conflict' ? 'Resolve Inconsistency' :
                             alert.type === 'Escalate' ? 'Approve Strategy B' :
                             'Approve Announcement'}
                          </span>
                        )}
                      </Button>
                      <Button variant="secondary" onClick={() => setActiveDiscussAlert(alert)}>
                        Discuss
                      </Button>
                      {alert.type === 'Anomaly' && (
                        <Button variant="ghost" className="text-zinc-550 cursor-pointer hover:text-zinc-300" onClick={() => handleIgnoreAlert(alert.id)}>
                          Ignore
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      {/* DISCUSS SIDE OVER DRAWER */}
      <AnimatePresence>
        {activeDiscussAlert && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-end transition-all select-none">
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="w-full max-w-md h-full bg-zinc-950 border-l border-zinc-900 p-6 flex flex-col justify-between shadow-[0_0_40px_rgba(0,0,0,0.8)]"
            >
              
              {/* Header */}
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-zinc-900 pb-3">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-violet-400" />
                    <h3 className="text-xs font-bold text-zinc-200">Discuss with Ava</h3>
                  </div>
                  <button 
                    onClick={() => setActiveDiscussAlert(null)}
                    className="p-1 rounded-lg text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900 transition-all cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Summary of the escalation context */}
                <div className="p-3.5 bg-zinc-900/40 rounded-xl border border-zinc-900 space-y-2 text-[11px] leading-relaxed">
                  <div className="font-bold text-zinc-455 flex items-center gap-1.5 uppercase text-[9px] tracking-wider">
                    <AlertOctagon className="w-3.5 h-3.5 text-violet-400" />
                    <span>Escalation Source</span>
                  </div>
                  <div className="text-zinc-200 font-semibold">{activeDiscussAlert.title}</div>
                  <p className="text-zinc-450 font-light">{activeDiscussAlert.description}</p>
                </div>
              </div>

              {/* Conversation Flow Mockup */}
              <div className="flex-1 overflow-y-auto my-4 py-2 space-y-4 pr-1 scrollbar-thin">
                {/* Ava's first prompt */}
                <div className="flex gap-2.5 items-start">
                  <div className="w-6 h-6 rounded-lg bg-violet-600/10 border border-violet-500/20 text-violet-400 flex items-center justify-center text-[10px] font-bold shrink-0">
                    A
                  </div>
                  <div className="bg-zinc-900/50 border border-zinc-850 p-3 rounded-2xl rounded-tl-sm text-[11px] font-light text-zinc-350 leading-relaxed max-w-[85%]">
                    Hi Prince! Based on my logs, adopting this recommendation will directly improve our launch trajectory and align with our core target. Here is my detail analysis. Would you like to proceed or discuss tradeoffs further?
                  </div>
                </div>

                {/* User Mock reply log (if user typed) */}
                <div className="flex gap-2.5 items-start justify-end">
                  <div className="bg-violet-600/10 border border-violet-500/25 p-3 rounded-2xl rounded-tr-sm text-[11px] font-light text-violet-300 leading-relaxed max-w-[85%]">
                    Tell me why this is safer than keeping the SMB tier?
                  </div>
                  <div className="w-6 h-6 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 flex items-center justify-center text-[10px] font-bold shrink-0">
                    U
                  </div>
                </div>

                {/* Ava's secondary response */}
                <div className="flex gap-2.5 items-start">
                  <div className="w-6 h-6 rounded-lg bg-violet-600/10 border border-violet-500/20 text-violet-400 flex items-center justify-center text-[10px] font-bold shrink-0">
                    A
                  </div>
                  <div className="bg-zinc-900/50 border border-zinc-850 p-3 rounded-2xl rounded-tl-sm text-[11px] font-light text-zinc-350 leading-relaxed max-w-[85%]">
                    Keeping the SMB tier for enterprise buyers introduces compliance and sales cycles conflicts, slowing Uptime guarantees and reducing margins by 14x. Adopting Strategy B is optimized for sustainable adoption.
                  </div>
                </div>
              </div>

              {/* Input and Action Buttons */}
              <div className="space-y-4 pt-3 border-t border-zinc-900">
                <div className="relative">
                  <input 
                    type="text" 
                    className="w-full bg-zinc-950 border border-zinc-850 rounded-xl pl-3 pr-10 py-2.5 text-xs text-zinc-300 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                    placeholder="Ask Ava about this recommendation..."
                    value={mockMessage}
                    onChange={(e) => setMockMessage(e.target.value)}
                  />
                  <button className="absolute right-2.5 top-2.5 text-zinc-550 hover:text-violet-400 cursor-pointer">
                    <Send className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="primary" 
                    className="flex-1"
                    onClick={() => handleResolveAlertWithLoading(activeDiscussAlert.id)}
                  >
                    Approve Recommendation
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => setActiveDiscussAlert(null)}
                  >
                    Close
                  </Button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
