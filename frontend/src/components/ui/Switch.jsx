import React from 'react';
import { Form } from 'react-bootstrap';

export const Switch = ({
  label,
  checked = false,
  onChange,
  disabled = false,
  required = false,
  error,
  className = '',
  name,
  id,
  size,
}) => {
  const switchId = id || name || `switch-${Math.random().toString(36).substr(2, 9)}`;

  const handleChange = (e) => {
    if (onChange) {
      onChange(e.target.checked);
    }
  };

  return (
    <Form.Group className={`mb-3 ${className}`} controlId={switchId}>
      <Form.Check
        type="switch"
        label={label}
        checked={checked}
        onChange={handleChange}
        disabled={disabled}
        required={required}
        isInvalid={!!error}
        name={name}
        size={size}
      />
      
      {error && (
        <Form.Control.Feedback type="invalid">
          {error}
        </Form.Control.Feedback>
      )}
    </Form.Group>
  );
};