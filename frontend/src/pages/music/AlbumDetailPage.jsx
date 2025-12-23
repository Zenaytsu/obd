import React, { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Card, Button, Spinner, Badge, DataTable } from '../components';
import { 
  FaPlay, 
  FaPause, 
  FaHeart, 
  FaRegHeart, 
  FaShareAlt, 
  FaDownload,
  FaCalendar,
  FaMusic,
  FaHeadphones,
  FaClock,
  FaStar,
  FaEllipsisV,
  FaUser
} from 'react-icons/fa';
import { useParams, useNavigate } from 'react-router-dom';

export const AlbumDetailPage = () => {
  const { albumId } = useParams();
  const [loading, setLoading] = useState(true);
  const [album, setAlbum] = useState(null);
  const [songs, setSongs] = useState([]);
  const [playing, setPlaying] = useState(false);
  const [favorite, setFavorite] = useState(false);
  const [currentSongId, setCurrentSongId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Загрузка данных альбома
    setTimeout(() => {
      const mockAlbum = {
        id: parseInt(albumId),
        title: 'After Hours',
        artist: 'The Weeknd',
        artistId: 1,
        year: 2020,
        genre: 'R&B, Pop',
        label: 'Republic Records',
        duration: '56:19',
        tracks: 14,
        plays: 1250000000,
        rating: 4.8,
        ratingCount: 89234,
        explicit: true,
        cover: 'https://via.placeholder.com/400?text=After+Hours',
        description: `"After Hours" — четвертый студийный альбом канадского певца The Weeknd, выпущенный 20 марта 2020 года на лейблах XO и Republic Records.
        
        Альбом получил всеобщее признание критиков и коммерческий успех, дебютировав на первом месте в Billboard 200. Он содержит синглы "Heartless", "Blinding Lights" и "Save Your Tears".
        
        Концептуально альбом рассказывает о ночных похождениях и последствиях токсичных отношений, сочетая в себе элементы R&B, поп-музыки и синтвейва.`,
        credits: {
          producer: 'The Weeknd, Max Martin, Metro Boomin',
          writer: 'Abel Tesfaye, Max Martin, Ahmad Balshe',
          mixer: 'Serban Ghenea',
          master: 'Dave Kutch'
        }
      };

      const mockSongs = [
        { id: 1, title: 'Alone Again', duration: '4:10', plays: 312456789, explicit: true, trackNumber: 1 },
        { id: 2, title: 'Too Late', duration: '3:59', plays: 289456123, explicit: true, trackNumber: 2 },
        { id: 3, title: 'Hardest To Love', duration: '3:31', plays: 278123456, explicit: false, trackNumber: 3 },
        { id: 4, title: 'Scared To Live', duration: '3:11', plays: 265789123, explicit: false, trackNumber: 4 },
        { id: 5, title: 'Snowchild', duration: '4:07', plays: 254123789, explicit: true, trackNumber: 5 },
        { id: 6, title: 'Escape From LA', duration: '5:55', plays: 245789123, explicit: true, trackNumber: 6 },
        { id: 7, title: 'Heartless', duration: '3:18', plays: 1234567890, explicit: true, trackNumber: 7 },
        { id: 8, title: 'Faith', duration: '4:43', plays: 234567891, explicit: true, trackNumber: 8 },
        { id: 9, title: 'Blinding Lights', duration: '3:20', plays: 2547891231, explicit: false, trackNumber: 9 },
        { id: 10, title: 'In Your Eyes', duration: '3:57', plays: 567891234, explicit: false, trackNumber: 10 },
        { id: 11, title: 'Save Your Tears', duration: '3:35', plays: 789123456, explicit: false, trackNumber: 11 },
        { id: 12, title: 'Repeat After Me', duration: '3:15', plays: 189234567, explicit: true, trackNumber: 12 },
        { id: 13, title: 'After Hours', duration: '6:01', plays: 178345678, explicit: true, trackNumber: 13 },
        { id: 14, title: 'Until I Bleed Out', duration: '3:12', plays: 167456789, explicit: true, trackNumber: 14 }
      ];

      setAlbum(mockAlbum);
      setSongs(mockSongs);
      setFavorite(Math.random() > 0.5);
      setLoading(false);
    }, 800);
  }, [albumId]);

  const handlePlayPause = (songId = null) => {
    if (songId) {
      setCurrentSongId(songId);
      setPlaying(true);
    } else {
      setPlaying(!playing);
    }
    // В реальном приложении здесь будет управление воспроизведением
  };

  const handlePlayAll = () => {
    if (songs.length > 0) {
      handlePlayPause(songs[0].id);
    }
  };

  const toggleFavorite = () => {
    setFavorite(!favorite);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: album.title,
        text: `Слушайте альбом "${album.title}" от ${album.artist}`,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Ссылка скопирована в буфер обмена');
    }
  };

  const songColumns = [
    {
      key: 'trackNumber',
      title: '#',
      width: '50px',
      align: 'center'
    },
    {
      key: 'play',
      title: '',
      width: '50px',
      render: (_, song) => (
        <Button
          variant="link"
          className="text-muted"
          onClick={() => handlePlayPause(song.id)}
        >
          {playing && currentSongId === song.id ? <FaPause /> : <FaPlay />}
        </Button>
      )
    },
    {
      key: 'title',
      title: 'Название',
      render: (value, song) => (
        <div className="d-flex align-items-center">
          <div className="flex-grow-1">
            <div className="fw-semibold">
              {song.explicit && <Badge variant="secondary" className="me-2">E</Badge>}
              {value}
            </div>
          </div>
          <Button variant="link" className="text-muted ms-2">
            <FaEllipsisV />
          </Button>
        </div>
      )
    },
    {
      key: 'plays',
      title: 'Прослушивания',
      align: 'center',
      render: (value) => value.toLocaleString()
    },
    {
      key: 'duration',
      title: 'Длительность',
      align: 'center'
    }
  ];

  if (loading) {
    return (
      <div className="py-5">
        <Spinner center message="Загрузка информации об альбоме..." />
      </div>
    );
  }

  return (
    <Container className="py-4">
      {/* Хедер альбома */}
      <Row className="mb-5">
        <Col lg={4} className="mb-4 mb-lg-0">
          <div className="position-relative">
            <img
              src={album.cover}
              alt={album.title}
              className="img-fluid rounded shadow"
            />
            {album.explicit && (
              <div className="position-absolute top-0 end-0 m-3">
                <Badge variant="dark" className="fs-6">E</Badge>
              </div>
            )}
          </div>
        </Col>
        
        <Col lg={8}>
          <div className="mb-4">
            <h1 className="display-5 fw-bold mb-3">{album.title}</h1>
            <h2 className="h3 text-muted mb-4">
              <a 
                href={`/singer/${album.artistId}`} 
                className="text-decoration-none"
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/singer/${album.artistId}`);
                }}
              >
                {album.artist}
              </a>
            </h2>
            
            <div className="d-flex flex-wrap gap-3 mb-4">
              <Button 
                variant="primary" 
                size="lg"
                onClick={handlePlayAll}
                icon={playing ? FaPause : FaPlay}
              >
                {playing ? 'Пауза' : 'Слушать альбом'}
              </Button>
              
              <Button 
                variant={favorite ? "danger" : "outline-danger"} 
                size="lg"
                onClick={toggleFavorite}
                icon={favorite ? FaHeart : FaRegHeart}
              >
                {favorite ? 'В избранном' : 'В избранное'}
              </Button>
              
              <Button 
                variant="outline-primary" 
                size="lg"
                onClick={handleShare}
                icon={FaShareAlt}
              >
                Поделиться
              </Button>
              
              <Button 
                variant="outline-secondary" 
                size="lg"
                icon={FaDownload}
              >
                Скачать
              </Button>
            </div>
          </div>
          
          {/* Статистика альбома */}
          <Row className="mb-4">
            <Col md={3} className="mb-3">
              <div className="d-flex align-items-center">
                <FaCalendar className="text-primary me-3" size={20} />
                <div>
                  <div className="fw-bold fs-5">{album.year}</div>
                  <div className="text-muted small">Год выпуска</div>
                </div>
              </div>
            </Col>
            
            <Col md={3} className="mb-3">
              <div className="d-flex align-items-center">
                <FaMusic className="text-primary me-3" size={20} />
                <div>
                  <div className="fw-bold fs-5">{album.tracks}</div>
                  <div className="text-muted small">Треков</div>
                </div>
              </div>
            </Col>
            
            <Col md={3} className="mb-3">
              <div className="d-flex align-items-center">
                <FaHeadphones className="text-primary me-3" size={20} />
                <div>
                  <div className="fw-bold fs-5">{(album.plays / 1000000000).toFixed(1)}B</div>
                  <div className="text-muted small">Прослушиваний</div>
                </div>
              </div>
            </Col>
            
            <Col md={3} className="mb-3">
              <div className="d-flex align-items-center">
                <FaClock className="text-primary me-3" size={20} />
                <div>
                  <div className="fw-bold fs-5">{album.duration}</div>
                  <div className="text-muted small">Длительность</div>
                </div>
              </div>
            </Col>
          </Row>
          
          {/* Рейтинг и информация */}
          <div className="row">
            <Col md={6}>
              <div className="mb-4">
                <div className="d-flex align-items-center mb-2">
                  <div className="me-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <FaStar
                        key={star}
                        className={star <= album.rating ? "text-warning" : "text-muted"}
                        size={20}
                      />
                    ))}
                  </div>
                  <div>
                    <span className="fw-bold fs-4">{album.rating}</span>
                    <span className="text-muted">/5</span>
                    <div className="text-muted small">
                      {album.ratingCount.toLocaleString()} оценок
                    </div>
                  </div>
                </div>
              </div>
            </Col>
            
            <Col md={6}>
              <div className="mb-4">
                <Badge variant="light" className="text-dark fs-6 me-2">
                  {album.genre}
                </Badge>
                <Badge variant="light" className="text-dark fs-6">
                  {album.label}
                </Badge>
              </div>
            </Col>
          </div>
          
          {/* Описание */}
          <div className="mb-4">
            <h5 className="fw-bold mb-3">Об альбоме</h5>
            <p style={{ whiteSpace: 'pre-line' }} className="text-muted">
              {album.description}
            </p>
          </div>
        </Col>
      </Row>
      
      {/* Треки альбома */}
      <Card className="border-0 shadow-sm mb-5">
        <Card.Header className="bg-white border-0 d-flex justify-content-between align-items-center">
          <h5 className="fw-bold mb-0">Треки ({songs.length})</h5>
          <div className="d-flex gap-2">
            <Button variant="outline-primary" size="sm" onClick={handlePlayAll}>
              <FaPlay className="me-2" /> Слушать все
            </Button>
            <Button variant="outline-secondary" size="sm">
              <FaDownload className="me-2" /> Скачать все
            </Button>
          </div>
        </Card.Header>
        
        <Card.Body className="p-0">
          <DataTable
            columns={songColumns}
            data={songs}
            keyField="id"
            hover={true}
            onRowClick={(song) => navigate(`/song/${song.id}`)}
            rowClassName={(song) => currentSongId === song.id ? 'table-primary' : ''}
          />
        </Card.Body>
        
        <Card.Footer className="bg-white border-0 text-muted small">
          Общая длительность: {album.duration} • {album.tracks} треков
        </Card.Footer>
      </Card>
      
      {/* Кредиты и дополнительная информация */}
      <Row>
        <Col lg={8}>
          <Card className="border-0 shadow-sm mb-4">
            <Card.Body>
              <h5 className="fw-bold mb-4">Кредиты</h5>
              <Row>
                <Col md={6} className="mb-3">
                  <h6 className="fw-bold text-muted mb-2">Продюсеры</h6>
                  <p>{album.credits.producer}</p>
                </Col>
                
                <Col md={6} className="mb-3">
                  <h6 className="fw-bold text-muted mb-2">Авторы</h6>
                  <p>{album.credits.writer}</p>
                </Col>
                
                <Col md={6} className="mb-3">
                  <h6 className="fw-bold text-muted mb-2">Микширование</h6>
                  <p>{album.credits.mixer}</p>
                </Col>
                
                <Col md={6} className="mb-3">
                  <h6 className="fw-bold text-muted mb-2">Мастеринг</h6>
                  <p>{album.credits.master}</p>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
        
        <Col lg={4}>
          <Card className="border-0 shadow-sm">
            <Card.Body>
              <h5 className="fw-bold mb-3">Похожие альбомы</h5>
              {[
                { id: 2, title: 'Starboy', artist: 'The Weeknd', year: 2016 },
                { id: 3, title: 'Beauty Behind the Madness', artist: 'The Weeknd', year: 2015 },
                { id: 4, title: 'My Dear Melancholy,', artist: 'The Weeknd', year: 2018 },
                { id: 5, title: 'House of Balloons', artist: 'The Weeknd', year: 2011 }
              ].map((similar) => (
                <div 
                  key={similar.id}
                  className="d-flex align-items-center mb-3 p-2 rounded hover-bg"
                  onClick={() => navigate(`/album/${similar.id}`)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="bg-light rounded d-flex align-items-center justify-content-center me-3"
                       style={{ width: '50px', height: '50px' }}>
                    <FaMusic />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">{similar.title}</h6>
                    <div className="text-muted small">
                      <div className="mb-1">{similar.artist}</div>
                      <div>{similar.year}</div>
                    </div>
                  </div>
                </div>
              ))}
              
              <Button 
                variant="outline-primary" 
                fullWidth
                onClick={() => navigate(`/singer/${album.artistId}`)}
              >
                <FaUser className="me-2" /> Все альбомы исполнителя
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <style jsx>{`
        .hover-bg:hover {
          background-color: rgba(0,0,0,0.03);
          transition: background-color 0.2s ease;
        }
        
        .table-primary {
          background-color: rgba(13, 110, 253, 0.1) !important;
        }
      `}</style>
    </Container>
  );
};