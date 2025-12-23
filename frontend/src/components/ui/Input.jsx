import React from 'react';
import { Form } from 'react-bootstrap';

export const Input = ({
  type = 'text',
  label,
  placeholder,
  value,
  onChange,
  onBlur,
  disabled = false,
  readonly = false,
  required = false,
  error,
  success,
  helperText,
  className = '',
  inputClassName = '',
  size,
  icon: Icon,
  iconPosition = 'left',
  name,
  id,
  autoComplete,
  min,
  max,
  step,
  pattern,
}) => {
  const inputId = id || name || `input-${Math.random().toString(36).substr(2, 9)}`;

  const handleChange = (e) => {
    if (onChange) {
      onChange(e.target.value);
    }
  };

  const getValidationState = () => {
    if (error) return 'error';
    if (success) return 'success';
    return undefined;
  };

  const validationState = getValidationState();
  const feedbackText = error || success || helperText;

  return (
    <Form.Group className={`mb-3 ${className}`} controlId={inputId}>
      {label && (
        <Form.Label className={required ? 'required' : ''}>
          {label}
        </Form.Label>
      )}
      
      <div className={`position-relative ${Icon ? 'has-icon' : ''}`}>
        {Icon && iconPosition === 'left' && (
          <div className="position-absolute start-0 top-50 translate-middle-y ms-3">
            <Icon />
          </div>
        )}
        
        <Form.Control
          type={type}
          placeholder={placeholder}
          value={value || ''}
          onChange={handleChange}
          onBlur={onBlur}
          disabled={disabled}
          readOnly={readonly}
          required={required}
          isInvalid={!!error}
          isValid={!!success}
          size={size}
          className={`${inputClassName} ${Icon ? (iconPosition === 'left' ? 'ps-5' : 'pe-5') : ''}`}
          name={name}
          autoComplete={autoComplete}
          min={min}
          max={max}
          step={step}
          pattern={pattern}
        />
        
        {Icon && iconPosition === 'right' && (
          <div className="position-absolute end-0 top-50 translate-middle-y me-3">
            <Icon />
          </div>
        )}
      </div>
      
      {feedbackText && (
        <Form.Control.Feedback type={validationState === 'error' ? 'invalid' : 'valid'}>
          {feedbackText}
        </Form.Control.Feedback>
      )}
    </Form.Group>
  );
};