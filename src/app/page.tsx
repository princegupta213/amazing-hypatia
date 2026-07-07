'use client';

import React from 'react';
import { LaunchProvider } from '../context/LaunchContext';
import Header from '../components/layout/Header';
import LeftSidebar from '../components/layout/LeftSidebar';
import CenterInbox from '../components/layout/CenterInbox';
import RightWork from '../components/layout/RightWork';
import Toast from '../components/ui/Toast';

export default function Home() {
  return (
    <LaunchProvider>
      <div className="h-screen flex flex-col bg-zinc-950 text-zinc-100 overflow-hidden font-sans selection:bg-violet-600/30 selection:text-white relative">
        {/* Background glow effects */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-violet-600/10 blur-3xl -z-10" />
        <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-emerald-500/5 blur-3xl -z-10" />

        {/* Global Toast Alerts */}
        <Toast />

        {/* Top Header */}
        <Header />

        {/* 3-Column Workspace Shell Grid */}
        <div className="flex-1 flex overflow-hidden flex-col lg:flex-row">
          
          {/* Left Column: Ava Status & Queue */}
          <LeftSidebar />

          {/* Center Column: Slack-Style Inbox Feed */}
          <CenterInbox />

          {/* Right Column: Capabilities / Work Artifacts */}
          <RightWork />

        </div>
      </div>
    </LaunchProvider>
  );
}
