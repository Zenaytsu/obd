import React from 'react';
import { Modal as BootstrapModal } from 'react-bootstrap';
import { Button } from './Button';

export const Modal = ({
  show,
  onHide,
  title,
  children,
  size,
  centered = false,
  scrollable = false,
  backdrop = true,
  keyboard = true,
  className = '',
  headerClassName = '',
  bodyClassName = '',
  footerClassName = '',
  footer,
  confirmButton,
  cancelButton,
}) => {
  const defaultFooter = (
    <>
      {cancelButton && (
        <Button
          variant="secondary"
          onClick={onHide}
          {...cancelButton}
        >
          {cancelButton.text || 'Отмена'}
        </Button>
      )}
      
      {confirmButton && (
        <Button
          variant="primary"
          onClick={confirmButton.onClick}
          {...confirmButton}
        >
          {confirmButton.text || 'Подтвердить'}
        </Button>
      )}
    </>
  );

  return (
    <BootstrapModal
      show={show}
      onHide={onHide}
      size={size}
      centered={centered}
      scrollable={scrollable}
      backdrop={backdrop}
      keyboard={keyboard}
      className={className}
    >
      {title && (
        <BootstrapModal.Header closeButton className={headerClassName}>
          <BootstrapModal.Title>{title}</BootstrapModal.Title>
        </BootstrapModal.Header>
      )}
      
      <BootstrapModal.Body className={bodyClassName}>
        {children}
      </BootstrapModal.Body>
      
      {(footer || confirmButton || cancelButton) && (
        <BootstrapModal.Footer className={footerClassName}>
          {footer || defaultFooter}
        </BootstrapModal.Footer>
      )}
    </BootstrapModal>
  );
};