'use client';

import React from 'react';
import GoodMorning from '../sidebar/GoodMorning';
import Mission from '../sidebar/Mission';
import CurrentGoal from '../sidebar/CurrentGoal';
import LaunchConfidence from '../sidebar/LaunchConfidence';
import WorkingOn from '../sidebar/WorkingOn';
import Completed from '../sidebar/Completed';
import WaitingForYou from '../sidebar/WaitingForYou';
import WorkingPreferences from '../sidebar/WorkingPreferences';
import BeforeYouLeave from '../sidebar/BeforeYouLeave';

export default function LeftSidebar() {
  return (
    <aside className="w-full lg:w-76 shrink-0 border-r border-zinc-900 bg-zinc-950/20 p-5 space-y-6 overflow-y-auto h-full flex flex-col justify-between scrollbar-thin select-none">
      
      {/* Upper Area: Profile, Goal, and Task Lists */}
      <div className="space-y-6">
        <GoodMorning />
        <Mission />
        <CurrentGoal />
        <LaunchConfidence />
        
        <div className="space-y-4">
          <WorkingOn />
          <Completed />
          <WaitingForYou />
        </div>

        <WorkingPreferences />
      </div>

      {/* Bottom Area: Hand-off */}
      <div className="pt-4 border-t border-zinc-900">
        <BeforeYouLeave />
      </div>

    </aside>
  );
}
