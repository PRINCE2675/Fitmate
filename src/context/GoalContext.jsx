import React, { createContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import toast from 'react-hot-toast';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useAuth } from '../hooks/useAuth';

// Create context
export const GoalContext = createContext();

export const GoalProvider = ({ children }) => {
  const { user } = useAuth();
  const [goals, setGoals] = useLocalStorage('fitmate-goals', []);
  const [loading, setLoading] = useState(true);

  // Filter goals by current user
  const userGoals = user 
    ? goals.filter(goal => goal.userId === user.id)
    : [];

  // Load goals
  useEffect(() => {
    // Simulate API call
    const loadGoals = () => {
      setLoading(false);
    };
    
    loadGoals();
  }, []);

  // Get all goals for current user
  const getGoals = () => {
    return userGoals;
  };

  // Get a single goal by ID
  const getGoal = (id) => {
    return userGoals.find(goal => goal.id === id) || null;
  };

  // Add a new goal
  const addGoal = (goalData) => {
    try {
      if (!user) {
        throw new Error('You must be logged in to add a goal');
      }

      const newGoal = {
        id: uuidv4(),
        userId: user.id,
        createdAt: new Date().toISOString(),
        progress: 0,
        status: 'active',
        ...goalData
      };

      setGoals([...goals, newGoal]);
      toast.success('Goal added successfully!');
      return { success: true, goal: newGoal };
    } catch (error) {
      toast.error(error.message || 'Failed to add goal');
      return { success: false, error: error.message };
    }
  };

  // Update an existing goal
  const updateGoal = (id, updates) => {
    try {
      if (!user) {
        throw new Error('You must be logged in to update a goal');
      }

      const goalIndex = goals.findIndex(g => g.id === id);
      
      if (goalIndex === -1) {
        throw new Error('Goal not found');
      }

      const goal = goals[goalIndex];
      
      if (goal.userId !== user.id) {
        throw new Error('You can only update your own goals');
      }

      const updatedGoal = {
        ...goal,
        ...updates,
        updatedAt: new Date().toISOString()
      };

      // If progress is 100%, automatically set status to completed
      if (updatedGoal.progress === 100 && updatedGoal.status !== 'completed') {
        updatedGoal.status = 'completed';
        updatedGoal.completedAt = new Date().toISOString();
      }

      const updatedGoals = [...goals];
      updatedGoals[goalIndex] = updatedGoal;
      
      setGoals(updatedGoals);
      toast.success('Goal updated successfully!');
      return { success: true, goal: updatedGoal };
    } catch (error) {
      toast.error(error.message || 'Failed to update goal');
      return { success: false, error: error.message };
    }
  };

  // Delete a goal
  const deleteGoal = (id) => {
    try {
      if (!user) {
        throw new Error('You must be logged in to delete a goal');
      }

      const goal = goals.find(g => g.id === id);
      
      if (!goal) {
        throw new Error('Goal not found');
      }
      
      if (goal.userId !== user.id) {
        throw new Error('You can only delete your own goals');
      }

      const updatedGoals = goals.filter(g => g.id !== id);
      setGoals(updatedGoals);
      toast.success('Goal deleted successfully!');
      return { success: true };
    } catch (error) {
      toast.error(error.message || 'Failed to delete goal');
      return { success: false, error: error.message };
    }
  };

  // Get active goals
  const getActiveGoals = () => {
    return userGoals.filter(goal => goal.status === 'active');
  };

  // Get completed goals
  const getCompletedGoals = () => {
    return userGoals.filter(goal => goal.status === 'completed');
  };

  // Get goals by category
  const getGoalsByCategory = (category) => {
    return userGoals.filter(goal => goal.category === category);
  };

  // Update goal progress
  const updateGoalProgress = (id, progress) => {
    try {
      if (!user) {
        throw new Error('You must be logged in to update goal progress');
      }

      const goalIndex = goals.findIndex(g => g.id === id);
      
      if (goalIndex === -1) {
        throw new Error('Goal not found');
      }

      const goal = goals[goalIndex];
      
      if (goal.userId !== user.id) {
        throw new Error('You can only update your own goals');
      }

      // Ensure progress is between 0 and 100
      const validProgress = Math.min(Math.max(progress, 0), 100);

      const updatedGoal = {
        ...goal,
        progress: validProgress,
        updatedAt: new Date().toISOString()
      };

      // If progress is 100%, automatically set status to completed
      if (validProgress === 100 && updatedGoal.status !== 'completed') {
        updatedGoal.status = 'completed';
        updatedGoal.completedAt = new Date().toISOString();
      }

      const updatedGoals = [...goals];
      updatedGoals[goalIndex] = updatedGoal;
      
      setGoals(updatedGoals);
      toast.success('Goal progress updated!');
      return { success: true, goal: updatedGoal };
    } catch (error) {
      toast.error(error.message || 'Failed to update goal progress');
      return { success: false, error: error.message };
    }
  };

  return (
    <GoalContext.Provider
      value={{
        goals: userGoals,
        loading,
        getGoals,
        getGoal,
        addGoal,
        updateGoal,
        deleteGoal,
        getActiveGoals,
        getCompletedGoals,
        getGoalsByCategory,
        updateGoalProgress
      }}
    >
      {children}
    </GoalContext.Provider>
  );
};