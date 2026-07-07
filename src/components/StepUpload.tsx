'use client';

import React, { useState } from 'react';
import { UploadCloud, ArrowRight, Sparkles, Music, Terminal, Search } from 'lucide-react';
import { TEMPLATES } from '../data/templates';

interface StepUploadProps {
  onNext: (prdContent: string, templateId?: string) => void;
}

export default function StepUpload({ onNext }: StepUploadProps) {
  const [prdText, setPrdText] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setSelectedFile(file.name);
      // Simulate reading content
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setPrdText(event.target.result as string);
        }
      };
      reader.readAsText(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file.name);
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setPrdText(event.target.result as string);
        }
      };
      reader.readAsText(file);
    }
  };

  const handlePresetSelect = (id: string) => {
    const preset = TEMPLATES[id];
    onNext(preset.prd.content, id);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prdText.trim()) {
      onNext(prdText, 'custom');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 py-6">
      {/* Header section with Tagline & Core Narrative */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-medium animate-float">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Launch Employee — Your AI Product Launch Employee</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-zinc-200 to-zinc-400">
          Turn your PRD into a launched product in minutes.
        </h1>
        <p className="text-zinc-400 text-lg max-w-2xl mx-auto font-light">
          Don&apos;t just generate static GTM files. Hire an AI employee to synthesize strategy, handle alignment, resolve inconsistencies, and monitor metrics post-release.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Upload Column */}
        <div className="glass-panel p-6 rounded-2xl border border-zinc-800 space-y-6">
          <h2 className="text-xl font-bold flex items-center gap-2 text-white">
            <UploadCloud className="w-5 h-5 text-violet-400" />
            <span>Upload or Paste Product Spec</span>
          </h2>
          
          <form onSubmit={handleCustomSubmit} className="space-y-4">
            <div 
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${
                dragActive 
                  ? 'border-violet-500 bg-violet-500/5' 
                  : 'border-zinc-800 hover:border-zinc-700 bg-zinc-950/20'
              }`}
            >
              <input 
                type="file" 
                id="prd-file"
                className="hidden" 
                accept=".txt,.md,.pdf,.docx" 
                onChange={handleFileChange}
              />
              <label htmlFor="prd-file" className="cursor-pointer space-y-3 block">
                <div className="w-12 h-12 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto text-zinc-400">
                  <UploadCloud className="w-6 h-6 text-zinc-400" />
                </div>
                <div className="text-zinc-300 font-medium">
                  {selectedFile ? `Selected: ${selectedFile}` : 'Drag & drop file or click to browse'}
                </div>
                <div className="text-xs text-zinc-500">Supports PDF, DOCX, TXT, or MD</div>
              </label>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-zinc-800"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-zinc-950 px-2 text-zinc-500">Or Paste Text</span>
              </div>
            </div>

            <textarea
              className="w-full h-40 bg-zinc-950/50 border border-zinc-800 rounded-xl p-4 text-zinc-300 text-sm focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all placeholder-zinc-600 resize-none font-sans"
              placeholder="Paste your PRD, Notion Doc, Product Spec, or Feature Request here..."
              value={prdText}
              onChange={(e) => setPrdText(e.target.value)}
            />

            <button
              type="submit"
              disabled={!prdText.trim()}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed border border-violet-500/20 shadow-[0_4px_20px_rgba(139,92,246,0.25)]"
            >
              <span>Analyze Product Spec</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Presets Column */}
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold flex items-center gap-2 text-white">
              <Sparkles className="w-5 h-5 text-violet-400" />
              <span>Try a Premium Demo Preset</span>
            </h2>
            <span className="text-xs text-zinc-500">Recommended</span>
          </div>

          <div className="space-y-4">
            {/* Spotify Preset Card */}
            <div 
              onClick={() => handlePresetSelect('spotify-wrapped')}
              className="glass-card p-5 rounded-2xl cursor-pointer hover:border-emerald-500/30 flex items-start gap-4 group"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0 group-hover:scale-105 transition-transform">
                <Music className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-zinc-200 group-hover:text-emerald-400 transition-colors">Spotify Wrapped</h3>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] text-emerald-400 font-medium">B2C Viral</span>
                </div>
                <p className="text-xs text-zinc-400 font-light leading-relaxed">
                  Focuses on emotional connection, high-scale viral sharing, user retention, and ad-to-premium referral conversion structures.
                </p>
              </div>
            </div>

            {/* Slack Canvas Preset Card */}
            <div 
              onClick={() => handlePresetSelect('slack-canvas')}
              className="glass-card p-5 rounded-2xl cursor-pointer hover:border-sky-500/30 flex items-start gap-4 group"
            >
              <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0 group-hover:scale-105 transition-transform">
                <Terminal className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-zinc-200 group-hover:text-sky-400 transition-colors">Slack Canvas</h3>
                  <span className="px-2 py-0.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-[10px] text-sky-400 font-medium">B2B SaaS</span>
                </div>
                <p className="text-xs text-zinc-400 font-light leading-relaxed">
                  Focuses on enterprise compliance, SOC2 security audits, admin permissions, and collaborative user retention in team chats.
                </p>
              </div>
            </div>

            {/* ChatGPT Search Preset Card */}
            <div 
              onClick={() => handlePresetSelect('chatgpt-search')}
              className="glass-card p-5 rounded-2xl cursor-pointer hover:border-violet-500/30 flex items-start gap-4 group"
            >
              <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 shrink-0 group-hover:scale-105 transition-transform">
                <Search className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-zinc-200 group-hover:text-violet-400 transition-colors">ChatGPT Search</h3>
                  <span className="px-2 py-0.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-[10px] text-violet-400 font-medium">Consumer AI</span>
                </div>
                <p className="text-xs text-zinc-400 font-light leading-relaxed">
                  Focuses on competitive search replacement positioning, factual citations, publisher relations, trust, and massive public growth scaling.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer Info Quote */}
      <div className="text-center text-xs text-zinc-600 max-w-lg mx-auto">
        &ldquo;Building the product isn&apos;t the bottleneck. Launching it is. Launch Employee bridges the gap between Product, Marketing, Legal, Support, and Sales.&rdquo;
      </div>
    </div>
  );
}
