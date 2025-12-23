import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Carousel } from 'react-bootstrap';
import { Card, Button, Spinner, Badge, Alert } from '../components';
import { 
  FaPlay, 
  FaHeart, 
  FaHeadphones, 
  FaMusic, 
  FaArrowRight,
  FaFire,
  FaChartLine,
  FaStar,
  FaRegClock,
  FaRandom
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

export const HomePage = () => {
  const [loading, setLoading] = useState(true);
  const [featured, setFeatured] = useState([]);
  const [popularSongs, setPopularSongs] = useState([]);
  const [newReleases, setNewReleases] = useState([]);
  const [topGenres, setTopGenres] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Симуляция загрузки данных
    setTimeout(() => {
      // Избранные треки для карусели
      const mockFeatured = [
        {
          id: 1,
          title: 'Летний хит 2024',
          subtitle: 'Самые популярные треки этого лета',
          image: 'https://via.placeholder.com/1200x400/FF6B6B/FFFFFF?text=Летние+хиты',
          color: '#FF6B6B'
        },
        {
          id: 2,
          title: 'Новые релизы',
          subtitle: 'Свежая музыка только для вас',
          image: 'https://via.placeholder.com/1200x400/4ECDC4/FFFFFF?text=Новые+релизы',
          color: '#4ECDC4'
        },
        {
          id: 3,
          title: 'Топ чарты',
          subtitle: 'Самые популярные треки недели',
          image: 'https://via.placeholder.com/1200x400/45B7D1/FFFFFF?text=Топ+чарты',
          color: '#45B7D1'
        }
      ];

      // Популярные песни
      const mockPopularSongs = [
        { id: 1, title: 'Blinding Lights', artist: 'The Weeknd', duration: '3:20', plays: '2.5M', cover: 'https://via.placeholder.com/80' },
        { id: 2, title: 'Flowers', artist: 'Miley Cyrus', duration: '3:20', plays: '2.1M', cover: 'https://via.placeholder.com/80' },
        { id: 3, title: 'As It Was', artist: 'Harry Styles', duration: '2:47', plays: '1.9M', cover: 'https://via.placeholder.com/80' },
        { id: 4, title: 'Stay', artist: 'The Kid LAROI, Justin Bieber', duration: '2:21', plays: '1.8M', cover: 'https://via.placeholder.com/80' },
        { id: 5, title: 'Bad Habits', artist: 'Ed Sheeran', duration: '3:50', plays: '1.7M', cover: 'https://via.placeholder.com/80' }
      ];

      // Новые релизы
      const mockNewReleases = [
        { id: 1, title: 'Midnight Dreams', artist: 'Taylor Swift', album: 'Midnights', date: '1 день назад', cover: 'https://via.placeholder.com/100' },
        { id: 2, title: 'Electric Feel', artist: 'Daft Punk', album: 'Discovery 2.0', date: '2 дня назад', cover: 'https://via.placeholder.com/100' },
        { id: 3, title: 'Ocean Eyes', artist: 'Billie Eilish', album: 'Happier Than Ever', date: '3 дня назад', cover: 'https://via.placeholder.com/100' },
        { id: 4, title: 'Golden Hour', artist: 'JVKE', album: 'this is what ____ feels like', date: '5 дней назад', cover: 'https://via.placeholder.com/100' }
      ];

      // Популярные жанры
      const mockTopGenres = [
        { id: 1, name: 'Поп', count: 1250, color: '#FF6B6B', icon: FaMusic },
        { id: 2, name: 'Рок', count: 890, color: '#4ECDC4', icon: FaHeadphones },
        { id: 3, name: 'Хип-хоп', count: 745, color: '#45B7D1', icon: FaFire },
        { id: 4, name: 'Электронная', count: 620, color: '#96CEB4', icon: FaRandom },
        { id: 5, name: 'R&B', count: 450, color: '#FFEAA7', icon: FaChartLine },
        { id: 6, name: 'Джаз', count: 320, color: '#DDA0DD', icon: FaStar }
      ];

      // Рекомендации
      const mockRecommended = [
        { id: 1, title: 'Ваш ежедневный микс', subtitle: 'Подобрано специально для вас', tracks: 30, cover: 'https://via.placeholder.com/150' },
        { id: 2, title: 'Энергичные треки', subtitle: 'Для тренировок', tracks: 25, cover: 'https://via.placeholder.com/150' },
        { id: 3, title: 'Расслабляющая музыка', subtitle: 'Для работы и учебы', tracks: 20, cover: 'https://via.placeholder.com/150' },
        { id: 4, title: 'Топ 2024', subtitle: 'Лучшие треки года', tracks: 50, cover: 'https://via.placeholder.com/150' }
      ];

      setFeatured(mockFeatured);
      setPopularSongs(mockPopularSongs);
      setNewReleases(mockNewReleases);
      setTopGenres(mockTopGenres);
      setRecommended(mockRecommended);
      setLoading(false);
    }, 1200);
  }, []);

  const handlePlaySong = (songId) => {
    navigate(`/player/${songId}`);
  };

  const handleViewAll = (type) => {
    switch(type) {
      case 'songs':
        navigate('/songs');
        break;
      case 'genres':
        navigate('/genres');
        break;
      case 'new':
        navigate('/songs?sort=new');
        break;
      default:
        navigate('/songs');
    }
  };

  if (loading) {
    return (
      <div className="py-5">
        <Spinner center message="Загрузка рекомендаций..." />
      </div>
    );
  }

  return (
    <div className="home-page">
      {/* Герой-секция с каруселью */}
      <section className="hero-section mb-5">
        <Carousel fade indicators={false} controls={false} interval={5000}>
          {featured.map((item) => (
            <Carousel.Item key={item.id}>
              <div 
                className="carousel-slide"
                style={{
                  backgroundColor: item.color,
                  backgroundImage: `url(${item.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  height: '400px'
                }}
              >
                <div className="carousel-overlay" style={{ backgroundColor: `${item.color}CC` }}>
                  <Container className="h-100 d-flex align-items-center">
                    <div className="text-white">
                      <Badge bg="light" text="dark" className="mb-3">Рекомендуем</Badge>
                      <h1 className="display-4 fw-bold mb-3">{item.title}</h1>
                      <p className="lead mb-4">{item.subtitle}</p>
                      <Button variant="light" size="lg" className="me-3">
                        <FaPlay className="me-2" /> Слушать
                      </Button>
                      <Button variant="outline-light" size="lg">
                        <FaHeart className="me-2" /> В избранное
                      </Button>
                    </div>
                  </Container>
                </div>
              </div>
            </Carousel.Item>
          ))}
        </Carousel>
      </section>

      <Container>
        {/* Быстрый доступ */}
        <section className="quick-access mb-5">
          <Row className="mb-4">
            <Col>
              <h2 className="fw-bold d-flex align-items-center">
                <FaFire className="me-2 text-warning" /> Популярное сейчас
              </h2>
            </Col>
            <Col className="text-end">
              <Button variant="link" onClick={() => handleViewAll('songs')}>
                Смотреть все <FaArrowRight className="ms-1" />
              </Button>
            </Col>
          </Row>

          <Row>
            {popularSongs.map((song, index) => (
              <Col key={song.id} lg={6} className="mb-3">
                <div 
                  className="song-card d-flex align-items-center p-3 border rounded hover-shadow"
                  onClick={() => handlePlaySong(song.id)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="position-relative me-3">
                    <img 
                      src={song.cover} 
                      alt={song.title}
                      className="rounded"
                      width="60"
                      height="60"
                    />
                    <div className="position-absolute top-50 start-50 translate-middle">
                      <FaPlay className="text-white" />
                    </div>
                    <div className="position-absolute top-0 start-0 bg-dark text-white px-2 py-1 rounded">
                      {index + 1}
                    </div>
                  </div>
                  <div className="flex-grow-1">
                    <h6 className="mb-1 fw-bold">{song.title}</h6>
                    <p className="mb-1 text-muted small">{song.artist}</p>
                    <div className="d-flex align-items-center text-muted small">
                      <FaHeadphones className="me-1" />
                      <span className="me-3">{song.plays}</span>
                      <FaRegClock className="me-1" />
                      <span>{song.duration}</span>
                    </div>
                  </div>
                  <Button variant="link" className="text-muted">
                    <FaHeart />
                  </Button>
                </div>
              </Col>
            ))}
          </Row>
        </section>

        {/* Рекомендуемые плейлисты */}
        <section className="recommended mb-5">
          <Row className="mb-4">
            <Col>
              <h2 className="fw-bold d-flex align-items-center">
                <FaStar className="me-2 text-warning" /> Рекомендуем вам
              </h2>
            </Col>
          </Row>

          <Row>
            {recommended.map((item) => (
              <Col key={item.id} lg={3} md={6} className="mb-4">
                <Card 
                  className="h-100 border-0 shadow-sm hover-lift"
                  onClick={() => navigate(`/playlist/${item.id}`)}
                  style={{ cursor: 'pointer' }}
                >
                  <img 
                    src={item.cover} 
                    alt={item.title}
                    className="card-img-top"
                    style={{ height: '150px', objectFit: 'cover' }}
                  />
                  <Card.Body>
                    <h5 className="fw-bold mb-2">{item.title}</h5>
                    <p className="text-muted small mb-2">{item.subtitle}</p>
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="badge bg-light text-dark">
                        {item.tracks} треков
                      </span>
                      <Button variant="link" size="sm">
                        <FaPlay />
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </section>

        {/* Новые релизы и жанры в одной строке */}
        <Row className="mb-5">
          {/* Новые релизы */}
          <Col lg={8} className="mb-4 mb-lg-0">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h2 className="fw-bold mb-0">Новые релизы</h2>
              <Button variant="link" onClick={() => handleViewAll('new')}>
                Все релизы <FaArrowRight className="ms-1" />
              </Button>
            </div>

            <Row>
              {newReleases.map((release) => (
                <Col key={release.id} md={6} className="mb-3">
                  <div 
                    className="d-flex align-items-center p-3 border rounded hover-bg"
                    onClick={() => navigate(`/album/${release.id}`)}
                    style={{ cursor: 'pointer' }}
                  >
                    <img 
                      src={release.cover} 
                      alt={release.title}
                      className="rounded me-3"
                      width="80"
                      height="80"
                    />
                    <div className="flex-grow-1">
                      <h6 className="fw-bold mb-1">{release.title}</h6>
                      <p className="text-muted small mb-1">{release.artist}</p>
                      <p className="text-muted small mb-0">{release.album}</p>
                      <small className="text-muted">{release.date}</small>
                    </div>
                    <Button variant="outline-primary" size="sm">
                      <FaPlay />
                    </Button>
                  </div>
                </Col>
              ))}
            </Row>
          </Col>

          {/* Популярные жанры */}
          <Col lg={4}>
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h2 className="fw-bold mb-0">Жанры</h2>
              <Button variant="link" onClick={() => handleViewAll('genres')}>
                Все жанры <FaArrowRight className="ms-1" />
              </Button>
            </div>

            <div className="row g-2">
              {topGenres.map((genre) => {
                const Icon = genre.icon;
                return (
                  <Col key={genre.id} xs={6}>
                    <div 
                      className="genre-card p-3 rounded text-white d-flex flex-column justify-content-between"
                      style={{ 
                        backgroundColor: genre.color,
                        minHeight: '120px',
                        cursor: 'pointer'
                      }}
                      onClick={() => navigate(`/genre/${genre.id}`)}
                    >
                      <Icon size={24} />
                      <div>
                        <h6 className="fw-bold mb-1">{genre.name}</h6>
                        <small>{genre.count.toLocaleString()} треков</small>
                      </div>
                    </div>
                  </Col>
                );
              })}
            </div>
          </Col>
        </Row>

        {/* Статистика */}
        <section className="stats-section mb-5">
          <Card className="border-0 bg-primary text-white">
            <Card.Body className="py-5">
              <Row className="text-center">
                <Col md={3} className="mb-4 mb-md-0">
                  <h1 className="display-4 fw-bold">50M+</h1>
                  <p className="mb-0">Треков в библиотеке</p>
                </Col>
                <Col md={3} className="mb-4 mb-md-0">
                  <h1 className="display-4 fw-bold">100K+</h1>
                  <p className="mb-0">Исполнителей</p>
                </Col>
                <Col md={3} className="mb-4 mb-md-0">
                  <h1 className="display-4 fw-bold">10M+</h1>
                  <p className="mb-0">Пользователей</p>
                </Col>
                <Col md={3}>
                  <h1 className="display-4 fw-bold">24/7</h1>
                  <p className="mb-0">Слушайте музыку без перерывов</p>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </section>

        {/* CTA секция */}
        <section className="cta-section text-center mb-5">
          <h2 className="display-5 fw-bold mb-4">Начните слушать музыку по-новому</h2>
          <p className="lead text-muted mb-4">
            Миллионы треков, персонализированные рекомендации и музыка без рекламы
          </p>
          <div className="d-flex justify-content-center gap-3">
            <Button variant="primary" size="lg" onClick={() => navigate('/subscription')}>
              Попробовать бесплатно
            </Button>
            <Button variant="outline-primary" size="lg" onClick={() => navigate('/songs')}>
              Исследовать библиотеку
            </Button>
          </div>
        </section>
      </Container>

      <style jsx>{`
        .hero-section .carousel-item {
          transition: transform 0.6s ease-in-out;
        }
        
        .carousel-overlay {
          height: 100%;
          display: flex;
          align-items: center;
        }
        
        .song-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          transition: all 0.3s ease;
        }
        
        .hover-shadow:hover {
          box-shadow: 0 4px 20px rgba(0,0,0,0.1);
        }
        
        .hover-lift:hover {
          transform: translateY(-5px);
          transition: transform 0.3s ease;
        }
        
        .hover-bg:hover {
          background-color: rgba(0,0,0,0.02);
        }
        
        .genre-card:hover {
          opacity: 0.9;
          transform: scale(1.02);
          transition: all 0.3s ease;
        }
      `}</style>
    </div>
  );
};