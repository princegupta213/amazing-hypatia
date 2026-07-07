'use client';

import React, { useState } from 'react';
import { LaunchProvider, useLaunch } from '../context/LaunchContext';
import Header from '../components/layout/Header';
import LeftSidebar from '../components/layout/LeftSidebar';
import CenterInbox from '../components/layout/CenterInbox';
import RightWork from '../components/layout/RightWork';
import Toast from '../components/ui/Toast';
import DailyBriefModal from '../components/workspace/DailyBriefModal';
import { Sparkles, ArrowRight, Loader2, FileText, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

function MainDashboardContent() {
  const { state, onboardPRD, startWorking } = useLaunch();
  const [prdText, setPrdText] = useState('');

  // 1. Onboarding Screen: Paste or Upload PRD
  if (state.projectStage === 'Uploading') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-950 p-6 relative select-none">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-violet-600/5 blur-3xl -z-10" />
        <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-emerald-500/5 blur-3xl -z-10" />
        
        <div className="w-full max-w-lg space-y-6">
          <div className="space-y-2 text-center">
            <div className="w-10 h-10 rounded-xl bg-violet-650/15 border border-violet-500/20 flex items-center justify-center text-violet-400 mx-auto">
              <Sparkles className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-zinc-100 tracking-tight">Onboard Ava onto your Product</h1>
            <p className="text-xs text-zinc-400 font-light">
              Paste your Product Requirement Document (PRD), Notion export, or plain specifications. Ava will build your product profile.
            </p>
          </div>

          <Card className="p-5 space-y-4 bg-zinc-900/30 border border-zinc-900 shadow-[0_10px_35px_rgba(0,0,0,0.5)]">
            <textarea
              className="w-full h-56 bg-zinc-950/60 border border-zinc-850 rounded-xl p-3.5 text-xs text-zinc-350 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 placeholder-zinc-600 resize-none leading-relaxed"
              placeholder="Paste product specifications here... (e.g. 'We are building a Loan Against Mutual Funds FinTech app...')"
              value={prdText}
              onChange={(e) => setPrdText(e.target.value)}
            />
            <Button
              variant="primary"
              className="w-full py-2.5 gap-1.5"
              disabled={!prdText.trim()}
              onClick={() => onboardPRD(prdText)}
            >
              <span>Onboard Ava onto Product</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  // 2. Loading Screen: Ava Processing PRD
  if (state.projectStage === 'Processing') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-950 p-6 relative select-none">
        <div className="w-full max-w-sm space-y-5 text-center">
          <div className="relative w-12 h-12 mx-auto">
            <div className="absolute inset-0 rounded-full border-2 border-zinc-900" />
            <div className="absolute inset-0 rounded-full border-2 border-t-violet-500 animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center text-violet-400">
              <Loader2 className="w-5 h-5 animate-spin" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-xs font-bold text-zinc-200">Ava is analyzing your PRD</div>
            <p className="text-[10px] text-zinc-500 font-light leading-relaxed">
              I am extracting objectives, mapping user personas, identifying industry focus, and configuring your product parameters...
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 3. Project Understanding Screen (PM Verify)
  if (state.projectStage === 'Understanding') {
    const brain = state.brain;
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-950 p-6 relative select-none">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-violet-600/5 blur-3xl -z-10" />
        <div className="w-full max-w-lg space-y-6">
          <div className="space-y-1 text-center">
            <div className="text-[10px] text-violet-400 font-bold uppercase tracking-wider">Analysis Completed</div>
            <h2 className="text-lg font-bold text-zinc-100">Teammate Alignment check</h2>
          </div>

          <Card className="p-6 space-y-5 bg-zinc-900/30 border border-zinc-900 shadow-[0_10px_35px_rgba(0,0,0,0.5)] leading-relaxed">
            
            {/* Conversational prompt */}
            <div className="flex gap-2.5 items-start pb-4 border-b border-zinc-900">
              <div className="w-6.5 h-6.5 rounded-lg bg-violet-650/15 border border-violet-500/20 text-violet-400 flex items-center justify-center text-[10.5px] font-bold shrink-0">
                A
              </div>
              <p className="text-[11px] text-zinc-300 font-light leading-relaxed">
                I have completed reading your specifications! I believe I understand your project. Before I begin executing tasks, please review my parameters.
              </p>
            </div>

            {/* Structured details list */}
            <div className="grid grid-cols-2 gap-4 text-[11px] pt-1">
              <div className="space-y-0.5">
                <span className="text-[8px] text-zinc-550 font-bold uppercase tracking-wider font-mono">Product Name</span>
                <div className="text-zinc-200 font-bold">{brain.productName}</div>
              </div>
              <div className="space-y-0.5">
                <span className="text-[8px] text-zinc-550 font-bold uppercase tracking-wider font-mono">Industry Segment</span>
                <div className="text-zinc-200 font-bold">{brain.industry}</div>
              </div>
              <div className="space-y-0.5">
                <span className="text-[8px] text-zinc-550 font-bold uppercase tracking-wider font-mono">Primary Focus Metric</span>
                <div className="text-zinc-200 font-bold text-violet-400">{brain.northStar}</div>
              </div>
              <div className="space-y-0.5">
                <span className="text-[8px] text-zinc-550 font-bold uppercase tracking-wider font-mono">Success Goal</span>
                <div className="text-zinc-200 font-bold">{brain.successMetric}</div>
              </div>
              <div className="col-span-2 space-y-0.5 border-t border-zinc-900 pt-3">
                <span className="text-[8px] text-zinc-550 font-bold uppercase tracking-wider font-mono">Major Dependency</span>
                <div className="text-zinc-300 font-light">{brain.dependencies}</div>
              </div>
            </div>

            {/* Action Trigger */}
            <Button
              variant="primary"
              className="w-full py-2.5 gap-1.5 mt-3"
              onClick={startWorking}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Start Working</span>
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  // 4. Default Stage: Main 3-column Dashboard
  return (
    <div className="h-screen flex flex-col bg-zinc-950 text-zinc-100 overflow-hidden font-sans selection:bg-violet-600/30 selection:text-white relative">
      {/* Background glow effects */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-violet-600/10 blur-3xl -z-10" />
      <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-emerald-500/5 blur-3xl -z-10" />

      {/* Global Toast Alerts */}
      <Toast />
      <DailyBriefModal />

      {/* Top Header */}
      <Header />

      {/* 3-Column Workspace Shell Grid */}
      <div className="flex-1 flex overflow-hidden flex-col lg:flex-row">
        
        {/* Left Column: Ava Sidebar Status Board */}
        <LeftSidebar />

        {/* Center Column: Escalations PM Inbox */}
        <CenterInbox />

        {/* Right Column: Structured Workspaces */}
        <RightWork />

      </div>
    </div>
  );
}

export default function Home() {
  return (
    <LaunchProvider>
      <MainDashboardContent />
    </LaunchProvider>
  );
}
