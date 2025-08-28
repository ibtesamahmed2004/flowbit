import React, { useState, useEffect, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const TodoApp = ({ onDeleteTask }) => {
  const [tasks, setTasks] = useLocalStorage('flowbit-tasks', []);
  const [newTask, setNewTask] = useState('');
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    
    const isDuplicate = tasks.some(task => task.text.toLowerCase() === newTask.toLowerCase());
    if (isDuplicate) return;

    const task = {
      id: Date.now(),
      text: newTask.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    };
    
    setTasks([...tasks, task]);
    setNewTask('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = useCallback((id) => {
    const taskToDelete = tasks.find(task => task.id === id);
    if (taskToDelete) {
      onDeleteTask(taskToDelete);
      setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
    }
  }, [tasks, onDeleteTask, setTasks]);

  const editTask = (id, newText) => {
    if (!newText.trim()) return;
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, text: newText.trim() } : task
    ));
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.text.toLowerCase().includes(searchTerm.toLowerCase());
    if (filter === 'active') return !task.completed && matchesSearch;
    if (filter === 'completed') return task.completed && matchesSearch;
    return matchesSearch;
  });

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Delete' && e.target.classList.contains('task-item')) {
        const taskId = parseInt(e.target.dataset.taskId);
        deleteTask(taskId);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [deleteTask]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Your Tasks
        </h1>
        <p className="text-gray-600 dark:text-gray-400">Stay organized and productive</p>
      </div>

      {/* Add Task Form */}
      <form onSubmit={addTask} className="mb-8">
        <div className="flex gap-3">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Add a new task..."
            className="flex-1 px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-black dark:text-white transition-all duration-200"
          />
          <button type="submit" className="btn-primary">
            Add Task
          </button>
        </div>
      </form>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search tasks..."
          className="flex-1 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-black dark:text-white"
        />
        <div className="flex gap-2">
          {['all', 'active', 'completed'].map(filterType => (
            <button
              key={filterType}
              onClick={() => setFilter(filterType)}
              className={`px-4 py-2 rounded-lg font-medium capitalize transition-all duration-200 ${
                filter === filterType 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              {filterType}
            </button>
          ))}
        </div>
      </div>

      {/* Tasks List */}
      <div className="space-y-3">
        {filteredTasks.length === 0 ? (
          <div className="text-center py-12 text-gray-500 dark:text-gray-400">
            {tasks.length === 0 ? 'No tasks yet. Add one above!' : 'No tasks match your filter.'}
          </div>
        ) : (
          filteredTasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onEdit={editTask}
            />
          ))
        )}
      </div>

      {/* Stats */}
      {tasks.length > 0 && (
        <div className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400">
          {tasks.filter(t => t.completed).length} of {tasks.length} tasks completed
        </div>
      )}
    </div>
  );
};

const TaskItem = ({ task, onToggle, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const handleEdit = (e) => {
    e.preventDefault();
    onEdit(task.id, editText);
    setIsEditing(false);
  };

  return (
    <div className={`task-item ${task.completed ? 'task-completed' : ''} animate-fade-in`} data-task-id={task.id}>
      <div className="flex items-center gap-3">
        <button
          onClick={() => onToggle(task.id)}
          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
            task.completed 
              ? 'bg-green-500 border-green-500' 
              : 'border-gray-300 hover:border-green-400'
          }`}
        >
          {task.completed && (
            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          )}
        </button>

        {isEditing ? (
          <form onSubmit={handleEdit} className="flex-1 flex gap-2">
            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              className="flex-1 px-2 py-1 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-black dark:text-white"
              autoFocus
            />
            <button type="submit" className="text-green-600 hover:text-green-700">
              ✓
            </button>
            <button type="button" onClick={() => setIsEditing(false)} className="text-gray-500 hover:text-gray-600">
              ✕
            </button>
          </form>
        ) : (
          <>
            <span className={`flex-1 ${task.completed ? 'line-through text-gray-500' : 'text-gray-900 dark:text-white'}`}>
              {task.text}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => setIsEditing(true)}
                className="text-blue-500 hover:text-blue-600 transition-colors duration-200"
              >
                ✏️
              </button>
              <button
                onClick={() => onDelete(task.id)}
                className="text-red-500 hover:text-red-600 transition-colors duration-200"
              >
                🗑️
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default TodoApp;