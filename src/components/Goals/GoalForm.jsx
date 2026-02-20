import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  Calendar, 
  Target, 
  Award, 
  Save,
  ArrowLeft,
  Trash2
} from 'lucide-react';
import { useGoals } from '../../hooks/useGoals';
import { getAllActivityTypes } from '../../data/activityTypes';
import { GOAL_CATEGORIES, GOAL_STATUS } from '../../utils/constants';
import { validateRequired } from '../../utils/validators';
import { formatDate } from '../../utils/dateUtils';
import Button from '../UI/Button';
import Input from '../UI/Input';
import Card from '../UI/Card';

const GoalForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { getGoal, addGoal, updateGoal, deleteGoal } = useGoals();
  
  // Get all activity types
  const activityTypes = getAllActivityTypes();
  
  // Form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: Object.values(GOAL_CATEGORIES)[0] || 'distance',
    targetValue: '',
    currentValue: '0',
    progress: 0,
    startDate: formatDate(new Date(), 'yyyy-MM-dd'),
    endDate: formatDate(new Date(new Date().setMonth(new Date().getMonth() + 1)), 'yyyy-MM-dd'),
    activityType: activityTypes[0]?.id || '',
    status: GOAL_STATUS.ACTIVE
  });
  
  // Error state
  const [errors, setErrors] = useState({});
  
  // Loading state
  const [isLoading, setIsLoading] = useState(false);
  
  // Editing state
  const [isEditing, setIsEditing] = useState(false);
  
  // Load goal data if editing
  useEffect(() => {
    if (id) {
      const goal = getGoal(id);
      
      if (goal) {
        setFormData({
          title: goal.title || '',
          description: goal.description || '',
          category: goal.category || Object.values(GOAL_CATEGORIES)[0] || 'distance',
          targetValue: goal.targetValue?.toString() || '',
          currentValue: goal.currentValue?.toString() || '0',
          progress: goal.progress || 0,
          startDate: formatDate(new Date(goal.startDate), 'yyyy-MM-dd'),
          endDate: formatDate(new Date(goal.endDate), 'yyyy-MM-dd'),
          activityType: goal.activityType || activityTypes[0]?.id || '',
          status: goal.status || GOAL_STATUS.ACTIVE
        });
        
        setIsEditing(true);
      } else {
        // Goal not found, redirect to goals list
        navigate('/goals');
      }
    }
  }, [id, getGoal, navigate, activityTypes]);
  
  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    
    // Auto-calculate progress if target and current values are provided
    if ((name === 'targetValue' || name === 'currentValue') && 
        formData.targetValue && (name === 'currentValue' ? value : formData.currentValue)) {
      const target = parseFloat(name === 'targetValue' ? value : formData.targetValue);
      const current = parseFloat(name === 'currentValue' ? value : formData.currentValue);
      
      if (!isNaN(target) && !isNaN(current) && target > 0) {
        const calculatedProgress = Math.min(Math.round((current / target) * 100), 100);
        setFormData(prev => ({ ...prev, progress: calculatedProgress }));
      }
    }
  };
  
  // Handle progress change
  const handleProgressChange = (e) => {
    const value = parseInt(e.target.value, 10);
    
    if (!isNaN(value)) {
      const progress = Math.min(Math.max(value, 0), 100);
      
      setFormData(prev => {
        // Update current value based on progress if target value exists
        const targetValue = parseFloat(prev.targetValue);
        let currentValue = prev.currentValue;
        
        if (!isNaN(targetValue) && targetValue > 0) {
          currentValue = ((progress / 100) * targetValue).toFixed(1);
        }
        
        return {
          ...prev,
          progress,
          currentValue,
          // If progress is 100%, set status to completed
          status: progress === 100 ? GOAL_STATUS.COMPLETED : prev.status
        };
      });
    }
  };
  
  // Validate form
  const validateForm = () => {
    const newErrors = {};
    
    // Validate required fields
    const requiredFields = ['title', 'category', 'targetValue', 'startDate', 'endDate'];
    requiredFields.forEach(field => {
      const result = validateRequired(formData[field], field);
      if (!result.isValid) {
        newErrors[field] = result.message;
      }
    });
    
    // Validate dates
    const startDate = new Date(formData.startDate);
    const endDate = new Date(formData.endDate);
    
    if (startDate > endDate) {
      newErrors.endDate = 'End date must be after start date';
    }
    
    // Validate target value
    if (formData.targetValue && isNaN(parseFloat(formData.targetValue))) {
      newErrors.targetValue = 'Target value must be a number';
    }
    
    // Validate current value
    if (formData.currentValue && isNaN(parseFloat(formData.currentValue))) {
      newErrors.currentValue = 'Current value must be a number';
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
      // Prepare goal data
      const goalData = {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        targetValue: parseFloat(formData.targetValue),
        currentValue: parseFloat(formData.currentValue || 0),
        progress: formData.progress,
        startDate: new Date(formData.startDate).toISOString(),
        endDate: new Date(formData.endDate).toISOString(),
        activityType: formData.activityType,
        status: formData.status
      };
      
      let result;
      
      if (isEditing) {
        // Update existing goal
        result = await updateGoal(id, goalData);
      } else {
        // Add new goal
        result = await addGoal(goalData);
      }
      
      if (result.success) {
        // Redirect to goals list
        navigate('/goals');
      } else {
        // Show error message
        setErrors({ form: result.error || 'Failed to save goal. Please try again.' });
      }
    } catch (error) {
      setErrors({ form: error.message || 'An unexpected error occurred. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };
  
  // Handle delete
  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this goal?')) {
      try {
        const result = await deleteGoal(id);
        
        if (result.success) {
          // Redirect to goals list
          navigate('/goals');
        } else {
          // Show error message
          setErrors({ form: result.error || 'Failed to delete goal. Please try again.' });
        }
      } catch (error) {
        setErrors({ form: error.message || 'An unexpected error occurred. Please try again.' });
      }
    }
  };
  
  // Get category unit
  const getCategoryUnit = () => {
    switch (formData.category) {
      case 'distance':
        return 'km';
      case 'duration':
        return 'min';
      case 'frequency':
        return 'times';
      case 'weight':
        return 'kg';
      default:
        return '';
    }
  };
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center mb-6">
        <Button 
          variant="text" 
          size="sm" 
          onClick={() => navigate('/goals')}
          leftIcon={<ArrowLeft size={18} />}
        >
          Back to Goals
        </Button>
        <h1 className="text-2xl font-bold text-gray-900 ml-4">
          {isEditing ? 'Edit Goal' : 'Add New Goal'}
        </h1>
      </div>
      
      <Card className="max-w-2xl mx-auto">
        {errors.form && (
          <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-md text-sm">
            {errors.form}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <Input
            type="text"
            id="title"
            name="title"
            label="Goal Title"
            placeholder="e.g., Run 5K"
            value={formData.title}
            onChange={handleChange}
            error={errors.title}
            leftIcon={<Target size={18} />}
            required
          />
          
          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={3}
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your goal..."
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
          </div>
          
          {/* Category */}
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
              Category <span className="text-red-500">*</span>
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-0 sm:text-sm ${
                errors.category 
                  ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                  : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'
              }`}
              required
            >
              {Object.entries(GOAL_CATEGORIES).map(([key, value]) => (
                <option key={key} value={value}>
                  {value.charAt(0).toUpperCase() + value.slice(1)}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="mt-1 text-sm text-red-600">{errors.category}</p>
            )}
          </div>
          
          {/* Target Value */}
          <Input
            type="number"
            id="targetValue"
            name="targetValue"
            label={`Target Value (${getCategoryUnit()})`}
            placeholder="e.g., 5"
            value={formData.targetValue}
            onChange={handleChange}
            error={errors.targetValue}
            leftIcon={<Target size={18} />}
            step="0.1"
            required
          />
          
          {/* Current Value */}
          <Input
            type="number"
            id="currentValue"
            name="currentValue"
            label={`Current Value (${getCategoryUnit()})`}
            placeholder="e.g., 2.5"
            value={formData.currentValue}
            onChange={handleChange}
            error={errors.currentValue}
            leftIcon={<Award size={18} />}
            step="0.1"
          />
          
          {/* Progress */}
          <div>
            <label htmlFor="progress" className="block text-sm font-medium text-gray-700 mb-1">
              Progress ({formData.progress}%)
            </label>
            <input
              type="range"
              id="progress"
              name="progress"
              min="0"
              max="100"
              value={formData.progress}
              onChange={handleProgressChange}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
              <div 
                className={`h-2.5 rounded-full ${
                  formData.progress >= 100 
                    ? 'bg-green-600' 
                    : formData.progress >= 50 
                    ? 'bg-blue-600' 
                    : 'bg-yellow-600'
                }`}
                style={{ width: `${formData.progress}%` }}
              ></div>
            </div>
          </div>
          
          {/* Dates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              type="date"
              id="startDate"
              name="startDate"
              label="Start Date"
              value={formData.startDate}
              onChange={handleChange}
              error={errors.startDate}
              leftIcon={<Calendar size={18} />}
              required
            />
            
            <Input
              type="date"
              id="endDate"
              name="endDate"
              label="End Date"
              value={formData.endDate}
              onChange={handleChange}
              error={errors.endDate}
              leftIcon={<Calendar size={18} />}
              required
            />
          </div>
          
          {/* Activity Type */}
          <div>
            <label htmlFor="activityType" className="block text-sm font-medium text-gray-700 mb-1">
              Related Activity Type
            </label>
            <select
              id="activityType"
              name="activityType"
              value={formData.activityType}
              onChange={handleChange}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            >
              <option value="">None</option>
              {activityTypes.map(type => (
                <option key={type.id} value={type.id}>
                  {type.name}
                </option>
              ))}
            </select>
          </div>
          
          {/* Status */}
          {isEditing && (
            <div>
              <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              >
                {Object.values(GOAL_STATUS).map(status => (
                  <option key={status} value={status}>
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          )}
          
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
              {isLoading ? 'Saving...' : 'Save Goal'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default GoalForm;