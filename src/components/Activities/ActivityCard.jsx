import React from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
  Flame,
  Navigation,
  MoreVertical,
  Edit,
  Trash2
} from 'lucide-react';
import { useActivities } from '../../hooks/useActivities';
import { getActivityTypeById } from '../../data/activityTypes';
import { formatDate, formatDuration } from '../../utils/dateUtils';
import Card from '../UI/Card';
import Button from '../UI/Button';

/**
 * ActivityCard component for displaying an activity
 * 
 * @param {Object} props - Component props
 * @param {Object} props.activity - Activity data
 * @param {Function} [props.onDelete] - Delete handler
 * @param {string} [props.className] - Additional CSS classes
 */
const ActivityCard = ({ activity, onDelete, className }) => {
  const { deleteActivity } = useActivities();
  
  // Handle delete
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this activity?')) {
      deleteActivity(activity.id);
      if (onDelete) onDelete(activity.id);
    }
  };
  
  // Get activity type details
  const activityType = getActivityTypeById(activity.type) || {};
  
  // Format distance with 1 decimal place
  const formatDistance = (distance) => {
    return distance ? distance.toFixed(1) : null;
  };
  
  return (
    <Card className={className}>
      <div className="flex items-start">
        {/* Activity type icon */}
        <div className={`flex-shrink-0 p-3 rounded-md ${activityType.bgColor || 'bg-gray-100'} ${activityType.color || 'text-gray-600'} mr-4`}>
          {/* If we had the actual icon component, we would use it here */}
          <span className="text-lg font-bold">{activity.type.charAt(0).toUpperCase()}</span>
        </div>
        
        {/* Activity details */}
        <div className="flex-grow">
          <div className="flex justify-between items-start">
            <h3 className="text-lg font-semibold text-gray-900">
              {activityType.name || activity.type}
            </h3>
            
            <div className="relative group">
              <Button 
                variant="text" 
                size="sm"
                className="text-gray-500"
              >
                <MoreVertical size={18} />
              </Button>
              
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg hidden group-hover:block z-10">
                <div className="py-1">
                  <Link 
                    to={`/activities/edit/${activity.id}`}
                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    <Edit size={16} className="mr-2" />
                    Edit
                  </Link>
                  <button 
                    onClick={handleDelete}
                    className="flex items-center w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                  >
                    <Trash2 size={16} className="mr-2" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          {activity.notes && (
            <p className="mt-1 text-gray-600">{activity.notes}</p>
          )}
          
          <div className="mt-3 grid grid-cols-2 gap-4">
            <div className="flex items-center text-sm text-gray-500">
              <Calendar size={16} className="mr-2" />
              {formatDate(activity.date)}
            </div>
            
            <div className="flex items-center text-sm text-gray-500">
              <Clock size={16} className="mr-2" />
              {formatDuration(activity.duration)}
            </div>
            
            {activity.distance && (
              <div className="flex items-center text-sm text-gray-500">
                <Route size={16} className="mr-2" />
                {formatDistance(activity.distance)} km
              </div>
            )}
            
            <div className="flex items-center text-sm text-gray-500">
              <Flame size={16} className="mr-2" />
              {activity.calories} kcal
            </div>
          </div>
          
          {activity.intensity && (
            <div className="mt-3">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                activity.intensity === 'high' || activity.intensity === 'very_high'
                  ? 'bg-red-100 text-red-800'
                  : activity.intensity === 'moderate'
                  ? 'bg-yellow-100 text-yellow-800'
                  : 'bg-green-100 text-green-800'
              }`}>
                {activity.intensity.replace('_', ' ')}
              </span>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};

export default ActivityCard;