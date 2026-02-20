import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  BarChart, 
  LineChart, 
  PieChart, 
  Activity 
} from 'lucide-react';
import { useActivities } from '../../hooks/useActivities';
import { useGoals } from '../../hooks/useGoals';
import { getAllActivityTypes } from '../../data/activityTypes';
import { formatDate, getPastDays } from '../../utils/dateUtils';
import { CHART_TYPES, TIME_PERIODS, ANALYTICS_RANGES } from '../../utils/constants';
import Button from '../UI/Button';
import Charts from './Charts';

const Analytics = () => {
  const { activities, loading: activitiesLoading } = useActivities();
  const { goals, loading: goalsLoading } = useGoals();
  
  // Get all activity types
  const activityTypes = getAllActivityTypes();
  
  // State for time range
  const [timeRange, setTimeRange] = useState(ANALYTICS_RANGES.MONTH);
  
  // State for chart data
  const [chartData, setChartData] = useState({
    activityByType: [],
    caloriesByDay: [],
    distanceByDay: [],
    durationByDay: [],
    goalsByCategory: [],
    goalsByStatus: []
  });
  
  // Prepare chart data when activities, goals, or time range changes
  useEffect(() => {
    if (activitiesLoading || goalsLoading) return;
    
    // Get date range based on selected time range
    const now = new Date();
    let startDate;
    let days;
    
    switch (timeRange) {
      case ANALYTICS_RANGES.WEEK:
        days = 7;
        startDate = new Date(now);
        startDate.setDate(now.getDate() - days);
        break;
      case ANALYTICS_RANGES.MONTH:
        days = 30;
        startDate = new Date(now);
        startDate.setDate(now.getDate() - days);
        break;
      case ANALYTICS_RANGES.THREE_MONTHS:
        days = 90;
        startDate = new Date(now);
        startDate.setDate(now.getDate() - days);
        break;
      case ANALYTICS_RANGES.SIX_MONTHS:
        days = 180;
        startDate = new Date(now);
        startDate.setDate(now.getDate() - days);
        break;
      case ANALYTICS_RANGES.YEAR:
        days = 365;
        startDate = new Date(now);
        startDate.setDate(now.getDate() - days);
        break;
      default:
        days = 30;
        startDate = new Date(now);
        startDate.setDate(now.getDate() - days);
    }
    
    // Filter activities by date range
    const filteredActivities = activities.filter(activity => {
      const activityDate = new Date(activity.date);
      return activityDate >= startDate && activityDate <= now;
    });
    
    // Prepare activity by type data
    const activityByTypeMap = {};
    filteredActivities.forEach(activity => {
      const activityType = activityTypes.find(type => type.id === activity.type);
      const typeName = activityType ? activityType.name : activity.type;
      
      if (activityByTypeMap[typeName]) {
        activityByTypeMap[typeName]++;
      } else {
        activityByTypeMap[typeName] = 1;
      }
    });
    
    const activityByType = Object.entries(activityByTypeMap).map(([name, value]) => ({
      name,
      value
    }));
    
    // Prepare calories, distance, and duration by day data
    const pastDays = getPastDays(days);
    
    const caloriesByDay = pastDays.map(day => {
      const dayStr = formatDate(day, 'yyyy-MM-dd');
      const dayActivities = filteredActivities.filter(activity => {
        const activityDate = formatDate(new Date(activity.date), 'yyyy-MM-dd');
        return activityDate === dayStr;
      });
      
      const totalCalories = dayActivities.reduce((sum, activity) => sum + (activity.calories || 0), 0);
      
      return {
        name: formatDate(day, 'MMM d'),
        calories: totalCalories
      };
    });
    
    const distanceByDay = pastDays.map(day => {
      const dayStr = formatDate(day, 'yyyy-MM-dd');
      const dayActivities = filteredActivities.filter(activity => {
        const activityDate = formatDate(new Date(activity.date), 'yyyy-MM-dd');
        return activityDate === dayStr;
      });
      
      const totalDistance = dayActivities.reduce((sum, activity) => sum + (activity.distance || 0), 0);
      
      return {
        name: formatDate(day, 'MMM d'),
        distance: totalDistance
      };
    });
    
    const durationByDay = pastDays.map(day => {
      const dayStr = formatDate(day, 'yyyy-MM-dd');
      const dayActivities = filteredActivities.filter(activity => {
        const activityDate = formatDate(new Date(activity.date), 'yyyy-MM-dd');
        return activityDate === dayStr;
      });
      
      const totalDuration = dayActivities.reduce((sum, activity) => sum + (activity.duration || 0), 0);
      
      return {
        name: formatDate(day, 'MMM d'),
        duration: totalDuration
      };
    });
    
    // Prepare goals by category data
    const goalsByCategoryMap = {};
    goals.forEach(goal => {
      const category = goal.category.charAt(0).toUpperCase() + goal.category.slice(1);
      
      if (goalsByCategoryMap[category]) {
        goalsByCategoryMap[category]++;
      } else {
        goalsByCategoryMap[category] = 1;
      }
    });
    
    const goalsByCategory = Object.entries(goalsByCategoryMap).map(([name, value]) => ({
      name,
      value
    }));
    
    // Prepare goals by status data
    const goalsByStatusMap = {};
    goals.forEach(goal => {
      const status = goal.status.charAt(0).toUpperCase() + goal.status.slice(1);
      
      if (goalsByStatusMap[status]) {
        goalsByStatusMap[status]++;
      } else {
        goalsByStatusMap[status] = 1;
      }
    });
    
    const goalsByStatus = Object.entries(goalsByStatusMap).map(([name, value]) => ({
      name,
      value
    }));
    
    setChartData({
      activityByType,
      caloriesByDay,
      distanceByDay,
      durationByDay,
      goalsByCategory,
      goalsByStatus
    });
  }, [activities, goals, timeRange, activitiesLoading, goalsLoading, activityTypes]);
  
  // Handle time range change
  const handleTimeRangeChange = (range) => {
    setTimeRange(range);
  };
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-4 md:mb-0">Analytics</h1>
        
        <div className="flex flex-wrap gap-2">
          <Button 
            variant={timeRange === ANALYTICS_RANGES.WEEK ? 'primary' : 'outline'} 
            size="sm"
            onClick={() => handleTimeRangeChange(ANALYTICS_RANGES.WEEK)}
          >
            7 Days
          </Button>
          <Button 
            variant={timeRange === ANALYTICS_RANGES.MONTH ? 'primary' : 'outline'} 
            size="sm"
            onClick={() => handleTimeRangeChange(ANALYTICS_RANGES.MONTH)}
          >
            30 Days
          </Button>
          <Button 
            variant={timeRange === ANALYTICS_RANGES.THREE_MONTHS ? 'primary' : 'outline'} 
            size="sm"
            onClick={() => handleTimeRangeChange(ANALYTICS_RANGES.THREE_MONTHS)}
          >
            90 Days
          </Button>
          <Button 
            variant={timeRange === ANALYTICS_RANGES.SIX_MONTHS ? 'primary' : 'outline'} 
            size="sm"
            onClick={() => handleTimeRangeChange(ANALYTICS_RANGES.SIX_MONTHS)}
          >
            180 Days
          </Button>
          <Button 
            variant={timeRange === ANALYTICS_RANGES.YEAR ? 'primary' : 'outline'} 
            size="sm"
            onClick={() => handleTimeRangeChange(ANALYTICS_RANGES.YEAR)}
          >
            365 Days
          </Button>
        </div>
      </div>
      
      {activitiesLoading || goalsLoading ? (
        <div className="text-center py-8">
          <p className="text-gray-500">Loading analytics...</p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Activity charts */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Activity Analytics</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <Charts
                type={CHART_TYPES.PIE}
                data={chartData.activityByType}
                dataKey="value"
                title="Activities by Type"
                height={300}
                colors={['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#14B8A6']}
              />
              
              <Charts
                type={CHART_TYPES.BAR}
                data={chartData.caloriesByDay}
                dataKey="calories"
                title="Calories Burned by Day"
                height={300}
                colors={['#EF4444']}
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Charts
                type={CHART_TYPES.AREA}
                data={chartData.distanceByDay}
                dataKey="distance"
                title="Distance Covered by Day (km)"
                height={300}
                colors={['#10B981']}
              />
              
              <Charts
                type={CHART_TYPES.LINE}
                data={chartData.durationByDay}
                dataKey="duration"
                title="Activity Duration by Day (min)"
                height={300}
                colors={['#3B82F6']}
              />
            </div>
          </div>
          
          {/* Goal charts */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Goal Analytics</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Charts
                type={CHART_TYPES.PIE}
                data={chartData.goalsByCategory}
                dataKey="value"
                title="Goals by Category"
                height={300}
                colors={['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#14B8A6']}
              />
              
              <Charts
                type={CHART_TYPES.PIE}
                data={chartData.goalsByStatus}
                dataKey="value"
                title="Goals by Status"
                height={300}
                colors={['#3B82F6', '#10B981', '#EF4444']}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Analytics;