import React, { useState } from 'react';
import { Info, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';

const SCENARIO_DATA = {
  safe: {
    name: 'react',
    badge: 'Verified Baseline',
    command: 'node ./src/cli.js npm install react',
    risk: '0.020',
    confidence: '0.970',
    riskPercent: 2,
    action: 'ALLOW',
    strategy: 'FORWARD_TO_NPM',
    details: {
      versionAge: '0.020 (Established package)',
      hallucinationCorpus: '0.000 (Not in corpus)',
      lifecycleScript: '0.000 (No risky install script)',
      policyCheck: 'Passed (risk < 0.40)',
    },
    message:
      'ALLOW: react | confidence=0.970 risk=0.020 | reason=ALLOW: version_age_risk=0.020, hallucination_corpus_risk=0.000, lifecycle_script_risk=0.000 | Aggregate: ALLOW',
    strategyDesc:
      'Risk is below 0.40 with high signal agreement. PACT forwards the command to the real npm binary and appends the JSONL audit log.',
  },
  warn: {
    name: 'new-util-helper',
    badge: 'Review Required',
    command: 'node ./src/cli.js npm install new-util-helper',
    risk: '0.540',
    confidence: '0.860',
    riskPercent: 54,
    action: 'WARN',
    strategy: 'HUMAN_REVIEW_PROMPT',
    details: {
      versionAge: '0.320 (Recent release)',
      hallucinationCorpus: '0.000 (Exists on npm)',
      lifecycleScript: '0.220 (Install script present)',
      policyCheck: '0.40 ≤ risk < 0.75 (Review rule)',
    },
    message:
      'WARN: new-util-helper | confidence=0.860 risk=0.540 | Aggregate: WARN — Proceed with installation? [y/N] (default No)',
    strategyDesc:
      'Requires explicit [y/N] terminal confirmation from a human developer; stopped automatically in CI or AI agent mode unless approved.',
  },
  suspicious: {
    name: 'lodahs-express-hallucinated',
    badge: 'Blocked Threat',
    command: 'node ./src/cli.js npm install lodahs-express-hallucinated',
    risk: '0.910',
    confidence: '0.950',
    riskPercent: 91,
    action: 'BLOCK',
    strategy: 'REFUSE_INSTALLATION',
    details: {
      versionAge: '0.350 (Newly published)',
      hallucinationCorpus: '0.360 (Name similarity / corpus match)',
      lifecycleScript: '0.200 (Suspicious install script)',
      policyCheck: 'risk ≥ 0.75 / Direct block rule',
    },
    message:
      'BLOCK: lodahs-express-hallucinated | confidence=0.950 risk=0.910 | Aggregate: BLOCK — Installation refused before npm fetch.',
    strategyDesc:
      'Risk meets or exceeds 0.75 (or triggers a short-circuit policy rule). Installation is blocked before any code touches the host.',
  },
};

export default function InteractiveDemo({ isDarkMode = true }) {
  const [packageType, setPackageType] = useState('safe');

  const currentData = SCENARIO_DATA[packageType] || SCENARIO_DATA.safe;
  const isAllowed = currentData.action === 'ALLOW';
  const isWarn = currentData.action === 'WARN';

  const theme = {
    wrapperBg: isDarkMode
      ? 'bg-[#0B0F17] border-slate-800/80 text-white'
      : 'bg-slate-50 border-slate-200 text-slate-900',
    titleText: isDarkMode ? 'text-white' : 'text-slate-900',
    subText: isDarkMode ? 'text-gray-400' : 'text-slate-600',
    cardBg: isDarkMode ? 'bg-[#0E1526] border-slate-800' : 'bg-white border-slate-200',
  };

  return (
    <div className={`py-16 sm:py-20 border-t transition-colors duration-300 ${theme.wrapperBg}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-3.5 py-1 rounded-full border border-emerald-500/20 inline-flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5" />
            Pre-Install Decision Gate Demo
          </span>

          <h2 className={`text-2xl sm:text-3xl font-extrabold mt-3 ${theme.titleText}`}>
            Explainable npm Risk &amp; Policy Simulation
          </h2>

          <p className={`text-xs sm:text-sm mt-2 ${theme.subText}`}>
            Inspect how PACT evaluates weighted risk signals and confidence separately before forwarding any command to npm install.
          </p>
        </div>

        {/* Playground Container */}
        <div className={`p-6 sm:p-8 rounded-2xl border shadow-2xl ${theme.cardBg}`}>
          {/* 1. Registry Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-gray-800/80">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-gray-400 uppercase mr-2">Target Registry:</span>
              <span className="px-3 py-1.5 rounded-lg text-xs font-mono bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-bold">
                npm Registry
              </span>
            </div>

            {/* Policy Threshold Tag */}
            <span className="text-[11px] font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-md">
              ALLOW &lt; 0.40 · WARN 0.40–0.74 · BLOCK ≥ 0.75
            </span>
          </div>

          {/* 2. Package / Scenario Selector */}
          <div className="my-6 flex flex-wrap items-center gap-3">
            <span className="text-xs font-mono text-gray-400 uppercase">Select Scenario:</span>

            <button
              type="button"
              onClick={() => setPackageType('safe')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-2 transition-all ${
                packageType === 'safe'
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-semibold'
                  : 'bg-gray-900/40 text-gray-400 border border-gray-800'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              {SCENARIO_DATA.safe.name} ({SCENARIO_DATA.safe.badge})
            </button>

            <button
              type="button"
              onClick={() => setPackageType('warn')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-2 transition-all ${
                packageType === 'warn'
                  ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40 font-semibold'
                  : 'bg-gray-900/40 text-gray-400 border border-gray-800'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              {SCENARIO_DATA.warn.name} ({SCENARIO_DATA.warn.badge})
            </button>

            <button
              type="button"
              onClick={() => setPackageType('suspicious')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-2 transition-all ${
                packageType === 'suspicious'
                  ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40 font-semibold'
                  : 'bg-gray-900/40 text-gray-400 border border-gray-800'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-rose-400" />
              {SCENARIO_DATA.suspicious.name} ({SCENARIO_DATA.suspicious.badge})
            </button>
          </div>

          {/* 3. Terminal Log & Risk/Confidence Output Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Terminal Window */}
            <div className="lg:col-span-2 bg-[#070A11] border border-slate-800 rounded-xl p-4 font-mono text-xs space-y-3 shadow-inner">
              <div className="flex items-center justify-between text-gray-500 pb-2 border-b border-gray-800/80">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-[11px] text-gray-400">PACT CLI Pre-Install Gate</span>
                </div>
                <span>npm</span>
              </div>

              <div className="text-emerald-400 flex items-center gap-2 pt-1">
                <span className="text-gray-500">$</span>
                <span>{currentData.command}</span>
              </div>

              <div className="text-gray-400 space-y-1 pl-3 border-l border-gray-800 text-[11px]">
                <p className="text-cyan-400/90 font-semibold">Weighted feature contributions &amp; policy check:</p>
                <p>
                  • version_age_risk: <span className="text-gray-200">{currentData.details.versionAge}</span>
                </p>
                <p>
                  • hallucination_corpus_risk:{' '}
                  <span className="text-gray-200">{currentData.details.hallucinationCorpus}</span>
                </p>
                <p>
                  • lifecycle_script_risk:{' '}
                  <span className="text-gray-200">{currentData.details.lifecycleScript}</span>
                </p>
                <p>
                  • Policy Rule: <span className="text-gray-200">{currentData.details.policyCheck}</span>
                </p>
              </div>

              <div
                className={`p-3 rounded-lg border text-xs font-semibold mt-3 break-words ${
                  isAllowed
                    ? 'bg-emerald-950/40 border-emerald-800/60 text-emerald-400'
                    : isWarn
                    ? 'bg-amber-950/40 border-amber-800/60 text-amber-300'
                    : 'bg-rose-950/40 border-rose-800/60 text-rose-400'
                }`}
              >
                {currentData.message}
              </div>
            </div>

            {/* Risk Score & Action Panel */}
            <div className="space-y-4 flex flex-col justify-between">
              {/* Risk & Confidence Box */}
              <div className="bg-[#070A11] border border-slate-800 rounded-xl p-4 text-center">
                <span className="text-[10px] font-mono text-gray-400 tracking-wider uppercase">
                  Weighted Risk Score (0.00 – 1.00)
                </span>
                <div className="text-4xl font-extrabold font-mono mt-1 mb-1">
                  <span
                    className={
                      isAllowed
                        ? 'text-emerald-400'
                        : isWarn
                        ? 'text-amber-400'
                        : 'text-rose-400'
                    }
                  >
                    {currentData.risk}
                  </span>
                </div>
                <p className="text-[11px] font-mono text-gray-400">
                  Confidence: <span className="text-gray-200">{currentData.confidence}</span>
                </p>
                <div className="w-full bg-gray-800 rounded-full h-1.5 mt-2.5">
                  <div
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      isAllowed
                        ? 'bg-emerald-400'
                        : isWarn
                        ? 'bg-amber-400'
                        : 'bg-rose-500'
                    }`}
                    style={{ width: `${currentData.riskPercent}%` }}
                  />
                </div>
              </div>

              {/* Action Enforcement Box */}
              <div className="bg-[#070A11] border border-slate-800 rounded-xl p-4 space-y-2">
                <span className="text-[10px] font-mono text-gray-400 tracking-wider uppercase">
                  Gate Enforcement Action
                </span>
                <div className="flex items-center gap-2 font-mono text-xs font-bold">
                  {isAllowed ? (
                    <>
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      <span className="text-emerald-400">{currentData.strategy}</span>
                    </>
                  ) : isWarn ? (
                    <>
                      <AlertTriangle className="w-4 h-4 text-amber-400" />
                      <span className="text-amber-400">{currentData.strategy}</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-rose-400" />
                      <span className="text-rose-400">{currentData.strategy}</span>
                    </>
                  )}
                </div>
                <p className="text-[11px] text-gray-400 leading-relaxed">
                  {currentData.strategyDesc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}