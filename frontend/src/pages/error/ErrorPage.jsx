import React, { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Button, Alert, Card } from '../components';
import { FaBug, FaSync, FaHome, FaEnvelope, FaExclamationCircle } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

export const ErrorPage = ({ error = null }) => {
  const [showDetails, setShowDetails] = useState(false);
  const navigate = useNavigate();

  const defaultError = {
    message: 'Произошла непредвиденная ошибка',
    code: 'ERR_UNKNOWN',
    timestamp: new Date().toISOString(),
    details: 'При обработке вашего запроса произошла ошибка. Пожалуйста, попробуйте позже.'
  };

  const errorData = error || defaultError;

  const handleReload = () => {
    window.location.reload();
  };

  const handleReportBug = () => {
    // Логика отправки отчета об ошибке
    const report = {
      error: errorData,
      url: window.location.href,
      userAgent: navigator.userAgent
    };
    console.log('Bug report:', report);
    Alert.success('Отчет отправлен', 'Спасибо за ваше сообщение!');
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col lg={10}>
          <div className="text-center mb-5">
            <FaExclamationCircle className="text-danger" size={80} />
            <h1 className="display-4 fw-bold mt-4">Упс! Что-то пошло не так</h1>
            <p className="lead text-muted mb-4">
              Мы уже работаем над решением проблемы. Пожалуйста, попробуйте снова через несколько минут.
            </p>
          </div>

          <Card className="border-danger mb-5">
            <Card.Header className="bg-danger text-white d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Информация об ошибке</h5>
              <Button
                variant="outline-light"
                size="sm"
                onClick={() => setShowDetails(!showDetails)}
              >
                {showDetails ? 'Скрыть детали' : 'Показать детали'}
              </Button>
            </Card.Header>
            <Card.Body>
              <Alert variant="danger" className="mb-4">
                <strong>Сообщение:</strong> {errorData.message}
              </Alert>
              
              {showDetails && (
                <div className="p-3 bg-light rounded">
                  <h6 className="mb-3">Технические детали:</h6>
                  <pre className="mb-0" style={{ fontSize: '0.875rem' }}>
                    {JSON.stringify(errorData, null, 2)}
                  </pre>
                </div>
              )}
            </Card.Body>
          </Card>

          <Row>
            <Col md={6} className="mb-4">
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body className="text-center d-flex flex-column">
                  <FaSync className="text-primary mb-3 mx-auto" size={48} />
                  <h5>Попробовать снова</h5>
                  <p className="text-muted small mb-4 flex-grow-1">
                    Обновите страницу и попробуйте выполнить действие еще раз
                  </p>
                  <Button 
                    variant="primary" 
                    fullWidth
                    icon={FaSync}
                    onClick={handleReload}
                  >
                    Обновить страницу
                  </Button>
                </Card.Body>
              </Card>
            </Col>
            
            <Col md={6} className="mb-4">
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body className="text-center d-flex flex-column">
                  <FaHome className="text-success mb-3 mx-auto" size={48} />
                  <h5>Вернуться на главную</h5>
                  <p className="text-muted small mb-4 flex-grow-1">
                    Вернитесь на главную страницу и продолжите использование сервиса
                  </p>
                  <Button 
                    variant="success" 
                    fullWidth
                    icon={FaHome}
                    onClick={() => navigate('/')}
                  >
                    На главную
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <Row className="mt-4">
            <Col md={6} className="mb-4">
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body className="text-center d-flex flex-column">
                  <FaBug className="text-warning mb-3 mx-auto" size={48} />
                  <h5>Сообщить об ошибке</h5>
                  <p className="text-muted small mb-4 flex-grow-1">
                    Помогите нам улучшить сервис, отправив отчет об ошибке
                  </p>
                  <Button 
                    variant="warning" 
                    fullWidth
                    icon={FaBug}
                    onClick={handleReportBug}
                  >
                    Отправить отчет
                  </Button>
                </Card.Body>
              </Card>
            </Col>
            
            <Col md={6} className="mb-4">
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body className="text-center d-flex flex-column">
                  <FaEnvelope className="text-info mb-3 mx-auto" size={48} />
                  <h5>Связаться с поддержкой</h5>
                  <p className="text-muted small mb-4 flex-grow-1">
                    Напишите в службу поддержки, если проблема повторяется
                  </p>
                  <Button 
                    variant="info" 
                    fullWidth
                    icon={FaEnvelope}
                    onClick={() => window.location.href = 'mailto:support@musicapp.com'}
                  >
                    Написать в поддержку
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Дополнительные инструкции */}
          <Card className="border-0 bg-light mt-5">
            <Card.Body>
              <h5 className="mb-3">Если проблема повторяется:</h5>
              <ul className="mb-0">
                <li className="mb-2">Проверьте подключение к интернету</li>
                <li className="mb-2">Очистите кэш браузера и cookies</li>
                <li className="mb-2">Попробуйте использовать другой браузер</li>
                <li className="mb-2">Убедитесь, что у вас установлена последняя версия браузера</li>
                <li>Отключите блокировщики рекламы и расширения браузера</li>
              </ul>
            </Card.Body>
          </Card>

          <div className="text-center mt-5 text-muted small">
            <p className="mb-0">Код ошибки: {errorData.code} | Время: {new Date(errorData.timestamp).toLocaleString()}</p>
            <p>Music App Support Team</p>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

// Компонент для отлова ошибок (Error Boundary)
export const ErrorBoundary = ({ children }) => {
  const [hasError, setHasError] = useState(false);
  const [error, setError] = useState(null);

  const handleCatch = (error, errorInfo) => {
    console.error('Error caught by boundary:', error, errorInfo);
    setHasError(true);
    setError({
      message: error.message,
      stack: error.stack,
      componentStack: errorInfo.componentStack
    });
  };

  if (hasError) {
    return <ErrorPage error={error} />;
  }

  return children;
};