/**
 * Calculates calories burned based on activity type, duration, and user weight
 * @param {string} activityType - Type of activity
 * @param {number} durationMinutes - Duration in minutes
 * @param {number} weightKg - User weight in kilograms
 * @returns {number} Calories burned
 */
export const calculateCaloriesBurned = (activityType, durationMinutes, weightKg) => {
  // MET (Metabolic Equivalent of Task) values for different activities
  const metValues = {
    running: 9.8,
    cycling: 7.5,
    swimming: 8.3,
    walking: 3.8,
    hiking: 5.3,
    yoga: 2.5,
    weightlifting: 3.5,
    basketball: 6.5,
    soccer: 7.0,
    tennis: 7.3,
    dancing: 4.8,
    // Default to a moderate activity if type not found
    default: 4.0
  };

  // Get MET value for the activity type or use default
  const met = metValues[activityType.toLowerCase()] || metValues.default;
  
  // Formula: Calories = MET * weight (kg) * duration (hours)
  // Convert minutes to hours
  const durationHours = durationMinutes / 60;
  
  // Calculate and round to nearest integer
  return Math.round(met * weightKg * durationHours);
};

/**
 * Calculates BMI (Body Mass Index)
 * @param {number} weightKg - Weight in kilograms
 * @param {number} heightCm - Height in centimeters
 * @returns {number} BMI value
 */
export const calculateBMI = (weightKg, heightCm) => {
  // Convert height from cm to meters
  const heightM = heightCm / 100;
  
  // BMI formula: weight (kg) / height² (m)
  return parseFloat((weightKg / (heightM * heightM)).toFixed(1));
};

/**
 * Interprets BMI value and returns category
 * @param {number} bmi - BMI value
 * @returns {string} BMI category
 */
export const getBMICategory = (bmi) => {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal weight';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
};

/**
 * Calculates daily calorie needs based on weight, height, age, gender, and activity level
 * @param {number} weightKg - Weight in kilograms
 * @param {number} heightCm - Height in centimeters
 * @param {number} age - Age in years
 * @param {string} gender - 'male' or 'female'
 * @param {string} activityLevel - 'sedentary', 'light', 'moderate', 'active', or 'very_active'
 * @returns {number} Daily calorie needs
 */
export const calculateDailyCalorieNeeds = (weightKg, heightCm, age, gender, activityLevel) => {
  // Activity level multipliers
  const activityMultipliers = {
    sedentary: 1.2,      // Little or no exercise
    light: 1.375,        // Light exercise 1-3 days/week
    moderate: 1.55,      // Moderate exercise 3-5 days/week
    active: 1.725,       // Hard exercise 6-7 days/week
    very_active: 1.9     // Very hard exercise & physical job or training twice a day
  };

  // Get activity multiplier or default to moderate
  const multiplier = activityMultipliers[activityLevel] || activityMultipliers.moderate;
  
  // Calculate BMR (Basal Metabolic Rate) using Mifflin-St Jeor Equation
  let bmr;
  if (gender.toLowerCase() === 'male') {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + 5;
  } else {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
  }
  
  // Calculate total daily energy expenditure
  return Math.round(bmr * multiplier);
};

/**
 * Calculates pace from distance and duration
 * @param {number} distanceKm - Distance in kilometers
 * @param {number} durationMinutes - Duration in minutes
 * @returns {string} Pace in format "MM:SS per km"
 */
export const calculatePace = (distanceKm, durationMinutes) => {
  if (!distanceKm || distanceKm <= 0) return '00:00';
  
  // Calculate minutes per kilometer
  const paceMinutes = durationMinutes / distanceKm;
  
  // Extract whole minutes
  const mins = Math.floor(paceMinutes);
  
  // Calculate remaining seconds
  const secs = Math.round((paceMinutes - mins) * 60);
  
  // Format as MM:SS
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

/**
 * Calculates average speed from distance and duration
 * @param {number} distanceKm - Distance in kilometers
 * @param {number} durationMinutes - Duration in minutes
 * @returns {number} Speed in km/h
 */
export const calculateSpeed = (distanceKm, durationMinutes) => {
  if (!distanceKm || !durationMinutes || durationMinutes <= 0) return 0;
  
  // Convert duration to hours
  const durationHours = durationMinutes / 60;
  
  // Calculate speed in km/h
  return parseFloat((distanceKm / durationHours).toFixed(1));
};