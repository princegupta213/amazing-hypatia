'use client';

import React from 'react';
import { UserCheck } from 'lucide-react';
import { useLaunch } from '../../context/LaunchContext';

export default function WorkingPreferences() {
  const { state } = useLaunch();

  return (
    <div className="space-y-2 select-none">
      <h3 className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-1.5">
        <UserCheck className="w-3 h-3 text-sky-400" />
        <span>Working Preferences</span>
      </h3>
      <ul className="space-y-1 pl-1 text-[10px] text-zinc-400 font-light">
        {state.workingPreferences.map((pref, i) => (
          <li key={i}>✓ {pref}</li>
        ))}
      </ul>
    </div>
  );
}
