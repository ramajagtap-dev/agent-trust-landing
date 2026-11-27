import React, { useState } from 'react';
import { GitBranch, Terminal, Package, Copy, Check } from 'lucide-react';

const TABS = {
  npm: {
    id: 'npm',
    label: '@himanshumishra1309/pact-trust-layer',
    command: 'npm i @himanshumishra1309/pact-trust-layer',
    npmUrl: 'https://www.npmjs.com/package/@himanshumishra1309/pact-trust-layer',
  },
  repo: {
    id: 'repo',
    label: 'PACT Framework Repo',
    command: 'git clone https://github.com/agent-trust/pact-framework.git',
    npmUrl: 'https://www.npmjs.com/package/@himanshumishra1309/pact-trust-layer',
  },
  toolkit: {
    id: 'toolkit',
    label: 'Benchmark Toolkit',
    command: 'npm i @himanshumishra1309/pact-trust-layer && cd pact-framework && npm install',
    npmUrl: 'https://www.npmjs.com/package/@himanshumishra1309/pact-trust-layer',
  },
};

export default function GetStarted({ isDarkMode = true }) {
  const [activeTab, setActiveTab] = useState('npm');
  const [copied, setCopied] = useState(false);

  const current = TABS[activeTab] || TABS.npm;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(current.command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="get-started"
      className={`pt-16 border-t transition-colors duration-300 ${
        isDarkMode
          ? 'bg-[#070B14] border-slate-800/80 text-white'
          : 'bg-slate-50 border-slate-200 text-slate-900'
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
            Get Started
          </span>

          <h2 className="text-2xl sm:text-4xl font-extrabold mt-3">
            Evaluate &amp; Secure Your Agents
          </h2>

          <p className="text-xs sm:text-sm text-gray-400 mt-2">
            Install <span className="font-mono text-emerald-300">@himanshumishra1309/pact-trust-layer</span>, clone the PACT research repository, or run local benchmark evaluations.
          </p>
        </div>

        <div
          className={`max-w-3xl mx-auto rounded-2xl border p-6 sm:p-8 shadow-2xl ${
            isDarkMode ? 'bg-[#0B1220] border-slate-800' : 'bg-white border-slate-200'
          }`}
        >
          {/* Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-6">
            <button
              type="button"
              onClick={() => {
                setActiveTab('npm');
                setCopied(false);
              }}
              className={`px-3.5 py-2 rounded-lg text-xs font-mono flex items-center gap-2 border transition-all ${
                activeTab === 'npm'
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40 font-semibold'
                  : 'bg-slate-900/50 text-gray-400 border-slate-800 hover:text-gray-200'
              }`}
            >
              <Package className="w-3.5 h-3.5 text-emerald-400" />
              @himanshumishra1309/pact-trust-layer
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('repo');
                setCopied(false);
              }}
              className={`px-3.5 py-2 rounded-lg text-xs font-mono flex items-center gap-2 border transition-all ${
                activeTab === 'repo'
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40 font-semibold'
                  : 'bg-slate-900/50 text-gray-400 border-slate-800 hover:text-gray-200'
              }`}
            >
              <GitBranch className="w-3.5 h-3.5 text-emerald-400" />
              PACT Framework Repo
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('toolkit');
                setCopied(false);
              }}
              className={`px-3.5 py-2 rounded-lg text-xs font-mono flex items-center gap-2 border transition-all ${
                activeTab === 'toolkit'
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40 font-semibold'
                  : 'bg-slate-900/50 text-gray-400 border-slate-800 hover:text-gray-200'
              }`}
            >
              <Terminal className="w-3.5 h-3.5 text-gray-400" />
              Benchmark Toolkit
            </button>
          </div>

          {/* Command Box */}
          <div className="bg-[#060911] border border-slate-800 rounded-xl px-4 py-3.5 flex items-center justify-between gap-3 font-mono text-xs sm:text-sm">
            <div className="overflow-x-auto whitespace-nowrap text-gray-200">
              <span className="text-gray-500 mr-2">$</span>
              <span>{current.command}</span>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="shrink-0 px-3 py-1.5 rounded-lg text-xs bg-slate-800/80 hover:bg-slate-700 text-gray-200 border border-slate-700 flex items-center gap-1.5 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* npm Package Link */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-400">
            <span>
              Package: <span className="font-mono text-gray-200">@himanshumishra1309/pact-trust-layer</span>
            </span>
            <a
              href={current.npmUrl}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-emerald-400 hover:underline"
            >
              View on npmjs.com →
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-6 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <div className="flex items-center gap-2 font-semibold text-white">
            <span className="w-2.5 h-2.5 rounded-sm bg-emerald-400 inline-block" />
            <span>AgentTrust.ai</span>
          </div>
          <p className="text-center sm:text-right">
            © 2026 AgentTrust.ai — Practical Security Framework &amp; Benchmarking Engine for AI-Driven Development.
          </p>
        </div>
      </footer>
    </section>
  );
}