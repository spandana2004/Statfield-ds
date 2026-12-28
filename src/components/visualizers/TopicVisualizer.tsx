import { useMemo, useState } from 'react';
import type { VisualizerId } from '../../types/study';

interface TopicVisualizerProps {
  visualizerId: VisualizerId;
}

export function TopicVisualizer({ visualizerId }: TopicVisualizerProps) {
  switch (visualizerId) {
    case 'bias-variance':
      return <BiasVarianceVisualizer />;
    case 'feature-scaling':
      return <FeatureScalingVisualizer />;
    case 'impurity-curves':
      return <ImpurityVisualizer />;
    case 'classification-threshold':
      return <ClassificationThresholdVisualizer />;
    case 'activation-functions':
      return <ActivationVisualizer />;
    case 'gradient-descent':
      return <GradientDescentVisualizer />;
  }
}

function BiasVarianceVisualizer() {
  const [complexity, setComplexity] = useState(4);

  const curvePoints = useMemo(() => {
    const pts: { x: number; bias2: number; variance: number; noise: number; total: number }[] = [];
    for (let c = 1; c <= 12; c++) {
      const bias2 = 0.72 * Math.exp(-0.46 * (c - 1)) + 0.03;
      const variance = 0.025 * Math.exp(0.305 * (c - 1));
      const noise = 0.14;
      pts.push({ x: c, bias2, variance, noise, total: bias2 + variance + noise });
    }
    return pts;
  }, []);

  const cur = curvePoints[complexity - 1];
  const W = 520;
  const H = 220;
  const padL = 44;
  const padR = 20;
  const padT = 18;
  const padB = 34;
  const sx = (c: number) => padL + ((c - 1) / 11) * (W - padL - padR);
  const sy = (v: number) => H - padB - Math.min(1.15, v) / 1.15 * (H - padT - padB);

  const toPath = (fn: (p: typeof curvePoints[0]) => number) =>
    curvePoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${sx(p.x).toFixed(1)} ${sy(fn(p)).toFixed(1)}`).join(' ');

  const regime =
    complexity <= 2
      ? 'High bias (underfitting)'
      : complexity >= 8
      ? 'High variance (overfitting)'
      : 'Balanced generalization zone';

  return (
    <div className="rounded-xl bg-[#f1f4f8] dark:bg-[#111b2e] border border-[#e2e6ec] dark:border-[#1f2d42] p-5 md:p-6">
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-4">
        <div>
          <h4 className="font-display text-lg font-semibold text-[#111827] dark:text-[#f1f5f9]">
            Interactive Bias–Variance Decomposition
          </h4>
          <p className="text-xs text-[#596273] dark:text-[#94a3b8]">
            Adjust model complexity to observe how expected test error balances bias², variance, and noise.
          </p>
        </div>
        <span className="text-xs font-medium text-[#0369a1] dark:text-[#38bdf8] whitespace-nowrap">
          {regime}
        </span>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto overflow-visible" role="img" aria-label="Bias-variance trade-off curve">
        {[0, 0.25, 0.5, 0.75, 1.0].map((tick) => (
          <g key={tick}>
            <line
              x1={padL}
              y1={sy(tick)}
              x2={W - padR}
              y2={sy(tick)}
              className="stroke-[#dde2e9] dark:stroke-[#243248]"
              strokeWidth="1"
            />
            <text
              x={padL - 8}
              y={sy(tick) + 4}
              textAnchor="end"
              className="fill-[#596273] dark:fill-[#94a3b8] text-[10px] font-mono tabular-nums"
            >
              {tick.toFixed(2)}
            </text>
          </g>
        ))}

        {/* Axes */}
        <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} className="stroke-[#94a3b8] dark:stroke-[#475569]" />
        <line x1={padL} y1={padT} x2={padL} y2={H - padB} className="stroke-[#94a3b8] dark:stroke-[#475569]" />

        {/* Curves */}
        <path d={toPath((p) => p.noise)} fill="none" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d={toPath((p) => p.bias2)} fill="none" stroke="#0369a1" strokeWidth="2.2" />
        <path d={toPath((p) => p.variance)} fill="none" stroke="#b45309" strokeWidth="2.2" />
        <path d={toPath((p) => p.total)} fill="none" stroke="#047857" strokeWidth="2.6" />

        {/* Current complexity cursor */}
        <line
          x1={sx(complexity)}
          y1={padT}
          x2={sx(complexity)}
          y2={H - padB}
          stroke="#0369a1"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />
        <circle cx={sx(complexity)} cy={sy(cur.total)} r="5" fill="#047857" stroke="#fff" strokeWidth="1.5" />
        <circle cx={sx(complexity)} cy={sy(cur.bias2)} r="4" fill="#0369a1" stroke="#fff" strokeWidth="1.5" />
        <circle cx={sx(complexity)} cy={sy(cur.variance)} r="4" fill="#b45309" stroke="#fff" strokeWidth="1.5" />

        <text x={padL} y={H - 10} className="fill-[#596273] dark:fill-[#94a3b8] text-[10px]">Simple (Degree 1)</text>
        <text x={W - padR} y={H - 10} textAnchor="end" className="fill-[#596273] dark:fill-[#94a3b8] text-[10px]">Complex (Degree 12)</text>
      </svg>

      <div className="mt-4 flex flex-col md:flex-row md:items-center gap-4">
        <div className="flex-1">
          <div className="flex items-center justify-between text-xs text-[#374151] dark:text-[#cbd5e1] mb-1.5">
            <label htmlFor="bv-complexity" className="font-medium">Model complexity (polynomial degree)</label>
            <span className="font-mono tabular-nums">{complexity}</span>
          </div>
          <input
            id="bv-complexity"
            type="range"
            min={1}
            max={12}
            step={1}
            value={complexity}
            onChange={(e) => setComplexity(Number(e.target.value))}
            className="study-slider w-full"
          />
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-mono tabular-nums text-[#374151] dark:text-[#cbd5e1]">
          <span><strong className="text-[#0369a1] dark:text-[#38bdf8]">Bias²</strong> {cur.bias2.toFixed(2)}</span>
          <span><strong className="text-[#b45309] dark:text-[#fbbf24]">Var</strong> {cur.variance.toFixed(2)}</span>
          <span><strong className="text-[#047857] dark:text-[#34d399]">Total</strong> {cur.total.toFixed(2)}</span>
          <span className="text-[#596273] dark:text-[#94a3b8]">Noise {cur.noise.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}

function FeatureScalingVisualizer() {
  const [mode, setMode] = useState<'raw' | 'minmax' | 'zscore' | 'robust'>('raw');
  const raw = useMemo(() => [18, 22, 24, 25, 27, 29, 31, 34, 38, 120], []);

  const stats = useMemo(() => {
    const min = Math.min(...raw);
    const max = Math.max(...raw);
    const mean = raw.reduce((a, b) => a + b, 0) / raw.length;
    const std = Math.sqrt(raw.reduce((a, b) => a + (b - mean) ** 2, 0) / raw.length);
    const sorted = [...raw].sort((a, b) => a - b);
    const q1 = sorted[Math.floor(sorted.length * 0.25)];
    const med = (sorted[4] + sorted[5]) / 2;
    const q3 = sorted[Math.floor(sorted.length * 0.75)];
    const iqr = q3 - q1;

    const scaled =
      mode === 'raw'
        ? raw
        : mode === 'minmax'
        ? raw.map((v) => (v - min) / (max - min))
        : mode === 'zscore'
        ? raw.map((v) => (v - mean) / std)
        : raw.map((v) => (v - med) / iqr);

    return { min, max, mean, std, med, iqr, scaled };
  }, [raw, mode]);

  const sMin = Math.min(...stats.scaled);
  const sMax = Math.max(...stats.scaled);
  const span = sMax - sMin || 1;
  const note =
    mode === 'raw'
      ? 'Original sample includes an outlier (120) skewing the upper tail.'
      : mode === 'minmax'
      ? 'Outlier compresses 90% of typical points tightly into [0.00, 0.20].'
      : mode === 'zscore'
      ? 'Mean = 0, std = 1. Outlier sits near +2.8σ while bulk spread stays clearer.'
      : 'Median = 0, IQR = 1. Central points stay evenly distributed regardless of outlier size.';

  return (
    <div className="rounded-xl bg-[#f1f4f8] dark:bg-[#111b2e] border border-[#e2e6ec] dark:border-[#1f2d42] p-5 md:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div>
          <h4 className="font-display text-lg font-semibold text-[#111827] dark:text-[#f1f5f9]">
            Outlier Impact Across Scalers
          </h4>
          <p className="text-xs text-[#596273] dark:text-[#94a3b8]">{note}</p>
        </div>
        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#e2e6ec] dark:bg-[#1a263b] shrink-0">
          {([
            ['raw', 'Raw'],
            ['minmax', 'Min-Max'],
            ['zscore', 'Z-Score'],
            ['robust', 'Robust'],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setMode(key)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                mode === key
                  ? 'bg-white dark:bg-[#0b1120] text-[#111827] dark:text-[#f1f5f9] shadow-xs'
                  : 'text-[#4b5563] dark:text-[#94a3b8] hover:text-[#111827] dark:hover:text-[#f1f5f9]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Dot strip plot */}
      <div className="relative h-24 px-4 flex items-center">
        <div className="w-full h-px bg-[#94a3b8] dark:bg-[#475569] relative">
          {stats.scaled.map((val, idx) => {
            const pct = ((val - sMin) / span) * 100;
            const isOutlier = idx === stats.scaled.length - 1;
            return (
              <div
                key={idx}
                className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-200"
                style={{ left: `${pct}%` }}
                title={`Point ${idx + 1}: ${val.toFixed(2)}`}
              >
                <div
                  className={`w-3.5 h-3.5 rounded-full border-2 border-white dark:border-[#0b1120] ${
                    isOutlier ? 'bg-[#be123c] dark:bg-[#fb7185]' : 'bg-[#0369a1] dark:bg-[#38bdf8]'
                  }`}
                />
                {isOutlier && (
                  <span className="absolute -top-6 right-0 text-[10px] font-mono font-medium text-[#be123c] dark:text-[#fb7185] whitespace-nowrap">
                    Outlier ({val.toFixed(2)})
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-[#596273] dark:text-[#94a3b8] px-4">
        <span>Min: {sMin.toFixed(2)}</span>
        <span>Bulk median: {stats.scaled[4].toFixed(2)}</span>
        <span>Max: {sMax.toFixed(2)}</span>
      </div>
    </div>
  );
}

function ImpurityVisualizer() {
  const [p, setP] = useState(0.5);
  const gini = 1 - (p * p + (1 - p) * (1 - p));
  const entropy = p <= 0 || p >= 1 ? 0 : -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p));
  const error = 1 - Math.max(p, 1 - p);

  const W = 520;
  const H = 200;
  const padL = 42;
  const padR = 20;
  const padT = 16;
  const padB = 30;
  const sx = (v: number) => padL + v * (W - padL - padR);
  const sy = (v: number) => H - padB - v * (H - padT - padB);

  const makePath = (fn: (q: number) => number) => {
    const segs: string[] = [];
    for (let i = 0; i <= 50; i++) {
      const q = i / 50;
      segs.push(`${i === 0 ? 'M' : 'L'} ${sx(q).toFixed(1)} ${sy(fn(q)).toFixed(1)}`);
    }
    return segs.join(' ');
  };

  return (
    <div className="rounded-xl bg-[#f1f4f8] dark:bg-[#111b2e] border border-[#e2e6ec] dark:border-[#1f2d42] p-5 md:p-6">
      <div className="mb-3">
        <h4 className="font-display text-lg font-semibold text-[#111827] dark:text-[#f1f5f9]">
          Decision Tree Impurity Curves
        </h4>
        <p className="text-xs text-[#596273] dark:text-[#94a3b8]">
          Compare Entropy, Gini impurity, and Misclassification error across class proportion p.
        </p>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Gini and Entropy impurity curves">
        {[0, 0.25, 0.5, 0.75, 1.0].map((t) => (
          <g key={t}>
            <line x1={padL} y1={sy(t)} x2={W - padR} y2={sy(t)} className="stroke-[#dde2e9] dark:stroke-[#243248]" />
            <text x={padL - 8} y={sy(t) + 4} textAnchor="end" className="fill-[#596273] dark:fill-[#94a3b8] text-[10px] font-mono tabular-nums">
              {t.toFixed(2)}
            </text>
          </g>
        ))}
        <path d={makePath((q) => (q <= 0 || q >= 1 ? 0 : -(q * Math.log2(q) + (1 - q) * Math.log2(1 - q))))} fill="none" stroke="#0369a1" strokeWidth="2.2" />
        <path d={makePath((q) => 1 - (q * q + (1 - q) * (1 - q)))} fill="none" stroke="#047857" strokeWidth="2.2" />
        <path d={makePath((q) => 1 - Math.max(q, 1 - q))} fill="none" stroke="#b45309" strokeWidth="1.8" strokeDasharray="4 4" />
        <line x1={sx(p)} y1={padT} x2={sx(p)} y2={H - padB} stroke="#0369a1" strokeDasharray="3 3" />
        <circle cx={sx(p)} cy={sy(entropy)} r="4" fill="#0369a1" />
        <circle cx={sx(p)} cy={sy(gini)} r="4" fill="#047857" />
        <circle cx={sx(p)} cy={sy(error)} r="3.5" fill="#b45309" />
        <text x={padL} y={H - 8} className="fill-[#596273] dark:fill-[#94a3b8] text-[10px] font-mono">p = 0.0 (Pure)</text>
        <text x={W - padR} y={H - 8} textAnchor="end" className="fill-[#596273] dark:fill-[#94a3b8] text-[10px] font-mono">p = 1.0 (Pure)</text>
      </svg>

      <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex-1">
          <div className="flex justify-between text-xs mb-1.5 text-[#374151] dark:text-[#cbd5e1]">
            <label htmlFor="imp-p" className="font-medium">Positive class probability (p)</label>
            <span className="font-mono tabular-nums">{p.toFixed(2)}</span>
          </div>
          <input id="imp-p" type="range" min={0} max={1} step={0.02} value={p} onChange={(e) => setP(Number(e.target.value))} className="study-slider w-full" />
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs font-mono tabular-nums text-[#374151] dark:text-[#cbd5e1]">
          <span><strong className="text-[#0369a1] dark:text-[#38bdf8]">Entropy</strong> {entropy.toFixed(3)}</span>
          <span><strong className="text-[#047857] dark:text-[#34d399]">Gini</strong> {gini.toFixed(3)}</span>
          <span><strong className="text-[#b45309] dark:text-[#fbbf24]">Error</strong> {error.toFixed(3)}</span>
        </div>
      </div>
    </div>
  );
}

function normalCdf(x: number, mean: number, sd: number): number {
  const z = (x - mean) / (sd * Math.SQRT2);
  // Abramowitz & Stegun erf approximation
  const t = 1 / (1 + 0.3275911 * Math.abs(z));
  const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741, a4 = -1.453152027, a5 = 1.061405429;
  const erf = (1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-z * z)) * (z >= 0 ? 1 : -1);
  return 0.5 * (1 + erf);
}

function ClassificationThresholdVisualizer() {
  const [threshold, setThreshold] = useState(0.5);

  const metrics = useMemo(() => {
    // Negative N(0.36, 0.16), Positive N(0.68, 0.16)
    const fpr = 1 - normalCdf(threshold, 0.36, 0.16);
    const tpr = 1 - normalCdf(threshold, 0.68, 0.16);
    const tp = Math.round(tpr * 100);
    const fn = 100 - tp;
    const fp = Math.round(fpr * 100);
    const tn = 100 - fp;
    const precision = tp + fp > 0 ? tp / (tp + fp) : 0;
    const recall = tpr;
    const f1 = precision + recall > 0 ? (2 * precision * recall) / (precision + recall) : 0;
    return { tp, fn, fp, tn, tpr, fpr, precision, recall, f1 };
  }, [threshold]);

  const rocPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 40; i++) {
      const th = i / 40;
      const fpr = 1 - normalCdf(th, 0.36, 0.16);
      const tpr = 1 - normalCdf(th, 0.68, 0.16);
      pts.push(`${i === 0 ? 'M' : 'L'} ${(30 + fpr * 150).toFixed(1)} ${(165 - tpr * 145).toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  return (
    <div className="rounded-xl bg-[#f1f4f8] dark:bg-[#111b2e] border border-[#e2e6ec] dark:border-[#1f2d42] p-5 md:p-6">
      <div className="mb-4">
        <h4 className="font-display text-lg font-semibold text-[#111827] dark:text-[#f1f5f9]">
          Decision Threshold & ROC Operating Point
        </h4>
        <p className="text-xs text-[#596273] dark:text-[#94a3b8]">
          Shift threshold τ on a balanced sample (100 positives, 100 negatives) to watch Precision, Recall, F1, and the ROC point trade off.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div>
          <div className="flex justify-between text-xs text-[#374151] dark:text-[#cbd5e1] mb-1.5">
            <label htmlFor="th-slider" className="font-medium">Decision threshold (τ)</label>
            <span className="font-mono tabular-nums font-medium">{threshold.toFixed(2)}</span>
          </div>
          <input id="th-slider" type="range" min={0.05} max={0.95} step={0.02} value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} className="study-slider w-full mb-5" />

          <table className="w-full text-xs border-collapse font-mono tabular-nums">
            <thead>
              <tr>
                <th className="text-left pb-2 font-sans font-medium text-[#596273] dark:text-[#94a3b8]">Actual \ Pred</th>
                <th className="text-center pb-2 text-[#374151] dark:text-[#cbd5e1]">Pred +</th>
                <th className="text-center pb-2 text-[#374151] dark:text-[#cbd5e1]">Pred −</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-[#dde2e9] dark:border-[#243248]">
                <td className="py-2 font-sans text-[#374151] dark:text-[#cbd5e1]">Actual +</td>
                <td className="py-2 text-center font-semibold text-[#047857] dark:text-[#34d399]">TP {metrics.tp}</td>
                <td className="py-2 text-center text-[#be123c] dark:text-[#fb7185]">FN {metrics.fn}</td>
              </tr>
              <tr className="border-t border-[#dde2e9] dark:border-[#243248]">
                <td className="py-2 font-sans text-[#374151] dark:text-[#cbd5e1]">Actual −</td>
                <td className="py-2 text-center text-[#b45309] dark:text-[#fbbf24]">FP {metrics.fp}</td>
                <td className="py-2 text-center text-[#0369a1] dark:text-[#38bdf8]">TN {metrics.tn}</td>
              </tr>
            </tbody>
          </table>

          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs font-mono tabular-nums text-[#111827] dark:text-[#f1f5f9]">
            <span>Precision {(metrics.precision * 100).toFixed(0)}%</span>
            <span>Recall {(metrics.recall * 100).toFixed(0)}%</span>
            <span className="font-semibold text-[#0369a1] dark:text-[#38bdf8]">F1 {metrics.f1.toFixed(2)}</span>
          </div>
        </div>

        <svg viewBox="0 0 210 190" className="w-full max-w-[230px] mx-auto h-auto" role="img" aria-label="ROC curve with active operating point">
          <rect x="30" y="20" width="150" height="145" fill="none" className="stroke-[#cbd5e1] dark:stroke-[#334155]" />
          <line x1="30" y1="165" x2="180" y2="20" stroke="#94a3b8" strokeDasharray="3 3" strokeWidth="1.2" />
          <path d={rocPath} fill="none" stroke="#0369a1" strokeWidth="2.4" />
          <circle cx={30 + metrics.fpr * 150} cy={165 - metrics.tpr * 145} r="5" fill="#be123c" stroke="#fff" strokeWidth="1.5" />
          <text x="105" y="183" textAnchor="middle" className="fill-[#596273] dark:fill-[#94a3b8] text-[10px]">False Positive Rate (FPR)</text>
          <text x="12" y="92" textAnchor="middle" transform="rotate(-90 12 92)" className="fill-[#596273] dark:fill-[#94a3b8] text-[10px]">True Positive Rate</text>
        </svg>
      </div>
    </div>
  );
}

function ActivationVisualizer() {
  const [fn, setFn] = useState<'relu' | 'leaky' | 'sigmoid' | 'tanh'>('relu');
  const [probe, setProbe] = useState(0.5);

  const evalFn = (x: number): [number, number] => {
    if (fn === 'relu') return [Math.max(0, x), x > 0 ? 1 : 0];
    if (fn === 'leaky') return [x > 0 ? x : 0.12 * x, x > 0 ? 1 : 0.12];
    if (fn === 'sigmoid') {
      const s = 1 / (1 + Math.exp(-x));
      return [s, s * (1 - s)];
    }
    const t = Math.tanh(x);
    return [t, 1 - t * t];
  };

  const [yVal, dVal] = evalFn(probe);
  const W = 520;
  const H = 200;
  const sx = (x: number) => 40 + ((x + 4) / 8) * (W - 60);
  const sy = (y: number) => {
    const minY = fn === 'sigmoid' ? -0.2 : -1.4;
    const maxY = fn === 'sigmoid' ? 1.2 : 3.2;
    return H - 28 - ((y - minY) / (maxY - minY)) * (H - 44);
  };

  const build = (pick: 0 | 1) => {
    const out: string[] = [];
    for (let i = 0; i <= 80; i++) {
      const x = -4 + (i / 80) * 8;
      const pair = evalFn(x);
      out.push(`${i === 0 ? 'M' : 'L'} ${sx(x).toFixed(1)} ${sy(pair[pick]).toFixed(1)}`);
    }
    return out.join(' ');
  };

  return (
    <div className="rounded-xl bg-[#f1f4f8] dark:bg-[#111b2e] border border-[#e2e6ec] dark:border-[#1f2d42] p-5 md:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
        <h4 className="font-display text-lg font-semibold text-[#111827] dark:text-[#f1f5f9]">
          Activation & Derivative Explorer
        </h4>
        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#e2e6ec] dark:bg-[#1a263b]">
          {(['relu', 'leaky', 'sigmoid', 'tanh'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setFn(k)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                fn === k
                  ? 'bg-white dark:bg-[#0b1120] text-[#111827] dark:text-[#f1f5f9] shadow-xs'
                  : 'text-[#4b5563] dark:text-[#94a3b8]'
              }`}
            >
              {k === 'relu' ? 'ReLU' : k === 'leaky' ? 'Leaky ReLU' : k === 'sigmoid' ? 'Sigmoid' : 'Tanh'}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Activation function and derivative plot">
        <line x1={sx(-4)} y1={sy(0)} x2={sx(4)} y2={sy(0)} className="stroke-[#cbd5e1] dark:stroke-[#334155]" />
        <line x1={sx(0)} y1={16} x2={sx(0)} y2={H - 28} className="stroke-[#cbd5e1] dark:stroke-[#334155]" />
        <path d={build(0)} fill="none" stroke="#0369a1" strokeWidth="2.4" />
        <path d={build(1)} fill="none" stroke="#b45309" strokeWidth="1.9" strokeDasharray="4 4" />
        <circle cx={sx(probe)} cy={sy(yVal)} r="4.5" fill="#0369a1" />
        <circle cx={sx(probe)} cy={sy(dVal)} r="4" fill="#b45309" />
        <text x={sx(-4)} y={H - 8} className="fill-[#596273] dark:fill-[#94a3b8] text-[10px] font-mono">x = -4</text>
        <text x={sx(4)} y={H - 8} textAnchor="end" className="fill-[#596273] dark:fill-[#94a3b8] text-[10px] font-mono">x = +4</text>
      </svg>

      <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex-1">
          <div className="flex justify-between text-xs text-[#374151] dark:text-[#cbd5e1] mb-1.5">
            <label htmlFor="act-x" className="font-medium">Probe input (x)</label>
            <span className="font-mono tabular-nums">{probe.toFixed(1)}</span>
          </div>
          <input id="act-x" type="range" min={-3.8} max={3.8} step={0.2} value={probe} onChange={(e) => setProbe(Number(e.target.value))} className="study-slider w-full" />
        </div>
        <div className="flex gap-5 text-xs font-mono tabular-nums text-[#374151] dark:text-[#cbd5e1]">
          <span><strong className="text-[#0369a1] dark:text-[#38bdf8]">f(x)</strong> {yVal.toFixed(3)}</span>
          <span><strong className="text-[#b45309] dark:text-[#fbbf24]">f′(x)</strong> {dVal.toFixed(3)}</span>
        </div>
      </div>
    </div>
  );
}

function GradientDescentVisualizer() {
  const [lr, setLr] = useState(0.28);

  const steps = useMemo(() => {
    // f(x) = 0.5 * x^2 * 2 = x^2 => grad = 2x
    const pts: { step: number; x: number; loss: number }[] = [];
    let x = -2.7;
    for (let i = 0; i <= 10; i++) {
      pts.push({ step: i, x, loss: x * x });
      x = x - lr * (2 * x);
      if (Math.abs(x) > 4.2) {
        pts.push({ step: i + 1, x: Math.sign(x) * 4.2, loss: Math.min(10, x * x) });
        break;
      }
    }
    return pts;
  }, [lr]);

  const W = 520;
  const H = 200;
  const sx = (x: number) => 40 + ((x + 3.2) / 6.4) * (W - 60);
  const sy = (y: number) => H - 28 - (Math.min(10, y) / 10) * (H - 46);
  const curve = Array.from({ length: 65 }, (_, i) => {
    const x = -3.2 + (i / 64) * 6.4;
    return `${i === 0 ? 'M' : 'L'} ${sx(x).toFixed(1)} ${sy(x * x).toFixed(1)}`;
  }).join(' ');

  const status =
    lr < 0.1 ? 'Slow convergence' : lr <= 0.5 ? 'Smooth convergence' : lr < 0.95 ? 'Oscillating descent' : 'Diverging';

  return (
    <div className="rounded-xl bg-[#f1f4f8] dark:bg-[#111b2e] border border-[#e2e6ec] dark:border-[#1f2d42] p-5 md:p-6">
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-3">
        <h4 className="font-display text-lg font-semibold text-[#111827] dark:text-[#f1f5f9]">
          Learning Rate Convergence Lab
        </h4>
        <span className="text-xs font-medium text-[#0369a1] dark:text-[#38bdf8]">{status}</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Gradient descent path on convex loss bowl">
        <path d={curve} fill="none" stroke="#64748b" strokeWidth="1.8" />
        <path
          d={steps.map((p, i) => `${i === 0 ? 'M' : 'L'} ${sx(Math.max(-3.1, Math.min(3.1, p.x))).toFixed(1)} ${sy(p.loss).toFixed(1)}`).join(' ')}
          fill="none"
          stroke="#0369a1"
          strokeWidth="2"
        />
        {steps.map((p) => (
          <circle
            key={p.step}
            cx={sx(Math.max(-3.1, Math.min(3.1, p.x)))}
            cy={sy(p.loss)}
            r={p.step === 0 ? 4.5 : 3.2}
            fill={p.step === steps.length - 1 ? '#047857' : '#0369a1'}
          />
        ))}
        <text x={sx(0)} y={H - 8} textAnchor="middle" className="fill-[#596273] dark:fill-[#94a3b8] text-[10px] font-mono">Global minimum θ* = 0</text>
      </svg>

      <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex-1">
          <div className="flex justify-between text-xs text-[#374151] dark:text-[#cbd5e1] mb-1.5">
            <label htmlFor="gd-lr" className="font-medium">Learning rate (η)</label>
            <span className="font-mono tabular-nums">{lr.toFixed(2)}</span>
          </div>
          <input id="gd-lr" type="range" min={0.04} max={1.08} step={0.02} value={lr} onChange={(e) => setLr(Number(e.target.value))} className="study-slider w-full" />
        </div>
        <span className="text-xs font-mono tabular-nums text-[#374151] dark:text-[#cbd5e1]">
          Final loss: {steps[steps.length - 1].loss.toFixed(3)}
        </span>
      </div>
    </div>
  );
}
