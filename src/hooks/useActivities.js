import { useContext } from 'react';
import { ActivityContext } from '../context/ActivityContext';

/**
 * Custom hook for accessing the activity context
 * @returns {Object} Activity context values and functions
 */
export const useActivities = () => {
  const context = useContext(ActivityContext);
  
  if (context === undefined) {
    throw new Error('useActivities must be used within an ActivityProvider');
  }
  
  return context;
};