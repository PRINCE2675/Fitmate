import { VALIDATION } from './constants';

/**
 * Validates an email address
 * @param {string} email - Email to validate
 * @returns {boolean} True if valid
 */
export const isValidEmail = (email) => {
  if (!email) return false;
  return VALIDATION.EMAIL_REGEX.test(email);
};

/**
 * Validates a password
 * @param {string} password - Password to validate
 * @returns {Object} Validation result with isValid and message
 */
export const validatePassword = (password) => {
  if (!password) {
    return { isValid: false, message: 'Password is required' };
  }
  
  if (password.length < VALIDATION.PASSWORD_MIN_LENGTH) {
    return { 
      isValid: false, 
      message: `Password must be at least ${VALIDATION.PASSWORD_MIN_LENGTH} characters` 
    };
  }
  
  // Check for at least one number
  if (!/\d/.test(password)) {
    return { isValid: false, message: 'Password must contain at least one number' };
  }
  
  // Check for at least one uppercase letter
  if (!/[A-Z]/.test(password)) {
    return { isValid: false, message: 'Password must contain at least one uppercase letter' };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validates that passwords match
 * @param {string} password - Password
 * @param {string} confirmPassword - Confirmation password
 * @returns {Object} Validation result with isValid and message
 */
export const validatePasswordsMatch = (password, confirmPassword) => {
  if (password !== confirmPassword) {
    return { isValid: false, message: 'Passwords do not match' };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validates a name
 * @param {string} name - Name to validate
 * @returns {Object} Validation result with isValid and message
 */
export const validateName = (name) => {
  if (!name) {
    return { isValid: false, message: 'Name is required' };
  }
  
  if (name.length < VALIDATION.NAME_MIN_LENGTH) {
    return { 
      isValid: false, 
      message: `Name must be at least ${VALIDATION.NAME_MIN_LENGTH} characters` 
    };
  }
  
  if (name.length > VALIDATION.NAME_MAX_LENGTH) {
    return { 
      isValid: false, 
      message: `Name must be less than ${VALIDATION.NAME_MAX_LENGTH} characters` 
    };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validates a weight value
 * @param {number|string} weight - Weight to validate
 * @param {string} unit - Unit of measurement ('kg' or 'lb')
 * @returns {Object} Validation result with isValid and message
 */
export const validateWeight = (weight, unit = 'kg') => {
  const weightNum = Number(weight);
  
  if (isNaN(weightNum)) {
    return { isValid: false, message: 'Weight must be a number' };
  }
  
  // Convert to kg if in lb
  const weightKg = unit === 'lb' ? weightNum * 0.453592 : weightNum;
  
  if (weightKg < VALIDATION.WEIGHT_MIN) {
    return { 
      isValid: false, 
      message: `Weight must be at least ${VALIDATION.WEIGHT_MIN} kg` 
    };
  }
  
  if (weightKg > VALIDATION.WEIGHT_MAX) {
    return { 
      isValid: false, 
      message: `Weight must be less than ${VALIDATION.WEIGHT_MAX} kg` 
    };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validates a height value
 * @param {number|string} height - Height to validate
 * @param {string} unit - Unit of measurement ('cm' or 'in')
 * @returns {Object} Validation result with isValid and message
 */
export const validateHeight = (height, unit = 'cm') => {
  const heightNum = Number(height);
  
  if (isNaN(heightNum)) {
    return { isValid: false, message: 'Height must be a number' };
  }
  
  // Convert to cm if in inches
  const heightCm = unit === 'in' ? heightNum * 2.54 : heightNum;
  
  if (heightCm < VALIDATION.HEIGHT_MIN) {
    return { 
      isValid: false, 
      message: `Height must be at least ${VALIDATION.HEIGHT_MIN} cm` 
    };
  }
  
  if (heightCm > VALIDATION.HEIGHT_MAX) {
    return { 
      isValid: false, 
      message: `Height must be less than ${VALIDATION.HEIGHT_MAX} cm` 
    };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validates a date is not in the future
 * @param {string|Date} date - Date to validate
 * @returns {Object} Validation result with isValid and message
 */
export const validateDateNotInFuture = (date) => {
  if (!date) {
    return { isValid: false, message: 'Date is required' };
  }
  
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  
  if (isNaN(dateObj.getTime())) {
    return { isValid: false, message: 'Invalid date' };
  }
  
  if (dateObj > now) {
    return { isValid: false, message: 'Date cannot be in the future' };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validates a duration value
 * @param {number|string} duration - Duration to validate in minutes
 * @returns {Object} Validation result with isValid and message
 */
export const validateDuration = (duration) => {
  const durationNum = Number(duration);
  
  if (isNaN(durationNum)) {
    return { isValid: false, message: 'Duration must be a number' };
  }
  
  if (durationNum <= 0) {
    return { isValid: false, message: 'Duration must be greater than 0' };
  }
  
  if (durationNum > 1440) { // 24 hours in minutes
    return { isValid: false, message: 'Duration cannot exceed 24 hours' };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validates a distance value
 * @param {number|string} distance - Distance to validate
 * @returns {Object} Validation result with isValid and message
 */
export const validateDistance = (distance) => {
  const distanceNum = Number(distance);
  
  if (isNaN(distanceNum)) {
    return { isValid: false, message: 'Distance must be a number' };
  }
  
  if (distanceNum <= 0) {
    return { isValid: false, message: 'Distance must be greater than 0' };
  }
  
  if (distanceNum > 1000) { // Arbitrary max distance
    return { isValid: false, message: 'Distance seems too large' };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validates a required field
 * @param {any} value - Value to validate
 * @param {string} fieldName - Name of the field for the error message
 * @returns {Object} Validation result with isValid and message
 */
export const validateRequired = (value, fieldName) => {
  if (value === undefined || value === null || value === '') {
    return { 
      isValid: false, 
      message: `${fieldName || 'Field'} is required` 
    };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validates a form object with multiple fields
 * @param {Object} formData - Form data object
 * @param {Object} validationRules - Validation rules object
 * @returns {Object} Validation results with errors object and isValid flag
 */
export const validateForm = (formData, validationRules) => {
  const errors = {};
  let isValid = true;
  
  Object.keys(validationRules).forEach(field => {
    const value = formData[field];
    const rules = validationRules[field];
    
    // Apply each validation rule for the field
    for (const rule of rules) {
      const result = rule.validate(value, formData);
      
      if (!result.isValid) {
        errors[field] = result.message;
        isValid = false;
        break; // Stop on first error for this field
      }
    }
  });
  
  return { isValid, errors };
};