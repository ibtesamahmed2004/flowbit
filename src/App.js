import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import TodoApp from './components/TodoApp';
import HomePage from './components/HomePage';
import AboutPage from './components/AboutPage';
import RecentlyDeleted from './components/RecentlyDeleted';
import NotificationContainer from './components/NotificationContainer';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useRecentlyDeleted } from './hooks/useRecentlyDeleted';
import { useDeviceDetection } from './hooks/useDeviceDetection';
import { setupTaskCleanup } from './utils/taskCleanup';
import { useNotifications } from './utils/notifications';

function App() {
  const [darkMode, setDarkMode] = useLocalStorage('flowbit-dark-mode', false);
  const [currentPage, setCurrentPage] = useState('home');
  const [, setTasks] = useLocalStorage('flowbit-tasks', []);
  const { success, error } = useNotifications();
  const deviceInfo = useDeviceDetection();
  const { 
    deletedTasks, 
    stats,
    isLoading,
    moveToDeleted,
    restoreTask, 
    permanentlyDelete, 
    emptyTrash,
    clearExpiredTasks,
    getTaskExpiryInfo 
  } = useRecentlyDeleted();

  useEffect(() => {
    // Dark mode setup
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.setAttribute('data-theme', 'light');
    }
    
    // Device-specific optimizations
    if (deviceInfo.isMobile) {
      document.documentElement.classList.add('mobile-device');
    }
    
    if (deviceInfo.isTouchDevice) {
      document.documentElement.classList.add('touch-device');
    }
    
    if (deviceInfo.prefersReducedMotion) {
      document.documentElement.classList.add('reduced-motion');
    }
    
    // Viewport height fix for mobile browsers
    const setVH = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty('--vh', `${vh}px`);
    };
    
    setVH();
    window.addEventListener('resize', setVH);
    window.addEventListener('orientationchange', () => setTimeout(setVH, 100));
    
    return () => {
      window.removeEventListener('resize', setVH);
      window.removeEventListener('orientationchange', setVH);
    };
  }, [darkMode, deviceInfo]);

  useEffect(() => {
    // Setup automatic cleanup of expired deleted tasks
    setupTaskCleanup(clearExpiredTasks);
  }, [clearExpiredTasks]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const handleDeleteTask = useCallback((task) => {
    const moveSuccess = moveToDeleted(task);
    if (moveSuccess) {
      success(`"${task.text}" moved to Recently Deleted`);
    } else {
      error('Failed to delete task');
    }
  }, [moveToDeleted, success, error]);

  const handleRestoreTask = useCallback((taskId) => {
    const restoredTask = restoreTask(taskId);
    if (restoredTask) {
      setTasks(prevTasks => {
        // Prevent duplicates
        const filtered = prevTasks.filter(t => t.id !== restoredTask.id);
        return [...filtered, restoredTask];
      });
      success(`"${restoredTask.text}" restored successfully`);
    } else {
      error('Failed to restore task');
    }
  }, [restoreTask, setTasks, success, error]);

  return (
    <div className={`min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300 ${deviceInfo.prefersReducedMotion ? '' : 'scroll-smooth'}`} style={{ minHeight: 'calc(var(--vh, 1vh) * 100)' }}>
      {/* Background Patterns - Optimized for performance */}
      <div className={`absolute inset-0 -z-10 h-full w-full bg-white dark:bg-gray-900 ${deviceInfo.isDesktop ? 'bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#374151_1px,transparent_1px),linear-gradient(to_bottom,#374151_1px,transparent_1px)] bg-[size:6rem_4rem]' : ''}`}>
        {deviceInfo.isDesktop && (
          <div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_800px_at_100%_200px,#d5c5ff,transparent)] dark:bg-[radial-gradient(circle_800px_at_100%_200px,#1e293b,transparent)]"></div>
        )}
      </div>
      
      <Navbar 
        darkMode={darkMode} 
        toggleDarkMode={toggleDarkMode} 
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        deletedTasksCount={deletedTasks.length}
      />
      
      <main className="relative">
        {currentPage === 'home' && <HomePage setCurrentPage={setCurrentPage} />}
        {currentPage === 'about' && <AboutPage setCurrentPage={setCurrentPage} />}
        {currentPage === 'app' && <TodoApp onDeleteTask={handleDeleteTask} />}
        {currentPage === 'deleted' && (
          <RecentlyDeleted 
            deletedTasks={deletedTasks}
            stats={stats}
            isLoading={isLoading}
            onRestore={handleRestoreTask}
            onPermanentDelete={permanentlyDelete}
            onEmptyTrash={emptyTrash}
            getTaskExpiryInfo={getTaskExpiryInfo}
            deviceInfo={deviceInfo}
          />
        )}
      </main>
      
      <NotificationContainer />
    </div>
  );
}

export default App;