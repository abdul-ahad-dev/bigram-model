export default function Header() {
  return (
    <header className="bg-white/80 backdrop-blur-xl rounded-2xl border border-slate-200/80 shadow-md">
      <div className="flex items-start sm:items-center justify-between gap-4 p-5 sm:p-6">
        <div className="flex items-start sm:items-center gap-3 sm:gap-4">
          {/* Brain Icon */}
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 border border-indigo-400/40 shadow-sm">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              className="h-7 w-7 text-indigo-500"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 6.5V4.75A2.75 2.75 0 0 0 9.25 2 2.75 2.75 0 0 0 6.5 4.75v.86A3 3 0 0 0 4 8.5v.75" />
              <path d="M12 6.5V4.75A2.75 2.75 0 0 1 14.75 2 2.75 2.75 0 0 1 17.5 4.75v.86A3 3 0 0 1 20 8.5v.75" />
              <path d="M6.5 15.5A2.5 2.5 0 0 1 4 13V9.25" />
              <path d="M17.5 15.5A2.5 2.5 0 0 0 20 13V9.25" />
              <path d="M8 18.5A2.5 2.5 0 0 0 10.5 21H12" />
              <path d="M16 18.5A2.5 2.5 0 0 1 13.5 21H12" />
              <path d="M8 18.5A2.5 2.5 0 0 1 5.5 16v-1.75" />
              <path d="M16 18.5A2.5 2.5 0 0 0 18.5 16v-1.75" />
              <path d="M12 6.5A2.75 2.75 0 0 0 9.25 9.25v5" />
              <path d="M12 6.5A2.75 2.75 0 0 1 14.75 9.25v5" />
              <path d="M9.25 14.25A2.75 2.75 0 0 0 12 17v4" />
              <path d="M14.75 14.25A2.75 2.75 0 0 1 12 17v4" />
            </svg>
          </div>
          <div className="space-y-1.5">
            <h1 className="text-3xl tracking-tight font-semibold text-slate-900">
              Bigram Probability Model
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl">
              Train a bigram language model on your own text, then test sentence probabilities with a detailed breakdown and interactive bigram matrix.
            </p>
          </div>
        </div>
        <div className="hidden sm:flex flex-col items-end gap-1 text-right">
          <span className="text-xs text-slate-400 uppercase tracking-[0.2em]">Mode</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 text-indigo-700 border border-indigo-200 px-3 py-1 text-sm font-medium shadow-sm">
            <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(34,197,94,0.25)]"></span>
            Bigram / P(w₂ | w₁)
          </span>
        </div>
      </div>
    </header>
  );
}
