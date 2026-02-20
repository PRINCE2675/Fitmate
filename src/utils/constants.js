/**
 * Application-wide constants
 */

// Activity Types
export const ACTIVITY_TYPES = {
  RUNNING: 'running',
  CYCLING: 'cycling',
  SWIMMING: 'swimming',
  WALKING: 'walking',
  HIKING: 'hiking',
  YOGA: 'yoga',
  WEIGHTLIFTING: 'weightlifting',
  BASKETBALL: 'basketball',
  SOCCER: 'soccer',
  TENNIS: 'tennis',
  DANCING: 'dancing'
};

// Activity Intensity Levels
export const INTENSITY_LEVELS = {
  LOW: 'low',
  MODERATE: 'moderate',
  HIGH: 'high',
  VERY_HIGH: 'very_high'
};

// Goal Categories
export const GOAL_CATEGORIES = {
  WEIGHT: 'weight',
  DISTANCE: 'distance',
  DURATION: 'duration',
  FREQUENCY: 'frequency',
  STRENGTH: 'strength',
  ENDURANCE: 'endurance',
  FLEXIBILITY: 'flexibility',
  GENERAL: 'general'
};

// Goal Status
export const GOAL_STATUS = {
  ACTIVE: 'active',
  COMPLETED: 'completed',
  ABANDONED: 'abandoned'
};

// Time Periods
export const TIME_PERIODS = {
  DAY: 'day',
  WEEK: 'week',
  MONTH: 'month',
  YEAR: 'year'
};

// Chart Types
export const CHART_TYPES = {
  BAR: 'bar',
  LINE: 'line',
  PIE: 'pie',
  AREA: 'area'
};

// Units
export const UNITS = {
  WEIGHT: {
    KG: 'kg',
    LB: 'lb'
  },
  DISTANCE: {
    KM: 'km',
    MI: 'mi'
  },
  HEIGHT: {
    CM: 'cm',
    IN: 'in'
  },
  DURATION: {
    MIN: 'min',
    HOUR: 'hour'
  }
};

// Default User Settings
export const DEFAULT_USER_SETTINGS = {
  weightUnit: UNITS.WEIGHT.KG,
  distanceUnit: UNITS.DISTANCE.KM,
  heightUnit: UNITS.HEIGHT.CM,
  theme: 'light',
  notificationsEnabled: true,
  weekStartsOn: 1 // Monday
};

// Routes
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  DASHBOARD: '/',
  ACTIVITIES: '/activities',
  ACTIVITY_NEW: '/activities/new',
  ACTIVITY_EDIT: '/activities/edit',
  ANALYTICS: '/analytics',
  GOALS: '/goals',
  GOAL_NEW: '/goals/new',
  GOAL_EDIT: '/goals/edit',
  PROFILE: '/profile',
  PROFILE_SETTINGS: '/profile/settings'
};

// Local Storage Keys
export const STORAGE_KEYS = {
  USER: 'fitmate-user',
  ACTIVITIES: 'fitmate-activities',
  GOALS: 'fitmate-goals',
  SETTINGS: 'fitmate-settings',
  THEME: 'fitmate-theme'
};

// Validation Constants
export const VALIDATION = {
  PASSWORD_MIN_LENGTH: 8,
  NAME_MIN_LENGTH: 2,
  NAME_MAX_LENGTH: 50,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  WEIGHT_MIN: 20, // kg
  WEIGHT_MAX: 500, // kg
  HEIGHT_MIN: 50, // cm
  HEIGHT_MAX: 300 // cm
};

// Date Formats
export const DATE_FORMATS = {
  DISPLAY: 'MMM d, yyyy',
  INPUT: 'yyyy-MM-dd',
  TIME: 'h:mm a',
  DATETIME: 'MMM d, yyyy h:mm a',
  SHORT: 'MM/dd/yyyy'
};

// Analytics Time Ranges
export const ANALYTICS_RANGES = {
  WEEK: '7 days',
  MONTH: '30 days',
  THREE_MONTHS: '90 days',
  SIX_MONTHS: '180 days',
  YEAR: '365 days'
};