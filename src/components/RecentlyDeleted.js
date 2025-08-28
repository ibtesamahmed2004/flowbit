import React, { useState, useMemo, useCallback } from 'react';
import { useDeviceDetection } from '../hooks/useDeviceDetection';

const RecentlyDeleted = ({ 
  deletedTasks, 
  onRestore, 
  onPermanentDelete, 
  onEmptyTrash, 
  getTaskExpiryInfo,
  stats,
  isLoading 
}) => {
  const [showConfirm, setShowConfirm] = useState(null);
  const [sortBy, setSortBy] = useState('deletedAt');
  const [filterBy, setFilterBy] = useState('all');
  const deviceInfo = useDeviceDetection();

  // Memoized sorted and filtered tasks for performance
  const processedTasks = useMemo(() => {
    let filtered = [...deletedTasks];

    // Apply filters
    if (filterBy === 'expiring') {
      filtered = filtered.filter(task => {
        const info = getTaskExpiryInfo(task);
        return info?.isExpiringSoon;
      });
    } else if (filterBy === 'completed') {
      filtered = filtered.filter(task => task.completed);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'text':
          return a.text.localeCompare(b.text);
        case 'expiry':
          const aInfo = getTaskExpiryInfo(a);
          const bInfo = getTaskExpiryInfo(b);
          return (aInfo?.daysRemaining || 0) - (bInfo?.daysRemaining || 0);
        case 'deletedAt':
        default:
          return new Date(b.deletedAt) - new Date(a.deletedAt);
      }
    });

    return filtered;
  }, [deletedTasks, filterBy, sortBy, getTaskExpiryInfo]);

  const formatDeletedDate = useCallback((dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return date.toLocaleDateString();
  }, []);

  const handlePermanentDelete = useCallback((taskId) => {
    const success = onPermanentDelete(taskId);
    if (success) {
      setShowConfirm(null);
    }
  }, [onPermanentDelete]);

  const handleEmptyTrash = useCallback(() => {
    const count = onEmptyTrash();
    if (count > 0) {
      setShowConfirm(null);
    }
  }, [onEmptyTrash]);

  const handleRestore = useCallback((taskId) => {
    onRestore(taskId);
  }, [onRestore]);

  if (isLoading) {
    return (
      <div className="container-responsive safe-area min-h-screen-safe">
        <div className="flex items-center justify-center min-h-[50vh]">
          <div className="text-center">
            <div className={`animate-spin rounded-full h-8 w-8 sm:h-12 sm:w-12 border-2 sm:border-b-2 border-blue-500 mx-auto mb-4 ${deviceInfo.prefersReducedMotion ? 'animate-pulse' : ''}`}></div>
            <p className="text-responsive text-gray-600 dark:text-gray-400">Loading deleted tasks...</p>
          </div>
        </div>
      </div>
    );
  }

  if (deletedTasks.length === 0) {
    return (
      <div className="container-responsive safe-area min-h-screen-safe">
        <div className="flex items-center justify-center min-h-[50vh]">
          <div className="text-center px-4">
            <div className="text-4xl sm:text-6xl mb-4">🗑️</div>
            <h2 className="heading-responsive font-semibold text-gray-900 dark:text-white mb-2">
              Recently Deleted is Empty
            </h2>
            <p className="text-responsive text-gray-600 dark:text-gray-400 max-w-md mx-auto">
              Deleted tasks will appear here and be automatically removed after 30 days.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-responsive safe-area min-h-screen-safe">
      {/* Header with Stats */}
      <div className="flex-responsive justify-between items-start mb-6 sm:mb-8">
        <div className="flex-1 min-w-0">
          <h1 className="heading-responsive font-bold text-gray-900 dark:text-white mb-2 truncate">
            Recently Deleted
          </h1>
          <div className="flex flex-wrap gap-2 sm:gap-4 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
            <span>{stats.total} total</span>
            {stats.expiringSoon > 0 && (
              <span className="text-orange-600 dark:text-orange-400 font-medium">
                {stats.expiringSoon} expiring
              </span>
            )}
            <span className="hidden sm:inline">Auto-deleted after 30 days</span>
          </div>
        </div>
        
        {deletedTasks.length > 0 && (
          <button
            onClick={() => setShowConfirm('empty')}
            className={`bg-red-500 text-white font-medium px-4 sm:px-6 py-2 sm:py-3 rounded-lg transition-colors duration-200 shadow-lg focus-visible-only tap-highlight-none touch-manipulation ${
              deviceInfo.hasHover ? 'hover:bg-red-600 hover:shadow-xl transform hover:scale-105' : 'active:bg-red-600'
            } ${deviceInfo.isMobile ? 'text-sm' : ''}`}
            disabled={isLoading}
          >
            <span className="hidden sm:inline">Empty Trash ({deletedTasks.length})</span>
            <span className="sm:hidden">Empty ({deletedTasks.length})</span>
          </button>
        )}
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-3 sm:gap-4 mb-6 p-3 sm:p-4 bg-white/50 dark:bg-gray-800/50 rounded-xl backdrop-blur-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <label className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 whitespace-nowrap">
              Sort by:
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="flex-1 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm focus-visible-only touch-manipulation"
            >
              <option value="deletedAt">Date Deleted</option>
              <option value="text">Task Name</option>
              <option value="expiry">Days Remaining</option>
            </select>
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <label className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 whitespace-nowrap">
              Filter:
            </label>
            <select
              value={filterBy}
              onChange={(e) => setFilterBy(e.target.value)}
              className="flex-1 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm focus-visible-only touch-manipulation"
            >
              <option value="all">All Tasks</option>
              <option value="expiring">Expiring Soon</option>
              <option value="completed">Was Completed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tasks List */}
      <div className="space-y-2 sm:space-y-3">
        {processedTasks.length === 0 ? (
          <div className="text-center py-8 text-responsive text-gray-500 dark:text-gray-400">
            No tasks match the current filter.
          </div>
        ) : (
          processedTasks.map(task => {
            const expiryInfo = getTaskExpiryInfo(task);
            
            return (
              <div 
                key={task.id} 
                className={`group bg-gradient-to-r from-red-50/80 to-orange-50/80 dark:from-red-900/20 dark:to-orange-900/20 border rounded-xl p-3 sm:p-4 transition-all duration-200 touch-manipulation ${deviceInfo.supportsBackdropFilter ? 'backdrop-blur-sm' : 'bg-red-50/95 dark:bg-red-900/30'} ${
                  deviceInfo.hasHover ? 'hover:shadow-lg hover:scale-[1.01]' : 'active:scale-[0.99]'
                } ${
                  expiryInfo?.isExpiringSoon 
                    ? 'border-orange-300 dark:border-orange-700 shadow-orange-100 dark:shadow-orange-900/20' 
                    : 'border-red-200/50 dark:border-red-800/50'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                      <div className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                        expiryInfo?.isExpiringSoon 
                          ? 'bg-orange-200 dark:bg-orange-800' 
                          : 'bg-red-200 dark:bg-red-800'
                      }`}>
                        <svg className={`w-3 h-3 sm:w-4 sm:h-4 ${
                          expiryInfo?.isExpiringSoon 
                            ? 'text-orange-600 dark:text-orange-400' 
                            : 'text-red-600 dark:text-red-400'
                        }`} fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <span className="text-gray-900 dark:text-white font-medium block truncate text-sm sm:text-base">
                          {task.text}
                        </span>
                        <div className="flex flex-wrap items-center gap-1 sm:gap-2 mt-1">
                          {task.completed && (
                            <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-0.5 rounded-full">
                              Completed
                            </span>
                          )}
                          {expiryInfo?.isExpiringSoon && (
                            <span className={`text-xs bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 px-2 py-0.5 rounded-full ${
                              deviceInfo.prefersReducedMotion ? '' : 'animate-pulse'
                            }`}>
                              Expiring
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                      <span className="truncate">Deleted {formatDeletedDate(task.deletedAt)}</span>
                      <span className={`font-medium whitespace-nowrap ${
                        expiryInfo?.isExpiringSoon 
                          ? 'text-orange-600 dark:text-orange-400' 
                          : expiryInfo?.daysRemaining <= 1 
                            ? 'text-red-600 dark:text-red-400' 
                            : ''
                      }`}>
                        {expiryInfo?.daysRemaining > 0 
                          ? `${expiryInfo.daysRemaining}d left` 
                          : 'Expires today'
                        }
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 flex-shrink-0">
                    <button
                      onClick={() => handleRestore(task.id)}
                      className={`bg-blue-500 text-white text-xs sm:text-sm font-medium px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg transition-colors duration-200 shadow-md focus-visible-only tap-highlight-none touch-manipulation ${
                        deviceInfo.hasHover ? 'hover:bg-blue-600 hover:shadow-lg transform hover:scale-105' : 'active:bg-blue-600'
                      }`}
                      title="Restore task"
                    >
                      <span className="hidden sm:inline">Restore</span>
                      <span className="sm:hidden">↩️</span>
                    </button>
                    <button
                      onClick={() => setShowConfirm(task.id)}
                      className={`bg-red-500 text-white text-xs sm:text-sm font-medium px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg transition-colors duration-200 shadow-md focus-visible-only tap-highlight-none touch-manipulation ${
                        deviceInfo.hasHover ? 'hover:bg-red-600 hover:shadow-lg transform hover:scale-105' : 'active:bg-red-600'
                      }`}
                      title="Delete permanently"
                    >
                      <span className="hidden sm:inline">Delete</span>
                      <span className="sm:hidden">🗑️</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className={`fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 safe-area ${deviceInfo.supportsBackdropFilter ? 'backdrop-blur-sm' : ''} ${deviceInfo.prefersReducedMotion ? '' : 'animate-fade-in'}`}>
          <div className={`bg-white dark:bg-gray-800 rounded-2xl p-4 sm:p-6 max-w-sm sm:max-w-md w-full shadow-2xl ${deviceInfo.prefersReducedMotion ? '' : 'transform animate-bounce-in'}`}>
            <div className="text-center">
              <div className="text-3xl sm:text-5xl mb-4">⚠️</div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {showConfirm === 'empty' ? 'Empty Trash?' : 'Delete Forever?'}
              </h3>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                {showConfirm === 'empty' 
                  ? `This will permanently delete all ${deletedTasks.length} tasks in the trash. This action cannot be undone.`
                  : 'This task will be permanently deleted and cannot be recovered.'
                }
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={() => setShowConfirm(null)}
                  className={`bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium px-4 sm:px-6 py-2 sm:py-3 rounded-lg transition-colors duration-200 focus-visible-only tap-highlight-none touch-manipulation ${
                    deviceInfo.hasHover ? 'hover:bg-gray-300 dark:hover:bg-gray-600 transform hover:scale-105' : 'active:bg-gray-300 dark:active:bg-gray-600'
                  }`}
                >
                  Cancel
                </button>
                <button
                  onClick={() => showConfirm === 'empty' ? handleEmptyTrash() : handlePermanentDelete(showConfirm)}
                  className={`bg-red-500 text-white font-medium px-4 sm:px-6 py-2 sm:py-3 rounded-lg transition-colors duration-200 shadow-lg focus-visible-only tap-highlight-none touch-manipulation ${
                    deviceInfo.hasHover ? 'hover:bg-red-600 hover:shadow-xl transform hover:scale-105' : 'active:bg-red-600'
                  }`}
                >
                  {showConfirm === 'empty' ? 'Empty Trash' : 'Delete Forever'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecentlyDeleted;