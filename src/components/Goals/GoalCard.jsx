import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, 
  Target, 
  Award, 
  MoreVertical,
  Edit,
  Trash2,
  CheckCircle
} from 'lucide-react';
import { useGoals } from '../../hooks/useGoals';
import { getActivityTypeById } from '../../data/activityTypes';
import { formatDate } from '../../utils/dateUtils';
import { GOAL_STATUS } from '../../utils/constants';
import Card from '../UI/Card';
import Button from '../UI/Button';

/**
 * GoalCard component for displaying a goal
 * 
 * @param {Object} props - Component props
 * @param {Object} props.goal - Goal data
 * @param {Function} [props.onDelete] - Delete handler
 * @param {Function} [props.onUpdateProgress] - Progress update handler
 * @param {string} [props.className] - Additional CSS classes
 */
const GoalCard = ({ goal, onDelete, onUpdateProgress, className }) => {
  const { deleteGoal, updateGoalProgress } = useGoals();
  
  // Handle delete
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this goal?')) {
      deleteGoal(goal.id);
      if (onDelete) onDelete(goal.id);
    }
  };
  
  // Handle progress update
  const handleProgressUpdate = (newProgress) => {
    updateGoalProgress(goal.id, newProgress);
    if (onUpdateProgress) onUpdateProgress(goal.id, newProgress);
  };
  
  // Get activity type details
  const activityType = goal.activityType 
    ? getActivityTypeById(goal.activityType) 
    : null;
  
  // Calculate days remaining
  const calculateDaysRemaining = () => {
    const endDate = new Date(goal.endDate);
    const today = new Date();
    
    // If goal is completed or end date is in the past, return 0
    if (goal.status === GOAL_STATUS.COMPLETED || endDate < today) {
      return 0;
    }
    
    const diffTime = Math.abs(endDate - today);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };
  
  // Get status color
  const getStatusColor = () => {
    switch (goal.status) {
      case GOAL_STATUS.COMPLETED:
        return 'bg-green-100 text-green-800';
      case GOAL_STATUS.ABANDONED:
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };
  
  // Format target value based on category
  const formatTargetValue = () => {
    switch (goal.category) {
      case 'distance':
        return `${goal.targetValue} km`;
      case 'duration':
        return `${goal.targetValue} min`;
      case 'frequency':
        return `${goal.targetValue} times`;
      case 'weight':
        return `${goal.targetValue} kg`;
      default:
        return goal.targetValue;
    }
  };
  
  return (
    <Card className={className}>
      <div className="flex items-start">
        {/* Goal icon */}
        <div className={`flex-shrink-0 p-3 rounded-md ${
          activityType 
            ? `${activityType.bgColor} ${activityType.color}` 
            : 'bg-purple-100 text-purple-600'
        } mr-4`}>
          <Target size={24} />
        </div>
        
        {/* Goal details */}
        <div className="flex-grow">
          <div className="flex justify-between items-start">
            <h3 className="text-lg font-semibold text-gray-900">
              {goal.title}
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
                    to={`/goals/edit/${goal.id}`}
                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    <Edit size={16} className="mr-2" />
                    Edit
                  </Link>
                  {goal.status !== GOAL_STATUS.COMPLETED && (
                    <button 
                      onClick={() => handleProgressUpdate(100)}
                      className="flex items-center w-full text-left px-4 py-2 text-sm text-green-600 hover:bg-gray-100"
                    >
                      <CheckCircle size={16} className="mr-2" />
                      Mark as Completed
                    </button>
                  )}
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
          
          {goal.description && (
            <p className="mt-1 text-gray-600">{goal.description}</p>
          )}
          
          {/* Progress bar */}
          <div className="mt-4">
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm font-medium text-gray-700">Progress</span>
              <span className="text-sm font-medium text-gray-700">{goal.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div 
                className={`h-2.5 rounded-full ${
                  goal.progress >= 100 
                    ? 'bg-green-600' 
                    : goal.progress >= 50 
                    ? 'bg-blue-600' 
                    : 'bg-yellow-600'
                }`}
                style={{ width: `${goal.progress}%` }}
              ></div>
            </div>
          </div>
          
          <div className="mt-3 grid grid-cols-2 gap-4">
            <div className="flex items-center text-sm text-gray-500">
              <Target size={16} className="mr-2" />
              <span>Target: {formatTargetValue()}</span>
            </div>
            
            <div className="flex items-center text-sm text-gray-500">
              <Award size={16} className="mr-2" />
              <span>Current: {
                goal.category === 'distance' 
                  ? `${goal.currentValue} km` 
                  : goal.category === 'duration' 
                  ? `${goal.currentValue} min` 
                  : goal.category === 'frequency' 
                  ? `${goal.currentValue} times` 
                  : goal.category === 'weight' 
                  ? `${goal.currentValue} kg` 
                  : goal.currentValue
              }</span>
            </div>
            
            <div className="flex items-center text-sm text-gray-500">
              <Calendar size={16} className="mr-2" />
              <span>Deadline: {formatDate(goal.endDate)}</span>
            </div>
            
            {goal.status !== GOAL_STATUS.COMPLETED && (
              <div className="flex items-center text-sm text-gray-500">
                <Calendar size={16} className="mr-2" />
                <span>{calculateDaysRemaining()} days left</span>
              </div>
            )}
          </div>
          
          {/* Status badge */}
          <div className="mt-3">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor()}`}>
              {goal.status}
            </span>
            
            {activityType && (
              <span className={`ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${activityType.bgColor} ${activityType.color}`}>
                {activityType.name}
              </span>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default GoalCard;