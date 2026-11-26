import React from 'react';
import { Bot, Shield, Cpu, Sliders } from 'lucide-react';

const ARCHITECTURE_STEPS = [
  {
    icon: Bot,
    title: '1. Command Capture',
    desc: 'CLI entrypoint and wrapper intercept npm install and check commands from a developer or AI coding agent.',
  },
  {
    icon: Shield,
    title: '2. Signal Verification',
    desc: 'Verifies npm package existence, checks OSV advisories, and evaluates age, name similarity, and install scripts.',
  },
  {
    icon: Cpu,
    title: '3. Decision Enforcer',
    desc: 'Computes risk and confidence to return ALLOW, WARN, BLOCK, or UNKNOWN before any install runs.',
  },
  {
    icon: Sliders,
    title: '4. Decision & Audit Log',
    desc: 'Runs npm install on ALLOW, prompts on WARN, blocks on BLOCK, and appends explainable JSONL audit logs.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 max-w-6xl mx-auto px-6">
      
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-xs uppercase font-bold text-accentCyan tracking-widest mb-3">
          Architecture
        </h2>
        <p className="text-3xl font-bold text-white mb-4">
          How The Pre-Install Trust Gateway Operates
        </p>
        <p className="text-gray-400 max-w-2xl mx-auto text-sm">
          Deterministic pre-install security gate operating between a developer or AI coding agent and the npm registry.
        </p>
      </div>

      {/* Grid Steps */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {ARCHITECTURE_STEPS.map((step) => {
          const IconComponent = step.icon;
          return (
            <div
              key={step.title}
              className="bg-slate-900/80 border border-slate-800 p-6 rounded-xl relative hover:border-accentCyan/50 transition shadow-lg flex flex-col justify-between"
            >
              <div>
                <IconComponent className="w-8 h-8 text-accentCyan mb-4" />
                <h3 className="font-bold text-base text-white mb-2">{step.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed">{step.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
}