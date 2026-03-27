import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ChevronLeft, ListChecks } from 'lucide-react';

const Subtopics = () => {
  const { topicId } = useParams();
  const decodedTopic = decodeURIComponent(topicId);
  const [subtopics, setSubtopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSubtopics = async () => {
      try {
        const res = await axios.get(`/subtopics/${topicId}`);
        setSubtopics(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchSubtopics();
  }, [topicId]);

  return (
    <div className="animate-fade-in pb-10">
      <div className="flex items-center mb-6">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 mr-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
          <ChevronLeft className="dark:text-white" />
        </button>
        <div>
          <h2 className="text-2xl font-bold dark:text-white">{decodedTopic}</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">{subtopics.length} Subtopics available</p>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-10">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700">
          <ul className="divide-y divide-gray-100 dark:divide-gray-700">
            {subtopics.map((subtopic, i) => (
              <li key={i}>
                <button
                  onClick={() => navigate(`/quiz/${topicId}/${encodeURIComponent(subtopic)}`)}
                  className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors active:bg-gray-100 dark:active:bg-gray-700"
                >
                  <div className="flex items-center">
                    <div className="h-2 w-2 rounded-full bg-indigo-500 mr-4"></div>
                    <span className="font-medium text-gray-800 dark:text-gray-200">{subtopic}</span>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400">
                    Start Test
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Subtopics;
