'use client';

import { useState } from 'react';
import Header from '@/components/header';
import TrainingSection from '@/components/training-section';
import TestingSection from '@/components/testing-section';
import BigramTable from '@/components/bigram-table';

export default function Home() {
  const [isModelTrained, setIsModelTrained] = useState(false);
  const [trainingData, setTrainingData] = useState('');
  const [bigramMatrix, setBigramMatrix] = useState<Record<string, Record<string, number>>>({});

  const handleTrainModel = (data: string, matrix: Record<string, Record<string, number>>) => {
    setTrainingData(data);
    setBigramMatrix(matrix);
    setIsModelTrained(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[radial-gradient(circle_at_top,_#e5e7eb_0,_#f9fafb_55%)]">
      <main className="w-full max-w-6xl mx-auto flex-1 flex flex-col gap-6 lg:gap-8 py-6 lg:py-10 px-4 sm:px-6 lg:px-0">
        <Header />

        {/* Main 2-Column Layout */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6 items-start">
          <TrainingSection onModelTrained={handleTrainModel} />
          <TestingSection isModelTrained={isModelTrained} bigramMatrix={bigramMatrix} trainingData={trainingData} />
        </section>

        {/* Bigram Table Section */}
        {isModelTrained && <BigramTable bigramMatrix={bigramMatrix} />}
      </main>
    </div>
  );
}
