import React, { useState, useEffect } from 'react';
import { Layout } from '../../components/layout/Layout';
import { Card, Button, Badge, Spinner, Input, Select } from '../../components/ui';
import { Container, Row, Col, Tab, Tabs } from 'react-bootstrap';
import { FaHeart, FaPlay, FaMusic, FaUser, FaTrash, FaList, FaSearch, FaFilter } from 'react-icons/fa';

const FavoritesPage = () => {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('songs');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  
  const [favorites, setFavorites] = useState({
    songs: [],
    singers: [],
    albums: [],
    playlists: []
  });

  useEffect(() => {
    // Имитация загрузки данных
    setTimeout(() => {
      setFavorites({
        songs: Array.from({ length: 15 }, (_, i) => ({
          id: i + 1,
          title: `Любимая песня ${i + 1}`,
          artist: `Исполнитель ${(i % 5) + 1}`,
          album: `Альбом ${(i % 3) + 1}`,
          duration: `${3 + (i % 3)}:${(i * 7) % 60}`.padStart(4, '0'),
          genre: ['Pop', 'Rock', 'Jazz', 'Hip Hop', 'Electronic'][i % 5],
          addedDate: '2024-01-' + (15 + i),
          plays: 1000 + i * 100
        })),
        singers: Array.from({ length: 8 }, (_, i) => ({
          id: i + 1,
          name: `Любимый исполнитель ${i + 1}`,
          genre: ['Pop', 'Rock', 'Jazz'][i % 3],
          songs: 20 + i * 5,
          followers: 10000 + i * 2000,
          isVerified: i % 2 === 0
        })),
        albums: Array.from({ length: 6 }, (_, i) => ({
          id: i + 1,
          title: `Любимый альбом ${i + 1}`,
          artist: `Исполнитель ${(i % 3) + 1}`,
          year: 2023 - i,
          tracks: 10 + i,
          genre: ['Rock', 'Pop', 'Jazz'][i % 3],
          totalDuration: '45:00'
        })),
        playlists: Array.from({ length: 4 }, (_, i) => ({
          id: i + 1,
          title: `Мой плейлист ${i + 1}`,
          description: 'Лучшие песни для настроения',
          songsCount: 25 + i * 10,
          isPublic: i % 2 === 0,
          createdDate: '2024-01-' + (10 + i)
        }))
      });
      setLoading(false);
    }, 1500);
  }, []);

  const filteredSongs = favorites.songs.filter(song => {
    if (search && !song.title.toLowerCase().includes(search.toLowerCase()) && 
        !song.artist.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    if (filter !== 'all' && song.genre !== filter) return false;
    return true;
  });

  const handleRemoveFromFavorites = (type, id) => {
    if (window.confirm(`Удалить из избранного?`)) {
      setFavorites(prev => ({
        ...prev,
        [type]: prev[type].filter(item => item.id !== id)
      }));
    }
  };

  const handlePlayAll = () => {
    console.log('Play all favorites');
  };

  const handlePlayItem = (item) => {
    console.log('Play:', item.title || item.name);
  };

  if (loading) {
    return (
      <Layout>
        <Container className="py-5">
          <Spinner center message="Загрузка избранного..." />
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
              <FaHeart className="me-3 text-danger" />
              Избранное
            </h1>
            <p className="text-muted mb-0">
              {favorites.songs.length} песен, {favorites.singers.length} исполнителей, {favorites.albums.length} альбомов
            </p>
          </div>
          <Button variant="primary" onClick={handlePlayAll}>
            <FaPlay className="me-2" />
            Воспроизвести все
          </Button>
        </div>

        {/* Filters */}
        <Card className="mb-4">
          <div className="card-body">
            <Row className="g-3">
              <Col md={6}>
                <Input
                  placeholder="Поиск в избранном"
                  value={search}
                  onChange={setSearch}
                  icon={FaSearch}
                />
              </Col>
              <Col md={4}>
                <Select
                  placeholder="Фильтр по жанру"
                  options={[
                    { value: 'all', label: 'Все жанры' },
                    { value: 'Pop', label: 'Поп' },
                    { value: 'Rock', label: 'Рок' },
                    { value: 'Jazz', label: 'Джаз' },
                    { value: 'Hip Hop', label: 'Хип-хоп' },
                    { value: 'Electronic', label: 'Электроника' }
                  ]}
                  value={filter}
                  onChange={setFilter}
                  icon={FaFilter}
                />
              </Col>
              <Col md={2}>
                <Button variant="outline-secondary" fullWidth>
                  Очистить фильтры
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
          <Tab eventKey="songs" title={
            <>
              <FaMusic className="me-2" />
              Песни ({favorites.songs.length})
            </>
          }>
            <Card>
              <div className="card-body">
                {filteredSongs.length > 0 ? (
                  <div className="list-group list-group-flush">
                    {filteredSongs.map((song, index) => (
                      <div key={song.id} className="list-group-item d-flex align-items-center py-3">
                        <div className="text-muted me-3" style={{ width: '30px' }}>
                          {index + 1}
                        </div>
                        <div className="bg-light rounded p-2 me-3">
                          <FaMusic />
                        </div>
                        <div className="flex-grow-1">
                          <h6 className="mb-1">{song.title}</h6>
                          <div className="d-flex align-items-center">
                            <small className="text-muted me-3">{song.artist}</small>
                            <Badge variant="secondary" pill>{song.genre}</Badge>
                          </div>
                          <small className="text-muted">
                            Добавлено: {song.addedDate} • {song.plays} прослушиваний
                          </small>
                        </div>
                        <div className="text-muted me-3">
                          {song.duration}
                        </div>
                        <div className="d-flex gap-2">
                          <Button
                            variant="outline-primary"
                            size="sm"
                            onClick={() => handlePlayItem(song)}
                          >
                            <FaPlay />
                          </Button>
                          <Button
                            variant="outline-danger"
                            size="sm"
                            onClick={() => handleRemoveFromFavorites('songs', song.id)}
                          >
                            <FaTrash />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-5">
                    <FaHeart size={48} className="text-muted mb-3" />
                    <h5>Нет избранных песен</h5>
                    <p className="text-muted">
                      Добавляйте песни в избранное, чтобы вернуться к ним позже
                    </p>
                  </div>
                )}
              </div>
            </Card>
          </Tab>

          <Tab eventKey="singers" title={
            <>
              <FaUser className="me-2" />
              Исполнители ({favorites.singers.length})
            </>
          }>
            <Row>
              {favorites.singers.map((singer) => (
                <Col key={singer.id} lg={3} md={4} sm={6} className="mb-4">
                  <Card className="h-100 text-center">
                    <div className="card-body">
                      <div className="bg-light rounded-circle mx-auto mb-3" 
                           style={{ width: '80px', height: '80px' }}>
                        <div className="d-flex align-items-center justify-content-center h-100">
                          <FaUser className="display-5 text-muted" />
                        </div>
                      </div>
                      <h5 className="card-title mb-2">
                        {singer.name}
                        {singer.isVerified && (
                          <Badge variant="primary" pill className="ms-2">✓</Badge>
                        )}
                      </h5>
                      <Badge variant="secondary" className="mb-3">{singer.genre}</Badge>
                      <div className="d-flex justify-content-center gap-3 mb-3">
                        <div>
                          <div className="fw-bold">{singer.songs}</div>
                          <small className="text-muted">песен</small>
                        </div>
                        <div>
                          <div className="fw-bold">{singer.followers.toLocaleString()}</div>
                          <small className="text-muted">подписчиков</small>
                        </div>
                      </div>
                      <div className="d-flex gap-2 justify-content-center">
                        <Button
                          variant="outline-primary"
                          size="sm"
                          onClick={() => console.log('View singer:', singer.id)}
                        >
                          Перейти
                        </Button>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => handleRemoveFromFavorites('singers', singer.id)}
                        >
                          <FaTrash />
                        </Button>
                      </div>
                    </div>
                  </Card>
                </Col>
              ))}
            </Row>
          </Tab>

          <Tab eventKey="albums" title={
            <>
              <FaMusic className="me-2" />
              Альбомы ({favorites.albums.length})
            </>
          }>
            <Row>
              {favorites.albums.map((album) => (
                <Col key={album.id} lg={4} md={6} className="mb-4">
                  <Card className="h-100">
                    <Row className="g-0">
                      <Col md={4}>
                        <div className="bg-light h-100 d-flex align-items-center justify-content-center p-3">
                          <FaMusic className="display-4 text-muted" />
                        </div>
                      </Col>
                      <Col md={8}>
                        <div className="card-body">
                          <h5 className="card-title">{album.title}</h5>
                          <p className="card-text text-muted">{album.artist}</p>
                          <div className="d-flex justify-content-between align-items-center mb-2">
                            <Badge variant="secondary">{album.genre}</Badge>
                            <small className="text-muted">{album.year}</small>
                          </div>
                          <p className="card-text">
                            <small className="text-muted">
                              {album.tracks} треков • {album.totalDuration}
                            </small>
                          </p>
                          <div className="d-flex gap-2">
                            <Button
                              variant="primary"
                              size="sm"
                              onClick={() => handlePlayItem(album)}
                            >
                              <FaPlay className="me-1" />
                              Слушать
                            </Button>
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={() => handleRemoveFromFavorites('albums', album.id)}
                            >
                              <FaTrash />
                            </Button>
                          </div>
                        </div>
                      </Col>
                    </Row>
                  </Card>
                </Col>
              ))}
            </Row>
          </Tab>

          <Tab eventKey="playlists" title={
            <>
              <FaList className="me-2" />
              Плейлисты ({favorites.playlists.length})
            </>
          }>
            <Row>
              {favorites.playlists.map((playlist) => (
                <Col key={playlist.id} lg={3} md={4} sm={6} className="mb-4">
                  <Card className="h-100">
                    <div className="card-body">
                      <div className="bg-light rounded p-3 mb-3 text-center">
                        <FaList className="display-4 text-muted" />
                      </div>
                      <h5 className="card-title">{playlist.title}</h5>
                      <p className="card-text text-muted small">{playlist.description}</p>
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <Badge variant={playlist.isPublic ? 'success' : 'secondary'}>
                          {playlist.isPublic ? 'Публичный' : 'Приватный'}
                        </Badge>
                        <small className="text-muted">{playlist.songsCount} песен</small>
                      </div>
                      <div className="d-flex gap-2">
                        <Button
                          variant="primary"
                          size="sm"
                          className="flex-grow-1"
                          onClick={() => handlePlayItem(playlist)}
                        >
                          <FaPlay className="me-1" />
                          Слушать
                        </Button>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => handleRemoveFromFavorites('playlists', playlist.id)}
                        >
                          <FaTrash />
                        </Button>
                      </div>
                    </div>
                  </Card>
                </Col>
              ))}
            </Row>
          </Tab>
        </Tabs>

        {/* Statistics */}
        <Card className="mt-4">
          <div className="card-body">
            <h5 className="card-title mb-3">Статистика избранного</h5>
            <Row className="text-center">
              <Col md={3} className="mb-3">
                <div className="display-6 fw-bold text-primary">
                  {favorites.songs.length}
                </div>
                <small className="text-muted">Всего песен</small>
              </Col>
              <Col md={3} className="mb-3">
                <div className="display-6 fw-bold text-success">
                  {favorites.songs.reduce((total, song) => total + song.plays, 0).toLocaleString()}
                </div>
                <small className="text-muted">Прослушиваний</small>
              </Col>
              <Col md={3} className="mb-3">
                <div className="display-6 fw-bold text-warning">
                  {[...new Set(favorites.songs.map(s => s.genre))].length}
                </div>
                <small className="text-muted">Жанров</small>
              </Col>
              <Col md={3} className="mb-3">
                <div className="display-6 fw-bold text-info">
                  {favorites.songs.length > 0 
                    ? Math.round(favorites.songs.reduce((total, song) => {
                        const [min, sec] = song.duration.split(':').map(Number);
                        return total + min * 60 + sec;
                      }, 0) / 60)
                    : 0
                  }
                </div>
                <small className="text-muted">Минут музыки</small>
              </Col>
            </Row>
          </div>
        </Card>
      </Container>
    </Layout>
  );
};

export default FavoritesPage;