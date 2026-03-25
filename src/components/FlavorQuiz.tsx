import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, RefreshCw, CheckCircle2 } from 'lucide-react';

export const FlavorQuiz: React.FC = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [isCalculating, setIsCalculating] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const questions = [
    {
      question: "What's your vibe today?",
      options: ["Classic & Bold", "Sweet & Smooth", "Crisp & Refreshing", "Mysterious & Dark"]
    },
    {
      question: "Pick a flavor note:",
      options: ["Vanilla", "Cherry", "Spices", "Berries"]
    },
    {
      question: "Sugar preference?",
      options: ["The Real Deal", "Zero Sugar", "Diet", "Extra Sweet"]
    }
  ];

  const handleAnswer = (option: string) => {
    const newAnswers = [...answers, option];
    setAnswers(newAnswers);
    
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      calculateResult();
    }
  };

  const calculateResult = () => {
    setIsCalculating(true);
    setTimeout(() => {
      setIsCalculating(false);
      setResult("Dr Pepper Dark Berry");
    }, 2000);
  };

  const reset = () => {
    setStep(0);
    setAnswers([]);
    setResult(null);
  };

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-4xl mx-auto glass-card rounded-[40px] p-12 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black mb-4 italic uppercase">
            AI Flavor <span className="text-brand-red">Matchmaker</span>
          </h2>
          <p className="text-white/60">Discover your unique flavor profile in seconds.</p>
        </div>

        <AnimatePresence mode="wait">
          {!result && !isCalculating && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="flex justify-center gap-2 mb-8">
                {questions.map((_, i) => (
                  <div 
                    key={i} 
                    className={`h-1.5 rounded-full transition-all duration-500 ${i <= step ? 'w-8 bg-brand-red' : 'w-4 bg-white/10'}`} 
                  />
                ))}
              </div>

              <h3 className="text-2xl font-bold text-center mb-8">{questions[step].question}</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {questions[step].options.map((option) => (
                  <button
                    key={option}
                    onClick={() => handleAnswer(option)}
                    className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-brand-red hover:bg-brand-red/10 transition-all text-lg font-bold text-left group flex justify-between items-center"
                  >
                    {option}
                    <Sparkles size={18} className="opacity-0 group-hover:opacity-100 transition-opacity text-brand-red" />
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {isCalculating && (
            <motion.div
              key="calculating"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-12 space-y-6"
            >
              <RefreshCw size={48} className="animate-spin text-brand-red" />
              <p className="text-xl font-bold animate-pulse">Analyzing your taste buds...</p>
            </motion.div>
          )}

          {result && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-8"
            >
              <div className="w-24 h-24 bg-brand-red rounded-full flex items-center justify-center mx-auto shadow-lg shadow-brand-red/40">
                <CheckCircle2 size={48} />
              </div>
              <div>
                <p className="text-white/60 uppercase tracking-widest font-bold text-sm mb-2">Your Perfect Match</p>
                <h3 className="text-5xl font-black italic text-brand-red">{result}</h3>
              </div>
              <div className="flex justify-center gap-4">
                <button className="px-8 py-4 bg-brand-red text-white font-bold rounded-full hover:scale-105 transition-transform">
                  SHOP NOW
                </button>
                <button 
                  onClick={reset}
                  className="px-8 py-4 bg-white/5 text-white font-bold rounded-full hover:bg-white/10 transition-colors"
                >
                  RETAKE QUIZ
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-brand-red/10 blur-[100px] rounded-full" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-brand-red/10 blur-[100px] rounded-full" />
    </section>
  );
};
