import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, 
  Save, 
  ArrowLeft, 
  LogOut 
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { validateName, validateRequired } from '../../utils/validators';
import Button from '../UI/Button';
import Input from '../UI/Input';
import Card from '../UI/Card';

const ProfileSettings = () => {
  const navigate = useNavigate();
  const { user, updateProfile, logout } = useAuth();
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    gender: '',
    age: '',
    weight: '',
    height: '',
    activityLevel: 'moderate'
  });
  
  // Error state
  const [errors, setErrors] = useState({});
  
  // Loading state
  const [isLoading, setIsLoading] = useState(false);
  
  // Load user data
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        gender: user.profile?.gender || '',
        age: user.profile?.age ? user.profile.age.toString() : '',
        weight: user.profile?.weight ? user.profile.weight.toString() : '',
        height: user.profile?.height ? user.profile.height.toString() : '',
        activityLevel: user.profile?.activityLevel || 'moderate'
      });
    } else {
      // Redirect to login if not logged in
      navigate('/login');
    }
  }, [user, navigate]);
  
  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };
  
  // Validate form
  const validateForm = () => {
    const newErrors = {};
    
    // Validate name
    const nameValidation = validateName(formData.name);
    if (!nameValidation.isValid) {
      newErrors.name = nameValidation.message;
    }
    
    // Validate age if provided
    if (formData.age && (isNaN(parseInt(formData.age, 10)) || parseInt(formData.age, 10) <= 0)) {
      newErrors.age = 'Age must be a positive number';
    }
    
    // Validate weight if provided
    if (formData.weight && (isNaN(parseFloat(formData.weight)) || parseFloat(formData.weight) <= 0)) {
      newErrors.weight = 'Weight must be a positive number';
    }
    
    // Validate height if provided
    if (formData.height && (isNaN(parseFloat(formData.height)) || parseFloat(formData.height) <= 0)) {
      newErrors.height = 'Height must be a positive number';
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
      // Prepare profile data
      const profileData = {
        name: formData.name,
        profile: {
          gender: formData.gender || undefined,
          age: formData.age ? parseInt(formData.age, 10) : undefined,
          weight: formData.weight ? parseFloat(formData.weight) : undefined,
          height: formData.height ? parseFloat(formData.height) : undefined,
          activityLevel: formData.activityLevel
        }
      };
      
      // Update profile
      const result = await updateProfile(profileData);
      
      if (result.success) {
        // Redirect to profile page
        navigate('/profile');
      } else {
        // Show error message
        setErrors({ form: result.error || 'Failed to update profile. Please try again.' });
      }
    } catch (error) {
      setErrors({ form: error.message || 'An unexpected error occurred. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };
  
  // Handle logout
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center mb-6">
        <Button 
          variant="text" 
          size="sm" 
          onClick={() => navigate('/profile')}
          leftIcon={<ArrowLeft size={18} />}
        >
          Back to Profile
        </Button>
        <h1 className="text-2xl font-bold text-gray-900 ml-4">Profile Settings</h1>
      </div>
      
      <Card className="max-w-2xl mx-auto">
        {errors.form && (
          <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-md text-sm">
            {errors.form}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex justify-center mb-4">
            <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center">
              <User size={48} className="text-blue-600" />
            </div>
          </div>
          
          {/* Name */}
          <Input
            type="text"
            id="name"
            name="name"
            label="Full Name"
            placeholder="John Doe"
            value={formData.name}
            onChange={handleChange}
            error={errors.name}
            required
          />
          
          {/* Gender */}
          <div>
            <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-1">
              Gender
            </label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          
          {/* Age */}
          <Input
            type="number"
            id="age"
            name="age"
            label="Age"
            placeholder="30"
            value={formData.age}
            onChange={handleChange}
            error={errors.age}
            min="1"
            max="120"
          />
          
          {/* Weight */}
          <Input
            type="number"
            id="weight"
            name="weight"
            label="Weight (kg)"
            placeholder="70"
            value={formData.weight}
            onChange={handleChange}
            error={errors.weight}
            step="0.1"
            min="20"
            max="500"
          />
          
          {/* Height */}
          <Input
            type="number"
            id="height"
            name="height"
            label="Height (cm)"
            placeholder="175"
            value={formData.height}
            onChange={handleChange}
            error={errors.height}
            step="0.1"
            min="50"
            max="300"
          />
          
          {/* Activity Level */}
          <div>
            <label htmlFor="activityLevel" className="block text-sm font-medium text-gray-700 mb-1">
              Activity Level
            </label>
            <select
              id="activityLevel"
              name="activityLevel"
              value={formData.activityLevel}
              onChange={handleChange}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            >
              <option value="sedentary">Sedentary (little or no exercise)</option>
              <option value="light">Light (exercise 1-3 days/week)</option>
              <option value="moderate">Moderate (exercise 3-5 days/week)</option>
              <option value="active">Active (exercise 6-7 days/week)</option>
              <option value="very_active">Very Active (hard exercise daily)</option>
            </select>
          </div>
          
          {/* Form Actions */}
          <div className="flex justify-between pt-4">
            <Button
              type="button"
              variant="danger"
              onClick={handleLogout}
              leftIcon={<LogOut size={18} />}
            >
              Log Out
            </Button>
            
            <Button
              type="submit"
              variant="primary"
              disabled={isLoading}
              leftIcon={<Save size={18} />}
            >
              {isLoading ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default ProfileSettings;