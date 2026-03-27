import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { BookOpen, Calculator, Code, BrainCircuit, ChevronRight } from 'lucide-react';

const getIconForTopic = (topic) => {
  if (topic.includes('Quantitative')) return <Calculator size={32} className="text-blue-500" />;
  if (topic.includes('Verbal')) return <BookOpen size={32} className="text-green-500" />;
  if (topic.includes('Logical')) return <BrainCircuit size={32} className="text-purple-500" />;
  if (topic.includes('Programming')) return <Code size={32} className="text-orange-500" />;
  return <BookOpen size={32} className="text-indigo-500" />;
};

const Home = () => {
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTopics = async () => {
      try {
        const res = await axios.get('/topics');
        setTopics(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchTopics();
  }, []);

  return (
    <div className="animate-fade-in pb-10">
      <div className="mb-6">
        <h2 className="text-2xl font-bold dark:text-white">What would you like to practice today?</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Select a topic to start your preparation.</p>
      </div>

      {loading ? (
        <div className="flex justify-center py-10">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
        </div>
      ) : topics.length === 0 ? (
        <div className="text-center py-10 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
          <p className="text-gray-500 dark:text-gray-400 mb-4">No topics found. Please run the backend seed API.</p>
          <button onClick={() => axios.get('/seed').then(() => window.location.reload())} className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium">Seed Database</button>
        </div>
      ) : (
        <div className="grid gap-4">
          {topics.map((topic, i) => (
            <button
              key={i}
              onClick={() => navigate(`/topics/${encodeURIComponent(topic)}`)}
              className="flex items-center p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md hover:border-indigo-100 dark:hover:border-indigo-900 transition-all text-left w-full active:scale-[0.98]"
            >
              <div className="p-3 bg-indigo-50 dark:bg-gray-700 rounded-xl mr-4">
                {getIconForTopic(topic)}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 dark:text-white text-lg">{topic}</h3>
              </div>
              <ChevronRight className="text-gray-400" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
