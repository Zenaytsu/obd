import React, { useState, useEffect } from 'react';
import { AdminLayout } from '../../components/layout/Layout';
import { Card, Button, Badge, Spinner, Input, Modal, Select } from '../../components/ui';
import { Container, Row, Col } from 'react-bootstrap';
import { FaCompactDisc, FaPlus, FaEdit, FaTrash, FaSearch, FaMusic, FaCalendar, FaUser } from 'react-icons/fa';

const AlbumsPage = () => {
  const [loading, setLoading] = useState(true);
  const [albums, setAlbums] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('add');

  useEffect(() => {
    setTimeout(() => {
      const mockAlbums = Array.from({ length: 25 }, (_, i) => ({
        id: i + 1,
        title: `Альбом ${i + 1}`,
        artist: `Исполнитель ${(i % 10) + 1}`,
        year: 2020 + (i % 5),
        tracks: 10 + i % 5,
        genre: ['Pop', 'Rock', 'Hip Hop', 'Electronic', 'Jazz'][i % 5],
        duration: `${40 + i}:${(i * 3) % 60}`.padStart(4, '0'),
        totalPlays: Math.floor(Math.random() * 1000000),
        status: i % 8 === 0 ? 'pending' : 'published',
        releaseDate: `2024-01-${(i % 30) + 1}`,
        explicit: i % 5 === 0
      }));
      setAlbums(mockAlbums);
      setLoading(false);
    }, 1500);
  }, []);

  const filteredAlbums = albums.filter(album => {
    if (search && !album.title.toLowerCase().includes(search.toLowerCase()) && 
        !album.artist.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    if (filter !== 'all') {
      if (filter === 'published' || filter === 'pending') {
        return album.status === filter;
      }
      return album.genre === filter || album.year.toString() === filter;
    }
    return true;
  });

  const handleAddAlbum = () => {
    setModalType('add');
    setSelectedAlbum(null);
    setShowModal(true);
  };

  const handleEditAlbum = (album) => {
    setModalType('edit');
    setSelectedAlbum(album);
    setShowModal(true);
  };

  const handleDeleteAlbum = (album) => {
    if (window.confirm(`Удалить альбом "${album.title}"?`)) {
      setAlbums(prev => prev.filter(a => a.id !== album.id));
    }
  };

  const handlePublishAlbum = (album) => {
    setAlbums(prev => prev.map(a => 
      a.id === album.id ? { ...a, status: 'published' } : a
    ));
  };

  const getStatusBadge = (status) => {
    return status === 'published' 
      ? <Badge variant="success">Опубликован</Badge>
      : <Badge variant="warning">На проверке</Badge>;
  };

  if (loading) {
    return (
      <AdminLayout>
        <Container className="py-5">
          <Spinner center message="Загрузка альбомов..." />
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
              <FaCompactDisc className="me-2" />
              Управление альбомами
            </h1>
            <p className="text-muted mb-0">
              Всего: {albums.length} альбомов | На проверке: {albums.filter(a => a.status === 'pending').length}
            </p>
          </div>
          <Button variant="primary" onClick={handleAddAlbum}>
            <FaPlus className="me-2" />
            Добавить альбом
          </Button>
        </div>

        {/* Stats */}
        <Row className="mb-4">
          <Col xl={3} lg={6} className="mb-3">
            <Card>
              <div className="card-body text-center">
                <FaCompactDisc className="display-6 text-primary mb-2" />
                <h3 className="fw-bold">{albums.length}</h3>
                <small className="text-muted">Всего альбомов</small>
              </div>
            </Card>
          </Col>
          <Col xl={3} lg={6} className="mb-3">
            <Card>
              <div className="card-body text-center">
                <FaMusic className="display-6 text-success mb-2" />
                <h3 className="fw-bold">
                  {albums.reduce((total, album) => total + album.tracks, 0)}
                </h3>
                <small className="text-muted">Всего треков</small>
              </div>
            </Card>
          </Col>
          <Col xl={3} lg={6} className="mb-3">
            <Card>
              <div className="card-body text-center">
                <FaCalendar className="display-6 text-warning mb-2" />
                <h3 className="fw-bold">
                  {[...new Set(albums.map(a => a.year))].length}
                </h3>
                <small className="text-muted">Год издания</small>
              </div>
            </Card>
          </Col>
          <Col xl={3} lg={6} className="mb-3">
            <Card>
              <div className="card-body text-center">
                <FaUser className="display-6 text-info mb-2" />
                <h3 className="fw-bold">
                  {[...new Set(albums.map(a => a.artist))].length}
                </h3>
                <small className="text-muted">Исполнителей</small>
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
                  placeholder="Поиск по названию или исполнителю"
                  value={search}
                  onChange={setSearch}
                  icon={FaSearch}
                />
              </Col>
              <Col md={3}>
                <Select
                  placeholder="Год"
                  options={[
                    { value: 'all', label: 'Все годы' },
                    ...[...new Set(albums.map(a => a.year))].sort((a, b) => b - a).map(year => ({
                      value: year.toString(),
                      label: year.toString()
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
                    { value: 'published', label: 'Опубликованы' },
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

        {/* Albums Table */}
        <Card>
          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Альбом</th>
                    <th>Исполнитель</th>
                    <th>Год</th>
                    <th>Треки</th>
                    <th>Длительность</th>
                    <th>Жанр</th>
                    <th>Статус</th>
                    <th>Действия</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAlbums.map((album) => (
                    <tr key={album.id}>
                      <td>
                        <span className="text-muted">#{album.id}</span>
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          <div className="bg-light rounded p-2 me-3">
                            <FaCompactDisc size={14} />
                          </div>
                          <div>
                            <div className="fw-bold">{album.title}</div>
                            <small className="text-muted">
                              {album.explicit && <Badge variant="dark" pill className="me-1">E</Badge>}
                              {album.totalPlays.toLocaleString()} прослушиваний
                            </small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <small>{album.artist}</small>
                      </td>
                      <td>
                        <Badge variant="secondary">{album.year}</Badge>
                      </td>
                      <td>
                        <small>{album.tracks}</small>
                      </td>
                      <td>
                        <small>{album.duration}</small>
                      </td>
                      <td>
                        <Badge variant="info">{album.genre}</Badge>
                      </td>
                      <td>{getStatusBadge(album.status)}</td>
                      <td>
                        <div className="d-flex gap-2">
                          {album.status === 'pending' && (
                            <Button
                              variant="outline-success"
                              size="sm"
                              onClick={() => handlePublishAlbum(album)}
                            >
                              Опубликовать
                            </Button>
                          )}
                          <Button
                            variant="outline-primary"
                            size="sm"
                            onClick={() => handleEditAlbum(album)}
                          >
                            <FaEdit />
                          </Button>
                          <Button
                            variant="outline-danger"
                            size="sm"
                            onClick={() => handleDeleteAlbum(album)}
                          >
                            <FaTrash />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredAlbums.length === 0 && (
              <div className="text-center py-5">
                <FaCompactDisc size={48} className="text-muted mb-3" />
                <h5>Альбомы не найдены</h5>
                <p className="text-muted">
                  Попробуйте изменить параметры поиска
                </p>
              </div>
            )}
          </div>
        </Card>

        {/* Add/Edit Album Modal */}
        <Modal
          show={showModal}
          onHide={() => setShowModal(false)}
          title={modalType === 'add' ? 'Добавить альбом' : 'Редактировать альбом'}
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
                <label className="form-label">Название альбома</label>
                <input type="text" className="form-control" />
              </div>
            </Col>
            <Col md={6}>
              <div className="mb-3">
                <label className="form-label">Исполнитель</label>
                <select className="form-select">
                  <option>Выберите исполнителя</option>
                </select>
              </div>
            </Col>
          </Row>
          
          <Row>
            <Col md={6}>
              <div className="mb-3">
                <label className="form-label">Год выпуска</label>
                <input type="number" className="form-control" min="1900" max="2024" />
              </div>
            </Col>
            <Col md={6}>
              <div className="mb-3">
                <label className="form-label">Жанр</label>
                <select className="form-select">
                  <option>Выберите жанр</option>
                </select>
              </div>
            </Col>
          </Row>

          <div className="mb-3">
            <label className="form-label">Дата релиза</label>
            <input type="date" className="form-control" />
          </div>

          <div className="mb-3">
            <label className="form-label">Количество треков</label>
            <input type="number" className="form-control" min="1" max="100" />
          </div>

          <div className="mb-3">
            <div className="form-check">
              <input className="form-check-input" type="checkbox" />
              <label className="form-check-label">
                Эксплицитный контент (18+)
              </label>
            </div>
          </div>
        </Modal>
      </Container>
    </AdminLayout>
  );
};

export default AlbumsPage;