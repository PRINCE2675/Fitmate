import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Filter, Search, Calendar, X, Target } from 'lucide-react';
import { useGoals } from '../../hooks/useGoals';
import { getAllActivityTypes } from '../../data/activityTypes';
import { GOAL_CATEGORIES, GOAL_STATUS } from '../../utils/constants';
import Button from '../UI/Button';
import Input from '../UI/Input';
import GoalCard from './GoalCard';

const GoalsList = () => {
  const { goals, loading, getGoals, getActiveGoals, getCompletedGoals } = useGoals();
  
  // Get all activity types
  const activityTypes = getAllActivityTypes();
  
  // State for filters
  const [filters, setFilters] = useState({
    category: '',
    status: '',
    activityType: '',
    search: ''
  });
  
  // State for filtered goals
  const [filteredGoals, setFilteredGoals] = useState([]);
  
  // State for showing filter panel
  const [showFilters, setShowFilters] = useState(false);
  
  // Apply filters when goals or filters change
  useEffect(() => {
    if (loading) return;
    
    let result = [...goals];
    
    // Filter by category
    if (filters.category) {
      result = result.filter(goal => goal.category === filters.category);
    }
    
    // Filter by status
    if (filters.status) {
      result = result.filter(goal => goal.status === filters.status);
    }
    
    // Filter by activity type
    if (filters.activityType) {
      result = result.filter(goal => goal.activityType === filters.activityType);
    }
    
    // Filter by search term
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(goal => {
        const title = goal.title ? goal.title.toLowerCase() : '';
        const description = goal.description ? goal.description.toLowerCase() : '';
        
        return title.includes(searchLower) || description.includes(searchLower);
      });
    }
    
    // Sort by progress (highest first) and then by end date (closest first)
    result.sort((a, b) => {
      // First sort by status (active first, then completed, then abandoned)
      if (a.status !== b.status) {
        if (a.status === GOAL_STATUS.ACTIVE) return -1;
        if (b.status === GOAL_STATUS.ACTIVE) return 1;
        if (a.status === GOAL_STATUS.COMPLETED) return -1;
        if (b.status === GOAL_STATUS.COMPLETED) return 1;
      }
      
      // Then sort by end date (closest first) for active goals
      if (a.status === GOAL_STATUS.ACTIVE && b.status === GOAL_STATUS.ACTIVE) {
        return new Date(a.endDate) - new Date(b.endDate);
      }
      
      // Then sort by progress (highest first)
      return b.progress - a.progress;
    });
    
    setFilteredGoals(result);
  }, [goals, filters, loading]);
  
  // Handle filter changes
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };
  
  // Clear all filters
  const clearFilters = () => {
    setFilters({
      category: '',
      status: '',
      activityType: '',
      search: ''
    });
  };
  
  // Toggle filter panel
  const toggleFilters = () => {
    setShowFilters(prev => !prev);
  };
  
  // Get stats
  const getStats = () => {
    const activeGoals = getActiveGoals().length;
    const completedGoals = getCompletedGoals().length;
    const totalGoals = goals.length;
    
    return { activeGoals, completedGoals, totalGoals };
  };
  
  const stats = getStats();
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-4 md:mb-0">Your Goals</h1>
        
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
          <Button 
            variant="outline" 
            onClick={toggleFilters}
            leftIcon={<Filter size={18} />}
          >
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </Button>
          
          <Link to="/goals/new">
            <Button leftIcon={<Plus size={18} />}>
              Add Goal
            </Button>
          </Link>
        </div>
      </div>
      
      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-50 rounded-lg p-4 flex items-center">
          <div className="bg-blue-100 text-blue-600 p-3 rounded-full mr-4">
            <Target size={24} />
          </div>
          <div>
            <p className="text-sm text-blue-600">Active Goals</p>
            <p className="text-2xl font-bold text-blue-800">{stats.activeGoals}</p>
          </div>
        </div>
        
        <div className="bg-green-50 rounded-lg p-4 flex items-center">
          <div className="bg-green-100 text-green-600 p-3 rounded-full mr-4">
            <Target size={24} />
          </div>
          <div>
            <p className="text-sm text-green-600">Completed Goals</p>
            <p className="text-2xl font-bold text-green-800">{stats.completedGoals}</p>
          </div>
        </div>
        
        <div className="bg-purple-50 rounded-lg p-4 flex items-center">
          <div className="bg-purple-100 text-purple-600 p-3 rounded-full mr-4">
            <Target size={24} />
          </div>
          <div>
            <p className="text-sm text-purple-600">Total Goals</p>
            <p className="text-2xl font-bold text-purple-800">{stats.totalGoals}</p>
          </div>
        </div>
      </div>
      
      {/* Filter panel */}
      {showFilters && (
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Filters</h2>
            <Button 
              variant="text" 
              size="sm" 
              onClick={clearFilters}
              leftIcon={<X size={16} />}
            >
              Clear All
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Category Filter */}
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                Category
              </label>
              <select
                id="category"
                name="category"
                value={filters.category}
                onChange={handleFilterChange}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              >
                <option value="">All Categories</option>
                {Object.entries(GOAL_CATEGORIES).map(([key, value]) => (
                  <option key={key} value={value}>
                    {value.charAt(0).toUpperCase() + value.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            
            {/* Status Filter */}
            <div>
              <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <select
                id="status"
                name="status"
                value={filters.status}
                onChange={handleFilterChange}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              >
                <option value="">All Statuses</option>
                {Object.values(GOAL_STATUS).map(status => (
                  <option key={status} value={status}>
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            
            {/* Activity Type Filter */}
            <div>
              <label htmlFor="activityType" className="block text-sm font-medium text-gray-700 mb-1">
                Activity Type
              </label>
              <select
                id="activityType"
                name="activityType"
                value={filters.activityType}
                onChange={handleFilterChange}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              >
                <option value="">All Types</option>
                <option value="none">None</option>
                {activityTypes.map(type => (
                  <option key={type.id} value={type.id}>
                    {type.name}
                  </option>
                ))}
              </select>
            </div>
            
            {/* Search Filter */}
            <div>
              <Input
                type="text"
                id="search"
                name="search"
                label="Search"
                placeholder="Search goals..."
                value={filters.search}
                onChange={handleFilterChange}
                leftIcon={<Search size={18} />}
              />
            </div>
          </div>
        </div>
      )}
      
      {/* Goals list */}
      {loading ? (
        <div className="text-center py-8">
          <p className="text-gray-500">Loading goals...</p>
        </div>
      ) : filteredGoals.length === 0 ? (
        <div className="text-center py-8 bg-white rounded-lg shadow-md">
          <h3 className="text-lg font-medium text-gray-900 mb-2">No goals found</h3>
          <p className="text-gray-500 mb-4">
            {filters.category || filters.status || filters.activityType || filters.search
              ? 'Try adjusting your filters or' 
              : 'Start setting fitness goals by'}
            {' adding your first goal.'}
          </p>
          <Link to="/goals/new">
            <Button leftIcon={<Plus size={18} />}>
              Add Goal
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {filteredGoals.map(goal => (
            <GoalCard 
              key={goal.id} 
              goal={goal} 
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default GoalsList;