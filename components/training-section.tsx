'use client';

import { useState } from 'react';

interface TrainingSectionProps {
  onModelTrained: (data: string, matrix: Record<string, Record<string, number>>) => void;
}

const defaultTrainingText = `Natural language processing is a field of artificial intelligence. It focuses on understanding and generating human language. Many systems use statistical language models to predict words. Bigram models are simple but useful for basic tasks. They calculate the probability of a word based on the previous word. This project demonstrates how bigram probabilities work.`;

export default function TrainingSection({ onModelTrained }: TrainingSectionProps) {
  const [trainingText, setTrainingText] = useState(defaultTrainingText);
  const [isLoading, setIsLoading] = useState(false);
  const [trainSuccess, setTrainSuccess] = useState(false);
  const [trainError, setTrainError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleTrain = async () => {
    setIsLoading(true);
    setTrainSuccess(false);
    setTrainError(false);

    try {
      if (trainingText.trim().length < 50) {
        throw new Error('Please provide more text for better bigram coverage.');
      }

      // Simulate bigram training with delay
      await new Promise(resolve => setTimeout(resolve, 800));

      const words = trainingText
        .toLowerCase()
        .split(/\s+/)
        .filter(word => word.length > 0);

      const bigramMatrix: Record<string, Record<string, number>> = {};

      for (let i = 0; i < words.length - 1; i++) {
        const w1 = i === 0 ? '<START>' : words[i];
        const w2 = words[i + 1];

        if (!bigramMatrix[w1]) {
          bigramMatrix[w1] = {};
        }
        bigramMatrix[w1][w2] = (bigramMatrix[w1][w2] || 0) + 1;
      }

      setTrainSuccess(true);
      setTrainError(false);
      onModelTrained(trainingText, bigramMatrix);
    } catch (error) {
      setTrainError(true);
      setTrainSuccess(false);
      setErrorMessage(error instanceof Error ? error.message : 'Training failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <article className="bg-white/90 backdrop-blur-xl rounded-2xl border border-slate-200 shadow-md flex flex-col h-full">
      <div className="p-4 sm:p-6 border-b border-slate-200 flex items-center justify-between gap-2 sm:gap-3">
        <div className="flex items-center gap-2 sm:gap-2.5 flex-1 min-w-0">
          <div className="h-8 sm:h-9 w-8 sm:w-9 rounded-xl bg-emerald-500/10 flex-shrink-0 flex items-center justify-center text-emerald-600 border border-emerald-200 shadow-sm">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-3.5 sm:h-4 w-3.5 sm:w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="23 4 16 11 12 7 5 14 1 10"></polyline>
              <polyline points="17 4 23 4 23 10"></polyline>
            </svg>
          </div>
          <div className="min-w-0">
            <h2 className="text-lg sm:text-xl tracking-tight font-semibold text-slate-900">
              Training Data
            </h2>
            <p className="text-xs sm:text-base text-slate-600 truncate sm:truncate-none">
              Paste text to estimate probabilities.
            </p>
          </div>
        </div>
        <div className="hidden md:flex text-xs text-slate-400 font-medium uppercase tracking-[0.18em] flex-shrink-0">
          Step 1 of 2
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-3 sm:gap-4 p-4 sm:p-6 overflow-y-auto">
        <div className="flex-1 flex flex-col gap-2">
          <label htmlFor="trainingText" className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2">
            <span className="text-sm sm:text-base font-medium text-slate-900">Training corpus</span>
            <span className="text-xs sm:text-sm text-slate-500">~5–6 paragraphs</span>
          </label>
          <div className="relative flex-1">
            <textarea
              id="trainingText"
              value={trainingText}
              onChange={(e) => setTrainingText(e.target.value)}
              className="w-full h-32 sm:h-40 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 focus:bg-white text-sm sm:text-base text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/80 focus:border-indigo-500 placeholder:text-slate-400 resize-none transition-colors duration-150 p-3 sm:p-3.5"
              placeholder="Paste your training text here..."
            ></textarea>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 sm:h-12 bg-gradient-to-t from-white via-white/70 to-transparent rounded-b-xl"></div>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-xs sm:text-sm text-slate-500 pt-1">
            <span>Words:</span>
            <span className="tabular-nums text-slate-600 font-medium">
              {trainingText.trim().split(/\s+/).filter(w => w.length > 0).length}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            onClick={handleTrain}
            disabled={isLoading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 via-indigo-400 to-emerald-400 text-white text-sm sm:text-base font-medium shadow-md hover:from-indigo-400 hover:via-indigo-300 hover:to-emerald-300 active:scale-[0.985] focus:outline-none focus:ring-2 focus:ring-indigo-400/80 focus:ring-offset-2 focus:ring-offset-slate-50 disabled:bg-slate-300 disabled:text-slate-500 disabled:shadow-none disabled:cursor-not-allowed disabled:from-slate-300 disabled:via-slate-300 disabled:to-slate-300 transition-all duration-150 py-2.5 sm:py-3"
          >
            {isLoading ? (
              <>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 sm:h-5 w-4 sm:w-5 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" opacity="0.3"></circle>
                  <path d="M12 2a10 10 0 0 1 10 10"></path>
                </svg>
                <span className="text-xs sm:text-sm">Training...</span>
              </>
            ) : (
              <>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 sm:h-5 w-4 sm:w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polygon points="5 3 19 12 5 21 5 3"></polygon>
                </svg>
                <span>Train model</span>
              </>
            )}
          </button>

          {trainSuccess && (
            <div className="rounded-xl border border-emerald-300 bg-emerald-50 text-emerald-800 px-3 sm:px-3.5 py-2.5 sm:py-3 flex items-start gap-2 sm:gap-2.5 text-sm sm:text-base animate-in fade-in duration-200">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 sm:h-5 w-4 sm:w-5 mt-0.5 flex-shrink-0 text-emerald-500"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
              <div className="space-y-0.5">
                <p className="font-semibold text-sm sm:text-base">Success!</p>
                <p className="text-xs sm:text-sm text-emerald-700">
                  Model trained. Explore the matrix below.
                </p>
              </div>
            </div>
          )}

          {trainError && (
            <div className="rounded-xl border border-red-300 bg-red-50 text-red-800 px-3 sm:px-3.5 py-2.5 sm:py-3 flex items-start gap-2 sm:gap-2.5 text-sm sm:text-base animate-in fade-in duration-200">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 sm:h-5 w-4 sm:w-5 mt-0.5 flex-shrink-0 text-red-500 flex-shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
              <div className="space-y-0.5">
                <p className="font-semibold text-sm sm:text-base">Training failed</p>
                <p className="text-xs sm:text-sm text-red-700">{errorMessage}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
