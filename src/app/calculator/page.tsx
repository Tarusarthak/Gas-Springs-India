'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Product } from '@/lib/products';
import { getWhatsAppUrl, getCalculatorQuoteMessage } from '@/lib/whatsapp';

interface RecommendedProduct extends Product {
  matchScore: number;
}

interface CalcResult {
  requiredForce: number;
  weight: number;
  length: number;
  recommendations: RecommendedProduct[];
}

export default function CalculatorPage() {
  const [weight, setWeight] = useState('');
  const [length, setLength] = useState('');
  const [result, setResult] = useState<CalcResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCalculate = async () => {
    const w = parseFloat(weight);
    const l = parseFloat(length);

    if (!w || !l || w <= 0 || l <= 0) {
      setError('Please enter valid positive values for both fields.');
      return;
    }

    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/calculator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ weight: w, length: l }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Calculation failed');
      setResult(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setWeight('');
    setLength('');
    setResult(null);
    setError('');
  };

  const bestMatch = result?.recommendations?.[0];

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <p className="section-label mb-3">Engineering Tool</p>
          <h1 className="font-display font-700 text-5xl sm:text-6xl text-gradient-white mb-4">
            Spring Force Calculator
          </h1>
          <p className="text-steel-light text-lg max-w-xl mx-auto">
            Calculate the required gas spring force for your application using the
            industry-standard formula.
          </p>
          
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* Calculator Panel */}
          <div className="lg:col-span-2">
            <div className="glass-card p-7 border border-white/10 sticky top-28">
              <p className="section-label mb-6">Input Parameters</p>

              {/* Weight Input */}
              <div className="mb-5">
                <label className="block text-sm text-steel-light font-body mb-2">
                  Load Weight
                  <span className="font-mono text-xs text-steel ml-2">(kg)</span>
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="0.1"
                    step="0.1"
                    placeholder="e.g. 25"
                    value={weight}
                    onChange={e => { setWeight(e.target.value); setResult(null); }}
                    className="input-field pr-14"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 font-mono text-xs text-steel">kg</span>
                </div>
                <p className="text-[11px] text-steel mt-1.5">Mass of the lid or panel to be lifted</p>
              </div>

              {/* Length Input */}
              <div className="mb-6">
                <label className="block text-sm text-steel-light font-body mb-2">
                  Stroke Length
                  <span className="font-mono text-xs text-steel ml-2">(mm)</span>
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="1"
                    step="1"
                    placeholder="e.g. 300"
                    value={length}
                    onChange={e => { setLength(e.target.value); setResult(null); }}
                    className="input-field pr-14"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 font-mono text-xs text-steel">mm</span>
                </div>
                <p className="text-[11px] text-steel mt-1.5">Travel distance of the spring</p>
              </div>

              {/* Live preview */}
              {weight && length && parseFloat(weight) > 0 && parseFloat(length) > 0 && (
                <div className="mb-5 p-4 rounded-lg bg-accent-blue/8 border border-accent-blue/20">
                  <p className="font-mono text-[10px] text-steel uppercase tracking-widest mb-1">Preview</p>
                  <p className="font-mono text-xl font-bold text-accent-blue">
                    ≈ {((parseFloat(weight) * 9.81 * parseFloat(length)) / 2).toFixed(1)} N
                  </p>
                  <p className="font-mono text-[10px] text-steel mt-1">Required force</p>
                </div>
              )}

              {/* Error */}
              {error && (
                <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-mono">
                  ⚠ {error}
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-col gap-3">
                <button
                  onClick={handleCalculate}
                  disabled={loading || !weight || !length}
                  className="btn-primary justify-center py-4 disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Calculating...
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                        <path d="M9 7H6a2 2 0 00-2 2v9a2 2 0 002 2h9a2 2 0 002-2v-3M13 3h8m0 0v8m0-8L11 13" />
                      </svg>
                      Calculate Force
                    </>
                  )}
                </button>
                {result && (
                  <button onClick={handleReset} className="btn-ghost justify-center py-3 text-xs">
                    Reset Calculator
                  </button>
                )}
              </div>

              {/* Formula reference */}
              <div className="mt-6 pt-6 border-t border-white/5">
                <p className="font-mono text-[10px] text-steel uppercase tracking-widest mb-3">Formula Breakdown</p>
                <div className="space-y-1.5">
                  {[
                    { sym: 'F', desc: 'Required spring force (N)' },
                    { sym: 'm', desc: 'Load weight (kg)' },
                    { sym: '9.81', desc: 'Gravitational acceleration' },
                    { sym: 'L', desc: 'Stroke length (mm)' },
                    { sym: '÷ 2', desc: 'Safety factor (2 springs)' },
                  ].map(item => (
                    <div key={item.sym} className="flex items-center gap-2">
                      <span className="font-mono text-xs text-accent-blue w-10 text-right">{item.sym}</span>
                      <span className="text-steel text-[10px]">— {item.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="lg:col-span-3">
            {!result ? (
              <div className="glass-card p-10 text-center border border-dashed border-white/10 min-h-[500px] flex flex-col items-center justify-center">
                <div className="w-20 h-20 rounded-2xl bg-white/3 border border-white/8 flex items-center justify-center mb-6">
                  <svg className="w-10 h-10 text-steel" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1">
                    <path d="M9 7H6a2 2 0 00-2 2v9a2 2 0 002 2h9a2 2 0 002-2v-3M13 3h8m0 0v8m0-8L11 13" strokeLinecap="round" />
                  </svg>
                </div>
                <h3 className="font-display font-600 text-xl text-chrome mb-2">Enter Your Parameters</h3>
                <p className="text-steel-light text-sm max-w-sm">
                  Fill in the load weight and stroke length on the left to calculate the required spring force and get product recommendations.
                </p>
                {/* Quick examples */}
                <div className="mt-8">
                  <p className="font-mono text-[10px] text-steel uppercase tracking-widest mb-3">Quick Examples</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {[
                      { label: 'Cabinet Door', w: '8', l: '150' },
                      { label: 'Bed Storage', w: '40', l: '400' },
                      { label: 'Car Hood', w: '15', l: '300' },
                    ].map(ex => (
                      <button
                        key={ex.label}
                        onClick={() => { setWeight(ex.w); setLength(ex.l); setResult(null); }}
                        className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs text-steel-light hover:text-chrome hover:border-white/25 transition-all duration-200 font-mono"
                      >
                        {ex.label} ({ex.w}kg / {ex.l}mm)
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                {/* Force Result */}
                <div className="glass-card p-7 border border-accent-blue/30 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/8 to-transparent pointer-events-none" />
                  <div className="relative">
                    <p className="section-label mb-2">Calculation Result</p>
                    <div className="flex items-end gap-4">
                      <div>
                        <p className="font-display font-700 text-6xl text-gradient">
                          {result.requiredForce.toFixed(1)}
                        </p>
                        <p className="font-mono text-lg text-accent-blue/70">Newtons (N)</p>
                      </div>
                      <div className="pb-2">
                        <p className="text-steel-light text-sm">Required Spring Force</p>
                        <div className="flex gap-4 mt-1 font-mono text-xs text-steel">
                          <span>{result.weight} kg × 9.81 × {result.length} mm ÷ 2</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recommendations */}
                <div>
                  <p className="section-label mb-4">Recommended Products</p>
                  <div className="space-y-3">
                    {result.recommendations.map((product, index) => {
                      const isTop = index === 0;
                      const wUrl = getWhatsAppUrl(
                        getCalculatorQuoteMessage(result.requiredForce, result.weight, result.length, product.name)
                      );
                      const score = Math.max(0, Math.min(100, product.matchScore));
                      const diff = product.force - result.requiredForce;

                      return (
                        <div
                          key={product.sku}
                          className={`glass-card p-5 border transition-all duration-300 ${
                            isTop ? 'border-accent-blue/50 ring-1 ring-accent-blue/20' : 'border-white/8'
                          }`}
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-3">
                              {isTop && (
                                <span className="badge badge-blue text-[10px]">
                                  ★ Best Match
                                </span>
                              )}
                              {!isTop && (
                                <span className="badge bg-white/5 text-steel-light border-white/10 border text-[10px]">
                                  #{index + 1} Match
                                </span>
                              )}
                              <span className="font-mono text-[10px] text-steel">{product.sku}</span>
                            </div>
                            <span className={`font-mono text-xs font-bold ${diff >= 0 ? 'text-green-400' : 'text-orange-400'}`}>
                              {diff >= 0 ? '+' : ''}{diff.toFixed(0)} N
                            </span>
                          </div>

                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="font-display font-600 text-chrome text-base mb-1">{product.name}</h3>
                              <div className="flex items-center gap-3 text-xs text-steel-light font-mono">
                                <span>{product.force} N</span>
                                <span>·</span>
                                <span>{product.stroke} mm</span>
                                <span>·</span>
                                <span>{product.mounting_type}</span>
                              </div>
                            </div>
                          </div>

                          {/* Match score bar */}
                          <div className="mt-3">
                            <div className="flex justify-between mb-1">
                              <span className="font-mono text-[10px] text-steel">Match Score</span>
                              <span className="font-mono text-[10px] text-chrome">{score.toFixed(0)}%</span>
                            </div>
                            <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                              <div
                                className="h-full rounded-full"
                                style={{
                                  width: `${score}%`,
                                  background: isTop
                                    ? 'linear-gradient(90deg, #0a84ff, #38bdf8)'
                                    : 'linear-gradient(90deg, #475569, #64748b)',
                                }}
                              />
                            </div>
                          </div>

                          <div className="flex gap-2 mt-4">
                            <Link
                              href={`/products/${product.sku}`}
                              className="flex-1 btn-ghost text-xs py-2.5 justify-center"
                            >
                              View Details
                            </Link>
                            <a
                              href={wUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex-1 btn-whatsapp text-xs py-2.5 justify-center"
                            >
                              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                              </svg>
                              Get Quote
                            </a>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* WhatsApp CTA with all details */}
                {bestMatch && (
                  <div className="glass-card p-6 border border-green-500/25 bg-green-500/5">
                    <p className="font-mono text-xs text-green-400 uppercase tracking-widest mb-3">Quick Action</p>
                    <p className="text-sm text-steel-light mb-4">
                      Send your complete calculation details directly to our team for a quote.
                    </p>
                    <a
                      href={getWhatsAppUrl(getCalculatorQuoteMessage(result.requiredForce, result.weight, result.length, bestMatch.name))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-whatsapp w-full justify-center py-4"
                    >
                      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                      </svg>
                      Send Full Inquiry on WhatsApp
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
