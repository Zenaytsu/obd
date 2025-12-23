import React from 'react';
import { Spinner as BootstrapSpinner } from 'react-bootstrap';

export const Spinner = ({
  variant = 'primary',
  size,
  animation = 'border',
  className = '',
  center = false,
  fullScreen = false,
  message,
}) => {
  const spinner = (
    <div className={`${center || fullScreen ? 'd-flex flex-column align-items-center justify-content-center' : ''}`}>
      <BootstrapSpinner
        animation={animation}
        variant={variant}
        size={size}
        role="status"
        className={className}
      >
        <span className="visually-hidden">Loading...</span>
      </BootstrapSpinner>
      
      {message && (
        <div className={`mt-2 ${fullScreen ? 'text-center' : ''}`}>
          {message}
        </div>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="position-fixed top-0 left-0 w-100 h-100 d-flex align-items-center justify-content-center bg-white bg-opacity-75 z-3">
        {spinner}
      </div>
    );
  }

  return spinner;
};