import React, { useState, useEffect } from 'react';
import { AdminLayout } from '../../components/layout/Layout';
import { Card, Button, Badge, Spinner, Input, Modal, Switch } from '../../components/ui';
import { Container, Row, Col } from 'react-bootstrap';
import { FaTag, FaPlus, FaEdit, FaTrash, FaSearch, FaCrown, FaCheck, FaTimes } from 'react-icons/fa';

const TariffsPage = () => {
  const [loading, setLoading] = useState(true);
  const [tariffs, setTariffs] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedTariff, setSelectedTariff] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('add');

  useEffect(() => {
    setTimeout(() => {
      const mockTariffs = [
        { 
          id: 1, 
          name: 'Бесплатный', 
          price: 0, 
          period: 'monthly', 
          description: 'Базовый доступ с рекламой',
          features: ['Доступ ко всем песням', 'Ограниченное качество', 'С рекламой', 'Без офлайн-режима'],
          active: true,
          subscribers: 15000,
          createdAt: '2023-01-01'
        },
        { 
          id: 2, 
          name: 'Стандарт', 
          price: 299, 
          period: 'monthly', 
          description: 'Без рекламы, лучшее качество',
          features: ['Без рекламы', 'Высокое качество', 'Офлайн-режим', '5 устройств'],
          active: true,
          subscribers: 8000,
          createdAt: '2023-01-01'
        },
        { 
          id: 3, 
          name: 'Премиум', 
          price: 499, 
          period: 'monthly', 
          description: 'Все возможности, лучшее качество',
          features: ['Без рекламы', 'Max качество', 'Неограниченный офлайн', '10 устройств', 'Ранний доступ'],
          active: true,
          subscribers: 5000,
          createdAt: '2023-01-01'
        },
        { 
          id: 4, 
          name: 'Годовой Премиум', 
          price: 4999, 
          period: 'yearly', 
          description: 'Экономия 20% при оплате за год',
          features: ['Все возможности Премиум', 'Экономия 20%', 'Приоритетная поддержка'],
          active: true,
          subscribers: 1200,
          createdAt: '2023-01-01'
        },
        { 
          id: 5, 
          name: 'Семейный', 
          price: 799, 
          period: 'monthly', 
          description: 'Для всей семьи (до 6 аккаунтов)',
          features: ['6 отдельных аккаунтов', 'Без рекламы', 'Max качество', 'Семейный плейлист'],
          active: false,
          subscribers: 300,
          createdAt: '2023-06-01'
        },
      ];
      setTariffs(mockTariffs);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredTariffs = tariffs.filter(tariff =>
    tariff.name.toLowerCase().includes(search.toLowerCase()) ||
    tariff.description.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddTariff = () => {
    setModalType('add');
    setSelectedTariff(null);
    setShowModal(true);
  };

  const handleEditTariff = (tariff) => {
    setModalType('edit');
    setSelectedTariff(tariff);
    setShowModal(true);
  };

  const handleDeleteTariff = (tariff) => {
    if (window.confirm(`Удалить тариф "${tariff.name}"?`)) {
      setTariffs(prev => prev.filter(t => t.id !== tariff.id));
    }
  };

  const handleToggleActive = (tariff) => {
    setTariffs(prev => prev.map(t => 
      t.id === tariff.id ? { ...t, active: !t.active } : t
    ));
  };

  const formatPrice = (price, period) => {
    if (price === 0) return 'Бесплатно';
    const formatted = price.toLocaleString('ru-RU');
    return period === 'yearly' 
      ? `${formatted} ₽/год` 
      : `${formatted} ₽/мес`;
  };

  const getPeriodBadge = (period) => {
    return period === 'yearly' 
      ? <Badge variant="success">Годовой</Badge>
      : <Badge variant="primary">Ежемесячный</Badge>;
  };

  if (loading) {
    return (
      <AdminLayout>
        <Container className="py-5">
          <Spinner center message="Загрузка тарифов..." />
        </Container>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <Container fluid className="py-3">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h1 className="h3 fw-bold">
              <FaTag className="me-2" />
              Управление тарифами
            </h1>
            <p className="text-muted mb-0">
              Всего: {tariffs.length} тарифов | Активных: {tariffs.filter(t => t.active).length}
            </p>
          </div>
          <Button variant="primary" onClick={handleAddTariff}>
            <FaPlus className="me-2" />
            Добавить тариф
          </Button>
        </div>

        {/* Stats */}
        <Row className="mb-4">
          <Col xl={3} lg={6} className="mb-3">
            <Card>
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="text-muted mb-2">Всего подписчиков</h6>
                    <h3 className="fw-bold mb-0">
                      {tariffs.reduce((total, t) => total + t.subscribers, 0).toLocaleString()}
                    </h3>
                  </div>
                  <div className="bg-primary bg-opacity-10 p-3 rounded-circle">
                    <FaCrown className="text-primary" size={24} />
                  </div>
                </div>
              </div>
            </Card>
          </Col>
          <Col xl={3} lg={6} className="mb-3">
            <Card>
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="text-muted mb-2">Месячный доход</h6>
                    <h3 className="fw-bold mb-0">
                      {tariffs
                        .filter(t => t.price > 0 && t.period === 'monthly')
                        .reduce((total, t) => total + (t.price * t.subscribers), 0)
                        .toLocaleString()} ₽
                    </h3>
                  </div>
                  <div className="bg-success bg-opacity-10 p-3 rounded-circle">
                    <FaCrown className="text-success" size={24} />
                  </div>
                </div>
              </div>
            </Card>
          </Col>
          <Col xl={3} lg={6} className="mb-3">
            <Card>
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="text-muted mb-2">Популярный тариф</h6>
                    <h3 className="fw-bold mb-0">
                      {tariffs.reduce((max, t) => t.subscribers > max.subscribers ? t : max, tariffs[0])?.name || '-'}
                    </h3>
                  </div>
                  <div className="bg-warning bg-opacity-10 p-3 rounded-circle">
                    <FaCrown className="text-warning" size={24} />
                  </div>
                </div>
              </div>
            </Card>
          </Col>
          <Col xl={3} lg={6} className="mb-3">
            <Card>
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="text-muted mb-2">Средний чек</h6>
                    <h3 className="fw-bold mb-0">
                      {(() => {
                        const paidTariffs = tariffs.filter(t => t.price > 0 && t.subscribers > 0);
                        const avg = paidTariffs.reduce((total, t) => total + t.price, 0) / paidTariffs.length;
                        return isNaN(avg) ? '0' : Math.round(avg).toLocaleString();
                      })()} ₽
                    </h3>
                  </div>
                  <div className="bg-info bg-opacity-10 p-3 rounded-circle">
                    <FaCrown className="text-info" size={24} />
                  </div>
                </div>
              </div>
            </Card>
          </Col>
        </Row>

        {/* Search */}
        <Card className="mb-4">
          <div className="card-body">
            <Row>
              <Col md={8}>
                <Input
                  placeholder="Поиск по названию или описанию"
                  value={search}
                  onChange={setSearch}
                  icon={FaSearch}
                />
              </Col>
              <Col md={4}>
                <Button variant="outline-secondary" fullWidth>
                  Фильтр по периоду
                </Button>
              </Col>
            </Row>
          </div>
        </Card>

        {/* Tariffs Grid */}
        <Row>
          {filteredTariffs.map((tariff) => (
            <Col key={tariff.id} xl={4} lg={6} className="mb-4">
              <Card className={`h-100 ${tariff.active ? '' : 'border-secondary'}`}>
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                      <h4 className="fw-bold mb-1">
                        {tariff.name}
                        {tariff.name.includes('Премиум') && (
                          <Badge variant="warning" pill className="ms-2">
                            <FaCrown size={10} />
                          </Badge>
                        )}
                      </h4>
                      <div className="d-flex align-items-center gap-2">
                        {getPeriodBadge(tariff.period)}
                        <Badge variant={tariff.active ? 'success' : 'secondary'}>
                          {tariff.active ? 'Активен' : 'Неактивен'}
                        </Badge>
                      </div>
                    </div>
                    <div className="bg-primary bg-opacity-10 p-3 rounded">
                      <span className="display-6 fw-bold text-primary">
                        {formatPrice(tariff.price, tariff.period)}
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-muted mb-4">
                    {tariff.description}
                  </p>
                  
                  <div className="mb-4">
                    <h6 className="fw-bold mb-3">Включает:</h6>
                    <ul className="list-unstyled">
                      {tariff.features.map((feature, index) => (
                        <li key={index} className="mb-2">
                          <FaCheck className="text-success me-2" size={12} />
                          <small>{feature}</small>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                      <div className="fw-bold">{tariff.subscribers.toLocaleString()}</div>
                      <small className="text-muted">подписчиков</small>
                    </div>
                    <small className="text-muted">
                      Создан: {tariff.createdAt}
                    </small>
                  </div>
                  
                  <div className="d-flex gap-2">
                    <Switch
                      label="Активен"
                      checked={tariff.active}
                      onChange={() => handleToggleActive(tariff)}
                      className="me-3"
                    />
                    <Button
                      variant="outline-primary"
                      size="sm"
                      onClick={() => handleEditTariff(tariff)}
                    >
                      <FaEdit className="me-1" />
                      Редактировать
                    </Button>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => handleDeleteTariff(tariff)}
                    >
                      <FaTrash />
                    </Button>
                  </div>
                </div>
              </Card>
            </Col>
          ))}
        </Row>

        {filteredTariffs.length === 0 && (
          <Card>
            <div className="card-body text-center py-5">
              <FaTag size={48} className="text-muted mb-3" />
              <h5>Тарифы не найдены</h5>
              <p className="text-muted">
                Попробуйте изменить параметры поиска
              </p>
            </div>
          </Card>
        )}

        {/* Add/Edit Tariff Modal */}
        <Modal
          show={showModal}
          onHide={() => setShowModal(false)}
          title={modalType === 'add' ? 'Добавить тариф' : 'Редактировать тариф'}
          confirmButton={{
            text: modalType === 'add' ? 'Добавить' : 'Сохранить',
            onClick: () => setShowModal(false)
          }}
          cancelButton={{
            text: 'Отмена'
          }}
          size="lg"
        >
          <Row>
            <Col md={6}>
              <div className="mb-3">
                <label className="form-label">Название тарифа</label>
                <input 
                  type="text" 
                  className="form-control" 
                  defaultValue={selectedTariff?.name || ''}
                />
              </div>
            </Col>
            <Col md={6}>
              <div className="mb-3">
                <label className="form-label">Цена (₽)</label>
                <input 
                  type="number" 
                  className="form-control" 
                  defaultValue={selectedTariff?.price || ''}
                  min="0"
                />
              </div>
            </Col>
          </Row>

          <div className="mb-3">
            <label className="form-label">Период</label>
            <select 
              className="form-select" 
              defaultValue={selectedTariff?.period || 'monthly'}
            >
              <option value="monthly">Ежемесячный</option>
              <option value="yearly">Годовой</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Описание</label>
            <textarea 
              className="form-control" 
              rows={2}
              defaultValue={selectedTariff?.description || ''}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Возможности (каждая с новой строки)</label>
            <textarea 
              className="form-control" 
              rows={4}
              defaultValue={selectedTariff?.features?.join('\n') || ''}
              placeholder="Без рекламы\nВысокое качество\nОфлайн-режим"
            />
          </div>

          <div className="mb-3">
            <div className="form-check">
              <input 
                className="form-check-input" 
                type="checkbox" 
                defaultChecked={selectedTariff?.active !== false}
              />
              <label className="form-check-label">
                Активный тариф (доступен для подписки)
              </label>
            </div>
          </div>
        </Modal>
      </Container>
    </AdminLayout>
  );
};

export default TariffsPage;