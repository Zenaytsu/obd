import React from 'react';
import { Button as BootstrapButton } from 'react-bootstrap';

export const Button = ({
  variant = 'primary',
  size,
  type = 'button',
  disabled = false,
  loading = false,
  fullWidth = false,
  onClick,
  children,
  className = '',
  icon: Icon,
  iconPosition = 'left',
}) => {
  const buttonClass = `${className} ${fullWidth ? 'w-100' : ''}`;
  
  return (
    <BootstrapButton
      variant={variant}
      size={size}
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={buttonClass}
    >
      {loading ? (
        <>
          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
          {children}
        </>
      ) : (
        <>
          {Icon && iconPosition === 'left' && <Icon className="me-2" />}
          {children}
          {Icon && iconPosition === 'right' && <Icon className="ms-2" />}
        </>
      )}
    </BootstrapButton>
  );
};

export const IconButton = ({
  icon: Icon,
  iconSize = 20,
  label,
  showLabel = false,
  variant = 'outline-secondary',
  size = 'sm',
  ...props
}) => {
  return (
    <Button
      variant={variant}
      size={size}
      {...props}
    >
      <Icon size={iconSize} />
      {showLabel && label && <span className="ms-2">{label}</span>}
    </Button>
  );
};