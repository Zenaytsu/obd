import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Tab, Nav } from 'react-bootstrap';
import { Card, Button, Spinner, Badge, DataTable } from '../components';
import { 
  FaPlay, 
  FaHeart, 
  FaRegHeart, 
  FaShareAlt, 
  FaMusic, 
  FaHeadphones,
  FaCalendar,
  FaGlobe,
  FaUserFriends,
  FaStar,
  FaListOl,
  FaEllipsisV
} from 'react-icons/fa';
import { useParams, useNavigate } from 'react-router-dom';

export const SingerDetailPage = () => {
  const { singerId } = useParams();
  const [loading, setLoading] = useState(true);
  const [singer, setSinger] = useState(null);
  const [favorite, setFavorite] = useState(false);
  const [songs, setSongs] = useState([]);
  const [albums, setAlbums] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Загрузка данных исполнителя
    setTimeout(() => {
      const mockSinger = {
        id: parseInt(singerId),
        name: 'The Weeknd',
        realName: 'Abel Makkonen Tesfaye',
        bio: `Абель Макконен Тесфайе, известный под сценическим псевдонимом The Weeknd — канадский певец, автор песен и музыкальный продюсер.
        
        Известен благодаря своему лирическому тенору и своеобразному исполнению. Его музыка варьируется от R&B, поп и альтернативной музыки до электронной и новой волны.
        
        Лауреат множества наград, включая четыре премии "Грэмми", 20 премий Billboard Music Awards и 6 American Music Awards.`,
        genre: 'R&B, Pop, Alternative',
        country: 'Канада',
        activeYears: '2010 – настоящее время',
        labels: ['Republic Records', 'XO'],
        followers: '42.5M',
        monthlyListeners: '82.4M',
        totalPlays: '70.2B',
        topCities: ['Лос-Анджелес', 'Нью-Йорк', 'Лондон', 'Торонто', 'Париж'],
        awards: ['4x Grammy Awards', '20x Billboard Music Awards', '6x American Music Awards'],
        image: 'https://via.placeholder.com/400?text=The+Weeknd',
        coverImage: 'https://via.placeholder.com/1200x300/333/FFFFFF?text=The+Weeknd'
      };

      const mockSongs = [
        { id: 1, title: 'Blinding Lights', album: 'After Hours', duration: '3:20', plays: '2.5B', explicit: true },
        { id: 2, title: 'Save Your Tears', album: 'After Hours', duration: '3:35', plays: '1.8B', explicit: false },
        { id: 3, title: 'The Hills', album: 'Beauty Behind the Madness', duration: '3:41', plays: '1.7B', explicit: true },
        { id: 4, title: 'Starboy', album: 'Starboy', duration: '3:50', plays: '2.1B', explicit: true },
        { id: 5, title: 'Call Out My Name', album: 'My Dear Melancholy,', duration: '3:48', plays: '1.2B', explicit: false },
        { id: 6, title: 'Can\'t Feel My Face', album: 'Beauty Behind the Madness', duration: '3:33', plays: '1.5B', explicit: false }
      ];

      const mockAlbums = [
        { id: 1, title: 'After Hours', year: 2020, tracks: 14, duration: '56:19', cover: 'https://via.placeholder.com/150' },
        { id: 2, title: 'Starboy', year: 2016, tracks: 18, duration: '68:40', cover: 'https://via.placeholder.com/150' },
        { id: 3, title: 'Beauty Behind the Madness', year: 2015, tracks: 14, duration: '65:06', cover: 'https://via.placeholder.com/150' },
        { id: 4, title: 'My Dear Melancholy,', year: 2018, tracks: 6, duration: '21:50', cover: 'https://via.placeholder.com/150' },
        { id: 5, title: 'House of Balloons', year: 2011, tracks: 9, duration: '49:34', cover: 'https://via.placeholder.com/150' }
      ];

      setSinger(mockSinger);
      setSongs(mockSongs);
      setAlbums(mockAlbums);
      setFavorite(Math.random() > 0.5);
      setLoading(false);
    }, 1000);
  }, [singerId]);

  const handlePlayAll = () => {
    // Воспроизведение всех песен исполнителя
    console.log('Playing all songs');
  };

  const toggleFavorite = () => {
    setFavorite(!favorite);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: singer.name,
        text: `Слушайте музыку ${singer.name}`,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Ссылка скопирована в буфер обмена');
    }
  };

  const songColumns = [
    {
      key: 'play',
      title: '',
      width: '50px',
      render: () => (
        <Button variant="link" className="text-muted">
          <FaPlay />
        </Button>
      )
    },
    {
      key: 'title',
      title: 'Название',
      render: (value, song) => (
        <div>
          <div className="fw-semibold">
            {song.explicit && <Badge variant="secondary" className="me-2">E</Badge>}
            {value}
          </div>
          <div className="text-muted small">{song.album}</div>
        </div>
      )
    },
    {
      key: 'duration',
      title: 'Длительность',
      align: 'center'
    },
    {
      key: 'plays',
      title: 'Прослушивания',
      align: 'center',
      render: (value) => value
    },
    {
      key: 'actions',
      title: '',
      width: '50px',
      render: () => (
        <Button variant="link" className="text-muted">
          <FaEllipsisV />
        </Button>
      )
    }
  ];

  if (loading) {
    return (
      <div className="py-5">
        <Spinner center message="Загрузка информации об исполнителе..." />
      </div>
    );
  }

  return (
    <div className="singer-detail-page">
      {/* Обложка и основная информация */}
      <div 
        className="singer-cover mb-5"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${singer.coverImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '300px',
          position: 'relative'
        }}
      >
        <Container className="h-100 d-flex align-items-center">
          <Row className="w-100">
            <Col lg={3} className="mb-4 mb-lg-0">
              <img
                src={singer.image}
                alt={singer.name}
                className="img-fluid rounded shadow"
                style={{ maxWidth: '250px' }}
              />
            </Col>
            
            <Col lg={9}>
              <div className="text-white">
                <h1 className="display-4 fw-bold mb-3">{singer.name}</h1>
                
                <div className="d-flex flex-wrap gap-3 mb-4">
                  <Button 
                    variant="light" 
                    size="lg"
                    onClick={handlePlayAll}
                    icon={FaPlay}
                  >
                    Слушать все
                  </Button>
                  
                  <Button 
                    variant={favorite ? "danger" : "outline-light"} 
                    size="lg"
                    onClick={toggleFavorite}
                    icon={favorite ? FaHeart : FaRegHeart}
                  >
                    {favorite ? 'В избранном' : 'В избранное'}
                  </Button>
                  
                  <Button 
                    variant="outline-light" 
                    size="lg"
                    onClick={handleShare}
                    icon={FaShareAlt}
                  >
                    Поделиться
                  </Button>
                </div>
                
                <div className="row">
                  <Col md={4} className="mb-3">
                    <div className="d-flex align-items-center">
                      <FaHeadphones className="me-3" size={20} />
                      <div>
                        <div className="fw-bold fs-5">{singer.monthlyListeners}</div>
                        <div className="text-light">слушателей в месяц</div>
                      </div>
                    </div>
                  </Col>
                  
                  <Col md={4} className="mb-3">
                    <div className="d-flex align-items-center">
                      <FaMusic className="me-3" size={20} />
                      <div>
                        <div className="fw-bold fs-5">{singer.followers}</div>
                        <div className="text-light">подписчиков</div>
                      </div>
                    </div>
                  </Col>
                  
                  <Col md={4} className="mb-3">
                    <div className="d-flex align-items-center">
                      <FaUserFriends className="me-3" size={20} />
                      <div>
                        <div className="fw-bold fs-5">{songs.length}</div>
                        <div className="text-light">песен</div>
                      </div>
                    </div>
                  </Col>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      <Container>
        {/* Основная информация в табах */}
        <Tab.Container defaultActiveKey="songs">
          <Row>
            <Col lg={8}>
              <Card className="border-0 shadow-sm mb-4">
                <Card.Header className="bg-white border-0 p-0">
                  <Nav variant="tabs" className="border-0">
                    <Nav.Item>
                      <Nav.Link eventKey="songs">Песни ({songs.length})</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="albums">Альбомы ({albums.length})</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="about">Об исполнителе</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="stats">Статистика</Nav.Link>
                    </Nav.Item>
                  </Nav>
                </Card.Header>
                
                <Card.Body className="p-4">
                  <Tab.Content>
                    {/* Вкладка с песнями */}
                    <Tab.Pane eventKey="songs">
                      <DataTable
                        columns={songColumns}
                        data={songs}
                        keyField="id"
                        hover={true}
                        onRowClick={(song) => navigate(`/song/${song.id}`)}
                        rowClassName="cursor-pointer"
                      />
                    </Tab.Pane>
                    
                    {/* Вкладка с альбомами */}
                    <Tab.Pane eventKey="albums">
                      <Row>
                        {albums.map((album) => (
                          <Col key={album.id} lg={4} md={6} className="mb-4">
                            <Card 
                              className="h-100 border-0 shadow-sm hover-lift"
                              onClick={() => navigate(`/album/${album.id}`)}
                              style={{ cursor: 'pointer' }}
                            >
                              <img
                                src={album.cover}
                                alt={album.title}
                                className="card-img-top"
                                style={{ height: '200px', objectFit: 'cover' }}
                              />
                              <Card.Body>
                                <h5 className="fw-bold mb-2">{album.title}</h5>
                                <div className="text-muted small mb-3">
                                  <div className="mb-1">{album.year} • {album.tracks} треков</div>
                                  <div>{album.duration}</div>
                                </div>
                                <Button variant="outline-primary" size="sm" fullWidth>
                                  <FaPlay className="me-2" /> Слушать альбом
                                </Button>
                              </Card.Body>
                            </Card>
                          </Col>
                        ))}
                      </Row>
                    </Tab.Pane>
                    
                    {/* Вкладка об исполнителе */}
                    <Tab.Pane eventKey="about">
                      <Row>
                        <Col md={8}>
                          <h5 className="fw-bold mb-3">Биография</h5>
                          <p className="mb-4" style={{ whiteSpace: 'pre-line' }}>
                            {singer.bio}
                          </p>
                          
                          <h5 className="fw-bold mb-3">Награды</h5>
                          <div className="mb-4">
                            {singer.awards.map((award, index) => (
                              <Badge key={index} variant="light" className="me-2 mb-2 p-2">
                                {award}
                              </Badge>
                            ))}
                          </div>
                        </Col>
                        
                        <Col md={4}>
                          <Card className="border-0 bg-light">
                            <Card.Body>
                              <h6 className="fw-bold mb-3">Информация</h6>
                              
                              <div className="mb-3">
                                <div className="d-flex align-items-center mb-2">
                                  <FaMusic className="text-primary me-3" />
                                  <div>
                                    <div className="fw-semibold">Жанр</div>
                                    <div className="text-muted">{singer.genre}</div>
                                  </div>
                                </div>
                                
                                <div className="d-flex align-items-center mb-2">
                                  <FaGlobe className="text-primary me-3" />
                                  <div>
                                    <div className="fw-semibold">Страна</div>
                                    <div className="text-muted">{singer.country}</div>
                                  </div>
                                </div>
                                
                                <div className="d-flex align-items-center mb-2">
                                  <FaCalendar className="text-primary me-3" />
                                  <div>
                                    <div className="fw-semibold">Годы активности</div>
                                    <div className="text-muted">{singer.activeYears}</div>
                                  </div>
                                </div>
                                
                                <div className="d-flex align-items-center">
                                  <FaListOl className="text-primary me-3" />
                                  <div>
                                    <div className="fw-semibold">Лейблы</div>
                                    <div className="text-muted">{singer.labels.join(', ')}</div>
                                  </div>
                                </div>
                              </div>
                              
                              <h6 className="fw-bold mb-3">Топ города</h6>
                              <div className="d-flex flex-wrap gap-2">
                                {singer.topCities.map((city, index) => (
                                  <Badge key={index} variant="secondary">
                                    {city}
                                  </Badge>
                                ))}
                              </div>
                            </Card.Body>
                          </Card>
                        </Col>
                      </Row>
                    </Tab.Pane>
                    
                    {/* Вкладка со статистикой */}
                    <Tab.Pane eventKey="stats">
                      <Row>
                        <Col md={6} className="mb-4">
                          <Card className="border-0 bg-primary text-white">
                            <Card.Body className="text-center py-4">
                              <h2 className="display-4 fw-bold">{singer.totalPlays}</h2>
                              <p className="mb-0">Всего прослушиваний</p>
                            </Card.Body>
                          </Card>
                        </Col>
                        
                        <Col md={6} className="mb-4">
                          <Card className="border-0 bg-success text-white">
                            <Card.Body className="text-center py-4">
                              <h2 className="display-4 fw-bold">{songs.length}</h2>
                              <p className="mb-0">Треков в библиотеке</p>
                            </Card.Body>
                          </Card>
                        </Col>
                      </Row>
                      
                      <Row>
                        <Col md={6} className="mb-4">
                          <Card className="border-0 shadow-sm">
                            <Card.Body>
                              <h6 className="fw-bold mb-3">Статистика по годам</h6>
                              {[
                                { year: 2024, songs: 5, plays: '1.2B' },
                                { year: 2023, songs: 8, plays: '2.1B' },
                                { year: 2022, songs: 12, plays: '3.5B' },
                                { year: 2021, songs: 7, plays: '2.8B' }
                              ].map((stat, index) => (
                                <div key={index} className="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom">
                                  <div>
                                    <div className="fw-semibold">{stat.year}</div>
                                    <div className="text-muted small">{stat.songs} треков</div>
                                  </div>
                                  <div className="text-end">
                                    <div className="fw-bold">{stat.plays}</div>
                                    <div className="text-muted small">прослушиваний</div>
                                  </div>
                                </div>
                              ))}
                            </Card.Body>
                          </Card>
                        </Col>
                        
                        <Col md={6} className="mb-4">
                          <Card className="border-0 shadow-sm">
                            <Card.Body>
                              <h6 className="fw-bold mb-3">Популярность по платформам</h6>
                              {[
                                { platform: 'Spotify', percentage: 65 },
                                { platform: 'Apple Music', percentage: 25 },
                                { platform: 'YouTube Music', percentage: 7 },
                                { platform: 'Другие', percentage: 3 }
                              ].map((item, index) => (
                                <div key={index} className="mb-3">
                                  <div className="d-flex justify-content-between mb-1">
                                    <span>{item.platform}</span>
                                    <span>{item.percentage}%</span>
                                  </div>
                                  <div className="progress" style={{ height: '8px' }}>
                                    <div 
                                      className="progress-bar" 
                                      role="progressbar" 
                                      style={{ width: `${item.percentage}%` }}
                                    ></div>
                                  </div>
                                </div>
                              ))}
                            </Card.Body>
                          </Card>
                        </Col>
                      </Row>
                    </Tab.Pane>
                  </Tab.Content>
                </Card.Body>
              </Card>
            </Col>
            
            {/* Сайдбар с похожими исполнителями */}
            <Col lg={4}>
              <Card className="border-0 shadow-sm mb-4">
                <Card.Header className="bg-white border-0">
                  <h5 className="fw-bold mb-0">Похожие исполнители</h5>
                </Card.Header>
                <Card.Body>
                  {[
                    { id: 2, name: 'Drake', genre: 'Hip Hop', followers: '61M', image: 'https://via.placeholder.com/60' },
                    { id: 3, name: 'Post Malone', genre: 'Hip Hop/Pop', followers: '38M', image: 'https://via.placeholder.com/60' },
                    { id: 4, name: 'Khalid', genre: 'R&B', followers: '25M', image: 'https://via.placeholder.com/60' },
                    { id: 5, name: 'Bruno Mars', genre: 'Pop/R&B', followers: '45M', image: 'https://via.placeholder.com/60' },
                    { id: 6, name: 'Frank Ocean', genre: 'R&B', followers: '18M', image: 'https://via.placeholder.com/60' }
                  ].map((artist) => (
                    <div 
                      key={artist.id}
                      className="d-flex align-items-center mb-3 p-2 rounded hover-bg"
                      onClick={() => navigate(`/singer/${artist.id}`)}
                      style={{ cursor: 'pointer' }}
                    >
                      <img
                        src={artist.image}
                        alt={artist.name}
                        className="rounded-circle me-3"
                        width="60"
                        height="60"
                      />
                      <div className="flex-grow-1">
                        <h6 className="fw-bold mb-1">{artist.name}</h6>
                        <div className="text-muted small mb-1">{artist.genre}</div>
                        <div className="d-flex align-items-center text-muted small">
                          <FaUserFriends className="me-1" />
                          <span>{artist.followers}</span>
                        </div>
                      </div>
                      <Button variant="link" className="text-muted">
                        <FaEllipsisV />
                      </Button>
                    </div>
                  ))}
                  
                  <Button variant="outline-primary" fullWidth>
                    Показать больше
                  </Button>
                </Card.Body>
              </Card>
              
              <Card className="border-0 shadow-sm">
                <Card.Body>
                  <h5 className="fw-bold mb-3">Самые популярные треки</h5>
                  {songs.slice(0, 5).map((song, index) => (
                    <div 
                      key={song.id}
                      className="d-flex align-items-center mb-3 p-2 rounded hover-bg"
                      onClick={() => navigate(`/song/${song.id}`)}
                      style={{ cursor: 'pointer' }}
                    >
                      <div className="position-relative me-3">
                        <div className="bg-light rounded d-flex align-items-center justify-content-center"
                             style={{ width: '50px', height: '50px' }}>
                          <FaMusic />
                        </div>
                        <div className="position-absolute top-0 start-0 bg-dark text-white rounded-circle d-flex align-items-center justify-content-center"
                             style={{ width: '20px', height: '20px', fontSize: '12px' }}>
                          {index + 1}
                        </div>
                      </div>
                      <div className="flex-grow-1">
                        <h6 className="fw-bold mb-1">{song.title}</h6>
                        <div className="text-muted small">
                          <span className="me-3">{song.album}</span>
                          <span>{song.duration}</span>
                        </div>
                      </div>
                      <Button variant="link" className="text-muted">
                        <FaPlay />
                      </Button>
                    </div>
                  ))}
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Tab.Container>
      </Container>

      <style jsx>{`
        .singer-cover {
          position: relative;
          overflow: hidden;
        }
        
        .hover-lift:hover {
          transform: translateY(-5px);
          transition: transform 0.3s ease;
        }
        
        .hover-bg:hover {
          background-color: rgba(0,0,0,0.03);
          transition: background-color 0.2s ease;
        }
        
        .cursor-pointer {
          cursor: pointer;
        }
        
        .progress-bar {
          background-color: #0d6efd;
        }
      `}</style>
    </div>
  );
};