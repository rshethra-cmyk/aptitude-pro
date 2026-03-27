import React from 'react';
import { useLocation, useNavigate, Navigate } from 'react-router-dom';
import { Trophy, CheckCircle, XCircle, ArrowRight, RotateCcw } from 'lucide-react';

const Result = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state;

  if (!state) return <Navigate to="/" />;

  const { score, total, questions, selectedAnswers } = state;
  const percentage = Math.round((score / total) * 100);
  
  let message = "Good effort!";
  if (percentage >= 80) message = "Excellent Performance!";
  else if (percentage >= 60) message = "Well Done!";
  else if (percentage < 40) message = "Needs Improvement";

  return (
    <div className="animate-fade-in pb-10">
      {/* Score Card */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-700 text-center mb-8 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-50 dark:bg-indigo-900/20 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-50 dark:bg-purple-900/20 rounded-full blur-3xl opacity-50"></div>
        
        <div className="relative z-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-indigo-100 dark:bg-indigo-900/30 rounded-full mb-4">
            <Trophy size={40} className="text-indigo-600 dark:text-indigo-400" />
          </div>
          <h2 className="text-4xl font-black text-gray-900 dark:text-white mb-2">{score} <span className="text-xl text-gray-500 font-semibold">/ {total}</span></h2>
          <p className="text-lg font-medium text-indigo-600 dark:text-indigo-400 mb-1">{message}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Score: {percentage}%</p>
        </div>
      </div>

      <div className="flex space-x-4 mb-10">
        <button onClick={() => navigate('/')} className="flex-1 flex justify-center items-center py-3.5 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white rounded-xl font-semibold hover:bg-gray-200 dark:hover:bg-gray-600 transition active:scale-[0.98]">
          <RotateCcw size={18} className="mr-2" /> Play Again
        </button>
        <button onClick={() => navigate('/history')} className="flex-1 flex justify-center items-center py-3.5 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition active:scale-[0.98] shadow-md shadow-indigo-200 dark:shadow-none">
          View History <ArrowRight size={18} className="ml-2" />
        </button>
      </div>

      {/* Answer Review */}
      <h3 className="text-xl font-bold dark:text-white mb-4">Review Answers</h3>
      <div className="space-y-6">
        {questions.map((q, i) => {
          const userAns = selectedAnswers[i];
          const isCorrect = userAns === q.correctAnswer;
          const isSkipped = !userAns;

          return (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="flex items-start mb-3">
                <span className="font-bold text-gray-400 mr-3 mt-0.5">{i+1}.</span>
                <p className="font-medium text-gray-900 dark:text-white leading-relaxed">{q.questionText}</p>
              </div>
              
              <div className="pl-7 space-y-2 mt-4 text-sm">
                {isSkipped ? (
                  <div className="flex items-center text-orange-600 dark:text-orange-400 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-600 dark:bg-orange-400 mr-2"></span>
                    Skipped using timer
                  </div>
                ) : (
                  <div className={`flex items-start ${isCorrect ? 'text-green-600 dark:text-green-400' : 'text-red-500 dark:text-red-400'}`}>
                    {isCorrect ? <CheckCircle size={18} className="mr-2 shrink-0" /> : <XCircle size={18} className="mr-2 shrink-0" />}
                    <span>Your answer: <span className="font-semibold">{userAns}</span></span>
                  </div>
                )}
                
                {!isCorrect && (
                  <div className="flex items-start text-green-600 dark:text-green-400">
                    <CheckCircle size={18} className="mr-2 shrink-0 opacity-0" /> {/* Spacer */}
                    <span>Correct answer: <span className="font-semibold">{q.correctAnswer}</span></span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Result;
