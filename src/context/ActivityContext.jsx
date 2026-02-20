import React, { createContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import toast from 'react-hot-toast';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useAuth } from '../hooks/useAuth';

// Create context
export const ActivityContext = createContext();

export const ActivityProvider = ({ children }) => {
  const { user } = useAuth();
  const [activities, setActivities] = useLocalStorage('fitmate-activities', []);
  const [loading, setLoading] = useState(true);

  // Filter activities by current user
  const userActivities = user 
    ? activities.filter(activity => activity.userId === user.id)
    : [];

  // Load activities
  useEffect(() => {
    // Simulate API call
    const loadActivities = () => {
      setLoading(false);
    };
    
    loadActivities();
  }, []);

  // Get all activities for current user
  const getActivities = () => {
    return userActivities;
  };

  // Get a single activity by ID
  const getActivity = (id) => {
    return userActivities.find(activity => activity.id === id) || null;
  };

  // Add a new activity
  const addActivity = (activityData) => {
    try {
      if (!user) {
        throw new Error('You must be logged in to add an activity');
      }

      const newActivity = {
        id: uuidv4(),
        userId: user.id,
        createdAt: new Date().toISOString(),
        ...activityData
      };

      setActivities([...activities, newActivity]);
      toast.success('Activity added successfully!');
      return { success: true, activity: newActivity };
    } catch (error) {
      toast.error(error.message || 'Failed to add activity');
      return { success: false, error: error.message };
    }
  };

  // Update an existing activity
  const updateActivity = (id, updates) => {
    try {
      if (!user) {
        throw new Error('You must be logged in to update an activity');
      }

      const activityIndex = activities.findIndex(a => a.id === id);
      
      if (activityIndex === -1) {
        throw new Error('Activity not found');
      }

      const activity = activities[activityIndex];
      
      if (activity.userId !== user.id) {
        throw new Error('You can only update your own activities');
      }

      const updatedActivity = {
        ...activity,
        ...updates,
        updatedAt: new Date().toISOString()
      };

      const updatedActivities = [...activities];
      updatedActivities[activityIndex] = updatedActivity;
      
      setActivities(updatedActivities);
      toast.success('Activity updated successfully!');
      return { success: true, activity: updatedActivity };
    } catch (error) {
      toast.error(error.message || 'Failed to update activity');
      return { success: false, error: error.message };
    }
  };

  // Delete an activity
  const deleteActivity = (id) => {
    try {
      if (!user) {
        throw new Error('You must be logged in to delete an activity');
      }

      const activity = activities.find(a => a.id === id);
      
      if (!activity) {
        throw new Error('Activity not found');
      }
      
      if (activity.userId !== user.id) {
        throw new Error('You can only delete your own activities');
      }

      const updatedActivities = activities.filter(a => a.id !== id);
      setActivities(updatedActivities);
      toast.success('Activity deleted successfully!');
      return { success: true };
    } catch (error) {
      toast.error(error.message || 'Failed to delete activity');
      return { success: false, error: error.message };
    }
  };

  // Get activities by date range
  const getActivitiesByDateRange = (startDate, endDate) => {
    return userActivities.filter(activity => {
      const activityDate = new Date(activity.date);
      return activityDate >= startDate && activityDate <= endDate;
    });
  };

  // Get activities by type
  const getActivitiesByType = (type) => {
    return userActivities.filter(activity => activity.type === type);
  };

  // Get recent activities
  const getRecentActivities = (limit = 5) => {
    return [...userActivities]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, limit);
  };

  return (
    <ActivityContext.Provider
      value={{
        activities: userActivities,
        loading,
        getActivities,
        getActivity,
        addActivity,
        updateActivity,
        deleteActivity,
        getActivitiesByDateRange,
        getActivitiesByType,
        getRecentActivities
      }}
    >
      {children}
    </ActivityContext.Provider>
  );
};