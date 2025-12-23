import React from 'react';
import { Form } from 'react-bootstrap';

export const TextArea = ({
  label,
  placeholder,
  value,
  onChange,
  onBlur,
  disabled = false,
  readonly = false,
  required = false,
  rows = 3,
  maxLength,
  error,
  success,
  helperText,
  className = '',
  name,
  id,
}) => {
  const textareaId = id || name || `textarea-${Math.random().toString(36).substr(2, 9)}`;

  const handleChange = (e) => {
    if (onChange) {
      onChange(e.target.value);
    }
  };

  const feedbackText = error || success || helperText;
  const showFeedback = !!feedbackText;

  return (
    <Form.Group className={`mb-3 ${className}`} controlId={textareaId}>
      {label && (
        <Form.Label className={required ? 'required' : ''}>
          {label}
        </Form.Label>
      )}
      
      <Form.Control
        as="textarea"
        placeholder={placeholder}
        value={value || ''}
        onChange={handleChange}
        onBlur={onBlur}
        disabled={disabled}
        readOnly={readonly}
        required={required}
        rows={rows}
        maxLength={maxLength}
        isInvalid={!!error}
        isValid={!!success}
        name={name}
      />
      
      {maxLength && (
        <div className="text-end text-muted small mt-1">
          {(value?.length || 0)} / {maxLength}
        </div>
      )}
      
      {showFeedback && (
        <Form.Control.Feedback type={error ? 'invalid' : 'valid'}>
          {feedbackText}
        </Form.Control.Feedback>
      )}
    </Form.Group>
  );
};