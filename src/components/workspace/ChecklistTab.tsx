'use client';

import React from 'react';
import { Badge } from '../ui/Badge';
import { CheckSquare, Square } from 'lucide-react';
import { useLaunch } from '../../context/LaunchContext';

export default function ChecklistTab() {
  const { state, updateState } = useLaunch();

  const isHighlighted = state.highlightedFields.includes('checklist');

  const toggleDone = (id: number) => {
    updateState(prev => ({
      ...prev,
      plan: {
        ...prev.plan,
        checklist: prev.plan.checklist.map(item => item.id === id ? { ...item, done: !item.done } : item)
      }
    }));
  };

  const editTask = (id: number, text: string) => {
    updateState(prev => ({
      ...prev,
      plan: {
        ...prev.plan,
        checklist: prev.plan.checklist.map(item => item.id === id ? { ...item, task: text } : item)
      }
    }));
  };

  return (
    <div className="space-y-4 animate-fade-in select-none">
      <div className="text-xs font-bold text-zinc-300">Cross-Functional Launch Checklist</div>
      
      <div className="space-y-2 text-xs">
        {state.plan.checklist.map((item) => (
          <div 
            key={item.id} 
            className={`p-3.5 rounded-xl border border-zinc-900 bg-zinc-950/40 flex justify-between items-center gap-3 transition-all duration-300 ${
              isHighlighted ? 'highlight-updated' : ''
            }`}
          >
            <div className="flex items-center gap-2.5 flex-1">
              <button 
                onClick={() => toggleDone(item.id)}
                className="text-zinc-500 hover:text-zinc-300 cursor-pointer focus:outline-none"
              >
                {item.done ? (
                  <CheckSquare className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Square className="w-4 h-4 text-zinc-700" />
                )}
              </button>
              <input 
                type="text"
                className={`bg-transparent border-none focus:outline-none focus:ring-0 text-[11px] p-0 flex-1 ${
                  item.done ? 'text-zinc-500 line-through' : 'text-zinc-200'
                }`}
                value={item.task}
                onChange={(e) => editTask(item.id, e.target.value)}
              />
            </div>
            <Badge variant={item.done ? 'success' : 'default'}>{item.dept}</Badge>
          </div>
        ))}
      </div>
    </div>
  );
}
