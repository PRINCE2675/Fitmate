import { v4 as uuidv4 } from 'uuid';
import { ACTIVITY_TYPES, GOAL_CATEGORIES, GOAL_STATUS } from '../utils/constants';
import { addDays, subDays } from 'date-fns';

/**
 * Generate a demo user
 * @returns {Object} Demo user object
 */
export const generateDemoUser = () => {
  return {
    id: uuidv4(),
    name: 'Demo User',
    email: 'demo@fitmate.app',
    createdAt: new Date().toISOString(),
    profile: {
      weight: 70, // kg
      height: 175, // cm
      age: 30,
      gender: 'male',
      activityLevel: 'moderate'
    },
    settings: {
      weightUnit: 'kg',
      distanceUnit: 'km',
      heightUnit: 'cm',
      theme: 'light',
      notificationsEnabled: true,
      weekStartsOn: 1 // Monday
    }
  };
};

/**
 * Generate demo activities for a user
 * @param {string} userId - User ID
 * @param {number} count - Number of activities to generate
 * @returns {Array} Array of activity objects
 */
export const generateDemoActivities = (userId, count = 20) => {
  const activities = [];
  const today = new Date();
  
  // Activity types to use in demo data
  const activityTypeIds = [
    ACTIVITY_TYPES.RUNNING,
    ACTIVITY_TYPES.CYCLING,
    ACTIVITY_TYPES.SWIMMING,
    ACTIVITY_TYPES.WALKING,
    ACTIVITY_TYPES.YOGA,
    ACTIVITY_TYPES.WEIGHTLIFTING
  ];
  
  // Generate activities for the past 'count' days
  for (let i = 0; i < count; i++) {
    const date = subDays(today, i);
    
    // Randomly select activity type
    const activityType = activityTypeIds[Math.floor(Math.random() * activityTypeIds.length)];
    
    // Generate random values based on activity type
    let distance = null;
    let duration = null;
    let calories = null;
    
    switch (activityType) {
      case ACTIVITY_TYPES.RUNNING:
        distance = Math.round((Math.random() * 5 + 2) * 10) / 10; // 2-7 km
        duration = Math.round(distance * (Math.random() * 2 + 5) * 60) / 60; // 5-7 min/km pace
        calories = Math.round(duration * 10 + 100); // Rough estimate
        break;
        
      case ACTIVITY_TYPES.CYCLING:
        distance = Math.round((Math.random() * 15 + 5) * 10) / 10; // 5-20 km
        duration = Math.round(distance * (Math.random() * 1 + 2) * 60) / 60; // 2-3 min/km pace
        calories = Math.round(duration * 8 + 50); // Rough estimate
        break;
        
      case ACTIVITY_TYPES.SWIMMING:
        distance = Math.round((Math.random() * 1 + 0.5) * 10) / 10; // 0.5-1.5 km
        duration = Math.round(distance * (Math.random() * 5 + 20) * 60) / 60; // 20-25 min/km pace
        calories = Math.round(duration * 9 + 100); // Rough estimate
        break;
        
      case ACTIVITY_TYPES.WALKING:
        distance = Math.round((Math.random() * 3 + 1) * 10) / 10; // 1-4 km
        duration = Math.round(distance * (Math.random() * 3 + 12) * 60) / 60; // 12-15 min/km pace
        calories = Math.round(duration * 5 + 30); // Rough estimate
        break;
        
      case ACTIVITY_TYPES.YOGA:
        duration = Math.round(Math.random() * 30 + 30); // 30-60 minutes
        calories = Math.round(duration * 4 + 20); // Rough estimate
        break;
        
      case ACTIVITY_TYPES.WEIGHTLIFTING:
        duration = Math.round(Math.random() * 30 + 30); // 30-60 minutes
        calories = Math.round(duration * 6 + 40); // Rough estimate
        break;
        
      default:
        duration = Math.round(Math.random() * 30 + 30); // 30-60 minutes
        calories = Math.round(duration * 5 + 50); // Rough estimate
    }
    
    // Create activity object
    const activity = {
      id: uuidv4(),
      userId,
      type: activityType,
      date: date.toISOString(),
      duration: duration || Math.round(Math.random() * 30 + 30), // minutes
      distance: distance, // km
      calories: calories || Math.round(Math.random() * 200 + 100),
      notes: getRandomNote(activityType),
      createdAt: date.toISOString(),
      intensity: getRandomIntensity()
    };
    
    activities.push(activity);
  }
  
  return activities;
};

/**
 * Generate demo goals for a user
 * @param {string} userId - User ID
 * @returns {Array} Array of goal objects
 */
export const generateDemoGoals = (userId) => {
  const goals = [
    {
      id: uuidv4(),
      userId,
      title: 'Run 5K',
      description: 'Complete a 5K run without stopping',
      category: GOAL_CATEGORIES.DISTANCE,
      targetValue: 5, // km
      currentValue: 3.5,
      progress: 70, // percentage
      status: GOAL_STATUS.ACTIVE,
      startDate: subDays(new Date(), 14).toISOString(),
      endDate: addDays(new Date(), 14).toISOString(),
      activityType: ACTIVITY_TYPES.RUNNING,
      createdAt: subDays(new Date(), 14).toISOString()
    },
    {
      id: uuidv4(),
      userId,
      title: 'Weekly Yoga',
      description: 'Practice yoga at least 3 times per week',
      category: GOAL_CATEGORIES.FREQUENCY,
      targetValue: 3, // times per week
      currentValue: 2,
      progress: 67, // percentage
      status: GOAL_STATUS.ACTIVE,
      startDate: subDays(new Date(), 10).toISOString(),
      endDate: addDays(new Date(), 20).toISOString(),
      activityType: ACTIVITY_TYPES.YOGA,
      createdAt: subDays(new Date(), 10).toISOString()
    },
    {
      id: uuidv4(),
      userId,
      title: 'Cycle 100K',
      description: 'Cycle a total of 100 kilometers this month',
      category: GOAL_CATEGORIES.DISTANCE,
      targetValue: 100, // km
      currentValue: 100,
      progress: 100, // percentage
      status: GOAL_STATUS.COMPLETED,
      startDate: subDays(new Date(), 30).toISOString(),
      endDate: subDays(new Date(), 2).toISOString(),
      completedAt: subDays(new Date(), 2).toISOString(),
      activityType: ACTIVITY_TYPES.CYCLING,
      createdAt: subDays(new Date(), 30).toISOString()
    },
    {
      id: uuidv4(),
      userId,
      title: 'Increase Bench Press',
      description: 'Increase bench press weight to 80kg',
      category: GOAL_CATEGORIES.STRENGTH,
      targetValue: 80, // kg
      currentValue: 65,
      progress: 81, // percentage
      status: GOAL_STATUS.ACTIVE,
      startDate: subDays(new Date(), 45).toISOString(),
      endDate: addDays(new Date(), 15).toISOString(),
      activityType: ACTIVITY_TYPES.WEIGHTLIFTING,
      createdAt: subDays(new Date(), 45).toISOString()
    },
    {
      id: uuidv4(),
      userId,
      title: 'Daily Steps',
      description: 'Walk at least 10,000 steps every day',
      category: GOAL_CATEGORIES.FREQUENCY,
      targetValue: 10000, // steps
      currentValue: 8500,
      progress: 85, // percentage
      status: GOAL_STATUS.ACTIVE,
      startDate: subDays(new Date(), 5).toISOString(),
      endDate: addDays(new Date(), 25).toISOString(),
      activityType: ACTIVITY_TYPES.WALKING,
      createdAt: subDays(new Date(), 5).toISOString()
    }
  ];
  
  return goals;
};

// Helper functions for generating random data

/**
 * Get a random intensity level
 * @returns {string} Random intensity level
 */
const getRandomIntensity = () => {
  const intensities = ['low', 'moderate', 'high', 'very_high'];
  return intensities[Math.floor(Math.random() * intensities.length)];
};

/**
 * Get a random note based on activity type
 * @param {string} activityType - Activity type
 * @returns {string} Random note
 */
const getRandomNote = (activityType) => {
  const notes = {
    [ACTIVITY_TYPES.RUNNING]: [
      'Felt great today, good pace throughout.',
      'Struggled a bit with the hills.',
      'New personal best!',
      'Easy recovery run.',
      'Interval training session.'
    ],
    [ACTIVITY_TYPES.CYCLING]: [
      'Beautiful weather for a ride.',
      'Windy conditions made it challenging.',
      'Explored a new route today.',
      'Group ride with friends.',
      'Indoor cycling session.'
    ],
    [ACTIVITY_TYPES.SWIMMING]: [
      'Focused on technique today.',
      'Mixed stroke workout.',
      'Endurance swim, felt strong.',
      'Pool was crowded.',
      'Open water swim at the lake.'
    ],
    [ACTIVITY_TYPES.WALKING]: [
      'Relaxing evening walk.',
      'Hiked a scenic trail.',
      'Walking meeting with colleagues.',
      'Power walking session.',
      'Walking the dog.'
    ],
    [ACTIVITY_TYPES.YOGA]: [
      'Morning yoga flow.',
      'Focused on flexibility.',
      'Restorative session.',
      'Tried a new instructor.',
      'Hot yoga class.'
    ],
    [ACTIVITY_TYPES.WEIGHTLIFTING]: [
      'Upper body focus today.',
      'Leg day!',
      'New PR on bench press.',
      'Full body workout.',
      'Recovery session with light weights.'
    ]
  };
  
  const activityNotes = notes[activityType] || [
    'Good session today.',
    'Felt energized.',
    'Need to improve technique.',
    'Fun workout with friends.',
    'Trying to be more consistent.'
  ];
  
  return activityNotes[Math.floor(Math.random() * activityNotes.length)];
};

/**
 * Generate complete demo data for a new user
 * @returns {Object} Object containing user, activities, and goals
 */
export const generateCompleteDemoData = () => {
  const user = generateDemoUser();
  const activities = generateDemoActivities(user.id);
  const goals = generateDemoGoals(user.id);
  
  return { user, activities, goals };
};

export default {
  generateDemoUser,
  generateDemoActivities,
  generateDemoGoals,
  generateCompleteDemoData
};