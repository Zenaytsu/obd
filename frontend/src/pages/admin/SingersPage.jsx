import React, { useState, useEffect } from 'react';
import { AdminLayout } from '../../components/layout/Layout';
import { Card, Button, Badge, Spinner, Input, Modal, Select, Alert } from '../../components/ui';
import { Container, Row, Col } from 'react-bootstrap';
import { FaUser, FaPlus, FaEdit, FaTrash, FaSearch, FaMusic, FaChartLine, FaCheck, FaTimes } from 'react-icons/fa';

const SingersPage = () => {
  const [loading, setLoading] = useState(true);
  const [singers, setSingers] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [selectedSinger, setSelectedSinger] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('add');

  useEffect(() => {
    setTimeout(() => {
      const mockSingers = Array.from({ length: 30 }, (_, i) => ({
        id: i + 1,
        name: `Исполнитель ${i + 1}`,
        stageName: `Stage Name ${i + 1}`,
        email: `singer${i + 1}@example.com`,
        genre: ['Pop', 'Rock', 'Hip Hop', 'Electronic', 'Jazz', 'Classical'][i % 6],
        songs: 20 + i * 3,
        albums: Math.floor(i / 3) + 1,
        followers: 10000 + i * 2000,
        verified: i % 3 === 0,
        status: i % 10 === 0 ? 'pending' : 'active',
        joinedDate: `2024-01-${(i % 30) + 1}`
      }));
      setSingers(mockSingers);
      setLoading(false);
    }, 1500);
  }, []);

  const filteredSingers = singers.filter(singer => {
    if (search && !singer.name.toLowerCase().includes(search.toLowerCase()) && 
        !singer.stageName.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    if (filter !== 'all' && singer.genre !== filter && singer.status !== filter) {
      if (filter === 'verified') return singer.verified;
      if (filter === 'pending' || filter === 'active') return singer.status === filter;
      return singer.genre === filter;
    }
    return true;
  });

  const handleAddSinger = () => {
    setModalType('add');
    setSelectedSinger(null);
    setShowModal(true);
  };

  const handleEditSinger = (singer) => {
    setModalType('edit');
    setSelectedSinger(singer);
    setShowModal(true);
  };

  const handleDeleteSinger = (singer) => {
    if (window.confirm(`Удалить исполнителя "${singer.name}"?`)) {
      setSingers(prev => prev.filter(s => s.id !== singer.id));
    }
  };

  const handleVerifySinger = (singer) => {
    setSingers(prev => prev.map(s => 
      s.id === singer.id ? { ...s, verified: !s.verified } : s
    ));
  };

  const handleApproveSinger = (singer) => {
    setSingers(prev => prev.map(s => 
      s.id === singer.id ? { ...s, status: 'active' } : s
    ));
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'active': return <Badge variant="success">Активен</Badge>;
      case 'pending': return <Badge variant="warning">На проверке</Badge>;
      case 'inactive': return <Badge variant="secondary">Неактивен</Badge>;
      default: return <Badge variant="secondary">{status}</Badge>;
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <Container className="py-5">
          <Spinner center message="Загрузка исполнителей..." />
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
              <FaUser className="me-2" />
              Управление исполнителями
            </h1>
            <p className="text-muted mb-0">
              Всего: {singers.length} исполнителей | Проверенных: {singers.filter(s => s.verified).length}
            </p>
          </div>
          <Button variant="primary" onClick={handleAddSinger}>
            <FaPlus className="me-2" />
            Добавить исполнителя
          </Button>
        </div>

        {/* Stats */}
        <Row className="mb-4">
          <Col xl={3} lg={6} className="mb-3">
            <Card>
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="text-muted mb-2">Все исполнители</h6>
                    <h3 className="fw-bold mb-0">{singers.length}</h3>
                  </div>
                  <div className="bg-primary bg-opacity-10 p-3 rounded-circle">
                    <FaUser className="text-primary" size={24} />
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
                    <h6 className="text-muted mb-2">Проверенные</h6>
                    <h3 className="fw-bold mb-0">{singers.filter(s => s.verified).length}</h3>
                  </div>
                  <div className="bg-success bg-opacity-10 p-3 rounded-circle">
                    <FaCheck className="text-success" size={24} />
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
                    <h6 className="text-muted mb-2">Всего песен</h6>
                    <h3 className="fw-bold mb-0">{singers.reduce((total, s) => total + s.songs, 0)}</h3>
                  </div>
                  <div className="bg-info bg-opacity-10 p-3 rounded-circle">
                    <FaMusic className="text-info" size={24} />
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
                    <h6 className="text-muted mb-2">Всего альбомов</h6>
                    <h3 className="fw-bold mb-0">{singers.reduce((total, s) => total + s.albums, 0)}</h3>
                  </div>
                  <div className="bg-warning bg-opacity-10 p-3 rounded-circle">
                    <FaChartLine className="text-warning" size={24} />
                  </div>
                </div>
              </div>
            </Card>
          </Col>
        </Row>

        {/* Filters */}
        <Card className="mb-4">
          <div className="card-body">
            <Row className="g-3">
              <Col md={5}>
                <Input
                  placeholder="Поиск по имени или сценическому имени"
                  value={search}
                  onChange={setSearch}
                  icon={FaSearch}
                />
              </Col>
              <Col md={3}>
                <Select
                  placeholder="Жанр"
                  options={[
                    { value: 'all', label: 'Все жанры' },
                    ...[...new Set(singers.map(s => s.genre))].map(genre => ({
                      value: genre,
                      label: genre
                    }))
                  ]}
                  value={filter}
                  onChange={setFilter}
                />
              </Col>
              <Col md={2}>
                <Select
                  placeholder="Статус"
                  options={[
                    { value: 'all', label: 'Все' },
                    { value: 'verified', label: 'Проверенные' },
                    { value: 'active', label: 'Активные' },
                    { value: 'pending', label: 'На проверке' }
                  ]}
                  value={filter}
                  onChange={setFilter}
                />
              </Col>
              <Col md={2}>
                <Button variant="outline-secondary" fullWidth>
                  Сбросить фильтры
                </Button>
              </Col>
            </Row>
          </div>
        </Card>

        {/* Singers Grid */}
        <Row>
          {filteredSingers.map((singer) => (
            <Col key={singer.id} xl={3} lg={4} md={6} className="mb-4">
              <Card className="h-100">
                <div className="card-body">
                  <div className="text-center mb-3">
                    <div className="bg-light rounded-circle mx-auto d-flex align-items-center justify-content-center"
                         style={{ width: '80px', height: '80px' }}>
                      <FaUser size={32} className="text-muted" />
                    </div>
                  </div>
                  
                  <div className="text-center mb-3">
                    <h5 className="fw-bold mb-1">
                      {singer.name}
                      {singer.verified && (
                        <Badge variant="primary" pill className="ms-2">
                          <FaCheck size={10} />
                        </Badge>
                      )}
                    </h5>
                    <p className="text-muted mb-0">
                      {singer.stageName}
                    </p>
                    <Badge variant="secondary" className="mt-2">{singer.genre}</Badge>
                  </div>

                  <div className="row text-center mb-3">
                    <div className="col-4">
                      <div className="fw-bold">{singer.songs}</div>
                      <small className="text-muted">Песен</small>
                    </div>
                    <div className="col-4">
                      <div className="fw-bold">{singer.albums}</div>
                      <small className="text-muted">Альбомов</small>
                    </div>
                    <div className="col-4">
                      <div className="fw-bold">{(singer.followers / 1000).toFixed(1)}K</div>
                      <small className="text-muted">Подписчиков</small>
                    </div>
                  </div>

                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <small className="text-muted">
                      {getStatusBadge(singer.status)}
                    </small>
                    <small className="text-muted">
                      Добавлен: {singer.joinedDate}
                    </small>
                  </div>

                  <div className="d-flex gap-2">
                    {singer.status === 'pending' && (
                      <Button
                        variant="outline-success"
                        size="sm"
                        className="flex-grow-1"
                        onClick={() => handleApproveSinger(singer)}
                      >
                        Одобрить
                      </Button>
                    )}
                    <Button
                      variant="outline-primary"
                      size="sm"
                      onClick={() => handleEditSinger(singer)}
                    >
                      <FaEdit />
                    </Button>
                    <Button
                      variant="outline-secondary"
                      size="sm"
                      onClick={() => handleVerifySinger(singer)}
                    >
                      {singer.verified ? <FaTimes /> : <FaCheck />}
                    </Button>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => handleDeleteSinger(singer)}
                    >
                      <FaTrash />
                    </Button>
                  </div>
                </div>
              </Card>
            </Col>
          ))}
        </Row>

        {filteredSingers.length === 0 && (
          <Card>
            <div className="card-body text-center py-5">
              <FaUser size={48} className="text-muted mb-3" />
              <h5>Исполнители не найдены</h5>
              <p className="text-muted">
                Попробуйте изменить параметры поиска
              </p>
            </div>
          </Card>
        )}

        {/* Add/Edit Singer Modal */}
        <Modal
          show={showModal}
          onHide={() => setShowModal(false)}
          title={modalType === 'add' ? 'Добавить исполнителя' : 'Редактировать исполнителя'}
          confirmButton={{
            text: modalType === 'add' ? 'Добавить' : 'Сохранить',
            onClick: () => setShowModal(false)
          }}
          cancelButton={{
            text: 'Отмена'
          }}
        >
          <div className="mb-3">
            <label className="form-label">Имя</label>
            <input type="text" className="form-control" />
          </div>

          <div className="mb-3">
            <label className="form-label">Сценическое имя</label>
            <input type="text" className="form-control" />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" />
          </div>

          <div className="mb-3">
            <label className="form-label">Жанр</label>
            <select className="form-select">
              <option>Выберите жанр</option>
            </select>
          </div>

          <div className="mb-3">
            <div className="form-check">
              <input className="form-check-input" type="checkbox" />
              <label className="form-check-label">
                Проверенный исполнитель
              </label>
            </div>
          </div>
        </Modal>
      </Container>
    </AdminLayout>
  );
};

export default SingersPage;