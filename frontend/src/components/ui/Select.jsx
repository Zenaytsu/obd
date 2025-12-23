import React from 'react';
import { Form } from 'react-bootstrap';

export const Select = ({
  label,
  options,
  value,
  onChange,
  onBlur,
  disabled = false,
  required = false,
  error,
  success,
  helperText,
  className = '',
  placeholder = 'Выберите вариант',
  name,
  id,
  size,
  multiple = false,
}) => {
  const selectId = id || name || `select-${Math.random().toString(36).substr(2, 9)}`;

  const handleChange = (e) => {
    if (onChange) {
      const selectedValue = multiple
        ? Array.from(e.target.selectedOptions).map(option => option.value)
        : e.target.value;
      onChange(selectedValue);
    }
  };

  const feedbackText = error || success || helperText;
  const showFeedback = !!feedbackText;

  return (
    <Form.Group className={`mb-3 ${className}`} controlId={selectId}>
      {label && (
        <Form.Label className={required ? 'required' : ''}>
          {label}
        </Form.Label>
      )}
      
      <Form.Select
        value={value}
        onChange={handleChange}
        onBlur={onBlur}
        disabled={disabled}
        required={required}
        isInvalid={!!error}
        isValid={!!success}
        size={size}
        name={name}
        multiple={multiple}
      >
        {!multiple && placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </option>
        ))}
      </Form.Select>
      
      {showFeedback && (
        <Form.Control.Feedback type={error ? 'invalid' : 'valid'}>
          {feedbackText}
        </Form.Control.Feedback>
      )}
    </Form.Group>
  );
};