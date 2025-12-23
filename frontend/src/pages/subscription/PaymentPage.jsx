import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form } from 'react-bootstrap';
import { Card, Button, Spinner, Alert, Input } from '../components';
import { FaCreditCard, FaPaypal, FaApplePay, FaGooglePay, FaLock } from 'react-icons/fa';
import { useNavigate, useLocation } from 'react-router-dom';

export const PaymentPage = () => {
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [tariff, setTariff] = useState(null);
  const [cardData, setCardData] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: ''
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Получаем тариф из URL параметров
    const params = new URLSearchParams(location.search);
    const tariffId = params.get('tariff') || '2';
    
    // Симуляция загрузки тарифа
    setTimeout(() => {
      const tariffs = {
        '1': { id: 1, name: 'Бесплатный', price: 0 },
        '2': { id: 2, name: 'Премиум', price: 299 },
        '3': { id: 3, name: 'Семейный', price: 499 },
        '4': { id: 4, name: 'Студент', price: 149 }
      };
      setTariff(tariffs[tariffId] || tariffs['2']);
    }, 500);
  }, [location]);

  const validateForm = () => {
    const newErrors = {};
    
    if (paymentMethod === 'card') {
      if (!cardData.number || cardData.number.replace(/\s/g, '').length !== 16) {
        newErrors.cardNumber = 'Введите корректный номер карты (16 цифр)';
      }
      if (!cardData.name) {
        newErrors.cardName = 'Введите имя владельца карты';
      }
      if (!cardData.expiry || !/^\d{2}\/\d{2}$/.test(cardData.expiry)) {
        newErrors.cardExpiry = 'Введите срок действия в формате MM/YY';
      }
      if (!cardData.cvv || cardData.cvv.length !== 3) {
        newErrors.cardCvv = 'Введите корректный CVV код';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    
    // Симуляция процесса оплаты
    setTimeout(() => {
      setLoading(false);
      Alert.success('Оплата прошла успешно!', 'Ваша подписка активирована.');
      navigate('/subscription');
    }, 2000);
  };

  const handleCardChange = (field, value) => {
    let formattedValue = value;
    
    // Форматирование номера карты
    if (field === 'number') {
      formattedValue = value.replace(/\D/g, '').slice(0, 16);
      formattedValue = formattedValue.replace(/(\d{4})/g, '$1 ').trim();
    }
    // Форматирование срока действия
    else if (field === 'expiry') {
      formattedValue = value.replace(/\D/g, '').slice(0, 4);
      if (formattedValue.length >= 2) {
        formattedValue = formattedValue.slice(0, 2) + '/' + formattedValue.slice(2);
      }
    }
    // Форматирование CVV
    else if (field === 'cvv') {
      formattedValue = value.replace(/\D/g, '').slice(0, 3);
    }
    
    setCardData(prev => ({
      ...prev,
      [field]: formattedValue
    }));
    
    // Очистка ошибки при исправлении
    if (errors[`card${field.charAt(0).toUpperCase() + field.slice(1)}`]) {
      setErrors(prev => ({
        ...prev,
        [`card${field.charAt(0).toUpperCase() + field.slice(1)}`]: undefined
      }));
    }
  };

  if (!tariff) {
    return (
      <div className="py-5">
        <Spinner center message="Загрузка информации о тарифе..." />
      </div>
    );
  }

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col lg={8}>
          <h1 className="display-6 fw-bold mb-4">Оформление подписки</h1>
          
          <Row>
            {/* Информация о заказе */}
            <Col lg={5} className="mb-4">
              <Card title="Ваш заказ" className="sticky-top" style={{ top: '20px' }}>
                <Card.Body>
                  <div className="mb-4">
                    <h4 className="fw-bold">{tariff.name}</h4>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span>Стоимость подписки:</span>
                      <span className="h4 fw-bold text-primary">{tariff.price} ₽</span>
                    </div>
                    <div className="d-flex justify-content-between text-muted">
                      <span>Период:</span>
                      <span>1 месяц</span>
                    </div>
                  </div>
                  
                  <hr />
                  
                  <div className="mb-3">
                    <h5 className="fw-bold mb-3">Что включено:</h5>
                    <ul className="list-unstyled">
                      <li className="mb-2">
                        <FaCreditCard className="text-success me-2" />
                        Доступ ко всей музыке
                      </li>
                      <li className="mb-2">
                        <FaCreditCard className="text-success me-2" />
                        Высокое качество звука
                      </li>
                      <li className="mb-2">
                        <FaCreditCard className="text-success me-2" />
                        Офлайн-прослушивание
                      </li>
                      {tariff.id !== 1 && (
                        <>
                          <li className="mb-2">
                            <FaCreditCard className="text-success me-2" />
                            Без рекламы
                          </li>
                          <li className="mb-2">
                            <FaCreditCard className="text-success me-2" />
                            Неограниченные загрузки
                          </li>
                        </>
                      )}
                    </ul>
                  </div>
                  
                  <div className="alert alert-info">
                    <FaLock className="me-2" />
                    <small>
                      Ваши платежные данные защищены и не хранятся на наших серверах.
                      Все транзакции обрабатываются через безопасное соединение.
                    </small>
                  </div>
                </Card.Body>
              </Card>
            </Col>

            {/* Форма оплаты */}
            <Col lg={7}>
              <Card title="Способ оплаты">
                <Card.Body>
                  <Form onSubmit={handleSubmit}>
                    {/* Выбор способа оплаты */}
                    <div className="mb-4">
                      <Form.Label className="fw-bold mb-3">Выберите способ оплаты:</Form.Label>
                      <div className="d-flex flex-wrap gap-2 mb-3">
                        <Button
                          type="button"
                          variant={paymentMethod === 'card' ? 'primary' : 'outline-primary'}
                          onClick={() => setPaymentMethod('card')}
                          className="d-flex align-items-center"
                        >
                          <FaCreditCard className="me-2" />
                          Банковская карта
                        </Button>
                        <Button
                          type="button"
                          variant={paymentMethod === 'paypal' ? 'primary' : 'outline-primary'}
                          onClick={() => setPaymentMethod('paypal')}
                          className="d-flex align-items-center"
                        >
                          <FaPaypal className="me-2" />
                          PayPal
                        </Button>
                        <Button
                          type="button"
                          variant={paymentMethod === 'applepay' ? 'primary' : 'outline-primary'}
                          onClick={() => setPaymentMethod('applepay')}
                          className="d-flex align-items-center"
                        >
                          <FaApplePay className="me-2" />
                          Apple Pay
                        </Button>
                        <Button
                          type="button"
                          variant={paymentMethod === 'googlepay' ? 'primary' : 'outline-primary'}
                          onClick={() => setPaymentMethod('googlepay')}
                          className="d-flex align-items-center"
                        >
                          <FaGooglePay className="me-2" />
                          Google Pay
                        </Button>
                      </div>
                    </div>

                    {/* Форма для карты */}
                    {paymentMethod === 'card' && (
                      <>
                        <Row>
                          <Col md={12} className="mb-3">
                            <Form.Group>
                              <Form.Label>Номер карты</Form.Label>
                              <Input
                                type="text"
                                placeholder="1234 5678 9012 3456"
                                value={cardData.number}
                                onChange={(value) => handleCardChange('number', value)}
                                error={errors.cardNumber}
                                icon={FaCreditCard}
                              />
                            </Form.Group>
                          </Col>
                          
                          <Col md={6} className="mb-3">
                            <Form.Group>
                              <Form.Label>Имя владельца</Form.Label>
                              <Input
                                type="text"
                                placeholder="IVAN IVANOV"
                                value={cardData.name}
                                onChange={(value) => handleCardChange('name', value)}
                                error={errors.cardName}
                              />
                            </Form.Group>
                          </Col>
                          
                          <Col md={3} className="mb-3">
                            <Form.Group>
                              <Form.Label>Срок действия</Form.Label>
                              <Input
                                type="text"
                                placeholder="MM/YY"
                                value={cardData.expiry}
                                onChange={(value) => handleCardChange('expiry', value)}
                                error={errors.cardExpiry}
                              />
                            </Form.Group>
                          </Col>
                          
                          <Col md={3} className="mb-3">
                            <Form.Group>
                              <Form.Label>CVV</Form.Label>
                              <Input
                                type="text"
                                placeholder="123"
                                value={cardData.cvv}
                                onChange={(value) => handleCardChange('cvv', value)}
                                error={errors.cardCvv}
                              />
                            </Form.Group>
                          </Col>
                        </Row>

                        <Form.Check
                          type="checkbox"
                          label="Сохранить карту для будущих платежей"
                          className="mb-4"
                        />
                      </>
                    )}

                    {/* Для других методов оплаты */}
                    {paymentMethod !== 'card' && (
                      <Alert variant="info">
                        После нажатия "Оплатить" вы будете перенаправлены на страницу 
                        {paymentMethod === 'paypal' && ' PayPal'}
                        {paymentMethod === 'applepay' && ' Apple Pay'}
                        {paymentMethod === 'googlepay' && ' Google Pay'}
                        {' '}для завершения оплаты.
                      </Alert>
                    )}

                    {/* Промокод */}
                    <div className="mb-4">
                      <Form.Label className="fw-bold">Промокод</Form.Label>
                      <div className="input-group">
                        <Form.Control type="text" placeholder="Введите промокод" />
                        <Button variant="outline-secondary">Применить</Button>
                      </div>
                    </div>

                    {/* Итоговая сумма */}
                    <div className="mb-4 p-3 bg-light rounded">
                      <div className="d-flex justify-content-between mb-2">
                        <span>Стоимость подписки:</span>
                        <span>{tariff.price} ₽</span>
                      </div>
                      <div className="d-flex justify-content-between mb-2">
                        <span>Налог (НДС):</span>
                        <span>{Math.round(tariff.price * 0.2)} ₽</span>
                      </div>
                      <hr />
                      <div className="d-flex justify-content-between fw-bold fs-5">
                        <span>Итого к оплате:</span>
                        <span className="text-primary">{Math.round(tariff.price * 1.2)} ₽</span>
                      </div>
                    </div>

                    {/* Кнопки */}
                    <div className="d-flex gap-3">
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        fullWidth
                        loading={loading}
                        disabled={loading}
                      >
                        {loading ? 'Обработка...' : 'Оплатить'}
                      </Button>
                      
                      <Button
                        type="button"
                        variant="outline-secondary"
                        onClick={() => navigate(-1)}
                      >
                        Назад
                      </Button>
                    </div>

                    {/* Условия */}
                    <div className="mt-4">
                      <Form.Check
                        type="checkbox"
                        label={
                          <>
                            Я соглашаюсь с{' '}
                            <a href="/terms" className="text-decoration-none">
                              условиями обслуживания
                            </a>
                            {' '}и{' '}
                            <a href="/privacy" className="text-decoration-none">
                              политикой конфиденциальности
                            </a>
                          </>
                        }
                        required
                      />
                    </div>
                  </Form>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>
    </Container>
  );
};