import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Filter, Search, Calendar, X } from 'lucide-react';
import { useActivities } from '../../hooks/useActivities';
import { getAllActivityTypes } from '../../data/activityTypes';
import { formatDate, getDateRangeForPeriod } from '../../utils/dateUtils';
import { TIME_PERIODS } from '../../utils/constants';
import Button from '../UI/Button';
import Input from '../UI/Input';
import ActivityCard from './ActivityCard';

const ActivityList = () => {
  const { activities, loading, getActivities } = useActivities();
  
  // Get all activity types
  const activityTypes = getAllActivityTypes();
  
  // State for filters
  const [filters, setFilters] = useState({
    type: '',
    period: TIME_PERIODS.MONTH,
    search: '',
    startDate: null,
    endDate: null
  });
  
  // State for filtered activities
  const [filteredActivities, setFilteredActivities] = useState([]);
  
  // State for showing filter panel
  const [showFilters, setShowFilters] = useState(false);
  
  // Apply filters when activities or filters change
  useEffect(() => {
    if (loading) return;
    
    let result = [...activities];
    
    // Filter by activity type
    if (filters.type) {
      result = result.filter(activity => activity.type === filters.type);
    }
    
    // Filter by date range
    if (filters.startDate && filters.endDate) {
      const start = new Date(filters.startDate);
      const end = new Date(filters.endDate);
      end.setHours(23, 59, 59, 999); // End of day
      
      result = result.filter(activity => {
        const activityDate = new Date(activity.date);
        return activityDate >= start && activityDate <= end;
      });
    } else if (filters.period) {
      // Use predefined period
      const { start, end } = getDateRangeForPeriod(filters.period);
      
      result = result.filter(activity => {
        const activityDate = new Date(activity.date);
        return activityDate >= start && activityDate <= end;
      });
    }
    
    // Filter by search term
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(activity => {
        const activityType = activityTypes.find(type => type.id === activity.type);
        const typeName = activityType ? activityType.name.toLowerCase() : '';
        const notes = activity.notes ? activity.notes.toLowerCase() : '';
        
        return typeName.includes(searchLower) || notes.includes(searchLower);
      });
    }
    
    // Sort by date (newest first)
    result.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    setFilteredActivities(result);
  }, [activities, filters, loading, activityTypes]);
  
  // Handle filter changes
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'period' && value !== 'custom') {
      // Reset custom date range when selecting a predefined period
      setFilters(prev => ({
        ...prev,
        [name]: value,
        startDate: null,
        endDate: null
      }));
    } else if (name === 'period' && value === 'custom') {
      // Set default date range for custom period
      const today = new Date();
      const lastMonth = new Date();
      lastMonth.setMonth(lastMonth.getMonth() - 1);
      
      setFilters(prev => ({
        ...prev,
        [name]: value,
        startDate: formatDate(lastMonth, 'yyyy-MM-dd'),
        endDate: formatDate(today, 'yyyy-MM-dd')
      }));
    } else {
      setFilters(prev => ({ ...prev, [name]: value }));
    }
  };
  
  // Clear all filters
  const clearFilters = () => {
    setFilters({
      type: '',
      period: TIME_PERIODS.MONTH,
      search: '',
      startDate: null,
      endDate: null
    });
  };
  
  // Toggle filter panel
  const toggleFilters = () => {
    setShowFilters(prev => !prev);
  };
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-4 md:mb-0">Your Activities</h1>
        
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
          <Button 
            variant="outline" 
            onClick={toggleFilters}
            leftIcon={<Filter size={18} />}
          >
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </Button>
          
          <Link to="/activities/new">
            <Button leftIcon={<Plus size={18} />}>
              Add Activity
            </Button>
          </Link>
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
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Activity Type Filter */}
            <div>
              <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">
                Activity Type
              </label>
              <select
                id="type"
                name="type"
                value={filters.type}
                onChange={handleFilterChange}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              >
                <option value="">All Types</option>
                {activityTypes.map(type => (
                  <option key={type.id} value={type.id}>
                    {type.name}
                  </option>
                ))}
              </select>
            </div>
            
            {/* Time Period Filter */}
            <div>
              <label htmlFor="period" className="block text-sm font-medium text-gray-700 mb-1">
                Time Period
              </label>
              <select
                id="period"
                name="period"
                value={filters.period}
                onChange={handleFilterChange}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              >
                <option value={TIME_PERIODS.WEEK}>This Week</option>
                <option value={TIME_PERIODS.MONTH}>This Month</option>
                <option value={TIME_PERIODS.YEAR}>This Year</option>
                <option value="custom">Custom Range</option>
              </select>
            </div>
            
            {/* Search Filter */}
            <div>
              <Input
                type="text"
                id="search"
                name="search"
                label="Search"
                placeholder="Search activities..."
                value={filters.search}
                onChange={handleFilterChange}
                leftIcon={<Search size={18} />}
              />
            </div>
            
            {/* Custom Date Range */}
            {filters.period === 'custom' && (
              <>
                <div>
                  <Input
                    type="date"
                    id="startDate"
                    name="startDate"
                    label="Start Date"
                    value={filters.startDate || ''}
                    onChange={handleFilterChange}
                    leftIcon={<Calendar size={18} />}
                  />
                </div>
                
                <div>
                  <Input
                    type="date"
                    id="endDate"
                    name="endDate"
                    label="End Date"
                    value={filters.endDate || ''}
                    onChange={handleFilterChange}
                    leftIcon={<Calendar size={18} />}
                  />
                </div>
              </>
            )}
          </div>
        </div>
      )}
      
      {/* Activities list */}
      {loading ? (
        <div className="text-center py-8">
          <p className="text-gray-500">Loading activities...</p>
        </div>
      ) : filteredActivities.length === 0 ? (
        <div className="text-center py-8 bg-white rounded-lg shadow-md">
          <h3 className="text-lg font-medium text-gray-900 mb-2">No activities found</h3>
          <p className="text-gray-500 mb-4">
            {filters.type || filters.search || filters.period === 'custom' 
              ? 'Try adjusting your filters or' 
              : 'Start tracking your fitness journey by'}
            {' adding your first activity.'}
          </p>
          <Link to="/activities/new">
            <Button leftIcon={<Plus size={18} />}>
              Add Activity
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {filteredActivities.map(activity => (
            <ActivityCard 
              key={activity.id} 
              activity={activity} 
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ActivityList;