import React, { useState, useEffect } from 'react';
import { AdminLayout } from '../../components/layout/Layout';
import { Card, Button, Badge, Spinner, Input, Modal } from '../../components/ui';
import { Container, Row, Col } from 'react-bootstrap';
import { FaMusic, FaPlus, FaEdit, FaTrash, FaSearch, FaChartBar } from 'react-icons/fa';

const GenresPage = () => {
  const [loading, setLoading] = useState(true);
  const [genres, setGenres] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('add');

  useEffect(() => {
    setTimeout(() => {
      const mockGenres = [
        { id: 1, name: 'Pop', description: 'Поп-музыка', songs: 1250, color: '#3B82F6' },
        { id: 2, name: 'Rock', description: 'Рок-музыка', songs: 890, color: '#EF4444' },
        { id: 3, name: 'Hip Hop', description: 'Хип-хоп и рэп', songs: 760, color: '#8B5CF6' },
        { id: 4, name: 'Electronic', description: 'Электронная музыка', songs: 540, color: '#10B981' },
        { id: 5, name: 'Jazz', description: 'Джаз и блюз', songs: 320, color: '#F59E0B' },
        { id: 6, name: 'Classical', description: 'Классическая музыка', songs: 210, color: '#6366F1' },
        { id: 7, name: 'Country', description: 'Кантри музыка', songs: 180, color: '#EC4899' },
        { id: 8, name: 'Reggae', description: 'Регги', songs: 95, color: '#14B8A6' },
        { id: 9, name: 'Metal', description: 'Метал', songs: 430, color: '#78716C' },
        { id: 10, name: 'Folk', description: 'Фолк музыка', songs: 280, color: '#84CC16' },
      ];
      setGenres(mockGenres);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredGenres = genres.filter(genre =>
    genre.name.toLowerCase().includes(search.toLowerCase()) ||
    genre.description.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddGenre = () => {
    setModalType('add');
    setSelectedGenre(null);
    setShowModal(true);
  };

  const handleEditGenre = (genre) => {
    setModalType('edit');
    setSelectedGenre(genre);
    setShowModal(true);
  };

  const handleDeleteGenre = (genre) => {
    if (window.confirm(`Удалить жанр "${genre.name}"?`)) {
      setGenres(prev => prev.filter(g => g.id !== genre.id));
    }
  };

  const getPopularityLevel = (songs) => {
    if (songs > 1000) return 'Очень популярный';
    if (songs > 500) return 'Популярный';
    if (songs > 100) return 'Средний';
    return 'Малоизвестный';
  };

  const getPopularityColor = (songs) => {
    if (songs > 1000) return 'success';
    if (songs > 500) return 'primary';
    if (songs > 100) return 'warning';
    return 'secondary';
  };

  if (loading) {
    return (
      <AdminLayout>
        <Container className="py-5">
          <Spinner center message="Загрузка жанров..." />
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
              <FaMusic className="me-2" />
              Управление жанрами
            </h1>
            <p className="text-muted mb-0">
              Всего: {genres.length} жанров | Всего песен: {genres.reduce((total, g) => total + g.songs, 0)}
            </p>
          </div>
          <Button variant="primary" onClick={handleAddGenre}>
            <FaPlus className="me-2" />
            Добавить жанр
          </Button>
        </div>

        {/* Stats */}
        <Row className="mb-4">
          <Col xl={3} lg={6} className="mb-3">
            <Card>
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="text-muted mb-2">Самый популярный жанр</h6>
                    <h3 className="fw-bold mb-0">
                      {genres.reduce((max, g) => g.songs > max.songs ? g : max, genres[0])?.name || '-'}
                    </h3>
                  </div>
                  <div className="bg-primary bg-opacity-10 p-3 rounded-circle">
                    <FaChartBar className="text-primary" size={24} />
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
                    <h3 className="fw-bold mb-0">{genres.reduce((total, g) => total + g.songs, 0).toLocaleString()}</h3>
                  </div>
                  <div className="bg-success bg-opacity-10 p-3 rounded-circle">
                    <FaMusic className="text-success" size={24} />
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
                    <h6 className="text-muted mb-2">Среднее количество песен</h6>
                    <h3 className="fw-bold mb-0">
                      {Math.round(genres.reduce((total, g) => total + g.songs, 0) / genres.length)}
                    </h3>
                  </div>
                  <div className="bg-info bg-opacity-10 p-3 rounded-circle">
                    <FaChartBar className="text-info" size={24} />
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
                    <h6 className="text-muted mb-2">Жанры с более 500 песнями</h6>
                    <h3 className="fw-bold mb-0">{genres.filter(g => g.songs > 500).length}</h3>
                  </div>
                  <div className="bg-warning bg-opacity-10 p-3 rounded-circle">
                    <FaMusic className="text-warning" size={24} />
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
                  Сортировать по популярности
                </Button>
              </Col>
            </Row>
          </div>
        </Card>

        {/* Genres Grid */}
        <Row>
          {filteredGenres.map((genre) => (
            <Col key={genre.id} xl={3} lg={4} md={6} className="mb-4">
              <Card 
                className="h-100" 
                style={{ borderTop: `4px solid ${genre.color}` }}
              >
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                      <h4 className="fw-bold mb-1">{genre.name}</h4>
                      <Badge variant={getPopularityColor(genre.songs)}>
                        {getPopularityLevel(genre.songs)}
                      </Badge>
                    </div>
                    <div className="bg-light rounded p-2">
                      <FaMusic style={{ color: genre.color }} />
                    </div>
                  </div>
                  
                  <p className="text-muted small mb-4">
                    {genre.description}
                  </p>
                  
                  <div className="mb-4">
                    <div className="d-flex justify-content-between mb-1">
                      <small className="text-muted">Количество песен</small>
                      <small className="fw-bold">{genre.songs.toLocaleString()}</small>
                    </div>
                    <div className="progress" style={{ height: '6px' }}>
                      <div 
                        className="progress-bar" 
                        style={{ 
                          width: `${(genre.songs / genres.reduce((max, g) => Math.max(max, g.songs), 0)) * 100}%`,
                          backgroundColor: genre.color
                        }}
                      ></div>
                    </div>
                  </div>
                  
                  <div className="d-flex gap-2">
                    <Button
                      variant="outline-primary"
                      size="sm"
                      className="flex-grow-1"
                      onClick={() => handleEditGenre(genre)}
                    >
                      <FaEdit className="me-1" />
                      Редактировать
                    </Button>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => handleDeleteGenre(genre)}
                    >
                      <FaTrash />
                    </Button>
                  </div>
                </div>
              </Card>
            </Col>
          ))}
        </Row>

        {filteredGenres.length === 0 && (
          <Card>
            <div className="card-body text-center py-5">
              <FaMusic size={48} className="text-muted mb-3" />
              <h5>Жанры не найдены</h5>
              <p className="text-muted">
                Попробуйте изменить параметры поиска
              </p>
            </div>
          </Card>
        )}

        {/* Add/Edit Genre Modal */}
        <Modal
          show={showModal}
          onHide={() => setShowModal(false)}
          title={modalType === 'add' ? 'Добавить жанр' : 'Редактировать жанр'}
          confirmButton={{
            text: modalType === 'add' ? 'Добавить' : 'Сохранить',
            onClick: () => setShowModal(false)
          }}
          cancelButton={{
            text: 'Отмена'
          }}
        >
          <div className="mb-3">
            <label className="form-label">Название жанра</label>
            <input 
              type="text" 
              className="form-control" 
              defaultValue={selectedGenre?.name || ''}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Описание</label>
            <textarea 
              className="form-control" 
              rows={3}
              defaultValue={selectedGenre?.description || ''}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Цвет (HEX)</label>
            <div className="input-group">
              <span className="input-group-text">#</span>
              <input 
                type="text" 
                className="form-control" 
                defaultValue={selectedGenre?.color?.replace('#', '') || '3B82F6'}
                maxLength={6}
              />
            </div>
            <small className="text-muted">
              Цвет используется для визуального выделения жанра
            </small>
          </div>
        </Modal>
      </Container>
    </AdminLayout>
  );
};

export default GenresPage;