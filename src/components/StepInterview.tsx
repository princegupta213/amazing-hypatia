'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Bot, User, ArrowLeft, Play, Sparkles } from 'lucide-react';
import { TEMPLATES } from '../data/templates';
import { InterviewQuestion } from '../types';

interface StepInterviewProps {
  templateId: string;
  onComplete: (answers: { [key: string]: string }) => void;
  onBack: () => void;
}

// Fallback questions for custom PRD uploads
const DEFAULT_QUESTIONS: InterviewQuestion[] = [
  {
    id: 'targetAudience',
    question: 'Who is the primary customer for this launch?',
    options: [
      { label: 'SMB (Small/Medium Businesses)', value: 'smb', contextFeedback: 'Optimizing for self-serve setup and play user-value conversion.' },
      { label: 'Enterprise Customers', value: 'enterprise', contextFeedback: 'Focusing on administrative controls, multi-role configurations, and compliance.' },
      { label: 'Existing General Users', value: 'existing', contextFeedback: 'Focusing on loyalty, engagement, and retention aggregated accounts.' },
      { label: 'New General Users', value: 'new', contextFeedback: 'Leveraging public growth and referral structures for high user acquisition.' }
    ]
  },
  {
    id: 'successGoal',
    question: 'What is the primary goal of this feature launch?',
    options: [
      { label: 'Monetization & Revenue', value: 'revenue', contextFeedback: 'Optimizing checkout flows, trial-to-paid gates, and pricing plan visibility.' },
      { label: 'Engagement & Activation', value: 'activation', contextFeedback: 'Improving daily usage frequency, feature discovery, and platform retention.' }
    ]
  },
  {
    id: 'launchType',
    question: 'What launch rollout strategy will you employ?',
    options: [
      { label: 'Global Release (100%)', value: 'global', contextFeedback: 'Immediate public availability for high viral impact.' },
      { label: 'Phased Soft Launch (10%)', value: 'soft', contextFeedback: 'Gradual scaling to verify database latency and collect early feedback.' }
    ]
  },
  {
    id: 'successMetric',
    question: 'Which success metric will you prioritize?',
    options: [
      { label: 'Monetization Conversion Rate', value: 'signups', contextFeedback: 'Tracking payments and subscription upgrades.' },
      { label: 'Activity Rate (Usage)', value: 'shares', contextFeedback: 'Tracking active interactions, content creations, or shares.' }
    ]
  }
];

interface ChatMessage {
  id: string;
  role: 'bot' | 'user';
  text: string;
}

export default function StepInterview({ templateId, onComplete, onBack }: StepInterviewProps) {
  const questions: InterviewQuestion[] = templateId && TEMPLATES[templateId] 
    ? TEMPLATES[templateId].questions 
    : DEFAULT_QUESTIONS;

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const initialName = templateId && TEMPLATES[templateId] 
      ? TEMPLATES[templateId].prd.name 
      : 'your custom feature';
    return [
      {
        id: 'welcome',
        role: 'bot',
        text: `Hello! I have analyzed the PRD for ${initialName}. Before I generate the launch strategy, I need to align on a few strategic decisions. Let's start.`
      },
      {
        id: 'q-0',
        role: 'bot',
        text: questions[0].question
      }
    ];
  });
  
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSelectOption = (value: string, label: string, feedback?: string) => {
    const questionId = questions[currentIdx].id;
    const newAnswers = { ...answers, [questionId]: value };
    setAnswers(newAnswers);

    // Add user response to chat
    const userMsg: ChatMessage = {
      id: `user-${currentIdx}`,
      role: 'user',
      text: label
    };

    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    // Simulate AI thinking and replying
    setTimeout(() => {
      setIsTyping(false);
      
      const botResponse: ChatMessage = {
        id: `bot-feedback-${currentIdx}`,
        role: 'bot',
        text: feedback 
          ? `Understood. ${feedback}` 
          : `Got it. Setting ${questionId} to "${label}".`
      };

      const nextIdx = currentIdx + 1;
      
      if (nextIdx < questions.length) {
        // Ask next question
        const nextQuestionMsg: ChatMessage = {
          id: `q-${nextIdx}`,
          role: 'bot',
          text: questions[nextIdx].question
        };
        setMessages(prev => [...prev, botResponse, nextQuestionMsg]);
        setCurrentIdx(nextIdx);
      } else {
        // Interview complete
        const finalMsg: ChatMessage = {
          id: 'complete',
          role: 'bot',
          text: "Excellent. I have captured your strategic alignment preferences. Our AI launch employees (Research, Marketing, Strategy, Legal) are ready to synthesize the launch strategy dashboard."
        };
        setMessages(prev => [...prev, botResponse, finalMsg]);
        setCurrentIdx(nextIdx); // past index bounds
      }
    }, 900);
  };

  const handleComplete = () => {
    onComplete(answers);
  };

  const activeQuestion = currentIdx < questions.length ? questions[currentIdx] : null;

  return (
    <div className="max-w-3xl mx-auto space-y-6 py-6">
      {/* Top Navigation */}
      <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to PRD Upload</span>
        </button>
        <div className="text-xs text-zinc-500 font-mono">
          Alignment Phase: {Math.min(currentIdx + 1, questions.length)} / {questions.length}
        </div>
      </div>

      {/* Chat Window */}
      <div className="glass-panel rounded-2xl border border-zinc-800 h-[480px] flex flex-col justify-between overflow-hidden">
        {/* Messages Thread */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg) => (
            <div 
              key={msg.id}
              className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
            >
              {/* Avatar */}
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                msg.role === 'bot' 
                  ? 'bg-violet-600/10 border border-violet-500/20 text-violet-400 font-bold' 
                  : 'bg-zinc-800 border border-zinc-700 text-zinc-300'
              }`}>
                {msg.role === 'bot' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </div>
              
              {/* Message Bubble */}
              <div className={`rounded-xl p-3.5 text-sm leading-relaxed ${
                msg.role === 'bot'
                  ? 'bg-zinc-900/60 border border-zinc-800/80 text-zinc-300 font-light'
                  : 'bg-violet-600 text-white font-medium shadow-[0_4px_12px_rgba(139,92,246,0.15)]'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex gap-3 max-w-[80%]">
              <div className="w-8 h-8 rounded-lg bg-violet-600/10 border border-violet-500/20 text-violet-400 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-zinc-900/60 border border-zinc-800/80 text-zinc-300 rounded-xl px-4 py-3.5 text-sm flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Action Panel / Options */}
        <div className="border-t border-zinc-800/80 bg-zinc-950/40 p-5">
          {activeQuestion ? (
            <div className="space-y-4">
              <div className="text-xs text-zinc-400 font-medium tracking-wider uppercase flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-violet-400" />
                <span>Select Strategy Option</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeQuestion.options.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => handleSelectOption(opt.value, opt.label, opt.contextFeedback)}
                    disabled={isTyping}
                    className="glass-card hover:bg-violet-600/10 hover:border-violet-500/50 p-4 rounded-xl text-left text-sm font-medium text-zinc-200 transition-all border border-zinc-800 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed group"
                  >
                    <div className="font-bold text-zinc-100 group-hover:text-violet-400 transition-colors">
                      {opt.label}
                    </div>
                    {opt.contextFeedback && (
                      <div className="text-xs text-zinc-500 font-light mt-1 line-clamp-2">
                        {opt.contextFeedback}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex justify-end">
              <button
                onClick={handleComplete}
                className="flex items-center gap-2 py-3 px-6 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold transition-all border border-violet-500/20 shadow-[0_4px_25px_rgba(139,92,246,0.3)] hover:scale-105 active:scale-95"
              >
                <span>Synthesize Launch Strategy</span>
                <Play className="w-4 h-4 fill-white" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
