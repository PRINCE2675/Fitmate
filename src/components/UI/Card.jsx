import React from 'react';
import classNames from 'classnames';

/**
 * Card component for consistent card layouts
 * 
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Card content
 * @param {string} [props.title] - Card title
 * @param {React.ReactNode} [props.icon] - Icon to display next to title
 * @param {React.ReactNode} [props.action] - Action element (e.g., button) to display in header
 * @param {string} [props.className] - Additional CSS classes for the card
 * @param {string} [props.headerClassName] - Additional CSS classes for the header
 * @param {string} [props.bodyClassName] - Additional CSS classes for the body
 * @param {boolean} [props.noPadding=false] - Whether to remove padding from the card body
 * @param {boolean} [props.noShadow=false] - Whether to remove shadow from the card
 * @param {Function} [props.onClick] - Click handler for the entire card
 */
const Card = ({
  children,
  title,
  icon,
  action,
  className,
  headerClassName,
  bodyClassName,
  noPadding = false,
  noShadow = false,
  onClick,
  ...rest
}) => {
  // Base card classes
  const cardClasses = classNames(
    'bg-white rounded-lg overflow-hidden',
    !noShadow && 'shadow-md',
    onClick && 'cursor-pointer transition-transform hover:scale-[1.01]',
    className
  );
  
  // Header classes
  const headerClasses = classNames(
    'px-6 py-4 border-b border-gray-100',
    headerClassName
  );
  
  // Body classes
  const bodyClasses = classNames(
    !noPadding && 'p-6',
    bodyClassName
  );
  
  return (
    <div 
      className={cardClasses} 
      onClick={onClick}
      {...rest}
    >
      {(title || action) && (
        <div className={headerClasses}>
          <div className="flex justify-between items-center">
            {title && (
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                {icon && <span className="mr-2">{icon}</span>}
                {title}
              </h3>
            )}
            {action && <div>{action}</div>}
          </div>
        </div>
      )}
      <div className={bodyClasses}>
        {children}
      </div>
    </div>
  );
};

export default Card;