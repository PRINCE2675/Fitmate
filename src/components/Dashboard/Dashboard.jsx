import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  Flame,
  MapPin,
  Timer,
  Award,
  TrendingUp,
  Plus
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useActivities } from '../../hooks/useActivities';
import { useGoals } from '../../hooks/useGoals';
import { calculateCaloriesBurned } from '../../utils/calculations';
import { formatDate } from '../../utils/dateUtils';
import { TIME_PERIODS } from '../../utils/constants';
import StatsCard from './StatsCard';
import RecentActivities from './RecentActivities';
import Button from '../UI/Button';

const Dashboard = () => {
  const { user } = useAuth();
  const { activities, loading: activitiesLoading } = useActivities();
  const { goals, getActiveGoals, loading: goalsLoading } = useGoals();
  
  // Stats state
  const [stats, setStats] = useState({
    totalActivities: 0,
    totalCalories: 0,
    totalDistance: 0,
    totalDuration: 0,
    activeGoals: 0,
    weeklyProgress: 0
  });
  
  // Time period for stats
  const [timePeriod, setTimePeriod] = useState(TIME_PERIODS.WEEK);
  
  // Calculate stats when activities or time period changes
  useEffect(() => {
    if (activitiesLoading || goalsLoading) return;
    
    // Get date range for selected time period
    const now = new Date();
    let startDate;
    
    switch (timePeriod) {
      case TIME_PERIODS.WEEK:
        startDate = new Date(now);
        startDate.setDate(now.getDate() - 7);
        break;
      case TIME_PERIODS.MONTH:
        startDate = new Date(now);
        startDate.setMonth(now.getMonth() - 1);
        break;
      case TIME_PERIODS.YEAR:
        startDate = new Date(now);
        startDate.setFullYear(now.getFullYear() - 1);
        break;
      default:
        startDate = new Date(now);
        startDate.setDate(now.getDate() - 7);
    }
    
    // Filter activities by date range
    const filteredActivities = activities.filter(activity => {
      const activityDate = new Date(activity.date);
      return activityDate >= startDate && activityDate <= now;
    });
    
    // Calculate stats
    const totalActivities = filteredActivities.length;
    const totalCalories = filteredActivities.reduce((sum, activity) => sum + (activity.calories || 0), 0);
    const totalDistance = filteredActivities.reduce((sum, activity) => sum + (activity.distance || 0), 0);
    const totalDuration = filteredActivities.reduce((sum, activity) => sum + (activity.duration || 0), 0);
    
    // Get active goals
    const activeGoals = getActiveGoals().length;
    
    // Calculate weekly progress (percentage of activities compared to previous week)
    const previousStartDate = new Date(startDate);
    previousStartDate.setDate(previousStartDate.getDate() - 7);
    
    const previousActivities = activities.filter(activity => {
      const activityDate = new Date(activity.date);
      return activityDate >= previousStartDate && activityDate < startDate;
    });
    
    let weeklyProgress = 0;
    if (previousActivities.length > 0) {
      weeklyProgress = Math.round((totalActivities - previousActivities.length) / previousActivities.length * 100);
    } else if (totalActivities > 0) {
      weeklyProgress = 100; // If no previous activities but we have current ones
    }
    
    setStats({
      totalActivities,
      totalCalories,
      totalDistance,
      totalDuration,
      activeGoals,
      weeklyProgress
    });
  }, [activities, goals, timePeriod, activitiesLoading, goalsLoading, getActiveGoals]);
  
  // Handle time period change
  const handleTimePeriodChange = (period) => {
    setTimePeriod(period);
  };
  
  // Format distance with 1 decimal place
  const formatDistance = (distance) => {
    return distance ? distance.toFixed(1) : '0';
  };
  
  // Welcome message based on time of day
  const getWelcomeMessage = () => {
    const hour = new Date().getHours();
    let greeting;
    
    if (hour < 12) {
      greeting = 'Good morning';
    } else if (hour < 18) {
      greeting = 'Good afternoon';
    } else {
      greeting = 'Good evening';
    }
    
    return `${greeting}, ${user?.name || 'there'}!`;
  };
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{getWelcomeMessage()}</h1>
          <p className="mt-1 text-gray-600">
            {formatDate(new Date(), 'EEEE, MMMM d, yyyy')}
          </p>
        </div>
        
        <div className="mt-4 md:mt-0 flex space-x-2">
          <Link to="/activities/new">
            <Button leftIcon={<Plus size={18} />}>
              Add Activity
            </Button>
          </Link>
        </div>
      </div>
      
      {/* Time period selector */}
      <div className="mb-6 flex space-x-2">
        <Button 
          variant={timePeriod === TIME_PERIODS.WEEK ? 'primary' : 'outline'} 
          size="sm"
          onClick={() => handleTimePeriodChange(TIME_PERIODS.WEEK)}
        >
          This Week
        </Button>
        <Button 
          variant={timePeriod === TIME_PERIODS.MONTH ? 'primary' : 'outline'} 
          size="sm"
          onClick={() => handleTimePeriodChange(TIME_PERIODS.MONTH)}
        >
          This Month
        </Button>
        <Button 
          variant={timePeriod === TIME_PERIODS.YEAR ? 'primary' : 'outline'} 
          size="sm"
          onClick={() => handleTimePeriodChange(TIME_PERIODS.YEAR)}
        >
          This Year
        </Button>
      </div>
      
      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <StatsCard
          title="Total Activities"
          value={stats.totalActivities}
          icon={<Activity size={24} />}
          change={`${Math.abs(stats.weeklyProgress)}%`}
          isPositive={stats.weeklyProgress >= 0}
          subtitle={`for ${timePeriod}`}
          color="blue"
        />
        
        <StatsCard
          title="Calories Burned"
          value={`${stats.totalCalories} kcal`}
          icon={<Flame size={24} />}
          subtitle={`for ${timePeriod}`}
          color="red"
        />
        
        <StatsCard
          title="Distance Covered"
          value={`${formatDistance(stats.totalDistance)} km`}
          icon={<MapPin size={24} />}
          subtitle={`for ${timePeriod}`}
          color="green"
        />
        
        <StatsCard
          title="Active Time"
          value={`${stats.totalDuration} min`}
          icon={<Timer size={24} />}
          subtitle={`for ${timePeriod}`}
          color="yellow"
        />
        
        <StatsCard
          title="Active Goals"
          value={stats.activeGoals}
          icon={<Award size={24} />}
          subtitle="in progress"
          color="purple"
        />
        
        <StatsCard
          title="Weekly Progress"
          value={`${stats.weeklyProgress >= 0 ? '+' : ''}${stats.weeklyProgress}%`}
          icon={<TrendingUp size={24} />}
          isPositive={stats.weeklyProgress >= 0}
          subtitle="compared to last week"
          color={stats.weeklyProgress >= 0 ? 'green' : 'red'}
        />
      </div>
      
      {/* Recent activities */}
      <RecentActivities limit={5} />
    </div>
  );
};

export default Dashboard;