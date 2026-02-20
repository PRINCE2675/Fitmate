import { 
  format, 
  parseISO, 
  isValid, 
  differenceInDays, 
  differenceInWeeks,
  differenceInMonths,
  addDays,
  subDays,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  isSameDay,
  isSameWeek,
  isSameMonth
} from 'date-fns';

/**
 * Formats a date string or Date object to a readable format
 * @param {string|Date} date - Date to format
 * @param {string} formatStr - Format string (default: 'MMM d, yyyy')
 * @returns {string} Formatted date string
 */
export const formatDate = (date, formatStr = 'MMM d, yyyy') => {
  if (!date) return '';
  
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    
    if (!isValid(dateObj)) {
      return 'Invalid date';
    }
    
    return format(dateObj, formatStr);
  } catch (error) {
    console.error('Error formatting date:', error);
    return 'Invalid date';
  }
};

/**
 * Formats a date as a relative time (today, yesterday, x days ago)
 * @param {string|Date} date - Date to format
 * @returns {string} Relative date string
 */
export const formatRelativeDate = (date) => {
  if (!date) return '';
  
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    
    if (!isValid(dateObj)) {
      return 'Invalid date';
    }
    
    const now = new Date();
    const diffDays = differenceInDays(now, dateObj);
    const diffWeeks = differenceInWeeks(now, dateObj);
    const diffMonths = differenceInMonths(now, dateObj);
    
    if (isSameDay(now, dateObj)) {
      return 'Today';
    } else if (isSameDay(addDays(now, -1), dateObj)) {
      return 'Yesterday';
    } else if (diffDays < 7) {
      return `${diffDays} days ago`;
    } else if (diffWeeks === 1) {
      return '1 week ago';
    } else if (diffWeeks < 4) {
      return `${diffWeeks} weeks ago`;
    } else if (diffMonths === 1) {
      return '1 month ago';
    } else if (diffMonths < 12) {
      return `${diffMonths} months ago`;
    } else {
      return formatDate(dateObj, 'MMM d, yyyy');
    }
  } catch (error) {
    console.error('Error formatting relative date:', error);
    return 'Invalid date';
  }
};

/**
 * Formats a time string from a date
 * @param {string|Date} date - Date to extract time from
 * @param {string} formatStr - Format string (default: 'h:mm a')
 * @returns {string} Formatted time string
 */
export const formatTime = (date, formatStr = 'h:mm a') => {
  if (!date) return '';
  
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    
    if (!isValid(dateObj)) {
      return 'Invalid time';
    }
    
    return format(dateObj, formatStr);
  } catch (error) {
    console.error('Error formatting time:', error);
    return 'Invalid time';
  }
};

/**
 * Gets the start and end dates for a time period
 * @param {string} period - 'day', 'week', 'month', or 'year'
 * @param {Date} [referenceDate=new Date()] - Reference date
 * @returns {Object} Object with start and end dates
 */
export const getDateRangeForPeriod = (period, referenceDate = new Date()) => {
  let start, end;
  
  switch (period) {
    case 'day':
      start = new Date(
        referenceDate.getFullYear(),
        referenceDate.getMonth(),
        referenceDate.getDate(),
        0, 0, 0
      );
      end = new Date(
        referenceDate.getFullYear(),
        referenceDate.getMonth(),
        referenceDate.getDate(),
        23, 59, 59
      );
      break;
      
    case 'week':
      start = startOfWeek(referenceDate, { weekStartsOn: 1 }); // Week starts on Monday
      end = endOfWeek(referenceDate, { weekStartsOn: 1 });
      break;
      
    case 'month':
      start = startOfMonth(referenceDate);
      end = endOfMonth(referenceDate);
      break;
      
    case 'year':
      start = new Date(referenceDate.getFullYear(), 0, 1); // January 1st
      end = new Date(referenceDate.getFullYear(), 11, 31, 23, 59, 59); // December 31st
      break;
      
    default:
      start = new Date();
      end = new Date();
  }
  
  return { start, end };
};

/**
 * Checks if a date is within a specified range
 * @param {string|Date} date - Date to check
 * @param {string|Date} startDate - Start of range
 * @param {string|Date} endDate - End of range
 * @returns {boolean} True if date is within range
 */
export const isDateInRange = (date, startDate, endDate) => {
  if (!date || !startDate || !endDate) return false;
  
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    const startObj = typeof startDate === 'string' ? parseISO(startDate) : startDate;
    const endObj = typeof endDate === 'string' ? parseISO(endDate) : endDate;
    
    if (!isValid(dateObj) || !isValid(startObj) || !isValid(endObj)) {
      return false;
    }
    
    return dateObj >= startObj && dateObj <= endObj;
  } catch (error) {
    console.error('Error checking date range:', error);
    return false;
  }
};

/**
 * Gets an array of dates for the past n days
 * @param {number} days - Number of days to include
 * @returns {Array} Array of Date objects
 */
export const getPastDays = (days) => {
  const result = [];
  const today = new Date();
  
  for (let i = days - 1; i >= 0; i--) {
    result.push(subDays(today, i));
  }
  
  return result;
};

/**
 * Formats a duration in minutes to a readable format (e.g., "1h 30m")
 * @param {number} minutes - Duration in minutes
 * @returns {string} Formatted duration string
 */
export const formatDuration = (minutes) => {
  if (!minutes && minutes !== 0) return '';
  
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  if (hours === 0) {
    return `${mins}m`;
  } else if (mins === 0) {
    return `${hours}h`;
  } else {
    return `${hours}h ${mins}m`;
  }
};