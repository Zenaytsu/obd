import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, InputGroup, Dropdown } from 'react-bootstrap';
import { Card, Button, Spinner, Input, Badge, Pagination } from '../components';
import { 
  FaUser, 
  FaMusic, 
  FaHeadphones, 
  FaSearch, 
  FaSort,
  FaFilter,
  FaStar,
  FaPlay,
  FaEllipsisV
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

export const SingersPage = () => {
  const [loading, setLoading] = useState(true);
  const [singers, setSingers] = useState([]);
  const [filteredSingers, setFilteredSingers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popular');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;
  const navigate = useNavigate();

  useEffect(() => {
    // Загрузка данных исполнителей
    setTimeout(() => {
      const mockSingers = Array.from({ length: 48 }, (_, i) => {
        const names = [
          'The Weeknd', 'Taylor Swift', 'Ed Sheeran', 'Billie Eilish', 
          'Drake', 'Ariana Grande', 'Post Malone', 'Dua Lipa',
          'Harry Styles', 'Bruno Mars', 'Rihanna', 'Justin Bieber',
          'Kanye West', 'Lady Gaga', 'Eminem', 'Coldplay',
          'Maroon 5', 'Imagine Dragons', 'Kendrick Lamar', 'Travis Scott'
        ];
        const genres = ['Pop', 'Rock', 'Hip Hop', 'R&B', 'Electronic', 'Indie'];
        
        return {
          id: i + 1,
          name: names[i % names.length] + (i > names.length ? ` ${Math.floor(i / names.length) + 1}` : ''),
          genre: genres[i % genres.length],
          songs: Math.floor(Math.random() * 100) + 10,
          albums: Math.floor(Math.random() * 10) + 1,
          followers: Math.floor(Math.random() * 10000000) + 1000000,
          rating: (Math.random() * 2 + 3).toFixed(1),
          verified: i % 3 === 0,
          country: ['USA', 'UK', 'Canada', 'Australia', 'Germany'][i % 5],
          image: `https://via.placeholder.com/200?text=${encodeURIComponent(names[i % names.length].charAt(0))}`
        };
      });

      setSingers(mockSingers);
      setFilteredSingers(mockSingers);
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    // Фильтрация и сортировка
    let result = [...singers];

    // Поиск
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(singer => 
        singer.name.toLowerCase().includes(query) ||
        singer.genre.toLowerCase().includes(query) ||
        singer.country.toLowerCase().includes(query)
      );
    }

    // Сортировка
    result.sort((a, b) => {
      switch(sortBy) {
        case 'popular':
          return b.followers - a.followers;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'songs':
          return b.songs - a.songs;
        case 'rating':
          return b.rating - a.rating;
        default:
          return b.followers - a.followers;
      }
    });

    setFilteredSingers(result);
    setCurrentPage(1);
  }, [searchQuery, sortBy, singers]);

  const handleViewSinger = (singerId) => {
    navigate(`/singer/${singerId}`);
  };

  const handlePlayTopSong = (singerId, e) => {
    e.stopPropagation();
    // В реальном приложении здесь будет воспроизведение
    console.log('Playing top song of singer:', singerId);
  };

  const totalPages = Math.ceil(filteredSingers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentSingers = filteredSingers.slice(startIndex, startIndex + itemsPerPage);

  if (loading) {
    return (
      <div className="py-5">
        <Spinner center message="Загрузка исполнителей..." />
      </div>
    );
  }

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <h1 className="display-6 fw-bold mb-2">Исполнители</h1>
          <p className="text-muted">
            {singers.length.toLocaleString()} артистов в библиотеке
          </p>
        </Col>
      </Row>

      {/* Панель поиска и фильтров */}
      <Row className="mb-4">
        <Col md={8} lg={6}>
          <InputGroup>
            <Input
              type="text"
              placeholder="Поиск исполнителей..."
              value={searchQuery}
              onChange={setSearchQuery}
              icon={FaSearch}
            />
            <Button 
              variant="outline-secondary"
              onClick={() => setSearchQuery('')}
            >
              Очистить
            </Button>
          </InputGroup>
        </Col>
        
        <Col md={4} lg={3} className="mt-3 mt-md-0">
          <div className="d-flex align-items-center h-100">
            <FaSort className="me-2 text-muted" />
            <Form.Select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border-0 bg-light"
            >
              <option value="popular">По популярности</option>
              <option value="name">По имени</option>
              <option value="songs">По количеству песен</option>
              <option value="rating">По рейтингу</option>
            </Form.Select>
          </div>
        </Col>
        
        <Col lg={3} className="mt-3 mt-lg-0">
          <Button 
            variant="outline-secondary" 
            fullWidth
            icon={FaFilter}
          >
            Расширенные фильтры
          </Button>
        </Col>
      </Row>

      {/* Быстрые фильтры по жанрам */}
      <Row className="mb-4">
        <Col>
          <div className="d-flex flex-wrap gap-2">
            <Button 
              variant="light" 
              size="sm"
              onClick={() => setSearchQuery('')}
              active={!searchQuery}
            >
              Все
            </Button>
            {['Pop', 'Rock', 'Hip Hop', 'R&B', 'Electronic', 'Jazz', 'Country', 'Classical']
              .map(genre => (
                <Button 
                  key={genre}
                  variant="light" 
                  size="sm"
                  onClick={() => setSearchQuery(genre)}
                  active={searchQuery === genre}
                >
                  {genre}
                </Button>
              ))}
          </div>
        </Col>
      </Row>

      {/* Статистика поиска */}
      {searchQuery && (
        <Row className="mb-3">
          <Col>
            <div className="alert alert-info">
              Найдено <strong>{filteredSingers.length}</strong> исполнителей по запросу: "{searchQuery}"
            </div>
          </Col>
        </Row>
      )}

      {/* Сетка исполнителей */}
      <Row>
        {currentSingers.map((singer) => (
          <Col key={singer.id} lg={3} md={4} sm={6} className="mb-4">
            <Card 
              className="h-100 border-0 shadow-sm hover-lift"
              onClick={() => handleViewSinger(singer.id)}
              style={{ cursor: 'pointer' }}
            >
              <div className="position-relative">
                <img
                  src={singer.image}
                  alt={singer.name}
                  className="card-img-top"
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="position-absolute top-0 end-0 m-2">
                  {singer.verified && (
                    <Badge variant="primary">
                      <FaStar size={12} />
                    </Badge>
                  )}
                </div>
                <div className="position-absolute bottom-0 end-0 m-2">
                  <Button
                    variant="primary"
                    size="sm"
                    className="rounded-circle"
                    onClick={(e) => handlePlayTopSong(singer.id, e)}
                  >
                    <FaPlay />
                  </Button>
                </div>
              </div>
              
              <Card.Body>
                <h5 className="card-title fw-bold mb-2">{singer.name}</h5>
                
                <div className="mb-3">
                  <Badge variant="light" className="text-dark me-2">
                    {singer.genre}
                  </Badge>
                  <Badge variant="light" className="text-dark">
                    {singer.country}
                  </Badge>
                </div>
                
                <div className="row text-center small">
                  <Col xs={4} className="border-end">
                    <div className="fw-bold">{singer.songs}</div>
                    <div className="text-muted">Песен</div>
                  </Col>
                  <Col xs={4} className="border-end">
                    <div className="fw-bold">{singer.albums}</div>
                    <div className="text-muted">Альбомов</div>
                  </Col>
                  <Col xs={4}>
                    <div className="fw-bold">
                      {(singer.followers / 1000000).toFixed(1)}M
                    </div>
                    <div className="text-muted">Подписчиков</div>
                  </Col>
                </div>
                
                <div className="mt-3 d-flex align-items-center">
                  <div className="flex-grow-1">
                    <div className="d-flex align-items-center">
                      <FaStar className="text-warning me-1" />
                      <span className="fw-semibold">{singer.rating}</span>
                      <span className="text-muted ms-1">/5</span>
                    </div>
                  </div>
                  <Button 
                    variant="link" 
                    className="text-muted p-0"
                    onClick={(e) => {
                      e.stopPropagation();
                      console.log('More options:', singer.id);
                    }}
                  >
                    <FaEllipsisV />
                  </Button>
                </div>
              </Card.Body>
              
              <Card.Footer className="bg-white border-0">
                <Button 
                  variant="outline-primary" 
                  fullWidth
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleViewSinger(singer.id);
                  }}
                >
                  <FaUser className="me-2" /> Подробнее
                </Button>
              </Card.Footer>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Пагинация */}
      {totalPages > 1 && (
        <Row className="mt-4">
          <Col>
            <div className="d-flex justify-content-center">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </div>
          </Col>
        </Row>
      )}

      {/* Топ исполнители */}
      <Row className="mt-5">
        <Col>
          <h3 className="fw-bold mb-4">Топ исполнители недели</h3>
          <Row>
            {filteredSingers
              .slice(0, 6)
              .map((singer, index) => (
                <Col key={singer.id} lg={2} md={4} sm={6} className="mb-3">
                  <div 
                    className="text-center"
                    onClick={() => handleViewSinger(singer.id)}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="position-relative mb-3 mx-auto" style={{ width: '100px' }}>
                      <img
                        src={singer.image}
                        alt={singer.name}
                        className="rounded-circle img-fluid"
                        style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                      />
                      <div className="position-absolute top-0 start-0 bg-primary text-white rounded-circle d-flex align-items-center justify-content-center"
                           style={{ width: '30px', height: '30px' }}>
                        {index + 1}
                      </div>
                    </div>
                    <h6 className="fw-bold mb-1">{singer.name}</h6>
                    <small className="text-muted">{singer.genre}</small>
                  </div>
                </Col>
              ))}
          </Row>
        </Col>
      </Row>

      <style jsx>{`
        .hover-lift:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
          transition: all 0.3s ease;
        }
        
        .card-img-top {
          transition: transform 0.3s ease;
        }
        
        .hover-lift:hover .card-img-top {
          transform: scale(1.05);
        }
      `}</style>
    </Container>
  );
};