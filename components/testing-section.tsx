'use client';

import { useState } from 'react';

interface TestingSectionProps {
  isModelTrained: boolean;
  bigramMatrix: Record<string, Record<string, number>>;
  trainingData: string;
}

interface BigramBreakdown {
  bigram: string;
  probability: number;
  confidence: string;
  seen: boolean;
}

export default function TestingSection({
  isModelTrained,
  bigramMatrix,
  trainingData,
}: TestingSectionProps) {
  const [testSentence, setTestSentence] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [probability, setProbability] = useState(0);
  const [breakdown, setBreakdown] = useState<BigramBreakdown[]>([]);
  const [calcError, setCalcError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const calculateProbability = async () => {
    setIsLoading(true);
    setCalcError(false);
    setShowResults(false);

    try {
      if (!testSentence.trim()) {
        throw new Error('Please enter a sentence to evaluate.');
      }

      const words = testSentence
        .toLowerCase()
        .split(/\s+/)
        .filter(word => word.length > 0);

      let totalBigrams = 0;
      const vocabSize = Object.keys(bigramMatrix).length;
      Object.values(bigramMatrix).forEach(nextWords => {
        totalBigrams += Object.values(nextWords).reduce((a, b) => a + b, 0);
      });

      let sentenceProbability = 1;
      const newBreakdown: BigramBreakdown[] = [];

      for (let i = 0; i < words.length; i++) {
        const w1 = i === 0 ? '<START>' : words[i - 1];
        const w2 = words[i];

        const bigramProb = bigramMatrix[w1]?.[w2];
        const total = Object.values(bigramMatrix[w1] || {}).reduce((a, b) => a + b, 0) || 1;

        const smoothedProb = ((bigramProb || 0) + 1) / (total + vocabSize);
        sentenceProbability *= smoothedProb;

        const confidence = smoothedProb > 0.5 ? 'High' : smoothedProb > 0.2 ? 'Medium' : 'Low';

        newBreakdown.push({
          bigram: `${w1} → ${w2}`,
          probability: smoothedProb,
          confidence,
          seen: bigramProb !== undefined,
        });
      }

      setProbability(sentenceProbability);
      setBreakdown(newBreakdown);
      setShowResults(true);
    } catch (error) {
      setCalcError(true);
      setErrorMessage(error instanceof Error ? error.message : 'Calculation failed');
    } finally {
      setIsLoading(false);
    }
  };

  const getConfidenceBadge = (prob: number) => {
    if (prob > 0.5) return 'High';
    if (prob > 0.2) return 'Medium';
    return 'Low';
  };

  const getBadgeColor = (confidence: string) => {
    switch (confidence) {
      case 'High':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Medium':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      default:
        return 'bg-red-50 text-red-700 border-red-200';
    }
  };

  return (
    <article className="bg-white/90 backdrop-blur-xl rounded-2xl border border-slate-200 shadow-md flex flex-col h-full">
      <div className="p-5 sm:p-6 border-b border-slate-200 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-600 border border-indigo-200 shadow-sm">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="4" y="3" width="16" height="18" rx="2"></rect>
              <rect x="8" y="7" width="8" height="3" rx="1"></rect>
              <path d="M8 14h.01"></path>
              <path d="M12 14h.01"></path>
              <path d="M16 14h.01"></path>
              <path d="M8 17h.01"></path>
              <path d="M12 17h.01"></path>
              <path d="M16 17h.01"></path>
            </svg>
          </div>
          <div>
            <h2 className="text-xl tracking-tight font-semibold text-slate-900">
              Test Sentence
            </h2>
            <p className="text-base text-slate-600">
              Evaluate how likely a sentence is under the trained bigram model.
            </p>
          </div>
        </div>
        <div className="hidden md:flex text-xs text-slate-400 font-medium uppercase tracking-[0.18em]">
          Step 2 of 2
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-4 p-5 sm:p-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="testSentence" className="flex items-center justify-between gap-2">
            <span className="text-base font-medium text-slate-900">Sentence to evaluate</span>
            <span className="text-sm text-slate-500">We&apos;ll apply smoothing for unseen bigrams</span>
          </label>
          <input
            id="testSentence"
            type="text"
            value={testSentence}
            onChange={(e) => setTestSentence(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white hover:bg-slate-50 focus:bg-white text-base text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-400/80 focus:ring-offset-0 focus:border-emerald-400/80 placeholder:text-slate-400 transition-colors duration-150"
            style={{ padding: '0.65rem 0.9rem' }}
            placeholder="Type a sentence you want to test, e.g. &quot;I love coding with bigram models.&quot;"
          />
        </div>

        <div className="pt-1 flex flex-col gap-3">
          <button
            type="button"
            onClick={calculateProbability}
            disabled={!isModelTrained || isLoading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 text-white text-base font-medium shadow-md hover:bg-emerald-400 active:scale-[0.985] focus:outline-none focus:ring-2 focus:ring-emerald-400/80 focus:ring-offset-2 focus:ring-offset-slate-50 disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none disabled:cursor-not-allowed transition-all duration-150"
            style={{ paddingTop: '0.75rem', paddingBottom: '0.8rem' }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 9h14"></path>
              <path d="M5 15h14"></path>
            </svg>
            <span>Calculate probability</span>
            {isLoading && <span className="text-sm text-emerald-50/80">· Evaluating…</span>}
          </button>

          {!isModelTrained && (
            <p className="text-sm text-slate-500 flex items-start gap-1.5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 mt-0.5 flex-shrink-0 text-slate-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M12 16v-4"></path>
                <path d="M12 8h.01"></path>
              </svg>
              Train the model first to enable probability calculations.
            </p>
          )}
        </div>

        {showResults && (
          <div className="mt-1 grid grid-cols-1 gap-4 xl:grid-cols-3">
            <div className="xl:col-span-1">
              <div className="relative overflow-hidden rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-500 via-indigo-400 to-violet-500 text-white shadow-lg">
                <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_top,_#e5e7eb_0,_transparent_60%)]"></div>
                <div className="relative p-4 sm:p-5 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 opacity-80"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                      </svg>
                      <span className="text-sm font-medium tracking-tight">
                        Sentence probability
                      </span>
                    </div>
                    <span className="inline-flex items-center rounded-full bg-slate-900/30 px-2 py-0.5 text-[0.7rem] font-medium uppercase tracking-[0.15em]">
                      {getConfidenceBadge(probability)}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-semibold tracking-tight tabular-nums">
                        {probability.toExponential(4)}
                      </span>
                    </div>
                    <p className="text-sm text-indigo-50/90">
                      Scientific-notation probability and confidence for your sentence.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="xl:col-span-2">
              <div className="rounded-2xl border border-slate-200 bg-white">
                <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-slate-200">
                  <div className="flex items-center gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 text-slate-500"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="8" y1="6" x2="21" y2="6"></line>
                      <line x1="8" y1="12" x2="21" y2="12"></line>
                      <line x1="8" y1="18" x2="21" y2="18"></line>
                      <line x1="3" y1="6" x2="3.01" y2="6"></line>
                      <line x1="3" y1="12" x2="3.01" y2="12"></line>
                      <line x1="3" y1="18" x2="3.01" y2="18"></line>
                    </svg>
                    <div>
                      <h3 className="text-base font-medium text-slate-900">
                        Bigram breakdown
                      </h3>
                      <p className="text-sm text-slate-500">
                        Each transition&apos;s probability and whether it was seen in training.
                      </p>
                    </div>
                  </div>
                  <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-emerald-400/90"></span>
                      <span>High (greater than 0.5)</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-amber-400/90"></span>
                      <span>Medium (0.2–0.5)</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-red-400/90"></span>
                      <span>Low (less than 0.2)</span>
                    </span>
                  </div>
                </div>

                <div className="max-h-[16rem] overflow-y-auto">
                  {breakdown.length === 0 ? (
                    <div className="px-4 sm:px-5 py-4 text-sm text-slate-500">
                      Run a calculation to see each bigram step, its probability, and smoothing info.
                    </div>
                  ) : (
                    <ul className="divide-y divide-slate-100">
                      {breakdown.map((item, index) => (
                        <li key={index} className="flex items-center justify-between gap-3 px-4 sm:px-5 py-2.5">
                          <div className="flex flex-col gap-0.5">
                            <span className="font-mono text-sm text-slate-900">
                              {item.bigram}
                            </span>
                            <span className="text-xs text-slate-500">
                              {item.seen ? 'Seen in training' : 'Unseen (smoothed)'} · P(w₂ | w₁)
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium tabular-nums text-slate-600">
                              {item.probability.toFixed(4)}
                            </span>
                            <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[0.7rem] font-medium ${getBadgeColor(item.confidence)}`}>
                              {item.confidence}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {calcError && (
          <div className="mt-1 rounded-xl border border-red-300 bg-red-50 text-red-800 px-3 py-2.5 flex items-start gap-2.5 text-base">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 mt-0.5 flex-shrink-0 text-red-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M12 16v-4"></path>
              <path d="M12 8h.01"></path>
            </svg>
            <div className="space-y-0.5">
              <p className="font-medium">Couldn&apos;t compute probability</p>
              <p className="text-sm text-red-700">{errorMessage}</p>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
