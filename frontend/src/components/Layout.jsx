import React, { useContext } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Sun, Moon, LogOut, Home, History } from 'lucide-react';

const Layout = () => {
  const { darkMode, toggleDarkMode, logout, user } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="fixed top-0 w-full z-10 bg-white dark:bg-gray-800 shadow-sm transition-colors duration-200">
        <div className="max-w-md mx-auto px-4 h-14 flex items-center justify-between">
          <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent cursor-pointer" onClick={() => navigate('/')}>
            AptitudePro
          </h1>
          <div className="flex items-center space-x-3">
            <button onClick={toggleDarkMode} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition" aria-label="Toggle dark mode">
              {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-gray-600" />}
            </button>
            {user && (
              <button onClick={handleLogout} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition" aria-label="Logout">
                <LogOut size={20} className="text-gray-600 dark:text-gray-300" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-md mx-auto mt-14 mb-16 px-4 py-6 overflow-y-auto">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      {user && location.pathname !== '/login' && location.pathname !== '/signup' && (
        <nav className="fixed bottom-0 w-full z-10 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 pb-safe transition-colors duration-200">
          <div className="max-w-md mx-auto flex justify-around items-center h-16">
            <button 
              onClick={() => navigate('/')} 
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${location.pathname === '/' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400'}`}
            >
              <Home size={24} />
              <span className="text-xs font-medium">Topics</span>
            </button>
            <button 
              onClick={() => navigate('/history')} 
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${location.pathname === '/history' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400'}`}
            >
              <History size={24} />
              <span className="text-xs font-medium">History</span>
            </button>
          </div>
        </nav>
      )}
    </div>
  );
};

export default Layout;
