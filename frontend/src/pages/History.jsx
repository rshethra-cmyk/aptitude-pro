import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar, Award } from 'lucide-react';

const History = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axios.get('/history');
        setHistory(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  return (
    <div className="animate-fade-in pb-10">
      <h2 className="text-2xl font-bold dark:text-white mb-6">Performance History</h2>

      {loading ? (
        <div className="flex justify-center py-10">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
        </div>
      ) : history.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700">
          <Award size={48} className="mx-auto text-gray-300 dark:text-gray-600 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">No quizzes taken yet</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Your past scores will appear here</p>
        </div>
      ) : (
        <div className="space-y-4">
          {history.map((item, i) => {
            const date = new Date(item.date).toLocaleDateString('en-US', {
              month: 'short', day: 'numeric', year: 'numeric'
            });
            const percentage = Math.round((item.score / item.totalQuestions) * 100);
            
            return (
              <div key={i} className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex justify-between items-center transition-transform active:scale-[0.98]">
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">{item.subtopic}</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 flex items-center">
                    <Calendar size={12} className="mr-1" /> {date} • {item.topic}
                  </p>
                </div>
                <div className="text-right flex items-center">
                  <div className={`mr-4 text-sm font-semibold px-2 py-0.5 rounded ${
                    percentage >= 80 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                    percentage >= 50 ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                    'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                  }`}>
                    {percentage}%
                  </div>
                  <div className="text-xl font-bold dark:text-white">
                    {item.score}<span className="text-sm font-medium text-gray-400">/{item.totalQuestions}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default History;
