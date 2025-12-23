import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Table } from 'react-bootstrap';
import { Card, Button, Spinner, Badge, Alert } from '../components';
import { FaCheck, FaTimes, FaCrown, FaUsers, FaStar } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

export const TariffsPage = () => {
  const [loading, setLoading] = useState(true);
  const [tariffs, setTariffs] = useState([]);
  const [comparison, setComparison] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => {
      const mockTariffs = [
        {
          id: 1,
          name: 'Бесплатный',
          price: 0,
          period: 'навсегда',
          features: {
            quality: '128kbps',
            offline: false,
            downloads: 0,
            devices: 1,
            adFree: false,
            earlyAccess: false,
            playlists: 5,
            maxQuality: 'Стандартное'
          }
        },
        {
          id: 2,
          name: 'Премиум',
          price: 299,
          period: 'в месяц',
          popular: true,
          features: {
            quality: '320kbps',
            offline: true,
            downloads: 100,
            devices: 3,
            adFree: true,
            earlyAccess: true,
            playlists: '∞',
            maxQuality: 'Высокое'
          }
        },
        {
          id: 3,
          name: 'Семейный',
          price: 499,
          period: 'в месяц',
          features: {
            quality: '320kbps',
            offline: true,
            downloads: 500,
            devices: 6,
            adFree: true,
            earlyAccess: true,
            playlists: '∞',
            maxQuality: 'Высокое'
          }
        },
        {
          id: 4,
          name: 'Студент',
          price: 149,
          period: 'в месяц',
          discount: '50%',
          features: {
            quality: '320kbps',
            offline: true,
            downloads: 50,
            devices: 2,
            adFree: true,
            earlyAccess: false,
            playlists: 50,
            maxQuality: 'Высокое'
          }
        }
      ];
      setTariffs(mockTariffs);
      setLoading(false);
    }, 800);
  }, []);

  const handleSelectTariff = (tariffId) => {
    navigate(`/payment?tariff=${tariffId}`);
  };

  const renderFeatureIcon = (value) => {
    if (value === true || value === '∞' || value === 'Высокое') {
      return <FaCheck className="text-success" />;
    } else if (value === false || value === 0) {
      return <FaTimes className="text-danger" />;
    }
    return value;
  };

  if (loading) {
    return (
      <div className="py-5">
        <Spinner center message="Загрузка тарифов..." />
      </div>
    );
  }

  return (
    <Container className="py-5">
      <Row className="mb-5 text-center">
        <Col>
          <h1 className="display-5 fw-bold mb-3">Выберите свой идеальный план</h1>
          <p className="lead text-muted mb-4">
            Все планы включают полный доступ к нашей музыкальной библиотеке
          </p>
          
          <div className="d-flex justify-content-center gap-3 mb-4">
            <Button
              variant={comparison ? 'outline-primary' : 'primary'}
              onClick={() => setComparison(false)}
            >
              Просмотр тарифов
            </Button>
            <Button
              variant={comparison ? 'primary' : 'outline-primary'}
              onClick={() => setComparison(true)}
            >
              Сравнение тарифов
            </Button>
          </div>
        </Col>
      </Row>

      {!comparison ? (
        // Карточки тарифов
        <Row>
          {tariffs.map((tariff) => (
            <Col key={tariff.id} lg={3} md={6} className="mb-4">
              <Card
                className={`h-100 ${tariff.popular ? 'border-warning border-2' : ''}`}
              >
                {tariff.popular && (
                  <div className="position-absolute top-0 start-50 translate-middle mt-2">
                    <Badge variant="warning" pill className="px-3">
                      <FaStar className="me-1" /> Популярный
                    </Badge>
                  </div>
                )}
                
                {tariff.discount && (
                  <div className="position-absolute top-0 end-0 m-3">
                    <Badge variant="danger" className="fs-6">
                      {tariff.discount}
                    </Badge>
                  </div>
                )}

                <Card.Body className="d-flex flex-column p-4">
                  <div className="text-center mb-4">
                    <h3 className="fw-bold mb-2">{tariff.name}</h3>
                    <div className="my-3">
                      <span className="display-4 fw-bold text-primary">{tariff.price}</span>
                      <span className="fs-4 text-muted">₽</span>
                      <span className="text-muted">/{tariff.period}</span>
                    </div>
                  </div>

                  <ul className="list-unstyled mb-4 flex-grow-1">
                    <li className="mb-2">
                      <FaCheck className="text-success me-2" />
                      Качество: {tariff.features.quality}
                    </li>
                    <li className="mb-2">
                      {tariff.features.offline ? (
                        <FaCheck className="text-success me-2" />
                      ) : (
                        <FaTimes className="text-danger me-2" />
                      )}
                      Офлайн-режим
                    </li>
                    <li className="mb-2">
                      {tariff.features.downloads > 0 ? (
                        <FaCheck className="text-success me-2" />
                      ) : (
                        <FaTimes className="text-danger me-2" />
                      )}
                      Загрузок: {tariff.features.downloads}
                    </li>
                    <li className="mb-2">
                      <FaCheck className="text-success me-2" />
                      Устройств: {tariff.features.devices}
                    </li>
                    <li className="mb-2">
                      {tariff.features.adFree ? (
                        <FaCheck className="text-success me-2" />
                      ) : (
                        <FaTimes className="text-danger me-2" />
                      )}
                      Без рекламы
                    </li>
                  </ul>

                  <Button
                    variant={tariff.popular ? 'warning' : 'primary'}
                    size="lg"
                    fullWidth
                    onClick={() => handleSelectTariff(tariff.id)}
                  >
                    Выбрать план
                  </Button>

                  {tariff.id === 1 && (
                    <p className="text-center text-muted small mt-2">
                      Начните бесплатно
                    </p>
                  )}
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      ) : (
        // Таблица сравнения
        <Card className="border-0 shadow-sm">
          <Card.Body className="p-0">
            <div className="table-responsive">
              <Table className="mb-0">
                <thead className="table-light">
                  <tr>
                    <th style={{ width: '25%' }}>Функции</th>
                    {tariffs.map((tariff) => (
                      <th key={tariff.id} className="text-center">
                        <div className="py-3">
                          <h5 className="mb-1">{tariff.name}</h5>
                          <div>
                            <span className="h4 fw-bold">{tariff.price}₽</span>
                            <small className="text-muted">/{tariff.period}</small>
                          </div>
                          {tariff.discount && (
                            <Badge variant="danger" className="mt-1">
                              {tariff.discount}
                            </Badge>
                          )}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { label: 'Качество звука', key: 'quality' },
                    { label: 'Офлайн-режим', key: 'offline' },
                    { label: 'Загрузки в месяц', key: 'downloads' },
                    { label: 'Количество устройств', key: 'devices' },
                    { label: 'Без рекламы', key: 'adFree' },
                    { label: 'Ранний доступ к новинкам', key: 'earlyAccess' },
                    { label: 'Максимальное качество', key: 'maxQuality' },
                    { label: 'Количество плейлистов', key: 'playlists' }
                  ].map((feature, idx) => (
                    <tr key={idx}>
                      <td className="fw-semibold">{feature.label}</td>
                      {tariffs.map((tariff) => (
                        <td key={`${tariff.id}-${feature.key}`} className="text-center align-middle">
                          <div className="py-2">
                            {renderFeatureIcon(tariff.features[feature.key])}
                          </div>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
                <tfoot className="table-light">
                  <tr>
                    <td></td>
                    {tariffs.map((tariff) => (
                      <td key={`footer-${tariff.id}`} className="text-center py-3">
                        <Button
                          variant={tariff.popular ? 'warning' : 'primary'}
                          onClick={() => handleSelectTariff(tariff.id)}
                        >
                          Выбрать
                        </Button>
                      </td>
                    ))}
                  </tr>
                </tfoot>
              </Table>
            </div>
          </Card.Body>
        </Card>
      )}

      {/* Дополнительная информация */}
      <Row className="mt-5">
        <Col md={6} className="mb-4">
          <Alert variant="info" title="Студенческая скидка">
            <p>
              Студенты получают скидку 50% на Премиум тариф. Для активации требуется подтверждение 
              статуса студента через учебное заведение.
            </p>
            <Button variant="outline-info" size="sm">
              Подробнее о студенческой подписке
            </Button>
          </Alert>
        </Col>
        <Col md={6} className="mb-4">
          <Alert variant="success" title="Семейная подписка">
            <p>
              Семейный тариф позволяет добавить до 6 участников. Каждый получает отдельный аккаунт 
              с персональными рекомендациями.
            </p>
            <Button variant="outline-success" size="sm">
              Управлять семейным доступом
            </Button>
          </Alert>
        </Col>
      </Row>
    </Container>
  );
};