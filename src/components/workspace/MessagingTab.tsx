'use client';

import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { useLaunch } from '../../context/LaunchContext';

export default function MessagingTab() {
  const { state, updateState } = useLaunch();
  const { headline, emailSubject } = state.messaging;

  const isHighlighted = state.highlightedFields.includes('messaging');

  const handleMessagingChange = (field: 'headline' | 'emailSubject', val: string) => {
    updateState(prev => ({
      ...prev,
      messaging: { ...prev.messaging, [field]: val }
    }));
  };

  return (
    <div className="space-y-4 animate-fade-in select-none">
      <div className="text-xs font-bold text-zinc-300">Multi-Channel Copy Assets</div>
      
      <div className="space-y-4">
        
        {/* Landing Page Headline */}
        <Card className={`p-4 bg-zinc-900/10 border border-zinc-850 space-y-3 transition-all duration-300 ${
          isHighlighted ? 'highlight-updated' : ''
        }`}>
          <div className="flex justify-between items-center text-[10px] font-bold text-zinc-300 border-b border-zinc-900 pb-1.5">
            <span>Web Landing Page Headline</span>
            <Badge variant="violet" className="text-[8px]">ACTIVE</Badge>
          </div>
          <div className="space-y-1">
            <label className="text-[8px] text-zinc-550 font-bold uppercase tracking-wider block">Copy Text</label>
            <textarea
              className="w-full bg-zinc-950/40 border border-zinc-850 rounded-xl p-2.5 text-xs text-zinc-300 font-sans focus:outline-none focus:border-violet-500 resize-none h-16"
              value={headline}
              onChange={(e) => handleMessagingChange('headline', e.target.value)}
            />
          </div>
        </Card>

        {/* Email Subject */}
        <Card className={`p-4 bg-zinc-900/10 border border-zinc-850 space-y-3 transition-all duration-300 ${
          isHighlighted ? 'highlight-updated' : ''
        }`}>
          <div className="flex justify-between items-center text-[10px] font-bold text-zinc-300 border-b border-zinc-900 pb-1.5">
            <span>Email Campaign Subject</span>
            <Badge variant="default" className="text-[8px]">GUEST LINK</Badge>
          </div>
          <div className="space-y-1">
            <label className="text-[8px] text-zinc-550 font-bold uppercase tracking-wider block">Subject Line</label>
            <input
              type="text"
              className="w-full bg-zinc-950/40 border border-zinc-850 rounded-xl px-2.5 py-2 text-xs text-zinc-300 font-sans focus:outline-none focus:border-violet-500"
              value={emailSubject}
              onChange={(e) => handleMessagingChange('emailSubject', e.target.value)}
            />
          </div>
        </Card>

      </div>
    </div>
  );
}
