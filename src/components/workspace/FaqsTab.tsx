'use client';

import React from 'react';
import { Card } from '../ui/Card';
import { useLaunch } from '../../context/LaunchContext';

export default function FaqsTab() {
  const { state, updateState } = useLaunch();

  const isHighlighted = state.highlightedFields.includes('faqs');

  const handleFaqChange = (id: number, field: 'question' | 'answer', val: string) => {
    updateState(prev => ({
      ...prev,
      faqs: prev.faqs.map(faq => faq.id === id ? { ...faq, [field]: val } : faq)
    }));
  };

  return (
    <div className="space-y-4 animate-fade-in select-none">
      <div className="text-xs font-bold text-zinc-300">Customer Support FAQs</div>
      
      <div className="space-y-4">
        {state.faqs.map((faq) => (
          <Card 
            key={faq.id} 
            className={`p-4 bg-zinc-900/10 border border-zinc-850 space-y-3 transition-all duration-300 ${
              isHighlighted ? 'highlight-updated' : ''
            }`}
          >
            <div className="space-y-1.5">
              <label className="text-[8px] text-zinc-550 font-bold uppercase tracking-wider block">Question {faq.id}</label>
              <input 
                type="text"
                className="w-full bg-zinc-950/40 border border-zinc-850 rounded-xl px-2.5 py-1.5 text-xs text-zinc-200 font-semibold focus:outline-none focus:border-violet-500"
                value={faq.question}
                onChange={(e) => handleFaqChange(faq.id, 'question', e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[8px] text-zinc-550 font-bold uppercase tracking-wider block">Answer {faq.id}</label>
              <textarea
                className="w-full bg-zinc-950/40 border border-zinc-850 rounded-xl p-2.5 text-xs text-zinc-400 font-light focus:outline-none focus:border-violet-500 resize-none h-16"
                value={faq.answer}
                onChange={(e) => handleFaqChange(faq.id, 'answer', e.target.value)}
              />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
