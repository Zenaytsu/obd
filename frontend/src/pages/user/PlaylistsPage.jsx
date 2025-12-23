import React, { useState, useEffect } from 'react';
import { Layout } from '../../components/layout/Layout';
import { Card, Button, Badge, Spinner, Input, Modal } from '../../components/ui';
import { Container, Row, Col, Tab, Tabs } from 'react-bootstrap';
import { FaList, FaPlus, FaPlay, FaEdit, FaTrash, FaShare, FaMusic, FaLock, FaGlobe, FaSearch, FaSort } from 'react-icons/fa';

const PlaylistsPage = () => {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('my');
  const [search, setSearch] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  
  const [playlists, setPlaylists] = useState({
    my: [],
    following: [],
    featured: []
  });

  const [currentPlaylist, setCurrentPlaylist] = useState(null);
  const [newPlaylist, setNewPlaylist] = useState({
    title: '',
    description: '',
    isPublic: true,
    image: null
  });

  useEffect(() => {
    // Имитация загрузки данных
    setTimeout(() => {
      setPlaylists({
        my: Array.from({ length: 6 }, (_, i) => ({
          id: i + 1,
          title: `Мой плейлист ${i + 1}`,
          description: i % 2 === 0 
            ? 'Лучшие песни для работы' 
            : 'Музыка для настроения',
          songsCount: 15 + i * 5,
          duration: `${45 + i * 10}:00`,
          isPublic: i % 2 === 0,
          createdDate: '2024-01-' + (10 + i),
          image: null,
          lastPlayed: i % 3 === 0 ? '2 часа назад' : null,
          followers: 100 + i * 50
        })),
        following: Array.from({ length: 8 }, (_, i) => ({
          id: i + 101,
          title: `Плейлист друга ${i + 1}`,
          description: 'Поделился друг',
          songsCount: 20 + i * 3,
          duration: `${60 + i * 5}:00`,
          isPublic: true,
          createdBy: `Пользователь ${i + 1}`,
          image: null,
          followers: 500 + i * 100
        })),
        featured: Array.from({ length: 4 }, (_, i) => ({
          id: i + 201,
          title: `Топ-чарт ${2024 - i}`,
          description: 'Самые популярные песни года',
          songsCount: 50,
          duration: '2:30:00',
          isPublic: true,
          createdBy: 'Music App',
          image: null,
          followers: 10000 + i * 2000
        }))
      });
      setLoading(false);
    }, 1500);
  }, []);

  const handleCreatePlaylist = () => {
    if (!newPlaylist.title.trim()) {
      alert('Введите название плейлиста');
      return;
    }

    const newPlaylistObj = {
      id: Date.now(),
      title: newPlaylist.title,
      description: newPlaylist.description,
      songsCount: 0,
      duration: '0:00',
      isPublic: newPlaylist.isPublic,
      createdDate: new Date().toISOString().split('T')[0],
      image: newPlaylist.image,
      followers: 0
    };

    setPlaylists(prev => ({
      ...prev,
      my: [newPlaylistObj, ...prev.my]
    }));

    setNewPlaylist({
      title: '',
      description: '',
      isPublic: true,
      image: null
    });
    setShowCreateModal(false);
  };

  const handleEditPlaylist = () => {
    if (!currentPlaylist || !currentPlaylist.title.trim()) {
      alert('Введите название плейлиста');
      return;
    }

    setPlaylists(prev => ({
      ...prev,
      my: prev.my.map(playlist =>
        playlist.id === currentPlaylist.id ? currentPlaylist : playlist
      )
    }));

    setShowEditModal(false);
    setCurrentPlaylist(null);
  };

  const handleDeletePlaylist = () => {
    if (!currentPlaylist) return;

    setPlaylists(prev => ({
      ...prev,
      my: prev.my.filter(playlist => playlist.id !== currentPlaylist.id)
    }));

    setShowDeleteModal(false);
    setCurrentPlaylist(null);
  };

  const handlePlayPlaylist = (playlist) => {
    console.log('Play playlist:', playlist.title);
  };

  const handleFollowPlaylist = (playlistId) => {
    // Логика подписки на плейлист
    console.log('Follow playlist:', playlistId);
  };

  const handleSharePlaylist = (playlist) => {
    navigator.clipboard.writeText(`${window.location.origin}/playlist/${playlist.id}`);
    alert('Ссылка скопирована в буфер обмена!');
  };

  const filteredPlaylists = playlists[activeTab].filter(playlist =>
    playlist.title.toLowerCase().includes(search.toLowerCase()) ||
    (playlist.description && playlist.description.toLowerCase().includes(search.toLowerCase()))
  );

  if (loading) {
    return (
      <Layout>
        <Container className="py-5">
          <Spinner center message="Загрузка плейлистов..." />
        </Container>
      </Layout>
    );
  }

  return (
    <Layout>
      <Container className="py-4">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h1 className="fw-bold">
              <FaList className="me-3 text-primary" />
              Плейлисты
            </h1>
            <p className="text-muted mb-0">
              {playlists.my.length} моих плейлистов • {playlists.following.length} отслеживаемых
            </p>
          </div>
          <Button variant="primary" onClick={() => setShowCreateModal(true)}>
            <FaPlus className="me-2" />
            Создать плейлист
          </Button>
        </div>

        {/* Search */}
        <Card className="mb-4">
          <div className="card-body">
            <Row className="g-3">
              <Col md={8}>
                <Input
                  placeholder="Поиск плейлистов"
                  value={search}
                  onChange={setSearch}
                  icon={FaSearch}
                />
              </Col>
              <Col md={4}>
                <Button variant="outline-secondary" fullWidth>
                  <FaSort className="me-2" />
                  Сортировка
                </Button>
              </Col>
            </Row>
          </div>
        </Card>

        {/* Tabs */}
        <Tabs
          activeKey={activeTab}
          onSelect={setActiveTab}
          className="mb-4"
        >
          <Tab eventKey="my" title={
            <>
              <FaList className="me-2" />
              Мои плейлисты ({playlists.my.length})
            </>
          }>
            <PlaylistGrid
              playlists={filteredPlaylists}
              type="my"
              onPlay={handlePlayPlaylist}
              onEdit={(playlist) => {
                setCurrentPlaylist({ ...playlist });
                setShowEditModal(true);
              }}
              onDelete={(playlist) => {
                setCurrentPlaylist(playlist);
                setShowDeleteModal(true);
              }}
              onShare={handleSharePlaylist}
            />
          </Tab>

          <Tab eventKey="following" title={
            <>
              <FaMusic className="me-2" />
              Отслеживаемые ({playlists.following.length})
            </>
          }>
            <PlaylistGrid
              playlists={filteredPlaylists}
              type="following"
              onPlay={handlePlayPlaylist}
              onFollow={handleFollowPlaylist}
              onShare={handleSharePlaylist}
            />
          </Tab>

          <Tab eventKey="featured" title={
            <>
              <FaGlobe className="me-2" />
              Рекомендуемые ({playlists.featured.length})
            </>
          }>
            <PlaylistGrid
              playlists={filteredPlaylists}
              type="featured"
              onPlay={handlePlayPlaylist}
              onFollow={handleFollowPlaylist}
              onShare={handleSharePlaylist}
            />
          </Tab>
        </Tabs>

        {/* Create Playlist Modal */}
        <Modal
          show={showCreateModal}
          onHide={() => setShowCreateModal(false)}
          title="Создать новый плейлист"
          confirmButton={{
            text: 'Создать',
            onClick: handleCreatePlaylist
          }}
          cancelButton={{
            text: 'Отмена'
          }}
        >
          <div className="mb-3">
            <label className="form-label">Название плейлиста</label>
            <input
              type="text"
              className="form-control"
              value={newPlaylist.title}
              onChange={(e) => setNewPlaylist(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Введите название"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Описание (необязательно)</label>
            <textarea
              className="form-control"
              rows={3}
              value={newPlaylist.description}
              onChange={(e) => setNewPlaylist(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Опишите ваш плейлист"
            />
          </div>

          <div className="mb-3">
            <label className="form-label d-block">Видимость</label>
            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                id="public"
                checked={newPlaylist.isPublic}
                onChange={() => setNewPlaylist(prev => ({ ...prev, isPublic: true }))}
              />
              <label className="form-check-label" htmlFor="public">
                <FaGlobe className="me-1" />
                Публичный
              </label>
            </div>
            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                id="private"
                checked={!newPlaylist.isPublic}
                onChange={() => setNewPlaylist(prev => ({ ...prev, isPublic: false }))}
              />
              <label className="form-check-label" htmlFor="private">
                <FaLock className="me-1" />
                Приватный
              </label>
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Обложка плейлиста</label>
            <div className="border rounded p-3 text-center">
              <FaMusic className="display-4 text-muted mb-2" />
              <Button variant="outline-secondary" size="sm">
                Загрузить изображение
              </Button>
              <div className="text-muted small mt-2">
                Рекомендуемый размер: 1000×1000px
              </div>
            </div>
          </div>
        </Modal>

        {/* Edit Playlist Modal */}
        <Modal
          show={showEditModal}
          onHide={() => setShowEditModal(false)}
          title="Редактировать плейлист"
          confirmButton={{
            text: 'Сохранить',
            onClick: handleEditPlaylist
          }}
          cancelButton={{
            text: 'Отмена'
          }}
        >
          {currentPlaylist && (
            <>
              <div className="mb-3">
                <label className="form-label">Название плейлиста</label>
                <input
                  type="text"
                  className="form-control"
                  value={currentPlaylist.title}
                  onChange={(e) => setCurrentPlaylist(prev => ({ ...prev, title: e.target.value }))}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Описание</label>
                <textarea
                  className="form-control"
                  rows={3}
                  value={currentPlaylist.description}
                  onChange={(e) => setCurrentPlaylist(prev => ({ ...prev, description: e.target.value }))}
                />
              </div>

              <div className="mb-3">
                <label className="form-label d-block">Видимость</label>
                <div className="form-check form-check-inline">
                  <input
                    className="form-check-input"
                    type="radio"
                    id="edit-public"
                    checked={currentPlaylist.isPublic}
                    onChange={() => setCurrentPlaylist(prev => ({ ...prev, isPublic: true }))}
                  />
                  <label className="form-check-label" htmlFor="edit-public">
                    <FaGlobe className="me-1" />
                    Публичный
                  </label>
                </div>
                <div className="form-check form-check-inline">
                  <input
                    className="form-check-input"
                    type="radio"
                    id="edit-private"
                    checked={!currentPlaylist.isPublic}
                    onChange={() => setCurrentPlaylist(prev => ({ ...prev, isPublic: false }))}
                  />
                  <label className="form-check-label" htmlFor="edit-private">
                    <FaLock className="me-1" />
                    Приватный
                  </label>
                </div>
              </div>
            </>
          )}
        </Modal>

        {/* Delete Playlist Modal */}
        <Modal
          show={showDeleteModal}
          onHide={() => setShowDeleteModal(false)}
          title="Удалить плейлист"
          confirmButton={{
            text: 'Удалить',
            variant: 'danger',
            onClick: handleDeletePlaylist
          }}
          cancelButton={{
            text: 'Отмена'
          }}
        >
          {currentPlaylist && (
            <div className="text-center">
              <FaTrash className="display-1 text-danger mb-3" />
              <h5>Вы уверены?</h5>
              <p>
                Плейлист <strong>"{currentPlaylist.title}"</strong> будет удален безвозвратно.
              </p>
            </div>
          )}
        </Modal>
      </Container>
    </Layout>
  );
};

// Компонент для отображения сетки плейлистов
const PlaylistGrid = ({ playlists, type, onPlay, onEdit, onDelete, onFollow, onShare }) => {
  if (playlists.length === 0) {
    return (
      <Card>
        <div className="card-body text-center py-5">
          <FaList size={48} className="text-muted mb-3" />
          <h5>Плейлистов не найдено</h5>
          <p className="text-muted">
            {type === 'my' 
              ? 'Создайте свой первый плейлист' 
              : type === 'following'
              ? 'Начните отслеживать плейлисты других пользователей'
              : 'Попробуйте поискать по-другому'
            }
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Row>
      {playlists.map((playlist) => (
        <Col key={playlist.id} xl={3} lg={4} md={6} className="mb-4">
          <Card className="h-100 hover-shadow">
            <div className="position-relative">
              <div className="ratio ratio-1x1 bg-light">
                <div className="d-flex align-items-center justify-content-center">
                  <FaMusic className="display-4 text-muted" />
                </div>
              </div>
              <div className="position-absolute top-0 end-0 m-2">
                <Badge variant={playlist.isPublic ? 'success' : 'secondary'} pill>
                  {playlist.isPublic ? <FaGlobe /> : <FaLock />}
                </Badge>
              </div>
              <Button
                variant="primary"
                size="sm"
                className="position-absolute bottom-0 end-0 m-2 rounded-circle"
                onClick={() => onPlay(playlist)}
              >
                <FaPlay />
              </Button>
            </div>
            <div className="card-body">
              <h5 className="card-title mb-2">{playlist.title}</h5>
              <p className="card-text text-muted small mb-3">
                {playlist.description || 'Без описания'}
              </p>
              
              <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                  <small className="text-muted">
                    {playlist.songsCount} песен • {playlist.duration}
                  </small>
                </div>
                {playlist.followers > 0 && (
                  <small className="text-muted">
                    <FaMusic className="me-1" />
                    {playlist.followers.toLocaleString()}
                  </small>
                )}
              </div>

              {type === 'my' && playlist.lastPlayed && (
                <div className="mb-3">
                  <small className="text-muted">
                    Последнее прослушивание: {playlist.lastPlayed}
                  </small>
                </div>
              )}

              {type === 'following' && playlist.createdBy && (
                <div className="mb-3">
                  <small className="text-muted">
                    Создал: {playlist.createdBy}
                  </small>
                </div>
              )}

              <div className="d-flex gap-2">
                <Button
                  variant="outline-primary"
                  size="sm"
                  className="flex-grow-1"
                  onClick={() => onPlay(playlist)}
                >
                  <FaPlay className="me-1" />
                  Слушать
                </Button>
                
                {type === 'my' ? (
                  <>
                    <Button
                      variant="outline-secondary"
                      size="sm"
                      onClick={() => onEdit && onEdit(playlist)}
                    >
                      <FaEdit />
                    </Button>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => onDelete && onDelete(playlist)}
                    >
                      <FaTrash />
                    </Button>
                  </>
                ) : (
                  <Button
                    variant="outline-success"
                    size="sm"
                    onClick={() => onFollow && onFollow(playlist.id)}
                  >
                    {playlist.followers > 0 ? 'Отслеживается' : 'Отслеживать'}
                  </Button>
                )}
                
                <Button
                  variant="outline-info"
                  size="sm"
                  onClick={() => onShare && onShare(playlist)}
                >
                  <FaShare />
                </Button>
              </div>
            </div>
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default PlaylistsPage;