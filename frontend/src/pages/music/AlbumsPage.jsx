import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form } from 'react-bootstrap';
import { Card, Button, Spinner, Input, Select, Badge } from '../components';
import { 
  FaPlay, 
  FaHeart, 
  FaRegHeart, 
  FaSearch, 
  FaSort,
  FaFilter,
  FaCalendar,
  FaMusic,
  FaHeadphones,
  FaEllipsisV
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

export const AlbumsPage = () => {
  const [loading, setLoading] = useState(true);
  const [albums, setAlbums] = useState([]);
  const [filteredAlbums, setFilteredAlbums] = useState([]);
  const [favorites, setFavorites] = useState(new Set());
  const [filters, setFilters] = useState({
    search: '',
    year: '',
    genre: '',
    sortBy: 'new'
  });
  const navigate = useNavigate();

  useEffect(() => {
    // Загрузка альбомов
    setTimeout(() => {
      const mockAlbums = Array.from({ length: 36 }, (_, i) => {
        const artists = ['The Weeknd', 'Taylor Swift', 'Ed Sheeran', 'Billie Eilish', 'Drake', 'Ariana Grande'];
        const genres = ['Pop', 'Rock', 'Hip Hop', 'R&B', 'Electronic'];
        const years = [2024, 2023, 2022, 2021, 2020, 2019];
        
        return {
          id: i + 1,
          title: `Album ${i + 1}`,
          artist: artists[i % artists.length],
          artistId: (i % artists.length) + 1,
          year: years[i % years.length],
          genre: genres[i % genres.length],
          tracks: Math.floor(Math.random() * 15) + 5,
          duration: `${Math.floor(Math.random() * 40) + 30}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
          plays: Math.floor(Math.random() * 100000000) + 1000000,
          rating: (Math.random() * 2 + 3).toFixed(1),
          explicit: i % 3 === 0,
          cover: `https://via.placeholder.com/300?text=Album+${i + 1}`,
          added: new Date(Date.now() - Math.random() * 31536000000).toISOString()
        };
      });

      setAlbums(mockAlbums);
      setFilteredAlbums(mockAlbums);
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    // Фильтрация альбомов
    let result = [...albums];

    if (filters.search) {
      const query = filters.search.toLowerCase();
      result = result.filter(album => 
        album.title.toLowerCase().includes(query) ||
        album.artist.toLowerCase().includes(query)
      );
    }

    if (filters.year) {
      result = result.filter(album => album.year === parseInt(filters.year));
    }

    if (filters.genre) {
      result = result.filter(album => album.genre === filters.genre);
    }

    // Сортировка
    result.sort((a, b) => {
      switch(filters.sortBy) {
        case 'new':
          return new Date(b.added) - new Date(a.added);
        case 'popular':
          return b.plays - a.plays;
        case 'title':
          return a.title.localeCompare(b.title);
        case 'artist':
          return a.artist.localeCompare(b.artist);
        case 'year':
          return b.year - a.year;
        default:
          return new Date(b.added) - new Date(a.added);
      }
    });

    setFilteredAlbums(result);
  }, [filters, albums]);

  const toggleFavorite = (albumId) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(albumId)) {
      newFavorites.delete(albumId);
    } else {
      newFavorites.add(albumId);
    }
    setFavorites(newFavorites);
  };

  const handlePlayAlbum = (albumId) => {
    console.log('Playing album:', albumId);
    // В реальном приложении здесь будет воспроизведение альбома
  };

  const handleViewAlbum = (albumId) => {
    navigate(`/album/${albumId}`);
  };

  const uniqueYears = [...new Set(albums.map(album => album.year))].sort((a, b) => b - a);
  const uniqueGenres = [...new Set(albums.map(album => album.genre))];

  if (loading) {
    return (
      <div className="py-5">
        <Spinner center message="Загрузка альбомов..." />
      </div>
    );
  }

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <h1 className="display-6 fw-bold mb-2">Альбомы</h1>
          <p className="text-muted">
            {albums.length.toLocaleString()} альбомов в библиотеке
          </p>
        </Col>
      </Row>

      {/* Фильтры */}
      <Row className="mb-4">
        <Col md={6} lg={3}>
          <Input
            type="text"
            placeholder="Поиск альбомов..."
            value={filters.search}
            onChange={(value) => setFilters(prev => ({ ...prev, search: value }))}
            icon={FaSearch}
          />
        </Col>
        
        <Col md={6} lg={2}>
          <Select
            options={[
              { value: '', label: 'Все года' },
              ...uniqueYears.map(year => ({ value: year.toString(), label: year.toString() }))
            ]}
            value={filters.year}
            onChange={(value) => setFilters(prev => ({ ...prev, year: value }))}
            placeholder="Год"
          />
        </Col>
        
        <Col md={6} lg={2}>
          <Select
            options={[
              { value: '', label: 'Все жанры' },
              ...uniqueGenres.map(genre => ({ value: genre, label: genre }))
            ]}
            value={filters.genre}
            onChange={(value) => setFilters(prev => ({ ...prev, genre: value }))}
            placeholder="Жанр"
          />
        </Col>
        
        <Col md={6} lg={3}>
          <Select
            options={[
              { value: 'new', label: 'Сначала новые' },
              { value: 'popular', label: 'По популярности' },
              { value: 'title', label: 'По названию' },
              { value: 'artist', label: 'По исполнителю' },
              { value: 'year', label: 'По году' }
            ]}
            value={filters.sortBy}
            onChange={(value) => setFilters(prev => ({ ...prev, sortBy: value }))}
            icon={FaSort}
          />
        </Col>
        
        <Col lg={2}>
          <Button 
            variant="outline-secondary" 
            fullWidth
            onClick={() => setFilters({ search: '', year: '', genre: '', sortBy: 'new' })}
            icon={FaFilter}
          >
            Сбросить
          </Button>
        </Col>
      </Row>

      {/* Статистика фильтрации */}
      {filters.search && (
        <Row className="mb-3">
          <Col>
            <div className="alert alert-info">
              Найдено <strong>{filteredAlbums.length}</strong> альбомов по запросу "{filters.search}"
            </div>
          </Col>
        </Row>
      )}

      {/* Сетка альбомов */}
      <Row>
        {filteredAlbums.map((album) => (
          <Col key={album.id} lg={4} md={6} className="mb-4">
            <Card className="h-100 border-0 shadow-sm hover-lift">
              <div className="position-relative">
                <img
                  src={album.cover}
                  alt={album.title}
                  className="card-img-top"
                  style={{ height: '250px', objectFit: 'cover' }}
                  onClick={() => handleViewAlbum(album.id)}
                  role="button"
                />
                
                <div className="position-absolute top-0 end-0 m-2">
                  <Button
                    variant="link"
                    className="p-0"
                    onClick={() => toggleFavorite(album.id)}
                  >
                    {favorites.has(album.id) ? 
                      <FaHeart className="text-danger fs-4" /> : 
                      <FaRegHeart className="text-white fs-4" />
                    }
                  </Button>
                </div>
                
                <div className="position-absolute bottom-0 start-0 m-2">
                  <Button
                    variant="primary"
                    size="sm"
                    className="rounded-circle"
                    onClick={() => handlePlayAlbum(album.id)}
                  >
                    <FaPlay />
                  </Button>
                </div>
                
                {album.explicit && (
                  <div className="position-absolute top-0 start-0 m-2">
                    <Badge variant="dark">E</Badge>
                  </div>
                )}
              </div>
              
              <Card.Body>
                <h5 
                  className="card-title fw-bold mb-2 hover-text-primary"
                  onClick={() => handleViewAlbum(album.id)}
                  role="button"
                >
                  {album.title}
                </h5>
                
                <p 
                  className="text-muted mb-3 hover-text-primary"
                  onClick={() => navigate(`/singer/${album.artistId}`)}
                  role="button"
                >
                  {album.artist}
                </p>
                
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div>
                    <Badge variant="light" className="text-dark me-2">
                      <FaCalendar className="me-1" /> {album.year}
                    </Badge>
                    <Badge variant="light" className="text-dark">
                      <FaMusic className="me-1" /> {album.tracks} треков
                    </Badge>
                  </div>
                  
                  <div className="text-end">
                    <div className="fw-bold">{album.rating}</div>
                    <div className="text-muted small">рейтинг</div>
                  </div>
                </div>
                
                <div className="d-flex justify-content-between align-items-center text-muted small">
                  <div className="d-flex align-items-center">
                    <FaHeadphones className="me-1" />
                    <span>{(album.plays / 1000000).toFixed(1)}M</span>
                  </div>
                  <div>{album.duration}</div>
                </div>
              </Card.Body>
              
              <Card.Footer className="bg-white border-0 pt-0">
                <div className="d-flex gap-2">
                  <Button 
                    variant="primary" 
                    fullWidth
                    onClick={() => handlePlayAlbum(album.id)}
                  >
                    <FaPlay className="me-2" /> Слушать
                  </Button>
                  
                  <Button 
                    variant="outline-primary"
                    onClick={() => handleViewAlbum(album.id)}
                  >
                    <FaEllipsisV />
                  </Button>
                </div>
              </Card.Footer>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Если нет результатов */}
      {filteredAlbums.length === 0 && (
        <Row className="mt-5">
          <Col className="text-center">
            <div className="py-5">
              <FaSearch className="text-muted mb-3" size={64} />
              <h3 className="fw-bold mb-3">Альбомы не найдены</h3>
              <p className="text-muted mb-4">
                Попробуйте изменить параметры поиска или сбросить фильтры
              </p>
              <Button 
                variant="primary" 
                onClick={() => setFilters({ search: '', year: '', genre: '', sortBy: 'new' })}
              >
                Сбросить фильтры
              </Button>
            </div>
          </Col>
        </Row>
      )}

      {/* Рекомендации по жанрам */}
      <Row className="mt-5">
        <Col>
          <h3 className="fw-bold mb-4">Популярные жанры альбомов</h3>
          <Row>
            {uniqueGenres.slice(0, 6).map((genre) => {
              const genreAlbums = albums.filter(a => a.genre === genre);
              const totalPlays = genreAlbums.reduce((sum, album) => sum + album.plays, 0);
              
              return (
                <Col key={genre} md={4} className="mb-3">
                  <Card 
                    className="border-0 shadow-sm hover-lift"
                    onClick={() => setFilters(prev => ({ ...prev, genre }))}
                    role="button"
                  >
                    <Card.Body className="p-4">
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <h5 className="fw-bold mb-1">{genre}</h5>
                          <p className="text-muted mb-0">
                            {genreAlbums.length} альбомов • {(totalPlays / 1000000).toFixed(1)}M прослушиваний
                          </p>
                        </div>
                        <FaMusic className="text-primary" size={32} />
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              );
            })}
          </Row>
        </Col>
      </Row>

      <style jsx>{`
        .hover-lift:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
          transition: all 0.3s ease;
        }
        
        .hover-text-primary:hover {
          color: #0d6efd;
          cursor: pointer;
        }
        
        .card-img-top {
          cursor: pointer;
          transition: transform 0.3s ease;
        }
        
        .hover-lift:hover .card-img-top {
          transform: scale(1.05);
        }
      `}</style>
    </Container>
  );
};