import React from 'react';
import { Form } from 'react-bootstrap';

export const Radio = ({
  label,
  options,
  value,
  onChange,
  disabled = false,
  required = false,
  error,
  className = '',
  name,
  id,
  inline = false,
}) => {
  const radioGroupId = id || name || `radio-${Math.random().toString(36).substr(2, 9)}`;

  const handleChange = (e) => {
    if (onChange) {
      onChange(e.target.value);
    }
  };

  return (
    <Form.Group className={`mb-3 ${className}`} controlId={radioGroupId}>
      {label && (
        <Form.Label className={`mb-2 ${required ? 'required' : ''}`}>
          {label}
        </Form.Label>
      )}
      
      {options.map((option, index) => (
        <Form.Check
          key={`${option.value}-${index}`}
          type="radio"
          id={`${radioGroupId}-${option.value}`}
          label={option.label}
          value={option.value}
          checked={value === option.value}
          onChange={handleChange}
          disabled={disabled || option.disabled}
          required={required}
          isInvalid={!!error}
          inline={inline}
          name={name}
        />
      ))}
      
      {error && (
        <Form.Control.Feedback type="invalid">
          {error}
        </Form.Control.Feedback>
      )}
    </Form.Group>
  );
};