import { useContext } from 'react';
import { GoalContext } from '../context/GoalContext';

/**
 * Custom hook for accessing the goal context
 * @returns {Object} Goal context values and functions
 */
export const useGoals = () => {
  const context = useContext(GoalContext);
  
  if (context === undefined) {
    throw new Error('useGoals must be used within a GoalProvider');
  }
  
  return context;
};