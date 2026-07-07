'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import ResearchTab from '../workspace/ResearchTab';
import PrdTab from '../workspace/PrdTab';
import LaunchStrategyTab from '../workspace/LaunchStrategyTab';
import MessagingTab from '../workspace/MessagingTab';
import FaqsTab from '../workspace/FaqsTab';
import ChecklistTab from '../workspace/ChecklistTab';
import ExperimentsTab from '../workspace/ExperimentsTab';
import TrustTimelineTab from '../workspace/TrustTimelineTab';
import AvaAdvisor from '../workspace/AvaAdvisor';

type TabId = 'research' | 'prd' | 'launch_strategy' | 'messaging' | 'faqs' | 'checklist' | 'experiments' | 'timeline';

export default function RightWork() {
  const [activeTab, setActiveTab] = useState<TabId>('prd');

  return (
    <section className="w-full lg:w-112 shrink-0 bg-zinc-950/20 p-5 space-y-6 overflow-y-auto h-full flex flex-col justify-between scrollbar-thin select-none">
      
      {/* Upper Area: Tab Selector & Content */}
      <div className="space-y-6">
        
        {/* Capabilities Header */}
        <div className="flex justify-between items-center border-b border-zinc-900/60 pb-3">
          <h2 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Ava&apos;s Workspace</h2>
          <span className="text-[10px] text-zinc-500 font-mono">My Work Capabilities</span>
        </div>

        {/* Tab Buttons (Modular selectors) */}
        <div className="grid grid-cols-4 gap-1.5 bg-zinc-900/40 p-1.5 rounded-xl border border-zinc-900 text-[10px] font-bold">
          {[
            { id: 'research', label: 'Research' },
            { id: 'prd', label: 'PRD' },
            { id: 'launch_strategy', label: 'Strategy' },
            { id: 'messaging', label: 'Messaging' },
            { id: 'faqs', label: 'FAQs' },
            { id: 'checklist', label: 'Checklist' },
            { id: 'experiments', label: 'Experiments' },
            { id: 'timeline', label: 'Timeline' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabId)}
              className={`py-1.5 rounded-lg text-center transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-zinc-800 text-white shadow-sm'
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
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: 'easeInOut' }}
            >
              {activeTab === 'research' && <ResearchTab />}
              {activeTab === 'prd' && <PrdTab />}
              {activeTab === 'launch_strategy' && <LaunchStrategyTab />}
              {activeTab === 'messaging' && <MessagingTab />}
              {activeTab === 'faqs' && <FaqsTab />}
              {activeTab === 'checklist' && <ChecklistTab />}
              {activeTab === 'experiments' && <ExperimentsTab />}
              {activeTab === 'timeline' && <TrustTimelineTab />}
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
