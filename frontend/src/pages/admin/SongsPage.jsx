import React, { useState, useEffect } from 'react';
import { AdminLayout } from '../../components/layout/Layout';
import { Card, Button, Badge, Spinner, Input, Modal, Select, Alert } from '../../components/ui';
import { Container, Row, Col, Tab, Tabs } from 'react-bootstrap';
import { FaMusic, FaPlus, FaEdit, FaTrash, FaSearch, FaFilter, FaPlay, FaClock, FaUser } from 'react-icons/fa';

const SongsPage = () => {
  const [loading, setLoading] = useState(true);
  const [songs, setSongs] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [selectedSong, setSelectedSong] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('add');

  useEffect(() => {
    setTimeout(() => {
      const mockSongs = Array.from({ length: 40 }, (_, i) => ({
        id: i + 1,
        title: `Песня ${i + 1}`,
        artist: `Исполнитель ${(i % 10) + 1}`,
        album: `Альбом ${(i % 5) + 1}`,
        genre: ['Pop', 'Rock', 'Hip Hop', 'Electronic', 'Jazz'][i % 5],
        language: ['Русский', 'Английский', 'Испанский'][i % 3],
        duration: `${3 + (i % 3)}:${(i * 7) % 60}`.padStart(4, '0'),
        plays: Math.floor(Math.random() * 1000000),
        rating: (4 + Math.random()).toFixed(1),
        status: i % 10 === 0 ? 'pending' : 'approved',
        addedDate: `2024-01-${(i % 30) + 1}`,
        explicit: i % 7 === 0
      }));
      setSongs(mockSongs);
      setLoading(false);
    }, 1500);
  }, []);

  const filteredSongs = songs.filter(song => {
    if (search && !song.title.toLowerCase().includes(search.toLowerCase()) && 
        !song.artist.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    if (filter !== 'all') {
      if (filter === 'pending' || filter === 'approved') {
        return song.status === filter;
      }
      return song.genre === filter || song.language === filter;
    }
    return true;
  });

  const handleAddSong = () => {
    setModalType('add');
    setSelectedSong(null);
    setShowModal(true);
  };

  const handleEditSong = (song) => {
    setModalType('edit');
    setSelectedSong(song);
    setShowModal(true);
  };

  const handleDeleteSong = (song) => {
    if (window.confirm(`Удалить песню "${song.title}"?`)) {
      setSongs(prev => prev.filter(s => s.id !== song.id));
    }
  };

  const handleApproveSong = (song) => {
    setSongs(prev => prev.map(s => 
      s.id === song.id ? { ...s, status: 'approved' } : s
    ));
  };

  const getStatusBadge = (status) => {
    return status === 'approved' 
      ? <Badge variant="success">Одобрена</Badge>
      : <Badge variant="warning">На проверке</Badge>;
  };

  if (loading) {
    return (
      <AdminLayout>
        <Container className="py-5">
          <Spinner center message="Загрузка песен..." />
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
              Управление песнями
            </h1>
            <p className="text-muted mb-0">
              Всего: {songs.length} песен | На проверке: {songs.filter(s => s.status === 'pending').length}
            </p>
          </div>
          <Button variant="primary" onClick={handleAddSong}>
            <FaPlus className="me-2" />
            Добавить песню
          </Button>
        </div>

        {/* Stats */}
        <Row className="mb-4">
          <Col xl={2} lg={4} md={6} className="mb-3">
            <Card>
              <div className="card-body text-center">
                <FaMusic className="display-6 text-primary mb-2" />
                <h3 className="fw-bold">{songs.length}</h3>
                <small className="text-muted">Всего песен</small>
              </div>
            </Card>
          </Col>
          <Col xl={2} lg={4} md={6} className="mb-3">
            <Card>
              <div className="card-body text-center">
                <FaPlay className="display-6 text-success mb-2" />
                <h3 className="fw-bold">
                  {(songs.reduce((total, song) => total + song.plays, 0) / 1000000).toFixed(1)}M
                </h3>
                <small className="text-muted">Прослушиваний</small>
              </div>
            </Card>
          </Col>
          <Col xl={2} lg={4} md={6} className="mb-3">
            <Card>
              <div className="card-body text-center">
                <FaClock className="display-6 text-warning mb-2" />
                <h3 className="fw-bold">
                  {Math.round(songs.reduce((total, song) => {
                    const [min, sec] = song.duration.split(':').map(Number);
                    return total + min * 60 + sec;
                  }, 0) / 3600)}
                </h3>
                <small className="text-muted">Часов музыки</small>
              </div>
            </Card>
          </Col>
          <Col xl={2} lg={4} md={6} className="mb-3">
            <Card>
              <div className="card-body text-center">
                <FaUser className="display-6 text-info mb-2" />
                <h3 className="fw-bold">
                  {[...new Set(songs.map(s => s.artist))].length}
                </h3>
                <small className="text-muted">Исполнителей</small>
              </div>
            </Card>
          </Col>
          <Col xl={2} lg={4} md={6} className="mb-3">
            <Card>
              <div className="card-body text-center">
                <FaMusic className="display-6 text-danger mb-2" />
                <h3 className="fw-bold">
                  {[...new Set(songs.map(s => s.genre))].length}
                </h3>
                <small className="text-muted">Жанров</small>
              </div>
            </Card>
          </Col>
          <Col xl={2} lg={4} md={6} className="mb-3">
            <Card>
              <div className="card-body text-center">
                <FaMusic className="display-6 text-secondary mb-2" />
                <h3 className="fw-bold">
                  {[...new Set(songs.map(s => s.language))].length}
                </h3>
                <small className="text-muted">Языков</small>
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
                  placeholder="Жанр"
                  options={[
                    { value: 'all', label: 'Все жанры' },
                    ...[...new Set(songs.map(s => s.genre))].map(genre => ({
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
                    { value: 'approved', label: 'Одобрены' },
                    { value: 'pending', label: 'На проверке' }
                  ]}
                  value={filter}
                  onChange={setFilter}
                />
              </Col>
              <Col md={2}>
                <Button variant="outline-secondary" fullWidth>
                  <FaFilter className="me-2" />
                  Фильтры
                </Button>
              </Col>
            </Row>
          </div>
        </Card>

        {/* Songs Table */}
        <Card>
          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Песня</th>
                    <th>Исполнитель</th>
                    <th>Жанр</th>
                    <th>Длительность</th>
                    <th>Прослушивания</th>
                    <th>Рейтинг</th>
                    <th>Статус</th>
                    <th>Действия</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSongs.map((song) => (
                    <tr key={song.id}>
                      <td>
                        <span className="text-muted">#{song.id}</span>
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          <div className="bg-light rounded p-2 me-3">
                            <FaMusic size={14} />
                          </div>
                          <div>
                            <div className="fw-bold">{song.title}</div>
                            <small className="text-muted">
                              {song.explicit && <Badge variant="dark" pill className="me-1">E</Badge>}
                              {song.language}
                            </small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <small>{song.artist}</small>
                      </td>
                      <td>
                        <Badge variant="secondary">{song.genre}</Badge>
                      </td>
                      <td>
                        <small>
                          <FaClock className="me-1 text-muted" />
                          {song.duration}
                        </small>
                      </td>
                      <td>
                        <small>{song.plays.toLocaleString()}</small>
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          <span className="text-warning me-1">★</span>
                          <span>{song.rating}</span>
                        </div>
                      </td>
                      <td>{getStatusBadge(song.status)}</td>
                      <td>
                        <div className="d-flex gap-2">
                          {song.status === 'pending' && (
                            <Button
                              variant="outline-success"
                              size="sm"
                              onClick={() => handleApproveSong(song)}
                            >
                              Одобрить
                            </Button>
                          )}
                          <Button
                            variant="outline-primary"
                            size="sm"
                            onClick={() => handleEditSong(song)}
                          >
                            <FaEdit />
                          </Button>
                          <Button
                            variant="outline-danger"
                            size="sm"
                            onClick={() => handleDeleteSong(song)}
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

            {filteredSongs.length === 0 && (
              <div className="text-center py-5">
                <FaMusic size={48} className="text-muted mb-3" />
                <h5>Песни не найдены</h5>
                <p className="text-muted">
                  Попробуйте изменить параметры поиска
                </p>
              </div>
            )}
          </div>
        </Card>

        {/* Add/Edit Song Modal */}
        <Modal
          show={showModal}
          onHide={() => setShowModal(false)}
          title={modalType === 'add' ? 'Добавить песню' : 'Редактировать песню'}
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
                <label className="form-label">Название песни</label>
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
                <label className="form-label">Альбом</label>
                <select className="form-select">
                  <option>Выберите альбом</option>
                </select>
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

          <Row>
            <Col md={6}>
              <div className="mb-3">
                <label className="form-label">Язык</label>
                <select className="form-select">
                  <option>Выберите язык</option>
                </select>
              </div>
            </Col>
            <Col md={6}>
              <div className="mb-3">
                <label className="form-label">Длительность (минуты:секунды)</label>
                <input type="text" className="form-control" placeholder="3:45" />
              </div>
            </Col>
          </Row>

          <div className="mb-3">
            <label className="form-label">Текст песни (необязательно)</label>
            <textarea className="form-control" rows={4} />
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

export default SongsPage;