import React from 'react';
import { Badge as BootstrapBadge } from 'react-bootstrap';

export const Badge = ({
  variant = 'primary',
  children,
  className = '',
  pill = false,
  as = 'span',
}) => {
  return (
    <BootstrapBadge
      bg={variant}
      className={className}
      pill={pill}
      as={as}
    >
      {children}
    </BootstrapBadge>
  );
};