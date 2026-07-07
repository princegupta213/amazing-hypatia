'use client';

import React, { useState } from 'react';
import { 
  Briefcase, Target, Users, MessageSquare, CheckSquare, BarChart3, 
  AlertTriangle, History, Activity, Sparkles, Copy, Check, Info, 
  Layers, AlertCircle, RefreshCw, CheckCircle2
} from 'lucide-react';
import { TEMPLATES } from '../data/templates';
import { LaunchStrategy, ChecklistItem, DecisionLog, MonitorMetric } from '../types';
import LaunchMonitor from './LaunchMonitor';

interface LaunchDashboardProps {
  templateId: string;
  initialAnswers: { [key: string]: string };
  onReset: () => void;
}

export default function LaunchDashboard({ templateId, initialAnswers, onReset }: LaunchDashboardProps) {
  // Determine if preset template or fallback custom template
  const presetKey = templateId && TEMPLATES[templateId] ? templateId : 'spotify-wrapped';
  const presetData = TEMPLATES[presetKey];

  // States
  const [activeTab, setActiveTab] = useState<string>('mission');
  const [targetAudience, setTargetAudience] = useState<string>(
    initialAnswers.targetAudience || (presetKey === 'slack-canvas' ? 'smb' : 'existing')
  );
  
  const [strategy, setStrategy] = useState<LaunchStrategy>(
    targetAudience === 'enterprise' || targetAudience === 'new' 
      ? presetData.alternateStrategy 
      : presetData.baseStrategy
  );

  const [checklist, setChecklist] = useState<ChecklistItem[]>(strategy.checklist);
  const [decisionMemory, setDecisionMemory] = useState<DecisionLog[]>(strategy.decisionMemory);
  
  // Highlight flash tracking (Wow feature - Consistency Engine)
  const [flashedFields, setFlashedFields] = useState<{ [key: string]: boolean }>({});
  const [copiedChannel, setCopiedChannel] = useState<string | null>(null);

  // AI Disagreement state
  const [showDisagreement, setShowDisagreement] = useState<boolean>(true);
  const [pmGoal, setPmGoal] = useState<string>(initialAnswers.successGoal || 'retention');

  // Launch monitor simulation states
  const [monitorAppliedActions, setMonitorAppliedActions] = useState<string[]>([]);
  const [monitorMetrics] = useState<MonitorMetric[]>([
    { id: 'm-activation', name: 'Activation Rate', value: '29.5%', trend: 'down', trendValue: '-18%', dataPoints: [38, 37, 34, 30, 29.5], unit: '%' },
    { id: 'm-ctr', name: 'Marketing CTR', value: '11.2%', trend: 'down', trendValue: '-8%', dataPoints: [14.2, 13.5, 12.8, 11.5, 11.2], unit: '%' },
    { id: 'm-support', name: 'Support Tickets', value: '2.8%', trend: 'up', trendValue: '+45%', dataPoints: [1.2, 1.5, 1.8, 2.4, 2.8], unit: '%' }
  ]);

  const isOnboardingApplied = monitorAppliedActions.includes('onboarding');

  // Synchronize strategy when target audience is toggled by user in the dashboard
  const handleToggleAudience = (newAudience: string) => {
    if (newAudience === targetAudience) return;
    
    setTargetAudience(newAudience);
    const newStrat = newAudience === 'enterprise' || newAudience === 'new' 
      ? presetData.alternateStrategy 
      : presetData.baseStrategy;

    setStrategy(newStrat);
    setChecklist(newStrat.checklist);
    
    // Add decision log entries to show Consistency updates in real time
    const updatedLog: DecisionLog = {
      id: `d-auto-${Date.now()}`,
      decisionNumber: decisionMemory.length + 1,
      title: `Audience Shift: Re-targeted to ${newAudience.toUpperCase()}`,
      changedFrom: targetAudience === 'enterprise' || targetAudience === 'new' ? 'Enterprise/New Users' : 'SMB/Existing Users',
      changedTo: newAudience === 'enterprise' || newAudience === 'new' ? 'Enterprise/New Users' : 'SMB/Existing Users',
      reason: 'Cross-departmental update triggered by PM audience selection toggle in Dashboard.',
      impacts: ['Regenerated user personas for target audience', 'Updated core positioning differentiators', 'Recalibrated primary launch KPIs & success metrics', 'Modified multi-channel copy materials']
    };
    
    setDecisionMemory([updatedLog, ...newStrat.decisionMemory]);

    // Trigger visual highlights (Wow Consistency feature)
    setFlashedFields({
      personas: true,
      positioning: true,
      messaging: true,
      checklist: true,
      kpis: true,
      risks: true,
      decisions: true
    });

    // Clear flashes after 1.8s
    setTimeout(() => {
      setFlashedFields({});
    }, 1800);
  };

  // Toggle checklist task status
  const handleToggleChecklist = (id: string) => {
    setChecklist(prev => prev.map(item => 
      item.id === id 
        ? { ...item, status: item.status === 'completed' ? 'pending' : 'completed' } 
        : item
    ));
  };

  // Copy to clipboard helper
  const handleCopyToClipboard = (text: string, channel: string) => {
    navigator.clipboard.writeText(text);
    setCopiedChannel(channel);
    setTimeout(() => setCopiedChannel(null), 2000);
  };

  // Apply monitor action post launch
  const handleApplyMonitorAction = (actionId: string, log: DecisionLog) => {
    setMonitorAppliedActions(prev => [...prev, actionId]);
    setDecisionMemory(prev => [log, ...prev]);

    // If onboarding action applied, highlight relevant dashboard areas
    if (actionId === 'onboarding') {
      setFlashedFields({
        messaging: true,
        checklist: true,
        decisions: true
      });
      setTimeout(() => setFlashedFields({}), 1800);
    }
  };

  // Check if there is an active disagreement
  // e.g. Spotify Wrapped + Goal = Revenue (pmGoal)
  const hasDisagreement = presetKey === 'spotify-wrapped' && pmGoal === 'revenue';
  const disagreementData = presetData.disagreements['revenue-shares'];

  const resolveDisagreement = () => {
    setPmGoal('retention');
    // Log resolution to decision memory
    const resolutionLog: DecisionLog = {
      id: `d-disagree-${Date.now()}`,
      decisionNumber: decisionMemory.length + 1,
      title: 'Resolved North Star & Goal Disagreement',
      changedFrom: 'Goal: Revenue, North Star: Premium Signups',
      changedTo: 'Goal: Engagement/Retention, North Star: Social Shares',
      reason: 'AI recommendation accepted: aligned metrics with viral brand engagement campaign.',
      impacts: ['Updated KPI cards to reflect Social Shares as primary', 'Reset marketing checklists', 'Recalibrated customer risks']
    };
    setDecisionMemory(prev => [resolutionLog, ...prev]);

    // Trigger visual highlights
    setFlashedFields({
      kpis: true,
      mission: true,
      decisions: true
    });
    setTimeout(() => setFlashedFields({}), 1800);
  };

  return (
    <div className="space-y-6">
      {/* Brand Header Bar */}
      <div className="glass-panel px-6 py-4 rounded-2xl flex flex-col md:flex-row md:items-center md:justify-between border border-zinc-800 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-violet-600 flex items-center justify-center text-white font-extrabold text-lg shadow-[0_0_15px_rgba(139,92,246,0.25)]">
            LE
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-white tracking-tight">Launch Employee</h1>
              <span className="px-2 py-0.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-[9px] text-violet-400 font-mono font-medium">
                V1.0 MVP
              </span>
            </div>
            <p className="text-xs text-zinc-400 font-light">
              Active Project: <span className="font-semibold text-zinc-300">{presetData.prd.name}</span>
            </p>
          </div>
        </div>

        {/* Consistency Engine Controls */}
        <div className="flex flex-wrap items-center gap-4 bg-zinc-950/40 p-2.5 rounded-xl border border-zinc-900">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
            <span className="text-xs text-zinc-500 font-medium">Consistency Engine:</span>
          </div>
          
          {/* Target Audience Selector Switch */}
          <div className="flex bg-zinc-900 rounded-lg p-1 border border-zinc-800">
            {presetKey === 'slack-canvas' ? (
              <>
                <button
                  onClick={() => handleToggleAudience('smb')}
                  className={`px-3 py-1 text-xs rounded-md transition-all ${
                    targetAudience === 'smb'
                      ? 'bg-violet-600 text-white font-bold'
                      : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  SMB
                </button>
                <button
                  onClick={() => handleToggleAudience('enterprise')}
                  className={`px-3 py-1 text-xs rounded-md transition-all ${
                    targetAudience === 'enterprise'
                      ? 'bg-violet-600 text-white font-bold'
                      : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  Enterprise
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => handleToggleAudience('existing')}
                  className={`px-3 py-1 text-xs rounded-md transition-all ${
                    targetAudience === 'existing'
                      ? 'bg-violet-600 text-white font-bold'
                      : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  Existing Users
                </button>
                <button
                  onClick={() => handleToggleAudience('new')}
                  className={`px-3 py-1 text-xs rounded-md transition-all ${
                    targetAudience === 'new'
                      ? 'bg-violet-600 text-white font-bold'
                      : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  New Users
                </button>
              </>
            )}
          </div>

          <button
            onClick={onReset}
            className="p-1.5 rounded-lg hover:bg-zinc-900 text-zinc-500 hover:text-zinc-300 transition-colors"
            title="Upload another PRD"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* AI Disagreement alert */}
      {hasDisagreement && showDisagreement && (
        <div className="border border-amber-500/25 bg-amber-500/5 rounded-2xl p-5 relative overflow-hidden transition-all shadow-[0_0_20px_rgba(245,158,11,0.05)]">
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center shrink-0">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-white text-sm">AI Launch Employee Disagreement</h3>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-[9px] text-amber-400 font-mono font-medium">
                  {disagreementData.confidenceScore}% CONFIDENCE
                </span>
              </div>
              <p className="text-xs text-zinc-400 font-light leading-relaxed max-w-2xl">
                <strong>PM Selection</strong>: {disagreementData.pmChoice}.<br />
                <strong>Disagreement</strong>: {disagreementData.reason}
              </p>
              
              <div className="pt-2 flex items-center gap-3">
                <button
                  onClick={resolveDisagreement}
                  className="py-1.5 px-3 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-[10px] font-bold tracking-wide border border-amber-500/20 transition-all hover:scale-105 active:scale-95"
                >
                  Apply Recommendation: {disagreementData.recommendedOption}
                </button>
                <button
                  onClick={() => setShowDisagreement(false)}
                  className="text-[10px] text-zinc-500 hover:text-zinc-300 font-medium"
                >
                  Dismiss warning
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Dashboard Grid Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
        {/* Left Side Tab Navigation */}
        <div className="lg:col-span-1 glass-panel rounded-2xl border border-zinc-800 p-3 space-y-1 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible">
          {[
            { id: 'mission', label: 'Mission & Goals', icon: <Briefcase className="w-4 h-4" /> },
            { id: 'positioning', label: 'Positioning', icon: <Target className="w-4 h-4" /> },
            { id: 'personas', label: 'User Personas', icon: <Users className="w-4 h-4" /> },
            { id: 'messaging', label: 'Messaging Copy', icon: <MessageSquare className="w-4 h-4" /> },
            { id: 'checklist', label: 'Launch Checklist', icon: <CheckSquare className="w-4 h-4" /> },
            { id: 'kpis', label: 'KPI Dashboard', icon: <BarChart3 className="w-4 h-4" /> },
            { id: 'risks', label: 'Risks & Mitigations', icon: <AlertTriangle className="w-4 h-4" /> },
            { id: 'decisions', label: 'Decision Memory', icon: <History className="w-4 h-4" /> },
            { id: 'monitor', label: 'Post-Launch Monitor', icon: <Activity className="w-4 h-4" />, badge: 'DAY 3' }
          ].map((tab) => {
            const isFlashed = flashedFields[tab.id];
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl text-left text-xs font-semibold transition-all shrink-0 select-none ${
                  activeTab === tab.id
                    ? 'bg-violet-600 text-white shadow-md'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/50'
                } ${isFlashed ? 'highlight-updated' : ''}`}
              >
                <div className="flex items-center gap-2.5">
                  {tab.icon}
                  <span>{tab.label}</span>
                </div>
                {tab.badge && (
                  <span className={`px-1.5 py-0.5 rounded-md text-[8px] font-bold ${
                    activeTab === tab.id ? 'bg-white text-violet-600' : 'bg-red-500/10 text-red-400 border border-red-500/20'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right Side Content Pane */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* TAB 1: MISSION */}
          {activeTab === 'mission' && (
            <div className="space-y-6">
              <div className="glass-panel p-6 rounded-2xl border border-zinc-800 space-y-6">
                <h2 className="text-lg font-bold text-white border-b border-zinc-850 pb-3 flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-violet-400" />
                  <span>Launch Objective & Criteria</span>
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <h4 className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Product Goal</h4>
                    <p className="text-sm text-zinc-300 font-light leading-relaxed">{strategy.mission.productGoal}</p>
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Launch Objective</h4>
                    <p className="text-sm text-zinc-300 font-light leading-relaxed">{strategy.mission.launchObjective}</p>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <h4 className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Success Criteria</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {strategy.mission.successCriteria.map((crit, idx) => (
                      <div key={idx} className="p-3 bg-zinc-950/40 border border-zinc-900 rounded-xl flex items-center gap-3 text-xs text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{crit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tradeoff Analysis */}
              <div className="glass-panel p-6 rounded-2xl border border-zinc-800 space-y-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Layers className="w-4.5 h-4.5 text-violet-400" />
                  <span>Strategy Tradeoff Analysis</span>
                </h3>
                <p className="text-xs text-zinc-400 font-light leading-relaxed">
                  The AI employee analyzed your selected rollout approach: <strong className="text-zinc-200">{strategy.mission.tradeoffs.optionSelected}</strong>.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 bg-zinc-950/30 border border-zinc-900 rounded-xl space-y-2">
                    <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Advantages</div>
                    <ul className="list-disc pl-4 space-y-1 text-xs text-zinc-400 font-light">
                      {strategy.mission.tradeoffs.advantages.map((adv, i) => <li key={i}>{adv}</li>)}
                    </ul>
                  </div>
                  <div className="p-4 bg-zinc-950/30 border border-zinc-900 rounded-xl space-y-2">
                    <div className="text-[10px] font-bold text-red-400 uppercase tracking-wider">Disadvantages</div>
                    <ul className="list-disc pl-4 space-y-1 text-xs text-zinc-400 font-light">
                      {strategy.mission.tradeoffs.disadvantages.map((dis, i) => <li key={i}>{dis}</li>)}
                    </ul>
                  </div>
                </div>

                <div className="p-3.5 bg-violet-600/5 border border-violet-500/10 rounded-xl text-xs flex gap-2.5 items-start">
                  <Info className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                  <div className="text-zinc-300 font-light">
                    <strong className="font-bold text-violet-400">AI Proposed Alternative</strong>: {strategy.mission.tradeoffs.alternative}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: POSITIONING */}
          {activeTab === 'positioning' && (
            <div className="glass-panel p-6 rounded-2xl border border-zinc-800 space-y-6">
              <h2 className="text-lg font-bold text-white border-b border-zinc-850 pb-3 flex items-center gap-2">
                <Target className="w-5 h-5 text-violet-400" />
                <span>Product Positioning Grid</span>
              </h2>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <h4 className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Value Proposition</h4>
                  <div className="p-4 bg-zinc-950/50 border border-zinc-900 rounded-xl text-sm font-light text-zinc-200 leading-relaxed border-l-4 border-l-violet-600">
                    {strategy.positioning.valueProposition}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h4 className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Messaging Narrative</h4>
                    <p className="text-xs text-zinc-400 leading-relaxed font-light">{strategy.positioning.productNarrative}</p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Product Differentiators</h4>
                    <ul className="space-y-1.5">
                      {strategy.positioning.differentiators.map((diff, i) => (
                        <li key={i} className="text-xs text-zinc-300 font-light flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-violet-500 rounded-full" />
                          <span>{diff}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Competitor Grid */}
                <div className="space-y-3 pt-3">
                  <h4 className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Competitive Matrix</h4>
                  <div className="border border-zinc-900 rounded-xl overflow-hidden text-xs">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-zinc-900/60 border-b border-zinc-900 font-bold text-zinc-300">
                          <th className="p-3">Competitor</th>
                          <th className="p-3">Alternative Offering</th>
                          <th className="p-3 text-violet-400">Launch Employee Advantage</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-900 font-light text-zinc-400">
                        {strategy.positioning.competitorComparison.map((comp, idx) => (
                          <tr key={idx} className="hover:bg-zinc-900/20">
                            <td className="p-3 font-bold text-zinc-200">{comp.competitor}</td>
                            <td className="p-3">{comp.featureComparison}</td>
                            <td className="p-3 text-zinc-350">{comp.ourAdvantage}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PERSONAS */}
          {activeTab === 'personas' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Target User Personas</h3>
                <span className="text-[10px] text-zinc-500 font-light italic">Dynamically updated via Consistency Engine</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {strategy.personas.map((pers, index) => (
                  <div key={index} className="glass-panel p-5 rounded-2xl border border-zinc-800 space-y-4 hover:border-violet-500/20 transition-all">
                    <div className="border-b border-zinc-900 pb-3 flex justify-between items-start">
                      <div>
                        <h3 className="font-extrabold text-white text-base">{pers.name}</h3>
                        <p className="text-[10px] text-zinc-500 font-medium font-mono">{pers.role}</p>
                      </div>
                      <span className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400">
                        <Users className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="space-y-3 text-xs leading-relaxed">
                      <div>
                        <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider block mb-1">User Goal</span>
                        <ul className="list-disc pl-4 space-y-0.5 text-zinc-300 font-light">
                          {pers.goals.map((g, i) => <li key={i}>{g}</li>)}
                        </ul>
                      </div>
                      <div>
                        <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider block mb-1">Pain Points</span>
                        <ul className="list-disc pl-4 space-y-0.5 text-zinc-400 font-light">
                          {pers.painPoints.map((p, i) => <li key={i}>{p}</li>)}
                        </ul>
                      </div>
                      <div className="grid grid-cols-2 gap-3 pt-1">
                        <div>
                          <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider block mb-0.5">Triggers</span>
                          <p className="text-zinc-400 font-light text-[11px] leading-snug">{pers.buyingTriggers[0]}</p>
                        </div>
                        <div>
                          <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider block mb-0.5">Key Objection</span>
                          <p className="text-zinc-400 font-light text-[11px] leading-snug">{pers.objections[0]}</p>
                        </div>
                      </div>
                      <div className="pt-2 border-t border-zinc-900/60 text-[11px] text-zinc-500 font-light">
                        <strong className="text-violet-400 font-bold uppercase text-[9px] tracking-wider block mb-0.5">Success Definition</strong>
                        {pers.successDefinition}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: MESSAGING */}
          {activeTab === 'messaging' && (
            <div className="glass-panel p-6 rounded-2xl border border-zinc-800 space-y-6">
              <h2 className="text-lg font-bold text-white border-b border-zinc-850 pb-3 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-violet-400" />
                <span>Multi-Channel Messaging Copy</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { key: 'landingPage', label: 'Web Landing Page Copy', channel: 'Landing Page' },
                  { key: 'emailCampaign', label: 'Email Outreach Campaign', channel: 'Email' },
                  { key: 'linkedinPost', label: 'LinkedIn Professional Pitch', channel: 'LinkedIn' },
                  { key: 'twitterThread', label: 'X/Twitter Thread Announcement', channel: 'Twitter' },
                  { key: 'pushNotification', label: 'Mobile Push Notifications', channel: 'Push' },
                  { key: 'customerFAQs', label: 'Customer-Facing FAQs', channel: 'FAQ' },
                  { key: 'supportMacros', label: 'Support Macro Responses', channel: 'Support' }
                ].map((item) => {
                  // If custom fixes are applied, update the landingPage copy dynamically to represent the action update
                  let textContent = strategy.messaging[item.key as keyof typeof strategy.messaging] || '';
                  if (isOnboardingApplied && item.key === 'landingPage') {
                    textContent = '# Zero Friction Setup is Here\nGet Spotify Wrapped in 1-Click. No credentials or settings required. Just hit go and share your Year in Sound now.';
                  }

                  return (
                    <div key={item.key} className="p-4 bg-zinc-950/40 border border-zinc-900 rounded-xl space-y-3 relative group">
                      <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
                        <h4 className="text-xs font-bold text-zinc-300">{item.label}</h4>
                        <button
                          onClick={() => handleCopyToClipboard(textContent, item.key)}
                          className="p-1 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-500 hover:text-zinc-300 transition-colors border border-zinc-850"
                        >
                          {copiedChannel === item.key ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                      <pre className="text-zinc-400 font-mono text-[10px] leading-relaxed whitespace-pre-wrap max-h-40 overflow-y-auto font-light select-all selection:bg-violet-600/30">
                        {textContent}
                      </pre>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 5: LAUNCH CHECKLIST */}
          {activeTab === 'checklist' && (
            <div className="glass-panel p-6 rounded-2xl border border-zinc-800 space-y-4">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-zinc-850 pb-3 gap-2">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <CheckSquare className="w-5 h-5 text-violet-400" />
                  <span>Cross-Functional Launch Checklist</span>
                </h2>
                <div className="text-[10px] text-zinc-500 font-mono">
                  Checked: {checklist.filter(c => c.status === 'completed').length} / {checklist.length}
                </div>
              </div>

              {/* Checklist list */}
              <div className="divide-y divide-zinc-900">
                {checklist.map((item) => (
                  <div key={item.id} className="py-3 flex items-start justify-between gap-4 group">
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleToggleChecklist(item.id)}
                        className={`mt-0.5 shrink-0 rounded border w-4 h-4 flex items-center justify-center transition-all ${
                          item.status === 'completed'
                            ? 'bg-violet-600 border-violet-500 text-white'
                            : 'border-zinc-700 bg-zinc-950 text-transparent group-hover:border-zinc-500'
                        }`}
                      >
                        <Check className="w-3 h-3 stroke-[3]" />
                      </button>
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span className={`text-xs font-semibold ${
                            item.status === 'completed' ? 'text-zinc-500 line-through' : 'text-zinc-200'
                          }`}>
                            {item.task}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-[8px] text-zinc-400 font-medium">
                            {item.department}
                          </span>
                        </div>
                        <p className="text-[10px] text-zinc-500 font-light">{item.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: KPIS */}
          {activeTab === 'kpis' && (
            <div className="space-y-6">
              <div className="glass-panel p-6 rounded-2xl border border-zinc-800 space-y-6">
                <h2 className="text-lg font-bold text-white border-b border-zinc-850 pb-3 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-violet-400" />
                  <span>Strategic KPI Framework</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                  {strategy.kpis.map((kpi) => {
                    let displayVal = kpi.value;
                    const descText = kpi.description;
                    
                    // Adjust KPI values based on user selections
                    if (isOnboardingApplied) {
                      if (kpi.id === 'kpi-1' && presetKey === 'spotify-wrapped') {
                        displayVal = '295,000,000'; // shares recovered
                      }
                    }

                    return (
                      <div 
                        key={kpi.id} 
                        className={`p-4 rounded-xl border relative transition-all ${
                          kpi.type === 'northstar'
                            ? 'bg-violet-600/5 border-violet-500/30'
                            : 'bg-zinc-950/20 border-zinc-900'
                        }`}
                      >
                        <span className={`absolute top-3 right-3 px-1.5 py-0.5 rounded text-[8px] font-bold ${
                          kpi.type === 'northstar'
                            ? 'bg-violet-600 text-white'
                            : 'bg-zinc-900 text-zinc-400'
                        }`}>
                          {kpi.type.toUpperCase()}
                        </span>
                        
                        <div className="space-y-3 pt-2">
                          <div className="space-y-0.5">
                            <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider">{kpi.name}</span>
                            <div className="text-xl font-extrabold text-white tracking-tight">{displayVal}</div>
                          </div>
                          <p className="text-[10px] text-zinc-400 leading-snug font-light">{descText}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: RISKS */}
          {activeTab === 'risks' && (
            <div className="glass-panel p-6 rounded-2xl border border-zinc-800 space-y-4">
              <h2 className="text-lg font-bold text-white border-b border-zinc-850 pb-3 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-violet-400" />
                <span>Launch Risks & Mitigation Plans</span>
              </h2>

              <div className="space-y-4">
                {strategy.risks.map((risk, index) => (
                  <div key={index} className="p-4 bg-zinc-950/30 border border-zinc-900 rounded-xl flex flex-col sm:flex-row justify-between gap-4 items-start hover:border-zinc-850 transition-colors">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-bold text-zinc-200">{risk.name}</span>
                        <span className="px-2 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-[8px] text-zinc-400 font-medium">
                          {risk.category}
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-450 font-light leading-relaxed">
                        <strong className="text-violet-400 font-semibold">Mitigation Strategy:</strong> {risk.mitigation}
                      </p>
                    </div>

                    <div className="flex gap-2 shrink-0 self-end sm:self-auto font-mono text-[9px] font-bold">
                      <div className="flex flex-col items-center px-2 py-1 bg-zinc-900 rounded-lg border border-zinc-800 w-16">
                        <span className="text-zinc-555 font-light uppercase text-[8px]">Impact</span>
                        <span className={`${
                          risk.impact === 'High' ? 'text-red-400' : risk.impact === 'Medium' ? 'text-amber-400' : 'text-zinc-400'
                        }`}>{risk.impact}</span>
                      </div>
                      <div className="flex flex-col items-center px-2 py-1 bg-zinc-900 rounded-lg border border-zinc-800 w-16">
                        <span className="text-zinc-555 font-light uppercase text-[8px]">Likely</span>
                        <span className={`${
                          risk.likelihood === 'High' ? 'text-red-400' : risk.likelihood === 'Medium' ? 'text-amber-400' : 'text-zinc-400'
                        }`}>{risk.likelihood}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 8: DECISION MEMORY */}
          {activeTab === 'decisions' && (
            <div className="glass-panel p-6 rounded-2xl border border-zinc-800 space-y-4">
              <h2 className="text-lg font-bold text-white border-b border-zinc-850 pb-3 flex items-center gap-2">
                <History className="w-5 h-5 text-violet-400" />
                <span>Decision Memory Aggregator</span>
              </h2>

              <div className="space-y-4">
                {decisionMemory.map((dec) => (
                  <div key={dec.id} className="p-4 bg-zinc-950/20 border border-zinc-900 rounded-xl space-y-3 hover:border-zinc-850 transition-colors">
                    <div className="flex justify-between items-start border-b border-zinc-900/60 pb-2">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded bg-violet-600/10 text-violet-400 font-bold font-mono text-xs flex items-center justify-center border border-violet-500/20">
                          #{dec.decisionNumber}
                        </span>
                        <h4 className="text-xs font-bold text-zinc-200">{dec.title}</h4>
                      </div>
                      <span className="text-[10px] text-zinc-500 font-mono">{dec.changedTo}</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-light">
                      <div className="md:col-span-2 space-y-1">
                        <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider block">Reasoning Logic</span>
                        <p className="text-zinc-400 leading-relaxed">{dec.reason}</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider block">Affected Deliverables</span>
                        <div className="flex flex-wrap gap-1">
                          {dec.impacts.map((imp, idx) => (
                            <span key={idx} className="px-2 py-0.5 rounded-md bg-zinc-900 border border-zinc-850 text-[9px] text-zinc-450 leading-snug">
                              {imp}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 9: LAUNCH MONITOR (POST LAUNCH) */}
          {activeTab === 'monitor' && (
            <LaunchMonitor 
              metrics={monitorMetrics}
              onApplyAction={handleApplyMonitorAction}
              appliedActions={monitorAppliedActions}
            />
          )}

        </div>
      </div>
    </div>
  );
}
