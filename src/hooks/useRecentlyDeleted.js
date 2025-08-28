import { useState, useCallback, useEffect, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';

// Constants for better maintainability
const STORAGE_KEY = 'flowbit-deleted-tasks';
const EXPIRY_DAYS = 30;
const CLEANUP_INTERVAL = 24 * 60 * 60 * 1000; // 24 hours

export const useRecentlyDeleted = () => {
  const [deletedTasks, setDeletedTasks] = useLocalStorage(STORAGE_KEY, []);
  const [isLoading, setIsLoading] = useState(false);

  // Memoized expired tasks calculation for performance
  const expiredTaskIds = useMemo(() => {
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() - EXPIRY_DAYS);
    
    return deletedTasks
      .filter(task => new Date(task.deletedAt) <= expiryDate)
      .map(task => task.id);
  }, [deletedTasks]);

  // Move task to deleted with enhanced metadata
  const moveToDeleted = useCallback((task) => {
    if (!task || !task.id) {
      console.warn('Invalid task provided to moveToDeleted');
      return false;
    }

    try {
      const deletedTask = {
        ...task,
        deletedAt: new Date().toISOString(),
        originalId: task.id,
        expiresAt: new Date(Date.now() + (EXPIRY_DAYS * 24 * 60 * 60 * 1000)).toISOString()
      };
      
      setDeletedTasks(prev => {
        // Prevent duplicates
        const filtered = prev.filter(t => t.id !== task.id);
        return [...filtered, deletedTask];
      });
      
      return true;
    } catch (error) {
      console.error('Error moving task to deleted:', error);
      return false;
    }
  }, [setDeletedTasks]);

  // Restore task with validation
  const restoreTask = useCallback((taskId) => {
    if (!taskId) {
      console.warn('Invalid taskId provided to restoreTask');
      return null;
    }

    try {
      const taskToRestore = deletedTasks.find(task => task.id === taskId);
      if (!taskToRestore) {
        console.warn(`Task with id ${taskId} not found in deleted tasks`);
        return null;
      }

      setDeletedTasks(prev => prev.filter(task => task.id !== taskId));
      
      // Return clean task without deleted metadata
      const { deletedAt, originalId, expiresAt, ...restoredTask } = taskToRestore;
      return restoredTask;
    } catch (error) {
      console.error('Error restoring task:', error);
      return null;
    }
  }, [deletedTasks, setDeletedTasks]);

  // Permanently delete with confirmation
  const permanentlyDelete = useCallback((taskId) => {
    if (!taskId) {
      console.warn('Invalid taskId provided to permanentlyDelete');
      return false;
    }

    try {
      setDeletedTasks(prev => {
        const filtered = prev.filter(task => task.id !== taskId);
        return filtered;
      });
      return true;
    } catch (error) {
      console.error('Error permanently deleting task:', error);
      return false;
    }
  }, [setDeletedTasks]);

  // Optimized expired tasks cleanup
  const clearExpiredTasks = useCallback(() => {
    if (expiredTaskIds.length === 0) return 0;

    try {
      setIsLoading(true);
      setDeletedTasks(prev => {
        const filtered = prev.filter(task => !expiredTaskIds.includes(task.id));
        return filtered;
      });
      
      const cleanedCount = expiredTaskIds.length;
      console.log(`Cleaned up ${cleanedCount} expired tasks`);
      return cleanedCount;
    } catch (error) {
      console.error('Error clearing expired tasks:', error);
      return 0;
    } finally {
      setIsLoading(false);
    }
  }, [expiredTaskIds, setDeletedTasks]);

  // Empty trash with confirmation
  const emptyTrash = useCallback(() => {
    try {
      const count = deletedTasks.length;
      setDeletedTasks([]);
      console.log(`Emptied trash: ${count} tasks permanently deleted`);
      return count;
    } catch (error) {
      console.error('Error emptying trash:', error);
      return 0;
    }
  }, [deletedTasks.length, setDeletedTasks]);

  // Get task expiry info
  const getTaskExpiryInfo = useCallback((task) => {
    if (!task?.deletedAt) return null;

    const deletedDate = new Date(task.deletedAt);
    const expiryDate = new Date(deletedDate);
    expiryDate.setDate(expiryDate.getDate() + EXPIRY_DAYS);
    
    const now = new Date();
    const daysRemaining = Math.max(0, Math.ceil((expiryDate - now) / (1000 * 60 * 60 * 24)));
    const isExpiringSoon = daysRemaining <= 7;
    const isExpired = daysRemaining === 0;

    return {
      daysRemaining,
      isExpiringSoon,
      isExpired,
      expiryDate: expiryDate.toISOString(),
      deletedDate: deletedDate.toISOString()
    };
  }, []);

  // Auto-cleanup effect
  useEffect(() => {
    // Initial cleanup on mount
    clearExpiredTasks();

    // Set up periodic cleanup
    const intervalId = setInterval(() => {
      clearExpiredTasks();
    }, CLEANUP_INTERVAL);

    return () => clearInterval(intervalId);
  }, [clearExpiredTasks]);

  // Memoized statistics for performance
  const stats = useMemo(() => ({
    total: deletedTasks.length,
    expiringSoon: deletedTasks.filter(task => {
      const info = getTaskExpiryInfo(task);
      return info?.isExpiringSoon;
    }).length,
    expired: expiredTaskIds.length
  }), [deletedTasks, getTaskExpiryInfo, expiredTaskIds]);

  return {
    deletedTasks,
    stats,
    isLoading,
    moveToDeleted,
    restoreTask,
    permanentlyDelete,
    clearExpiredTasks,
    emptyTrash,
    getTaskExpiryInfo
  };
};