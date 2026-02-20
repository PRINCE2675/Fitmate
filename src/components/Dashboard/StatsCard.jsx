import React from 'react';
import classNames from 'classnames';
import Card from '../UI/Card';

/**
 * StatsCard component for displaying statistics
 * 
 * @param {Object} props - Component props
 * @param {string} props.title - Card title
 * @param {string|number} props.value - Main value to display
 * @param {React.ReactNode} props.icon - Icon to display
 * @param {string} [props.change] - Change value (e.g., "+10%")
 * @param {boolean} [props.isPositive] - Whether the change is positive
 * @param {string} [props.subtitle] - Subtitle or description
 * @param {string} [props.color='blue'] - Color theme (blue, green, yellow, red, purple)
 * @param {string} [props.className] - Additional CSS classes
 */
const StatsCard = ({
  title,
  value,
  icon,
  change,
  isPositive,
  subtitle,
  color = 'blue',
  className,
  ...rest
}) => {
  // Color classes
  const colorClasses = {
    blue: {
      icon: 'bg-blue-100 text-blue-600',
      change: {
        positive: 'text-green-600 bg-green-100',
        negative: 'text-red-600 bg-red-100'
      }
    },
    green: {
      icon: 'bg-green-100 text-green-600',
      change: {
        positive: 'text-green-600 bg-green-100',
        negative: 'text-red-600 bg-red-100'
      }
    },
    yellow: {
      icon: 'bg-yellow-100 text-yellow-600',
      change: {
        positive: 'text-green-600 bg-green-100',
        negative: 'text-red-600 bg-red-100'
      }
    },
    red: {
      icon: 'bg-red-100 text-red-600',
      change: {
        positive: 'text-green-600 bg-green-100',
        negative: 'text-red-600 bg-red-100'
      }
    },
    purple: {
      icon: 'bg-purple-100 text-purple-600',
      change: {
        positive: 'text-green-600 bg-green-100',
        negative: 'text-red-600 bg-red-100'
      }
    }
  };
  
  // Get color classes or default to blue
  const selectedColor = colorClasses[color] || colorClasses.blue;
  
  // Icon classes
  const iconClasses = classNames(
    'p-3 rounded-full',
    selectedColor.icon
  );
  
  // Change classes
  const changeClasses = classNames(
    'text-xs font-medium px-2 py-1 rounded-full',
    isPositive ? selectedColor.change.positive : selectedColor.change.negative
  );
  
  return (
    <Card className={classNames('h-full', className)} {...rest}>
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-medium text-gray-500">{title}</h3>
          <div className="mt-1 flex items-baseline">
            <p className="text-2xl font-semibold text-gray-900">{value}</p>
            {change && (
              <p className={classNames('ml-2', changeClasses)}>
                {isPositive ? '↑' : '↓'} {change}
              </p>
            )}
          </div>
          {subtitle && (
            <p className="mt-1 text-sm text-gray-500">{subtitle}</p>
          )}
        </div>
        {icon && (
          <div className={iconClasses}>
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
};

export default StatsCard;