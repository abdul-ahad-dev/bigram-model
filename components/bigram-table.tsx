'use client';

interface BigramTableProps {
  bigramMatrix: Record<string, Record<string, number>>;
}

export default function BigramTable({ bigramMatrix }: BigramTableProps) {
  const allWords = new Set<string>();
  let totalCount = 0;

  Object.entries(bigramMatrix).forEach(([w1, nextWords]) => {
    if (w1 !== '<START>') allWords.add(w1);
    Object.keys(nextWords).forEach(w2 => {
      allWords.add(w2);
      totalCount += nextWords[w2];
    });
  });

  const vocabSize = allWords.size;

  const sortedWords = Array.from(allWords)
    .map(word => ({
      word,
      count: Object.entries(bigramMatrix).reduce(
        (sum, [, nextWords]) => sum + (nextWords[word] || 0),
        0
      ),
    }))
    .sort((a, b) => b.count - a.count)
    .map(item => item.word);

  const getMaxProbability = (w1: string, w2: string) => {
    const total = Object.values(bigramMatrix[w1] || {}).reduce((a, b) => a + b, 0);
    
    if (total === 0) return 0;
    
    const count = bigramMatrix[w1]?.[w2] || 0;
    return count / total;
  };

  const getProbabilityColor = (probability: number) => {
    const intensity = Math.min(probability * 50, 1);
    const colorValue = Math.round(intensity * 500);
    
    if (intensity < 0.05) return 'bg-indigo-50';
    if (colorValue >= 500) return 'bg-indigo-500';
    if (colorValue >= 400) return 'bg-indigo-400';
    if (colorValue >= 300) return 'bg-indigo-300';
    if (colorValue >= 200) return 'bg-indigo-200';
    return 'bg-indigo-100';
  };

  return (
    <section className="bg-white/90 backdrop-blur-xl rounded-2xl border border-slate-200 shadow-md overflow-hidden">
      <div className="px-4 sm:px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {/* Grid Icon */}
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
              <rect x="3" y="3" width="7" height="7" rx="1"></rect>
              <rect x="14" y="3" width="7" height="7" rx="1"></rect>
              <rect x="14" y="14" width="7" height="7" rx="1"></rect>
              <rect x="3" y="14" width="7" height="7" rx="1"></rect>
            </svg>
          </div>
          <div>
            <h2 className="text-xl tracking-tight font-semibold text-slate-900">
              Bigram probability matrix
            </h2>
            <p className="text-base text-slate-600">
              All words by frequency. Rows are current words (w₁), columns are next words (w₂).
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs text-slate-500">
          <div className="inline-flex items-center gap-1">
            <span className="h-3 w-3 rounded bg-indigo-100"></span>
            <span className="hidden sm:inline">Lower P</span>
          </div>
          <div className="inline-flex items-center gap-1">
            <span className="h-3 w-3 rounded bg-indigo-500"></span>
            <span className="hidden sm:inline">Higher P</span>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden">
        <div className="overflow-x-auto" style={{ maxHeight: 'calc(100vh - 400px)' }}>
          <table className="border-collapse text-xs sm:text-sm">
            <thead>
              <tr>
                <th className="sticky left-0 top-0 z-50 bg-slate-50 text-slate-900 font-medium text-left align-bottom border border-slate-200 px-2 sm:px-3 py-2">
                  <div className="flex flex-col gap-1">
                    <span className="text-[0.65rem] sm:text-[0.7rem] uppercase tracking-[0.12em] text-slate-400">
                      w₁
                    </span>
                    <span className="text-xs sm:text-sm font-medium">→ w₂</span>
                  </div>
                </th>
                {sortedWords.map(w2 => (
                  <th
                    key={w2}
                    className="sticky top-0 z-40 bg-slate-50 text-slate-700 font-medium text-center border border-slate-200 px-1.5 sm:px-3 py-1.5 sm:py-2 min-w-[3rem] sm:min-w-[3.75rem] max-w-[4.5rem] sm:max-w-[6.5rem] truncate"
                    title={w2}
                  >
                    <span className="inline-block text-[0.65rem] sm:text-xs">{w2}</span>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {sortedWords.map(w1 => (
                <tr key={w1} className="hover:bg-slate-50/50 transition-colors">
                  <th className="sticky left-0 z-20 bg-white hover:bg-slate-50 text-slate-900 font-medium text-left border border-slate-200 px-2 sm:px-3 py-1.5 sm:py-2 max-w-[3.5rem] sm:max-w-[8rem] truncate" title={w1}>
                    <span className="inline-block text-[0.65rem] sm:text-xs">{w1}</span>
                  </th>
                  {sortedWords.map(w2 => {
                    const prob = getMaxProbability(w1, w2);
                    return (
                      <td
                        key={`${w1}-${w2}`}
                        className="border border-slate-200 text-center align-middle min-w-[3rem] sm:min-w-[3.75rem] max-w-[4.5rem] sm:max-w-[6.5rem] cursor-default p-0.5 sm:p-1"
                      >
                        <button
                          type="button"
                          className={`relative w-full h-full px-1 sm:px-2 py-0.5 sm:py-1.5 text-[0.6rem] sm:text-[0.7rem] tabular-nums rounded-[0.2rem] transition-all text-slate-900 ${getProbabilityColor(prob)}`}
                          title={`P(${w2} | ${w1}) = ${prob.toFixed(4)}`}
                        >
                          <span>{prob.toFixed(3)}</span>
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Table footer */}
      <div className="border-t border-slate-200 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-3.5 w-3.5 text-slate-400"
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
          <span>
            Hover a cell to see the full probability. All bigrams use raw conditional probability.
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="tabular-nums text-slate-600">{sortedWords.length * sortedWords.length} cells</span>
          <span className="text-slate-300">·</span>
          <span className="tabular-nums text-slate-500">{sortedWords.length} × {sortedWords.length}</span>
        </div>
      </div>
    </section>
  );
}
