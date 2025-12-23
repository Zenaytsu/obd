import React from 'react';
import { Alert as BootstrapAlert } from 'react-bootstrap';
import { FaInfoCircle, FaExclamationTriangle, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

export const Alert = ({
  variant,
  title,
  children,
  className = '',
  dismissible = false,
  show = true,
  onClose,
  icon: CustomIcon,
  showIcon = true,
}) => {
  if (!show) return null;

  const getDefaultIcon = () => {
    switch (variant) {
      case 'success':
        return FaCheckCircle;
      case 'danger':
        return FaTimesCircle;
      case 'warning':
        return FaExclamationTriangle;
      case 'info':
        return FaInfoCircle;
      default:
        return FaInfoCircle;
    }
  };

  const Icon = CustomIcon || getDefaultIcon();

  return (
    <BootstrapAlert
      variant={variant}
      className={className}
      dismissible={dismissible}
      onClose={onClose}
    >
      <div className="d-flex align-items-start">
        {showIcon && (
          <Icon className={`me-3 flex-shrink-0 text-${variant}`} size={24} />
        )}
        
        <div className="flex-grow-1">
          {title && <h5 className="alert-heading mb-2">{title}</h5>}
          <div className="mb-0">{children}</div>
        </div>
      </div>
    </BootstrapAlert>
  );
};