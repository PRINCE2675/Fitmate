import React, { forwardRef } from 'react';
import classNames from 'classnames';

/**
 * Input component for form inputs
 * 
 * @param {Object} props - Component props
 * @param {string} [props.type='text'] - Input type
 * @param {string} [props.id] - Input ID
 * @param {string} [props.name] - Input name
 * @param {string} [props.label] - Input label
 * @param {string} [props.placeholder] - Input placeholder
 * @param {string} [props.value] - Input value
 * @param {Function} [props.onChange] - Change handler
 * @param {Function} [props.onBlur] - Blur handler
 * @param {boolean} [props.disabled=false] - Whether input is disabled
 * @param {boolean} [props.required=false] - Whether input is required
 * @param {boolean} [props.readOnly=false] - Whether input is read-only
 * @param {string} [props.error] - Error message
 * @param {boolean} [props.success=false] - Whether input has success state
 * @param {React.ReactNode} [props.leftIcon] - Icon to display on the left
 * @param {React.ReactNode} [props.rightIcon] - Icon to display on the right
 * @param {string} [props.helperText] - Helper text to display below input
 * @param {string} [props.className] - Additional CSS classes
 * @param {string} [props.inputClassName] - Additional CSS classes for the input element
 * @param {string} [props.labelClassName] - Additional CSS classes for the label
 */
const Input = forwardRef(({
  type = 'text',
  id,
  name,
  label,
  placeholder,
  value,
  onChange,
  onBlur,
  disabled = false,
  required = false,
  readOnly = false,
  error,
  success = false,
  leftIcon,
  rightIcon,
  helperText,
  className,
  inputClassName,
  labelClassName,
  ...rest
}, ref) => {
  // Generate an ID if not provided
  const inputId = id || `input-${name || Math.random().toString(36).substr(2, 9)}`;
  
  // Base container classes
  const containerClasses = classNames(
    'w-full',
    className
  );
  
  // Label classes
  const labelClasses = classNames(
    'block text-sm font-medium text-gray-700 mb-1',
    labelClassName
  );
  
  // Input wrapper classes (for icons)
  const inputWrapperClasses = classNames(
    'relative rounded-md shadow-sm'
  );
  
  // Input classes
  const inputClasses = classNames(
    'block w-full px-3 py-2 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-0 sm:text-sm',
    {
      'border-red-300 text-red-900 placeholder-red-300 focus:ring-red-500 focus:border-red-500': error,
      'border-green-300 text-green-900 placeholder-green-300 focus:ring-green-500 focus:border-green-500': success && !error,
      'border-gray-300 focus:ring-blue-500 focus:border-blue-500': !error && !success,
      'bg-gray-100 cursor-not-allowed': disabled || readOnly,
      'pl-10': leftIcon,
      'pr-10': rightIcon
    },
    inputClassName
  );
  
  // Icon classes
  const iconClasses = 'absolute inset-y-0 flex items-center pointer-events-none text-gray-400';
  const leftIconClasses = classNames(iconClasses, 'left-0 pl-3');
  const rightIconClasses = classNames(iconClasses, 'right-0 pr-3');
  
  // Error and helper text classes
  const messageClasses = classNames(
    'mt-1 text-sm',
    {
      'text-red-600': error,
      'text-gray-500': !error && helperText
    }
  );
  
  return (
    <div className={containerClasses}>
      {label && (
        <label htmlFor={inputId} className={labelClasses}>
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <div className={inputWrapperClasses}>
        {leftIcon && (
          <div className={leftIconClasses}>
            {leftIcon}
          </div>
        )}
        
        <input
          ref={ref}
          type={type}
          id={inputId}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          readOnly={readOnly}
          required={required}
          className={inputClasses}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
          {...rest}
        />
        
        {rightIcon && (
          <div className={rightIconClasses}>
            {rightIcon}
          </div>
        )}
      </div>
      
      {(error || helperText) && (
        <p 
          className={messageClasses}
          id={error ? `${inputId}-error` : `${inputId}-helper`}
        >
          {error || helperText}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;