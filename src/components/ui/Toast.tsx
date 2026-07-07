'use client';

import React from 'react';
import { useLaunch } from '../../context/LaunchContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Toast() {
  const { state } = useLaunch();
  const toast = state.toast;

  return (
    <AnimatePresence>
      {toast && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none select-none px-4 w-full max-w-sm">
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-zinc-950/90 border border-zinc-900 shadow-[0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-md"
          >
            {toast.type === 'success' && (
              <div className="w-5 h-5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                <CheckCircle2 className="w-3.5 h-3.5" />
              </div>
            )}
            {toast.type === 'info' && (
              <div className="w-5 h-5 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 shrink-0">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
            )}
            {toast.type === 'error' && (
              <div className="w-5 h-5 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 shrink-0">
                <AlertCircle className="w-3.5 h-3.5" />
              </div>
            )}
            <span className="text-[11px] font-medium text-zinc-200 leading-snug">
              {toast.message}
            </span>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
