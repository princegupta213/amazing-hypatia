'use client';

import React, { useState } from 'react';
import { AlertOctagon, CheckCircle2, RefreshCw, Sparkles, TrendingDown, TrendingUp, ShieldAlert, ArrowRight } from 'lucide-react';
import { MonitorMetric, DecisionLog } from '../types';

interface LaunchMonitorProps {
  metrics: MonitorMetric[];
  onApplyAction: (actionId: string, log: DecisionLog) => void;
  appliedActions: string[];
}

export default function LaunchMonitor({ metrics, onApplyAction, appliedActions }: LaunchMonitorProps) {
  const [showRollbackModal, setShowRollbackModal] = useState(false);
  const [rollbackComplete, setRollbackComplete] = useState(false);
  const [isRollbackRunning, setIsRollbackRunning] = useState(false);

  // SVG Helper to render beautiful sparklines
  const renderSparkline = (data: number[], colorClass: string, isUp: boolean) => {
    const width = 200;
    const height = 40;
    const padding = 5;
    const minVal = Math.min(...data);
    const maxVal = Math.max(...data);
    const range = maxVal - minVal || 1;

    const points = data.map((val, index) => {
      const x = (index / (data.length - 1)) * (width - padding * 2) + padding;
      const y = height - ((val - minVal) / range) * (height - padding * 2) - padding;
      return `${x},${y}`;
    }).join(' ');

    return (
      <svg className="w-full h-12 overflow-visible" viewBox={`0 0 ${width} ${height}`}>
        {/* Glow drop shadow */}
        <polyline
          fill="none"
          stroke={isUp ? '#10b981' : '#ef4444'}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.15"
          className="blur-[2px]"
          points={points}
        />
        {/* Actual line */}
        <polyline
          fill="none"
          stroke={isUp ? '#10b981' : '#ef4444'}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
        />
      </svg>
    );
  };

  const handleApplyAction = (actionId: string, title: string, reason: string, impacts: string[]) => {
    const nextDecisionNumber = 3; // base strategies have 1 or 2 entries
    const log: DecisionLog = {
      id: `decision-${Date.now()}`,
      decisionNumber: nextDecisionNumber,
      title,
      changedFrom: 'Active Global Launch',
      changedTo: actionId === 'rollback' ? 'Rollback Triggered / Paused' : 'Strategy Modified',
      reason,
      impacts
    };
    onApplyAction(actionId, log);
  };

  const triggerRollbackAnimation = () => {
    setIsRollbackRunning(true);
    setTimeout(() => {
      setIsRollbackRunning(false);
      setRollbackComplete(true);
      handleApplyAction(
        'rollback', 
        'Launch Rollback Executed', 
        'Critical activation drop (18%) and user onboarding blockages verified.', 
        ['Reverted app store build to stable v2.4', 'Paused automated email and push marketing campaigns', 'Redirected customer service queues to mitigation FAQ channels']
      );
    }, 2500);
  };

  const isOnboardingApplied = appliedActions.includes('onboarding');
  const isRollbackApplied = appliedActions.includes('rollback');

  return (
    <div className="space-y-6">
      {/* Active Incidents Alert Banner */}
      {!isRollbackApplied && (
        <div className={`border rounded-2xl p-5 relative overflow-hidden transition-all ${
          isOnboardingApplied 
            ? 'bg-emerald-500/5 border-emerald-500/20' 
            : 'bg-red-500/5 border-red-500/20 shadow-[0_0_20px_rgba(239,68,68,0.05)]'
        }`}>
          {/* Subtle warning glow */}
          <div className={`absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-10 -mr-20 -mt-20 ${
            isOnboardingApplied ? 'bg-emerald-500' : 'bg-red-500'
          }`} />

          <div className="flex flex-col sm:flex-row items-start justify-between gap-4 relative z-10">
            <div className="flex gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                isOnboardingApplied 
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                  : 'bg-red-500/10 text-red-400 border border-red-500/20 animate-pulse'
              }`}>
                <AlertOctagon className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-extrabold text-white">
                    {isOnboardingApplied 
                      ? 'Post-Launch Incident Resolved' 
                      : 'Critical Incident Detected (Day 3)'}
                  </h3>
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-medium ${
                    isOnboardingApplied 
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                      : 'bg-red-500/10 text-red-400 border border-red-500/20'
                  }`}>
                    {isOnboardingApplied ? 'RESOLVED' : 'HIGH PRIORITY'}
                  </span>
                </div>
                
                <p className="text-xs text-zinc-400 max-w-xl font-light">
                  {isOnboardingApplied 
                    ? 'Onboarding copy test applied. Activation rate has recovered by 22% (back above guardrail threshold).'
                    : 'System alerts indicate platform Activation Rate fell by 18% over the last 24 hours. Confidence score: 78%.'}
                </p>

                {!isOnboardingApplied && (
                  <div className="pt-2">
                    <div className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider mb-1">
                      AI Diagnostic: Likely Causes
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px] text-zinc-500">
                      <div>• Onboarding friction (<span className="text-red-400 font-bold">78% Confidence</span>)</div>
                      <div>• Incorrect target audience (12%)</div>
                      <div>• Messaging mismatch (10%)</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {!isOnboardingApplied && (
              <div className="flex flex-col gap-2 shrink-0 w-full sm:w-auto">
                <button
                  onClick={() => handleApplyAction(
                    'onboarding', 
                    'Applied Onboarding Copy Fix', 
                    'Friction points resolved by replacing multi-step configurations with single-click onboarding templates.', 
                    ['Replaced landing page headline text', 'Updated customer success FAQ scripts to direct support widgets', 'Increased activation rate targets by 15%']
                  )}
                  className="w-full flex items-center justify-center gap-1.5 py-2 px-4 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold border border-violet-500/20 shadow-md transition-all hover:scale-105 active:scale-95"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Update Onboarding Copy</span>
                </button>
                <button
                  onClick={() => setShowRollbackModal(true)}
                  className="w-full flex items-center justify-center gap-1.5 py-2 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium border border-zinc-800 transition-all hover:scale-105 active:scale-95"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Prepare Rollback Plan</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Rollback Success Banner */}
      {isRollbackApplied && (
        <div className="border border-emerald-500/20 bg-emerald-500/5 rounded-2xl p-5 flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="font-extrabold text-white">Rollback Executed Successfully</h3>
            <p className="text-xs text-zinc-400 font-light">
              Launch state reverted. The active release has been rolled back to production build v2.4. Traffic is stable, and email triggers are paused. Details registered to Decision Memory.
            </p>
          </div>
        </div>
      )}

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {metrics.map((metric) => {
          // Adjust display values based on whether the fix has been applied
          let displayVal = metric.value;
          let trendData = metric.dataPoints;
          let isMetricUp = metric.trend === 'up';

          if (isOnboardingApplied) {
            if (metric.id === 'm-activation') {
              displayVal = '42.1%';
              trendData = [...metric.dataPoints.slice(0, -1), 42.1];
              isMetricUp = true;
            } else if (metric.id === 'm-ctr') {
              displayVal = '18.4%';
              trendData = [...metric.dataPoints.slice(0, -1), 18.4];
              isMetricUp = true;
            } else if (metric.id === 'm-support') {
              displayVal = '1.4%';
              trendData = [...metric.dataPoints.slice(0, -1), 1.4];
              isMetricUp = false; // down is good for support tickets
            }
          }

          if (isRollbackApplied) {
            if (metric.id === 'm-activation') {
              displayVal = '38.0% (Stable)';
              trendData = [36, 37, 37.5, 38, 38];
              isMetricUp = true;
            } else if (metric.id === 'm-support') {
              displayVal = '0.8%';
              trendData = [1.2, 1.1, 1.0, 0.9, 0.8];
              isMetricUp = false;
            }
          }

          return (
            <div key={metric.id} className="glass-card p-5 rounded-2xl border border-zinc-800 space-y-4">
              <div className="flex justify-between items-start">
                <div className="space-y-0.5">
                  <h4 className="text-xs text-zinc-500 font-medium">{metric.name}</h4>
                  <div className="text-2xl font-bold text-white tracking-tight">{displayVal}</div>
                </div>
                <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  isMetricUp 
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                    : 'bg-red-500/10 text-red-400 border border-red-500/20'
                }`}>
                  {isMetricUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  <span>{metric.trendValue}</span>
                </div>
              </div>

              {/* Sparkline Graph */}
              <div className="pt-2">
                {renderSparkline(trendData, isMetricUp ? 'text-emerald-500' : 'text-red-500', isMetricUp)}
              </div>

              <div className="text-[10px] text-zinc-500 font-light flex justify-between uppercase font-mono">
                <span>Metric Trend: 3-Day</span>
                <span>Active</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Suggested Experiments Panel */}
      {!isRollbackApplied && (
        <div className="glass-panel p-6 rounded-2xl border border-zinc-800 space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-violet-400" />
            <h3 className="text-lg font-bold text-white">Continuous Launch Optimizations</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Suggested Experiment 1 */}
            <div className={`p-4 rounded-xl border transition-all ${
              isOnboardingApplied 
                ? 'border-emerald-500/15 bg-emerald-500/5 opacity-80' 
                : 'border-zinc-800 bg-zinc-950/20 hover:border-zinc-700'
            }`}>
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-zinc-200">Onboarding A/B Testing</h4>
                    <span className="px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-400 text-[9px] font-mono font-medium">93% Confidence</span>
                  </div>
                  <p className="text-xs text-zinc-400 font-light leading-relaxed">
                    Test a single-click template setup page against the existing 4-step wizard. Evidence shows a 20% conversion lift in similar demographics.
                  </p>
                </div>
                
                <button
                  disabled={isOnboardingApplied}
                  onClick={() => handleApplyAction(
                    'onboarding', 
                    'Applied Onboarding Copy Fix', 
                    'Friction points resolved by replacing multi-step configurations with single-click onboarding templates.', 
                    ['Replaced landing page headline text', 'Updated customer success FAQ scripts to direct support widgets', 'Increased activation rate targets by 15%']
                  )}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-wide transition-all ${
                    isOnboardingApplied 
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                      : 'bg-violet-600 hover:bg-violet-500 text-white border border-violet-500/20 hover:scale-105 active:scale-95'
                  }`}
                >
                  {isOnboardingApplied ? 'Applied' : 'Deploy Test'}
                </button>
              </div>
            </div>

            {/* Suggested Experiment 2 */}
            <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-950/20 hover:border-zinc-700">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-zinc-200">Pricing Tier Adjustment</h4>
                    <span className="px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400 text-[9px] font-mono font-medium">85% Confidence</span>
                  </div>
                  <p className="text-xs text-zinc-400 font-light leading-relaxed">
                    Introduce a 14-day free trial on the checkout page instead of requesting immediate credit card input. Mitigates activation dropping on registration.
                  </p>
                </div>
                
                <button
                  disabled={isOnboardingApplied} // Disable once the primary incident is solved
                  className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-850 text-zinc-300 text-[10px] font-semibold border border-zinc-800 hover:scale-105 active:scale-95"
                >
                  Deploy Test
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Rollback Operator Modal */}
      {showRollbackModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-panel border border-red-500/30 max-w-lg w-full rounded-2xl p-6 space-y-6 shadow-[0_10px_50px_rgba(239,68,68,0.15)] animate-pulse-subtle">
            <div className="flex items-center gap-3 text-red-400 border-b border-zinc-850 pb-4">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-white">AI Employee Rollback Operations</h3>
                <p className="text-xs text-zinc-500">Executing automated rollback logistics</p>
              </div>
            </div>

            <div className="space-y-3 font-mono text-[10px] leading-relaxed text-zinc-400 bg-zinc-950/60 p-4 rounded-xl border border-zinc-900">
              <div className="flex items-center justify-between">
                <span>1. Revert App Store/Prod build to stable v2.4</span>
                {isRollbackRunning ? <span className="text-violet-400 animate-pulse">REVERTING...</span> : rollbackComplete ? <span className="text-emerald-400">SUCCESS</span> : <span>PENDING</span>}
              </div>
              <div className="flex items-center justify-between">
                <span>2. Pause CRM campaign triggers (Email/Push)</span>
                {isRollbackRunning ? <span className="text-violet-400 animate-pulse">REVERTING...</span> : rollbackComplete ? <span className="text-emerald-400">SUCCESS</span> : <span>PENDING</span>}
              </div>
              <div className="flex items-center justify-between">
                <span>3. Deploy incident support macro to CS dashboard</span>
                {isRollbackRunning ? <span className="text-violet-400 animate-pulse">DEPLOYING...</span> : rollbackComplete ? <span className="text-emerald-400">SUCCESS</span> : <span>PENDING</span>}
              </div>
              <div className="flex items-center justify-between">
                <span>4. Lock Git repository deployment branches</span>
                {isRollbackRunning ? <span className="text-violet-400 animate-pulse">LOCKING...</span> : rollbackComplete ? <span className="text-emerald-400">SUCCESS</span> : <span>PENDING</span>}
              </div>
            </div>

            <div className="flex gap-3 justify-end pt-2">
              <button
                onClick={() => setShowRollbackModal(false)}
                disabled={isRollbackRunning}
                className="py-2 px-4 rounded-xl bg-zinc-900 text-zinc-400 border border-zinc-800 text-xs font-semibold hover:bg-zinc-850 hover:text-white transition-all"
              >
                Cancel
              </button>
              <button
                onClick={triggerRollbackAnimation}
                disabled={isRollbackRunning || rollbackComplete}
                className="py-2 px-5 rounded-xl bg-red-600 hover:bg-red-500 text-white border border-red-500/20 text-xs font-semibold flex items-center gap-2 shadow-[0_4px_20px_rgba(239,68,68,0.25)] transition-all hover:scale-105 active:scale-95"
              >
                {isRollbackRunning ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Executing Rollback...</span>
                  </>
                ) : (
                  <>
                    <span>Confirm Rollback</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
