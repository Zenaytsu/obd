import React, { useEffect } from 'react';
import { Form } from 'react-bootstrap';

export const Checkbox = ({
  label,
  checked = false,
  onChange,
  disabled = false,
  required = false,
  error,
  className = '',
  name,
  id,
  inline = false,
  indeterminate = false,
}) => {
  const checkboxId = id || name || `checkbox-${Math.random().toString(36).substr(2, 9)}`;

  const handleChange = (e) => {
    if (onChange) {
      onChange(e.target.checked);
    }
  };

  useEffect(() => {
    if (indeterminate) {
      const checkbox = document.getElementById(checkboxId);
      if (checkbox) {
        checkbox.indeterminate = true;
      }
    }
  }, [indeterminate, checkboxId]);

  return (
    <Form.Group className={`mb-3 ${className}`} controlId={checkboxId}>
      <Form.Check
        type="checkbox"
        label={label}
        checked={checked}
        onChange={handleChange}
        disabled={disabled}
        required={required}
        isInvalid={!!error}
        inline={inline}
        name={name}
      />
      
      {error && (
        <Form.Control.Feedback type="invalid">
          {error}
        </Form.Control.Feedback>
      )}
    </Form.Group>
  );
};