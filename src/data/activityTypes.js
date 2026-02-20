import { ACTIVITY_TYPES } from '../utils/constants';

/**
 * Activity types with metadata
 * Each activity type includes:
 * - id: Unique identifier
 * - name: Display name
 * - icon: Lucide icon name
 * - color: Tailwind color class
 * - bgColor: Background color class
 * - metValue: Metabolic Equivalent of Task value for calorie calculations
 * - defaultGoalMetric: Default metric for goals of this activity type
 */
const activityTypes = [
  {
    id: ACTIVITY_TYPES.RUNNING,
    name: 'Running',
    icon: 'Running',
    color: 'text-red-600',
    bgColor: 'bg-red-100',
    metValue: 9.8,
    defaultGoalMetric: 'distance'
  },
  {
    id: ACTIVITY_TYPES.CYCLING,
    name: 'Cycling',
    icon: 'Bike',
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
    metValue: 7.5,
    defaultGoalMetric: 'distance'
  },
  {
    id: ACTIVITY_TYPES.SWIMMING,
    name: 'Swimming',
    icon: 'Waves',
    color: 'text-cyan-600',
    bgColor: 'bg-cyan-100',
    metValue: 8.3,
    defaultGoalMetric: 'distance'
  },
  {
    id: ACTIVITY_TYPES.WALKING,
    name: 'Walking',
    icon: 'FootPrints',
    color: 'text-green-600',
    bgColor: 'bg-green-100',
    metValue: 3.8,
    defaultGoalMetric: 'steps'
  },
  {
    id: ACTIVITY_TYPES.HIKING,
    name: 'Hiking',
    icon: 'Mountain',
    color: 'text-amber-600',
    bgColor: 'bg-amber-100',
    metValue: 5.3,
    defaultGoalMetric: 'distance'
  },
  {
    id: ACTIVITY_TYPES.YOGA,
    name: 'Yoga',
    icon: 'Lotus',
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
    metValue: 2.5,
    defaultGoalMetric: 'duration'
  },
  {
    id: ACTIVITY_TYPES.WEIGHTLIFTING,
    name: 'Weightlifting',
    icon: 'Dumbbell',
    color: 'text-slate-600',
    bgColor: 'bg-slate-100',
    metValue: 3.5,
    defaultGoalMetric: 'weight'
  },
  {
    id: ACTIVITY_TYPES.BASKETBALL,
    name: 'Basketball',
    icon: 'CircleDot',
    color: 'text-orange-600',
    bgColor: 'bg-orange-100',
    metValue: 6.5,
    defaultGoalMetric: 'duration'
  },
  {
    id: ACTIVITY_TYPES.SOCCER,
    name: 'Soccer',
    icon: 'CircleDashed',
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-100',
    metValue: 7.0,
    defaultGoalMetric: 'duration'
  },
  {
    id: ACTIVITY_TYPES.TENNIS,
    name: 'Tennis',
    icon: 'CircleOff',
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-100',
    metValue: 7.3,
    defaultGoalMetric: 'duration'
  },
  {
    id: ACTIVITY_TYPES.DANCING,
    name: 'Dancing',
    icon: 'Music',
    color: 'text-pink-600',
    bgColor: 'bg-pink-100',
    metValue: 4.8,
    defaultGoalMetric: 'duration'
  }
];

/**
 * Get all activity types
 * @returns {Array} Array of activity types
 */
export const getAllActivityTypes = () => activityTypes;

/**
 * Get activity type by ID
 * @param {string} id - Activity type ID
 * @returns {Object|null} Activity type object or null if not found
 */
export const getActivityTypeById = (id) => {
  return activityTypes.find(type => type.id === id) || null;
};

/**
 * Get activity type name by ID
 * @param {string} id - Activity type ID
 * @returns {string} Activity type name or 'Unknown' if not found
 */
export const getActivityTypeName = (id) => {
  const activityType = getActivityTypeById(id);
  return activityType ? activityType.name : 'Unknown';
};

/**
 * Get MET value for activity type
 * @param {string} id - Activity type ID
 * @returns {number} MET value or default value if not found
 */
export const getActivityMetValue = (id) => {
  const activityType = getActivityTypeById(id);
  return activityType ? activityType.metValue : 4.0; // Default to moderate activity
};

export default activityTypes;