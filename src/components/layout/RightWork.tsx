'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import ResearchTab from '../workspace/ResearchTab';
import PrdTab from '../workspace/PrdTab';
import LaunchStrategyTab from '../workspace/LaunchStrategyTab';
import GrowthWorkspace from '../workspace/GrowthWorkspace';
import HistoryWorkspace from '../workspace/HistoryWorkspace';
import AvaAdvisor from '../workspace/AvaAdvisor';

type WorkspaceId = 'research' | 'product' | 'gtm' | 'growth' | 'history';

export default function RightWork() {
  const [activeWorkspace, setActiveWorkspace] = useState<WorkspaceId>('product');

  return (
    <section className="w-full lg:w-112 shrink-0 bg-zinc-950/20 p-5 space-y-6 overflow-y-auto h-full flex flex-col justify-between scrollbar-thin select-none">
      
      {/* Upper Area: Workspace Selector & Content */}
      <div className="space-y-6">
        
        {/* Capabilities Header */}
        <div className="flex justify-between items-center border-b border-zinc-900/60 pb-3">
          <h2 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Ava&apos;s Active Workspaces</h2>
          <span className="text-[10px] text-zinc-500 font-mono">My Work Capabilities</span>
        </div>

        {/* Tab Buttons (Modular selectors) */}
        <div className="grid grid-cols-5 gap-1 bg-zinc-900/40 p-1.5 rounded-xl border border-zinc-900 text-[10px] font-bold">
          {[
            { id: 'research', label: 'Research' },
            { id: 'product', label: 'Product' },
            { id: 'gtm', label: 'GTM' },
            { id: 'growth', label: 'Growth' },
            { id: 'history', label: 'History' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveWorkspace(tab.id as WorkspaceId)}
              className={`py-1.5 rounded-lg text-center transition-all cursor-pointer ${
                activeWorkspace === tab.id
                  ? 'bg-zinc-800 text-white shadow-sm font-semibold'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dynamic Tab Body with Framer Motion transitions */}
        <div className="space-y-4 overflow-hidden min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeWorkspace}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: 'easeInOut' }}
            >
              {activeWorkspace === 'research' && <ResearchTab />}
              {activeWorkspace === 'product' && <PrdTab />}
              {activeWorkspace === 'gtm' && <LaunchStrategyTab />}
              {activeWorkspace === 'growth' && <GrowthWorkspace />}
              {activeWorkspace === 'history' && <HistoryWorkspace />}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      {/* Bottom Area: Dynamic Advisor */}
      <div className="pt-4 border-t border-zinc-900">
        <AvaAdvisor />
      </div>

    </section>
  );
}
