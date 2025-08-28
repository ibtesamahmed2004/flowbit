// Utility for automatic cleanup of expired deleted tasks
export const setupTaskCleanup = (clearExpiredTasks) => {
  // Run cleanup on app start
  clearExpiredTasks();
  
  // Set up daily cleanup at midnight
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);
  
  const msUntilMidnight = tomorrow.getTime() - now.getTime();
  
  // Initial timeout to midnight
  setTimeout(() => {
    clearExpiredTasks();
    
    // Then run every 24 hours
    setInterval(() => {
      clearExpiredTasks();
    }, 24 * 60 * 60 * 1000);
  }, msUntilMidnight);
};

// Manual cleanup trigger for user action
export const triggerManualCleanup = (clearExpiredTasks) => {
  clearExpiredTasks();
  return true;
};