import React from 'react';
import { BarChart2, CheckCircle2 } from 'lucide-react';

const BENCHMARK_METRICS = [
  {
    metric: 'Accuracy',
    value: '99.67%',
    detail: '1,840 frozen blind-test npm packages (1,000 DataDog malicious + 946 legitimate)',
    badge: 'Verified Blind Test',
    status: 'safe',
  },
  {
    metric: 'Precision',
    value: '100.00%',
    detail: 'Zero false positives on benign packages (0 / 946 blocked)',
    badge: 'Zero False Blocks',
    status: 'safe',
  },
  {
    metric: 'Recall',
    value: '99.33%',
    detail: '888 true positives detected out of packages still on npm (6 false negatives)',
    badge: 'High Detection',
    status: 'safe',
  },
  {
    metric: 'Specificity',
    value: '100.00%',
    detail: 'All 946 legitimate npm packages cleanly passed',
    badge: 'Safe Pass Rate',
    status: 'safe',
  },
  {
    metric: 'F1 Score & MCC',
    value: '99.66% / 99.35%',
    detail: 'Balanced classification score across malicious (BLOCK) and benign packages',
    badge: 'Strong Agreement',
    status: 'moderate',
  },
];

const CONFUSION_AND_DATASETS = [
  {
    id: '01',
    title: 'Frozen Blind Test Matrix: TP 888 · FN 6 · FP 0 · TN 946',
  },
  {
    id: '02',
    title: 'Second Blind Test (Amalfi, ICSE 2022): 99.6% Blocked (456 / 458)',
  },
  {
    id: '03',
    title: 'Thresholds: ALLOW (<0.40) · WARN (0.40–0.74) · BLOCK (≥0.75)',
  },
];

const STATUS_STYLES = {
  safe: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  moderate: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
};

export default function Benchmark() {
  return (
    <section className="py-20 bg-[#0D131F]/60 border-t border-b border-gray-800/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <BarChart2 className="w-3.5 h-3.5" />
            <span>Evaluation & Benchmarking</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Blind-Test Detection Performance
          </h2>
          <p className="mt-4 text-gray-400 text-base">
            Evaluated on a frozen blind dataset of npm packages without downloading or executing untrusted code on the host.
          </p>
        </div>

        {/* Evaluation Summary Note */}
        <div className="mb-8 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-200 text-sm flex items-start space-x-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-emerald-300">Empirical Evaluation Results:</span>{' '}
            Achieved 99.67% accuracy and 100.00% precision on the 1,840-package frozen blind test, and blocked 99.6% (456 of 458) of malicious packages on the Amalfi (ICSE 2022) blind dataset with zero legitimate packages blocked.
          </div>
        </div>

        {/* Metrics Table */}
        <div className="w-full overflow-x-auto rounded-2xl border border-gray-800 bg-[#0B0F17]/90 shadow-xl scrollbar-thin scrollbar-thumb-gray-700">
          <table className="w-full min-w-[650px] text-left text-sm text-gray-300">
            <thead className="bg-gray-900/80 text-xs uppercase tracking-wider text-gray-400 border-b border-gray-800">
              <tr>
                <th scope="col" className="px-6 py-4 whitespace-nowrap">Evaluation Metric</th>
                <th scope="col" className="px-6 py-4 whitespace-nowrap">Score</th>
                <th scope="col" className="px-6 py-4 whitespace-nowrap">Dataset / Signal Context</th>
                <th scope="col" className="px-6 py-4 whitespace-nowrap">Outcome</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/60">
              {BENCHMARK_METRICS.map((row, index) => (
                <tr key={index} className="hover:bg-gray-800/30 transition-colors">
                  <td className="px-6 py-4 font-semibold text-white whitespace-nowrap">
                    {row.metric}
                  </td>
                  <td className="px-6 py-4 font-mono text-cyan-400 whitespace-nowrap">
                    {row.value}
                  </td>
                  <td className="px-6 py-4 text-gray-300">
                    {row.detail}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border ${STATUS_STYLES[row.status]}`}>
                      {row.badge}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Key Dataset & Policy Highlights */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          {CONFUSION_AND_DATASETS.map((item) => (
            <div key={item.id} className="p-4 rounded-xl bg-gray-900/40 border border-gray-800">
              <span className="text-xs text-gray-500 uppercase tracking-wide">Evaluation Detail {item.id}</span>
              <p className="text-sm font-semibold text-gray-200 mt-1">{item.title}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}