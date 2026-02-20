import React from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  Mail,
  Calendar,
  Settings,
  Activity,
  Award,
  Scale,
  Ruler
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useActivities } from '../../hooks/useActivities';
import { useGoals } from '../../hooks/useGoals';
import { formatDate } from '../../utils/dateUtils';
import { calculateBMI, getBMICategory, calculateDailyCalorieNeeds } from '../../utils/calculations';
import Button from '../UI/Button';
import Card from '../UI/Card';

const Profile = () => {
  const { user } = useAuth();
  const { activities } = useActivities();
  const { goals, getActiveGoals, getCompletedGoals } = useGoals();
  
  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-8">
          <p className="text-gray-500">Please log in to view your profile.</p>
          <Link to="/login" className="mt-4 inline-block">
            <Button>Log In</Button>
          </Link>
        </div>
      </div>
    );
  }
  
  // Calculate stats
  const totalActivities = activities.length;
  const totalActiveGoals = getActiveGoals().length;
  const totalCompletedGoals = getCompletedGoals().length;
  
  // Calculate BMI if height and weight are available
  const bmi = user.profile?.height && user.profile?.weight
    ? calculateBMI(user.profile.weight, user.profile.height)
    : null;
  
  const bmiCategory = bmi ? getBMICategory(bmi) : null;
  
  // Calculate daily calorie needs if necessary data is available
  const dailyCalorieNeeds = user.profile?.weight && user.profile?.height && user.profile?.age && user.profile?.gender
    ? calculateDailyCalorieNeeds(
        user.profile.weight,
        user.profile.height,
        user.profile.age,
        user.profile.gender,
        user.profile.activityLevel || 'moderate'
      )
    : null;
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-4 md:mb-0">My Profile</h1>
        
        <Link to="/profile/settings">
          <Button leftIcon={<Settings size={18} />}>
            Edit Profile
          </Button>
        </Link>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile card */}
        <Card className="md:col-span-1">
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <User size={48} className="text-blue-600" />
            </div>
            
            <h2 className="text-xl font-semibold text-gray-900">{user.name}</h2>
            <p className="text-gray-500 mb-4">{user.email}</p>
            
            <div className="w-full border-t border-gray-200 pt-4 mt-2">
              <div className="flex items-center mb-3">
                <Mail size={18} className="text-gray-500 mr-2" />
                <span className="text-gray-700">{user.email}</span>
              </div>
              
              <div className="flex items-center mb-3">
                <Calendar size={18} className="text-gray-500 mr-2" />
                <span className="text-gray-700">
                  Joined {formatDate(user.createdAt)}
                </span>
              </div>
              
              {user.profile?.gender && (
                <div className="flex items-center mb-3">
                  <User size={18} className="text-gray-500 mr-2" />
                  <span className="text-gray-700">
                    {user.profile.gender.charAt(0).toUpperCase() + user.profile.gender.slice(1)}
                  </span>
                </div>
              )}
              
              {user.profile?.age && (
                <div className="flex items-center mb-3">
                  <Calendar size={18} className="text-gray-500 mr-2" />
                  <span className="text-gray-700">
                    {user.profile.age} years old
                  </span>
                </div>
              )}
            </div>
          </div>
        </Card>
        
        {/* Stats cards */}
        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Activity Stats</h3>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="bg-blue-100 text-blue-600 p-3 rounded-full mr-4">
                  <Activity size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total Activities</p>
                  <p className="text-xl font-semibold text-gray-900">{totalActivities}</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="bg-green-100 text-green-600 p-3 rounded-full mr-4">
                  <Award size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Active Goals</p>
                  <p className="text-xl font-semibold text-gray-900">{totalActiveGoals}</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="bg-purple-100 text-purple-600 p-3 rounded-full mr-4">
                  <Award size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Completed Goals</p>
                  <p className="text-xl font-semibold text-gray-900">{totalCompletedGoals}</p>
                </div>
              </div>
            </div>
          </Card>
          
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Health Metrics</h3>
            
            <div className="space-y-4">
              {user.profile?.weight && (
                <div className="flex items-center">
                  <div className="bg-yellow-100 text-yellow-600 p-3 rounded-full mr-4">
                    <Weight size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Weight</p>
                    <p className="text-xl font-semibold text-gray-900">
                      {user.profile.weight} kg
                    </p>
                  </div>
                </div>
              )}
              
              {user.profile?.height && (
                <div className="flex items-center">
                  <div className="bg-indigo-100 text-indigo-600 p-3 rounded-full mr-4">
                    <Ruler size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Height</p>
                    <p className="text-xl font-semibold text-gray-900">
                      {user.profile.height} cm
                    </p>
                  </div>
                </div>
              )}
              
              {bmi && (
                <div className="flex items-center">
                  <div className="bg-red-100 text-red-600 p-3 rounded-full mr-4">
                    <Activity size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">BMI</p>
                    <p className="text-xl font-semibold text-gray-900">
                      {bmi} ({bmiCategory})
                    </p>
                  </div>
                </div>
              )}
              
              {dailyCalorieNeeds && (
                <div className="flex items-center">
                  <div className="bg-orange-100 text-orange-600 p-3 rounded-full mr-4">
                    <Activity size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Daily Calorie Needs</p>
                    <p className="text-xl font-semibold text-gray-900">
                      {dailyCalorieNeeds} kcal
                    </p>
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;