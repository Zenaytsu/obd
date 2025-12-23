import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Button, Card } from '../components';
import { FaHome, FaSearch, FaMusic, FaExclamationTriangle } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

export const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <Container className="py-5">
      <Row className="justify-content-center text-center">
        <Col lg={8}>
          <div className="mb-5">
            <FaExclamationTriangle className="text-warning" size={100} />
            <h1 className="display-1 fw-bold text-muted mt-4">404</h1>
            <h2 className="h1 mb-4">Страница не найдена</h2>
            <p className="lead text-muted mb-5">
              К сожалению, страница, которую вы ищете, не существует или была перемещена.
              Возможно, вы ошиблись в адресе или страница была удалена.
            </p>
          </div>

          <Card className="border-0 shadow-sm mb-5">
            <Card.Body>
              <h3 className="h5 mb-4">Что можно сделать?</h3>
              <Row>
                <Col md={4} className="mb-3">
                  <div className="p-3 border rounded text-center h-100">
                    <FaHome className="text-primary mb-3" size={40} />
                    <h5>Вернуться на главную</h5>
                    <p className="text-muted small mb-3">
                      Вернитесь на главную страницу и продолжите навигацию оттуда
                    </p>
                    <Button 
                      variant="outline-primary" 
                      fullWidth
                      onClick={() => navigate('/')}
                    >
                      На главную
                    </Button>
                  </div>
                </Col>
                
                <Col md={4} className="mb-3">
                  <div className="p-3 border rounded text-center h-100">
                    <FaSearch className="text-primary mb-3" size={40} />
                    <h5>Найти музыку</h5>
                    <p className="text-muted small mb-3">
                      Используйте поиск, чтобы найти нужную песню, альбом или исполнителя
                    </p>
                    <Button 
                      variant="outline-primary" 
                      fullWidth
                      onClick={() => navigate('/search')}
                    >
                      Поиск музыки
                    </Button>
                  </div>
                </Col>
                
                <Col md={4} className="mb-3">
                  <div className="p-3 border rounded text-center h-100">
                    <FaMusic className="text-primary mb-3" size={40} />
                    <h5>Исследовать</h5>
                    <p className="text-muted small mb-3">
                      Откройте для себя новые песни и исполнителей в нашей библиотеке
                    </p>
                    <Button 
                      variant="outline-primary" 
                      fullWidth
                      onClick={() => navigate('/discover')}
                    >
                      Исследовать
                    </Button>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          <div className="text-muted">
            <p className="mb-2">Если вы считаете, что это ошибка, пожалуйста:</p>
            <div className="d-flex justify-content-center gap-3">
              <Button variant="outline-secondary" size="sm">
                Сообщить об ошибке
              </Button>
              <Button variant="outline-secondary" size="sm">
                Связаться с поддержкой
              </Button>
              <Button variant="outline-secondary" size="sm">
                Вернуться назад
              </Button>
            </div>
          </div>
        </Col>
      </Row>

      <style jsx>{`
        .display-1 {
          font-size: 8rem;
          line-height: 1;
        }
        
        @media (max-width: 768px) {
          .display-1 {
            font-size: 6rem;
          }
        }
        
        @media (max-width: 576px) {
          .display-1 {
            font-size: 4rem;
          }
        }
      `}</style>
    </Container>
  );
};