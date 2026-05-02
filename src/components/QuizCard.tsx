"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, ArrowRight, RotateCcw } from "lucide-react";
import clsx from "clsx";

interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const QUIZ_QUESTIONS: Question[] = [
  {
    id: 1,
    text: "How many electoral votes are needed to win the presidency?",
    options: ["270", "538", "100", "435"],
    correctAnswer: 0,
    explanation: "A candidate needs a majority of Electoral College votes (270 out of 538) to win the presidency."
  },
  {
    id: 2,
    text: "How long is a term for a US Senator?",
    options: ["2 years", "4 years", "6 years", "8 years"],
    correctAnswer: 2,
    explanation: "US Senators serve six-year terms, with approximately one-third of the Senate seats up for election every two years."
  },
  {
    id: 3,
    text: "Which amendment lowered the voting age from 21 to 18?",
    options: ["19th Amendment", "24th Amendment", "26th Amendment", "15th Amendment"],
    correctAnswer: 2,
    explanation: "The 26th Amendment, ratified in 1971, lowered the voting age to 18 largely in response to the Vietnam War draft."
  },
  {
    id: 4,
    text: "What is a primary election?",
    options: ["The final election for president", "An election within a political party to choose its nominee", "An election for state governors only", "A special election to fill a vacancy"],
    correctAnswer: 1,
    explanation: "A primary election is how political parties select their candidates for the general election."
  },
  {
    id: 5,
    text: "What does 'incumbent' mean?",
    options: ["A newly elected official", "The current holder of a political office", "A candidate from a third party", "A person counting the votes"],
    correctAnswer: 1,
    explanation: "An incumbent is the current officeholder who is seeking re-election."
  }
];

export default function QuizCard() {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentQuestionIdx];

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);

    if (idx === currentQuestion.correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-100 p-10 text-center">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <div className="w-24 h-24 mx-auto bg-amber text-navy rounded-full flex items-center justify-center font-bold text-4xl mb-6">
            {score}/{QUIZ_QUESTIONS.length}
          </div>
          <h2 className="font-serif text-3xl font-bold text-navy mb-4">Quiz Completed!</h2>
          <p className="text-gray-600 mb-8">
            {score === QUIZ_QUESTIONS.length ? "Perfect score! You're a civic expert." : 
             score > QUIZ_QUESTIONS.length / 2 ? "Great job! You know your way around elections." : 
             "Good effort! Keep exploring to learn more about the electoral process."}
          </p>
          <button 
            onClick={handleRestart}
            className="bg-navy text-white px-8 py-3 rounded-full flex items-center justify-center gap-2 mx-auto hover:bg-navy/90 transition-colors font-medium"
          >
            <RotateCcw size={18} /> Take Quiz Again
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      {/* Progress Bar */}
      <div className="w-full h-2 bg-gray-100">
        <div 
          className="h-full bg-amber transition-all duration-300"
          style={{ width: `${((currentQuestionIdx) / QUIZ_QUESTIONS.length) * 100}%` }}
        />
      </div>

      <div className="p-8">
        <div className="text-sm font-medium text-amber mb-4">
          Question {currentQuestionIdx + 1} of {QUIZ_QUESTIONS.length}
        </div>
        
        <h2 className="text-2xl font-bold text-navy mb-8 leading-snug">
          {currentQuestion.text}
        </h2>

        <div className="space-y-3">
          {currentQuestion.options.map((option, idx) => {
            const isCorrect = idx === currentQuestion.correctAnswer;
            const isSelected = selectedOption === idx;
            
            let btnClass = "border-gray-200 hover:border-amber hover:bg-amber/5 text-gray-700";
            
            if (isAnswered) {
              if (isCorrect) {
                btnClass = "border-green-500 bg-green-50 text-green-800";
              } else if (isSelected && !isCorrect) {
                btnClass = "border-red-500 bg-red-50 text-red-800";
              } else {
                btnClass = "border-gray-200 text-gray-400 opacity-50";
              }
            }

            return (
              <button
                key={idx}
                disabled={isAnswered}
                onClick={() => handleSelect(idx)}
                className={clsx(
                  "w-full text-left p-4 rounded-xl border-2 transition-all font-medium flex items-center justify-between group",
                  btnClass
                )}
              >
                <span>{option}</span>
                {isAnswered && isCorrect && <CheckCircle2 className="text-green-500" size={20} />}
                {isAnswered && isSelected && !isCorrect && <XCircle className="text-red-500" size={20} />}
              </button>
            );
          })}
        </div>

        <AnimatePresence>
          {isAnswered && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8"
            >
              <div className="p-4 bg-blue-50 text-blue-900 rounded-lg text-sm mb-6 border border-blue-100">
                <strong>Explanation:</strong> {currentQuestion.explanation}
              </div>
              
              <div className="flex justify-end">
                <button 
                  onClick={handleNext}
                  className="bg-amber text-navy font-bold px-6 py-3 rounded-full flex items-center gap-2 hover:bg-yellow-400 transition-colors"
                >
                  {currentQuestionIdx < QUIZ_QUESTIONS.length - 1 ? "Next Question" : "See Results"} 
                  <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
