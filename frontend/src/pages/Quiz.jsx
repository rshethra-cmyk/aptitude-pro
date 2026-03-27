import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Clock, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';

const Quiz = () => {
  const { topicId, subtopicId } = useParams();
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(10 * 60); // 10 minutes
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const timerRef = useRef(null);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await axios.get(`/questions?topic=${topicId}&subtopic=${subtopicId}`);
        // Randomize questions slightly
        const shuffled = res.data.sort(() => 0.5 - Math.random());
        setQuestions(shuffled);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchQuestions();
  }, [topicId, subtopicId]);

  useEffect(() => {
    if (!loading && questions.length > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            handleSubmitQuiz(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [loading, questions]);

  const handleSelect = (option) => {
    setSelectedAnswers({ ...selectedAnswers, [currentIdx]: option });
  };

  const handleSubmitQuiz = async (autoSubmit = false) => {
    if (!autoSubmit && !window.confirm('Are you sure you want to submit the quiz?')) return;
    clearInterval(timerRef.current);
    
    // Calculate score
    let score = 0;
    questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctAnswer) score++;
    });

    try {
      await axios.post('/submit', {
        topic: decodeURIComponent(topicId),
        subtopic: decodeURIComponent(subtopicId),
        score,
        totalQuestions: questions.length
      });
      // Pass state to result page
      navigate('/result', { state: { score, total: questions.length, questions, selectedAnswers } });
    } catch (err) {
      console.error(err);
      alert('Error saving result!');
    }
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div></div>;
  if (questions.length === 0) return <div className="text-center py-20 dark:text-white">No questions found!</div>;

  const currentQ = questions[currentIdx];

  return (
    <div className="flex flex-col h-full animate-fade-in pb-20">
      {/* Quiz Header */}
      <div className="flex justify-between items-center bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 mb-6 sticky top-16 z-10 transition-colors">
        <div>
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider block">Question</span>
          <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">{currentIdx + 1} <span className="text-gray-400 text-sm">/ {questions.length}</span></span>
        </div>
        <div className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-mono font-bold ${timeLeft < 60 ? 'bg-red-50 text-red-600 dark:bg-red-900/30' : 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400'}`}>
          <Clock size={18} />
          <span>{formatTime(timeLeft)}</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mb-8">
        <div className="bg-indigo-600 h-1.5 rounded-full transition-all duration-300" style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}></div>
      </div>

      {/* Question */}
      <div className="flex-1">
        <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-6 leading-relaxed">
          {currentQ.questionText}
        </h3>
        
        <div className="space-y-3">
          {currentQ.options.map((option, i) => {
            const isSelected = selectedAnswers[currentIdx] === option;
            return (
              <button
                key={i}
                onClick={() => handleSelect(option)}
                className={`w-full text-left p-4 rounded-2xl border-2 transition-all active:scale-[0.99] ${
                  isSelected 
                    ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 dark:border-indigo-500 shadow-sm text-indigo-900 dark:text-indigo-100' 
                    : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:border-indigo-300 dark:hover:border-indigo-600/50'
                }`}
              >
                <div className="flex justify-between items-center">
                  <span>{option}</span>
                  {isSelected && <CheckCircle2 size={20} className="text-indigo-600 dark:text-indigo-400" />}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="fixed bottom-0 left-0 w-full bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-4 pb-safe flex justify-between z-20">
        <div className="max-w-md mx-auto w-full flex justify-between">
          <button
            onClick={() => setCurrentIdx(Math.max(0, currentIdx - 1))}
            disabled={currentIdx === 0}
            className="flex items-center px-4 py-2.5 rounded-xl font-medium text-gray-700 dark:text-gray-300 disabled:opacity-30 active:bg-gray-100 dark:active:bg-gray-700 transition"
          >
            <ChevronLeft size={20} className="mr-1" /> Prev
          </button>
          
          {currentIdx === questions.length - 1 ? (
            <button
              onClick={() => handleSubmitQuiz(false)}
              className="flex items-center px-6 py-2.5 rounded-xl font-bold bg-indigo-600 text-white shadow-md active:bg-indigo-700 transition"
            >
              Submit Quiz
            </button>
          ) : (
            <button
              onClick={() => setCurrentIdx(Math.min(questions.length - 1, currentIdx + 1))}
              className="flex items-center px-6 py-2.5 rounded-xl font-medium bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 active:bg-indigo-100 dark:active:bg-indigo-800/50 transition"
            >
              Next <ChevronRight size={20} className="ml-1" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Quiz;
