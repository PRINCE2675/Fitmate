import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Flame, ArrowRight } from 'lucide-react';
import { useActivities } from '../../hooks/useActivities';
import { getActivityTypeName } from '../../data/activityTypes';
import { formatDate, formatDuration } from '../../utils/dateUtils';
import Card from '../UI/Card';
import Button from '../UI/Button';

/**
 * RecentActivities component for displaying recent activities on the dashboard
 * 
 * @param {Object} props - Component props
 * @param {number} [props.limit=5] - Maximum number of activities to display
 * @param {string} [props.className] - Additional CSS classes
 */
const RecentActivities = ({ limit = 5, className }) => {
  const { getRecentActivities, loading } = useActivities();
  
  // Get recent activities
  const recentActivities = getRecentActivities(limit);
  
  // Activity item component
  const ActivityItem = ({ activity }) => {
    const { type, date, duration, calories } = activity;
    
    return (
      <div className="flex items-center py-3 border-b border-gray-100 last:border-0">
        <div className="flex-shrink-0 mr-4">
          <div className={`p-2 rounded-md bg-${type}-100 text-${type}-600`}>
            {/* Icon based on activity type would go here */}
            <span className="text-lg font-bold">{type.charAt(0).toUpperCase()}</span>
          </div>
        </div>
        
        <div className="flex-grow min-w-0">
          <h4 className="text-sm font-medium text-gray-900 truncate">
            {getActivityTypeName(type)}
          </h4>
          
          <div className="flex items-center mt-1 text-xs text-gray-500">
            <Calendar size={14} className="mr-1" />
            <span className="mr-3">{formatDate(date)}</span>
            
            <Clock size={14} className="mr-1" />
            <span className="mr-3">{formatDuration(duration)}</span>
            
            <Flame size={14} className="mr-1" />
            <span>{calories} kcal</span>
          </div>
        </div>
        
        <div className="flex-shrink-0 ml-4">
          <Link 
            to={`/activities/edit/${activity.id}`}
            className="text-blue-600 hover:text-blue-800"
          >
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    );
  };
  
  return (
    <Card 
      title="Recent Activities" 
      className={className}
      action={
        <Link to="/activities">
          <Button variant="text" size="sm">
            View All
          </Button>
        </Link>
      }
    >
      {loading ? (
        <div className="py-4 text-center text-gray-500">Loading activities...</div>
      ) : recentActivities.length === 0 ? (
        <div className="py-4 text-center text-gray-500">
          <p>No activities yet.</p>
          <Link to="/activities/new" className="text-blue-600 hover:text-blue-800 mt-2 inline-block">
            Add your first activity
          </Link>
        </div>
      ) : (
        <div className="divide-y divide-gray-100">
          {recentActivities.map(activity => (
            <ActivityItem key={activity.id} activity={activity} />
          ))}
        </div>
      )}
    </Card>
  );
};

export default RecentActivities;