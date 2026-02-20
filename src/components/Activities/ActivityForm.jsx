import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Calendar,
  Clock,
  Flame,
  MapPin,
  Save,
  ArrowLeft,
  Trash2
} from 'lucide-react';
import { useActivities } from '../../hooks/useActivities';
import { getAllActivityTypes } from '../../data/activityTypes';
import { INTENSITY_LEVELS } from '../../utils/constants';
import { validateRequired, validateDuration, validateDistance } from '../../utils/validators';
import { calculateCaloriesBurned } from '../../utils/calculations';
import { formatDate } from '../../utils/dateUtils';
import Button from '../UI/Button';
import Input from '../UI/Input';
import Card from '../UI/Card';

const ActivityForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { getActivity, addActivity, updateActivity, deleteActivity } = useActivities();
  
  // Get all activity types
  const activityTypes = getAllActivityTypes();
  
  // Form state
  const [formData, setFormData] = useState({
    type: activityTypes[0]?.id || 'running',
    date: formatDate(new Date(), 'yyyy-MM-dd'),
    duration: '',
    distance: '',
    calories: '',
    notes: '',
    intensity: Object.values(INTENSITY_LEVELS)[1] || 'moderate'
  });
  
  // Error state
  const [errors, setErrors] = useState({});
  
  // Loading state
  const [isLoading, setIsLoading] = useState(false);
  
  // Editing state
  const [isEditing, setIsEditing] = useState(false);
  
  // Load activity data if editing
  useEffect(() => {
    if (id) {
      const activity = getActivity(id);
      
      if (activity) {
        setFormData({
          type: activity.type || activityTypes[0]?.id || 'running',
          date: formatDate(new Date(activity.date), 'yyyy-MM-dd'),
          duration: activity.duration?.toString() || '',
          distance: activity.distance?.toString() || '',
          calories: activity.calories?.toString() || '',
          notes: activity.notes || '',
          intensity: activity.intensity || Object.values(INTENSITY_LEVELS)[1] || 'moderate'
        });
        
        setIsEditing(true);
      } else {
        // Activity not found, redirect to activities list
        navigate('/activities');
      }
    }
  }, [id, getActivity, navigate, activityTypes]);
  
  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    
    // Auto-calculate calories if duration and type are provided
    if ((name === 'duration' || name === 'type') && formData.type && (name === 'duration' ? value : formData.duration)) {
      const duration = parseFloat(name === 'duration' ? value : formData.duration);
      const type = name === 'type' ? value : formData.type;
      
      if (!isNaN(duration) && duration > 0) {
        // Assume a default weight of 70kg for demo purposes
        // In a real app, this would come from the user's profile
        const weightKg = 70;
        const calculatedCalories = calculateCaloriesBurned(type, duration, weightKg);
        
        setFormData(prev => ({ ...prev, calories: calculatedCalories.toString() }));
      }
    }
  };
  
  // Validate form
  const validateForm = () => {
    const newErrors = {};
    
    // Validate required fields
    const requiredFields = ['type', 'date', 'duration'];
    requiredFields.forEach(field => {
      const result = validateRequired(formData[field], field);
      if (!result.isValid) {
        newErrors[field] = result.message;
      }
    });
    
    // Validate duration
    if (formData.duration) {
      const result = validateDuration(formData.duration);
      if (!result.isValid) {
        newErrors.duration = result.message;
      }
    }
    
    // Validate distance if provided
    if (formData.distance) {
      const result = validateDistance(formData.distance);
      if (!result.isValid) {
        newErrors.distance = result.message;
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    if (!validateForm()) {
      return;
    }
    
    setIsLoading(true);
    
    try {
      // Prepare activity data
      const activityData = {
        type: formData.type,
        date: new Date(formData.date).toISOString(),
        duration: parseInt(formData.duration, 10),
        distance: formData.distance ? parseFloat(formData.distance) : null,
        calories: formData.calories ? parseInt(formData.calories, 10) : 0,
        notes: formData.notes,
        intensity: formData.intensity
      };
      
      let result;
      
      if (isEditing) {
        // Update existing activity
        result = await updateActivity(id, activityData);
      } else {
        // Add new activity
        result = await addActivity(activityData);
      }
      
      if (result.success) {
        // Redirect to activities list
        navigate('/activities');
      } else {
        // Show error message
        setErrors({ form: result.error || 'Failed to save activity. Please try again.' });
      }
    } catch (error) {
      setErrors({ form: error.message || 'An unexpected error occurred. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };
  
  // Handle delete
  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this activity?')) {
      try {
        const result = await deleteActivity(id);
        
        if (result.success) {
          // Redirect to activities list
          navigate('/activities');
        } else {
          // Show error message
          setErrors({ form: result.error || 'Failed to delete activity. Please try again.' });
        }
      } catch (error) {
        setErrors({ form: error.message || 'An unexpected error occurred. Please try again.' });
      }
    }
  };
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center mb-6">
        <Button 
          variant="text" 
          size="sm" 
          onClick={() => navigate('/activities')}
          leftIcon={<ArrowLeft size={18} />}
        >
          Back to Activities
        </Button>
        <h1 className="text-2xl font-bold text-gray-900 ml-4">
          {isEditing ? 'Edit Activity' : 'Add New Activity'}
        </h1>
      </div>
      
      <Card className="max-w-2xl mx-auto">
        {errors.form && (
          <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-md text-sm">
            {errors.form}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Activity Type */}
          <div>
            <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">
              Activity Type <span className="text-red-500">*</span>
            </label>
            <select
              id="type"
              name="type"
              value={formData.type}
              onChange={handleChange}
              className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-0 sm:text-sm ${
                errors.type 
                  ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                  : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'
              }`}
              required
            >
              {activityTypes.map(type => (
                <option key={type.id} value={type.id}>
                  {type.name}
                </option>
              ))}
            </select>
            {errors.type && (
              <p className="mt-1 text-sm text-red-600">{errors.type}</p>
            )}
          </div>
          
          {/* Date */}
          <Input
            type="date"
            id="date"
            name="date"
            label="Date"
            value={formData.date}
            onChange={handleChange}
            error={errors.date}
            leftIcon={<Calendar size={18} />}
            required
          />
          
          {/* Duration */}
          <Input
            type="number"
            id="duration"
            name="duration"
            label="Duration (minutes)"
            placeholder="e.g., 30"
            value={formData.duration}
            onChange={handleChange}
            error={errors.duration}
            leftIcon={<Clock size={18} />}
            required
          />
          
          {/* Distance */}
          <Input
            type="number"
            id="distance"
            name="distance"
            label="Distance (km)"
            placeholder="e.g., 5.2"
            value={formData.distance}
            onChange={handleChange}
            error={errors.distance}
            leftIcon={<Route size={18} />}
            step="0.1"
          />
          
          {/* Calories */}
          <Input
            type="number"
            id="calories"
            name="calories"
            label="Calories Burned"
            placeholder="e.g., 250"
            value={formData.calories}
            onChange={handleChange}
            error={errors.calories}
            leftIcon={<Flame size={18} />}
            helperText="Auto-calculated based on activity type and duration"
          />
          
          {/* Intensity */}
          <div>
            <label htmlFor="intensity" className="block text-sm font-medium text-gray-700 mb-1">
              Intensity
            </label>
            <select
              id="intensity"
              name="intensity"
              value={formData.intensity}
              onChange={handleChange}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            >
              {Object.entries(INTENSITY_LEVELS).map(([key, value]) => (
                <option key={key} value={value}>
                  {value.replace('_', ' ')}
                </option>
              ))}
            </select>
          </div>
          
          {/* Notes */}
          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
              Notes
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={3}
              value={formData.notes}
              onChange={handleChange}
              placeholder="How did it go? Any observations?"
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
          </div>
          
          {/* Form Actions */}
          <div className="flex justify-between pt-4">
            {isEditing ? (
              <Button
                type="button"
                variant="danger"
                onClick={handleDelete}
                leftIcon={<Trash2 size={18} />}
              >
                Delete
              </Button>
            ) : (
              <div></div> // Empty div to maintain flex spacing
            )}
            
            <Button
              type="submit"
              variant="primary"
              disabled={isLoading}
              leftIcon={<Save size={18} />}
            >
              {isLoading ? 'Saving...' : 'Save Activity'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default ActivityForm; 