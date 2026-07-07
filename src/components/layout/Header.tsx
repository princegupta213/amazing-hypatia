'use client';

import React, { useState } from 'react';
import { RefreshCw, ChevronDown, Folder, Sparkles, Activity, Users } from 'lucide-react';
import { useLaunch } from '../../context/LaunchContext';
import FounderBriefModal from '../workspace/FounderBriefModal';

export default function Header() {
  const { state, setTargetAudience, setDecisionPreference, resetState } = useLaunch();
  const [isFounderBriefOpen, setIsFounderBriefOpen] = useState(false);

  const handlePreferenceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value as 'growth' | 'reliability' | 'profit';
    setDecisionPreference(value);
  };

  const handleAudienceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value as 'smb' | 'enterprise';
    setTargetAudience(value);
  };

  return (
    <header className="w-full border-b border-zinc-900 bg-zinc-950/40 backdrop-blur-md px-6 py-3.5 flex items-center justify-between sticky top-0 z-30 select-none">
      
      {/* 1. Project Selector */}
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-violet-600/10 border border-violet-500/25 flex items-center justify-center text-violet-400">
          <Folder className="w-4 h-4" />
        </div>
        <div className="flex items-center gap-1 cursor-pointer group">
          <span className="text-xs font-bold text-zinc-100 group-hover:text-white transition-colors">Project:</span>
          <span className="text-xs font-semibold text-zinc-300 group-hover:text-zinc-100 transition-colors">
            {state.currentGoal.title}
          </span>
          <ChevronDown className="w-3.5 h-3.5 text-zinc-500 group-hover:text-zinc-400 transition-colors mt-0.5" />
        </div>
      </div>

      {/* 2. Right Side Alignments: Brief, Audience, Preference, Confidence, Reset */}
      <div className="flex items-center gap-3 sm:gap-4">
        
        {/* Founder Brief Trigger Button */}
        <button 
          onClick={() => setIsFounderBriefOpen(true)}
          className="px-2.5 py-1 rounded-xl bg-violet-605/10 border border-violet-500/25 hover:border-violet-500/40 hover:bg-violet-650/20 text-violet-400 font-bold text-[10px] tracking-wide transition-all cursor-pointer flex items-center gap-1 active:scale-[0.98]"
        >
          <span>Founder Brief</span>
        </button>

        {/* Target Audience Dropdown */}
        <div className="flex items-center gap-1.5 bg-zinc-900/30 px-2 py-1 rounded-xl border border-zinc-850">
          <div className="text-[10px] text-zinc-500 font-semibold flex items-center gap-1">
            <Users className="w-3 h-3 text-violet-400" />
            <span className="hidden md:inline">Audience:</span>
          </div>
          <select 
            className="bg-transparent border-none text-[10px] font-bold text-zinc-300 focus:outline-none cursor-pointer pr-1"
            value={state.targetAudience}
            onChange={handleAudienceChange}
          >
            <option value="smb">SMB Audience</option>
            <option value="enterprise">Enterprise Audience</option>
          </select>
        </div>

        {/* Decision Preference Selector */}
        <div className="flex items-center gap-1.5 bg-zinc-900/30 px-2 py-1 rounded-xl border border-zinc-850">
          <div className="text-[10px] text-zinc-500 font-semibold flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-violet-400" />
            <span className="hidden md:inline">Preference:</span>
          </div>
          <select 
            className="bg-transparent border-none text-[10px] font-bold text-zinc-300 focus:outline-none cursor-pointer pr-1"
            value={state.decisionPreference}
            onChange={handlePreferenceChange}
          >
            <option value="growth">Growth First</option>
            <option value="reliability">Reliability First</option>
            <option value="profit">Profit First</option>
          </select>
        </div>

        {/* Launch Confidence Badge */}
        <div className="flex items-center gap-1.5 bg-zinc-900/30 px-2.5 py-1 rounded-xl border border-zinc-850">
          <Activity className="w-3 h-3 text-emerald-400" />
          <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider hidden sm:inline">Launch Confidence:</span>
          <span className="text-[10px] font-bold text-emerald-400">{state.launchConfidence}%</span>
        </div>

        {/* Reset Button */}
        <button 
          onClick={resetState}
          className="p-1.5 rounded-lg bg-zinc-900/30 border border-zinc-850 hover:border-zinc-800 text-zinc-400 hover:text-zinc-200 transition-all hover:scale-105 active:scale-95 cursor-pointer"
          title="Reset Workspace"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>

      </div>

      {/* Founder Briefing Modal overlay */}
      <FounderBriefModal isOpen={isFounderBriefOpen} onClose={() => setIsFounderBriefOpen(false)} />

    </header>
  );
}
