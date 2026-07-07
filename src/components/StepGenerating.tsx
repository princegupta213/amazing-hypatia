'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Bot, CheckCircle2, Shield, TrendingUp, PenTool, MessageSquare, Briefcase, FileText, Scale } from 'lucide-react';

interface StepGeneratingProps {
  onComplete: () => void;
}

interface AgentState {
  name: string;
  role: string;
  status: 'idle' | 'working' | 'completed';
  progress: number;
  icon: React.ReactNode;
}

export default function StepGenerating({ onComplete }: StepGeneratingProps) {
  const [agents, setAgents] = useState<AgentState[]>([
    { name: 'Research Employee', role: 'Competitor & Market Intel', status: 'idle', progress: 0, icon: <TrendingUp className="w-4 h-4 text-emerald-400" /> },
    { name: 'Strategy Employee', role: 'Positioning & KPIs', status: 'idle', progress: 0, icon: <Briefcase className="w-4 h-4 text-sky-400" /> },
    { name: 'Marketing Employee', role: 'Multi-Channel Messaging', status: 'idle', progress: 0, icon: <PenTool className="w-4 h-4 text-fuchsia-400" /> },
    { name: 'Sales Employee', role: 'Objections & Pitch Enablement', status: 'idle', progress: 0, icon: <FileText className="w-4 h-4 text-blue-400" /> },
    { name: 'Customer Success Employee', role: 'Support Macros & FAQs', status: 'idle', progress: 0, icon: <MessageSquare className="w-4 h-4 text-amber-400" /> },
    { name: 'Legal Employee', role: 'Regulatory & Risk Review', status: 'idle', progress: 0, icon: <Scale className="w-4 h-4 text-indigo-400" /> },
    { name: 'Finance Employee', role: 'Rollout Cost & Monetization', status: 'idle', progress: 0, icon: <Shield className="w-4 h-4 text-rose-400" /> },
    { name: 'Operations Employee', role: 'Launch Logistics & Checklist', status: 'idle', progress: 0, icon: <Bot className="w-4 h-4 text-violet-400" /> }
  ]);

  const [logs, setLogs] = useState<string[]>([]);
  const logsEndRef = useRef<HTMLDivElement>(null);
  const [overallProgress, setOverallProgress] = useState(0);

  // Auto-scroll logs
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  useEffect(() => {
    const totalDuration = 5200; // 5.2 seconds
    const intervalTime = 100;
    let elapsed = 0;

    const printLog = (agentName: string, message: string) => {
      const timestamp = new Date().toLocaleTimeString().split(' ')[0];
      setLogs(prev => [...prev, `[${timestamp}] [${agentName}] ${message}`]);
    };

    printLog('LaunchOS Kernel', 'Initializing collaborative session for product launch synthesis...');
    printLog('LaunchOS Kernel', 'Loading PRD content constraints...');

    const timer = setInterval(() => {
      elapsed += intervalTime;
      const pct = Math.min((elapsed / totalDuration) * 100, 100);
      setOverallProgress(pct);

      setAgents(prevAgents => {
        return prevAgents.map((agent, index) => {
          const startTime = index * 500; // staggered starts
          const duration = 1200;
          
          if (elapsed < startTime) {
            return { ...agent, status: 'idle', progress: 0 };
          } else if (elapsed >= startTime && elapsed < startTime + duration) {
            const agentPct = Math.min(((elapsed - startTime) / duration) * 100, 99);
            
            // Trigger occasional logs on start or mid-progress
            if (agent.status === 'idle') {
              if (agent.name === 'Research Employee') {
                printLog(agent.name, 'Crawling competitor indexes and extracting differentiator matrices...');
              } else if (agent.name === 'Strategy Employee') {
                printLog(agent.name, 'Validating alignment between core product goal and North Star KPIs...');
              } else if (agent.name === 'Marketing Employee') {
                printLog(agent.name, 'Formulating draft copy models for Social, Web Landing Page, and Email...');
              } else if (agent.name === 'Sales Employee') {
                printLog(agent.name, 'Scanning pricing details and formulating objections handling scripts...');
              } else if (agent.name === 'Customer Success Employee') {
                printLog(agent.name, 'Drafting user documentation FAQs and customer support canned macros...');
              } else if (agent.name === 'Legal Employee') {
                printLog(agent.name, 'Reviewing compliance policies (HIPAA, SOC2, GDPR, COPPA) against database models...');
              } else if (agent.name === 'Finance Employee') {
                printLog(agent.name, 'Analyzing monetization channels, revenue projections, and rollout budgets...');
              } else if (agent.name === 'Operations Employee') {
                printLog(agent.name, 'Generating departmental task dependencies and populating checklist item mappings...');
              }
            }
            
            return { ...agent, status: 'working', progress: Math.floor(agentPct) };
          } else {
            if (agent.status === 'working') {
              printLog(agent.name, 'Deliverables generated. Checking coherence relationships and writing to memory...');
            }
            return { ...agent, status: 'completed', progress: 100 };
          }
        });
      });

      // Special global logs during execution
      if (elapsed === 2000) {
        printLog('Strategy Employee', 'WARNING: Mismatch detected between Goal: Revenue and North Star: Shares. Injecting disagreement warnings.');
      }
      if (elapsed === 3500) {
        printLog('LaunchOS Kernel', 'Running Consistency Engine to check cross-functional item relationships...');
      }
      if (elapsed === 4500) {
        printLog('LaunchOS Kernel', 'Coherence check successful. Locking launch strategy package.');
      }

      if (elapsed >= totalDuration) {
        clearInterval(timer);
        setTimeout(() => {
          onComplete();
        }, 300);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-6">
      {/* Header */}
      <div className="text-center space-y-3">
        <h2 className="text-2xl md:text-3xl font-extrabold text-white">Synthesizing Launch Strategy</h2>
        <p className="text-zinc-400 text-sm max-w-lg mx-auto font-light">
          Your virtual AI employee department is analyzing requirements and structuring the launch strategy.
        </p>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-zinc-900/60 border border-zinc-800 rounded-full h-2.5 overflow-hidden">
        <div 
          className="bg-gradient-to-r from-violet-600 to-indigo-500 h-full transition-all duration-100 ease-out shadow-[0_0_10px_rgba(139,92,246,0.3)]"
          style={{ width: `${overallProgress}%` }}
        />
      </div>

      {/* Collaboration Board Layout */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        {/* Employees List (3 cols) */}
        <div className="md:col-span-3 space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Active AI Employees</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {agents.map((agent) => (
              <div 
                key={agent.name} 
                className={`glass-card p-4 rounded-xl border flex items-center justify-between transition-all ${
                  agent.status === 'working' 
                    ? 'border-violet-500/30 bg-violet-500/5 shadow-[0_0_15px_rgba(139,92,246,0.05)]' 
                    : agent.status === 'completed'
                      ? 'border-emerald-500/10 bg-zinc-900/40'
                      : 'border-zinc-850 bg-zinc-950/20 opacity-60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    agent.status === 'working'
                      ? 'bg-violet-500/10 border border-violet-500/20'
                      : agent.status === 'completed'
                        ? 'bg-emerald-500/10 border border-emerald-500/20'
                        : 'bg-zinc-900 border border-zinc-800'
                  }`}>
                    {agent.status === 'completed' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      agent.icon
                    )}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-zinc-200">{agent.name}</h4>
                    <p className="text-[10px] text-zinc-500 font-light">{agent.role}</p>
                  </div>
                </div>

                <div className="text-right">
                  {agent.status === 'working' ? (
                    <span className="text-[10px] text-violet-400 font-mono font-bold animate-pulse-subtle">
                      {agent.progress}%
                    </span>
                  ) : agent.status === 'completed' ? (
                    <span className="text-[10px] text-emerald-400 font-mono font-bold">Ready</span>
                  ) : (
                    <span className="text-[10px] text-zinc-650 font-mono">Idle</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Terminal Log Console (2 cols) */}
        <div className="md:col-span-2 space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Live Agent Logs</h3>
          <div className="bg-zinc-950/80 border border-zinc-850 rounded-xl p-4 h-[300px] flex flex-col font-mono text-[10px] leading-relaxed overflow-hidden shadow-inner">
            <div className="flex-1 overflow-y-auto space-y-1.5 pr-2 select-text">
              {logs.map((log, index) => (
                <div 
                  key={index}
                  className={`${
                    log.includes('[LaunchOS Kernel]') 
                      ? 'text-violet-400' 
                      : log.includes('completed') || log.includes('coherence check successful')
                        ? 'text-emerald-400' 
                        : log.includes('WARNING')
                          ? 'text-amber-400'
                          : 'text-zinc-400'
                  }`}
                >
                  {log}
                </div>
              ))}
              {overallProgress < 100 && (
                <div className="text-violet-400 terminal-cursor">_</div>
              )}
              <div ref={logsEndRef} />
            </div>
            
            <div className="border-t border-zinc-900 pt-2 text-[9px] text-zinc-650 flex justify-between uppercase">
              <span>Channel: SECURE-RPC-NET</span>
              <span>Encryption: AES-GCM-256</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
