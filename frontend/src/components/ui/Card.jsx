import React from 'react';
import { Card as BootstrapCard } from 'react-bootstrap';

export const Card = ({
  title,
  subtitle,
  children,
  className = '',
  headerClassName = '',
  bodyClassName = '',
  footer,
  footerClassName = '',
  imageSrc,
  imageAlt = 'Card image',
  imageTop = true,
  border,
  bg,
  text,
  shadow = false,
}) => {
  const cardClasses = [
    className,
    border && `border-${border}`,
    bg && `bg-${bg}`,
    text && `text-${text}`,
    shadow && 'shadow',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <BootstrapCard className={cardClasses}>
      {imageSrc && imageTop && (
        <BootstrapCard.Img variant="top" src={imageSrc} alt={imageAlt} />
      )}
      
      {(title || subtitle) && (
        <BootstrapCard.Header className={headerClassName}>
          {title && <BootstrapCard.Title>{title}</BootstrapCard.Title>}
          {subtitle && <BootstrapCard.Subtitle className="text-muted">{subtitle}</BootstrapCard.Subtitle>}
        </BootstrapCard.Header>
      )}
      
      <BootstrapCard.Body className={bodyClassName}>
        {children}
      </BootstrapCard.Body>
      
      {footer && (
        <BootstrapCard.Footer className={footerClassName}>
          {footer}
        </BootstrapCard.Footer>
      )}
      
      {imageSrc && !imageTop && (
        <BootstrapCard.Img variant="bottom" src={imageSrc} alt={imageAlt} />
      )}
    </BootstrapCard>
  );
};