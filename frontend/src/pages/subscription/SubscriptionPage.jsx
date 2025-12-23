import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Alert as BootstrapAlert } from 'react-bootstrap';
import { Card, Button, Alert, Spinner, Badge } from '../components';
import { FaCrown, FaCheck, FaMusic, FaHeadphones, FaDownload } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

export const SubscriptionPage = () => {
  const [loading, setLoading] = useState(true);
  const [userSubscription, setUserSubscription] = useState(null);
  const [tariffs, setTariffs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Симуляция загрузки данных
    setTimeout(() => {
      // Пример данных
      const mockTariffs = [
        {
          id: 1,
          name: 'Бесплатный',
          price: 0,
          description: 'Базовый доступ к музыке',
          features: [
            'Прослушивание музыки с рекламой',
            'Ограниченное качество звука (128kbps)',
            'Без офлайн-режима',
            'Без загрузок'
          ],
          color: 'secondary'
        },
        {
          id: 2,
          name: 'Премиум',
          price: 299,
          description: 'Полный доступ ко всем функциям',
          features: [
            'Музыка без рекламы',
            'Высокое качество звука (320kbps)',
            'Офлайн-режим доступен',
            'Неограниченные загрузки',
            'Персональные плейлисты',
            'Доступ к новинкам первым'
          ],
          color: 'warning',
          popular: true
        },
        {
          id: 3,
          name: 'Семейный',
          price: 499,
          description: 'Для всей семьи (до 6 человек)',
          features: [
            'Всё из Премиум тарифа',
            'До 6 отдельных аккаунтов',
            'Индивидуальные рекомендации',
            'Общие плейлисты',
            'Родительский контроль',
            'Скидка 17% на каждый аккаунт'
          ],
          color: 'success'
        }
      ];

      const mockSubscription = {
        id: 2,
        name: 'Премиум',
        price: 299,
        status: 'active',
        endDate: '2024-12-31',
        daysLeft: 45
      };

      setTariffs(mockTariffs);
      setUserSubscription(mockSubscription);
      setLoading(false);
    }, 1000);
  }, []);

  const handleSelectTariff = (tariffId) => {
    navigate(`/payment?tariff=${tariffId}`);
  };

  const handleManageSubscription = () => {
    // Логика управления подпиской
    console.log('Управление подпиской');
  };

  if (loading) {
    return (
      <div className="py-5">
        <Spinner center message="Загрузка информации о подписке..." />
      </div>
    );
  }

  return (
    <Container className="py-5">
      <Row className="mb-5">
        <Col>
          <h1 className="display-5 fw-bold mb-3">Ваша подписка</h1>
          <p className="lead text-muted">
            Управляйте своей музыкальной подпиской и наслаждайтесь музыкой без ограничений
          </p>
        </Col>
      </Row>

      {/* Текущая подписка */}
      {userSubscription && (
        <Row className="mb-5">
          <Col>
            <Card
              title="Текущий план"
              className="border-primary"
              headerClassName="bg-primary text-white"
            >
              <div className="p-4">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <div>
                    <h3 className="mb-1">{userSubscription.name}</h3>
                    <Badge variant="success" className="fs-6">Активна</Badge>
                  </div>
                  <div className="text-end">
                    <h2 className="text-primary">{userSubscription.price} ₽<span className="fs-6 text-muted">/месяц</span></h2>
                    <p className="text-muted mb-0">Следующее списание: через {userSubscription.daysLeft} дней</p>
                  </div>
                </div>

                <div className="mb-4">
                  <h5 className="mb-3">Преимущества вашего тарифа:</h5>
                  <Row>
                    <Col md={6}>
                      <div className="d-flex align-items-center mb-2">
                        <FaCheck className="text-success me-2" />
                        <span>Музыка без рекламы</span>
                      </div>
                      <div className="d-flex align-items-center mb-2">
                        <FaHeadphones className="text-success me-2" />
                        <span>Высокое качество звука</span>
                      </div>
                      <div className="d-flex align-items-center mb-2">
                        <FaDownload className="text-success me-2" />
                        <span>Загрузка для офлайн-прослушивания</span>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="d-flex align-items-center mb-2">
                        <FaMusic className="text-success me-2" />
                        <span>Неограниченные плейлисты</span>
                      </div>
                      <div className="d-flex align-items-center mb-2">
                        <FaCrown className="text-success me-2" />
                        <span>Ранний доступ к новинкам</span>
                      </div>
                    </Col>
                  </Row>
                </div>

                <div className="d-flex gap-3">
                  <Button variant="primary" onClick={handleManageSubscription}>
                    Управлять подпиской
                  </Button>
                  <Button variant="outline-primary">
                    Смотреть историю платежей
                  </Button>
                  <Button variant="outline-danger">
                    Отменить подписку
                  </Button>
                </div>
              </div>
            </Card>
          </Col>
        </Row>
      )}

      {/* Доступные тарифы */}
      <Row className="mb-4">
        <Col>
          <h2 className="h3 fw-bold mb-3">Выберите подходящий план</h2>
          <p className="text-muted">
            Все планы включают доступ ко всей музыкальной библиотеке
          </p>
        </Col>
      </Row>

      <Row>
        {tariffs.map((tariff) => (
          <Col key={tariff.id} lg={4} md={6} className="mb-4">
            <Card
              className={`h-100 ${tariff.popular ? 'border-warning border-2 shadow-lg' : 'border'}`}
            >
              {tariff.popular && (
                <div className="position-absolute top-0 start-50 translate-middle">
                  <Badge variant="warning" pill className="fs-6 px-3 py-2">
                    Самый популярный
                  </Badge>
                </div>
              )}
              
              <Card.Body className="d-flex flex-column p-4">
                <div className="text-center mb-4">
                  <h3 className="fw-bold">{tariff.name}</h3>
                  <div className="my-3">
                    <span className="display-4 fw-bold text-primary">{tariff.price}</span>
                    <span className="fs-4 text-muted">₽</span>
                    <span className="text-muted">/месяц</span>
                  </div>
                  <p className="text-muted">{tariff.description}</p>
                </div>

                <ul className="list-unstyled mb-4 flex-grow-1">
                  {tariff.features.map((feature, index) => (
                    <li key={index} className="mb-2">
                      <FaCheck className="text-success me-2" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  variant={tariff.id === userSubscription?.id ? 'outline-primary' : 'primary'}
                  size="lg"
                  fullWidth
                  onClick={() => handleSelectTariff(tariff.id)}
                  disabled={tariff.id === userSubscription?.id}
                >
                  {tariff.id === userSubscription?.id ? 'Текущий план' : 'Выбрать план'}
                </Button>

                {tariff.id === 1 && (
                  <p className="text-center text-muted small mt-2">
                    Бесплатно навсегда
                  </p>
                )}
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* FAQ */}
      <Row className="mt-5">
        <Col>
          <Card title="Часто задаваемые вопросы" className="border-0 shadow-sm">
            <Card.Body>
              <div className="accordion" id="subscriptionFAQ">
                {[
                  {
                    question: 'Могу ли я отменить подписку в любое время?',
                    answer: 'Да, вы можете отменить подписку в любой момент. После отмены у вас останется доступ до конца оплаченного периода.'
                  },
                  {
                    question: 'Есть ли пробный период?',
                    answer: 'Да, мы предлагаем 14-дневный пробный период для Премиум тарифа. Никаких платежей не требуется.'
                  },
                  {
                    question: 'Могу ли я изменить тариф?',
                    answer: 'Да, вы можете перейти на другой тариф в любое время. Разница в стоимости будет учтена.'
                  },
                  {
                    question: 'Доступна ли подписка в других странах?',
                    answer: 'Да, наша подписка доступна по всему миру. Цены могут отличаться в зависимости от региона.'
                  }
                ].map((item, index) => (
                  <div key={index} className="accordion-item border-0">
                    <h3 className="accordion-header">
                      <button
                        className="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target={`#faq${index}`}
                      >
                        {item.question}
                      </button>
                    </h3>
                    <div id={`faq${index}`} className="accordion-collapse collapse">
                      <div className="accordion-body">
                        {item.answer}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};