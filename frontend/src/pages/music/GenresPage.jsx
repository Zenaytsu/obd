import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Tab, Nav } from 'react-bootstrap';
import { Card, Button, Spinner, Badge, DataTable, Alert } from '../components';
import { 
  FaPlay, 
  FaHeart, 
  FaRegHeart, 
  FaMusic, 
  FaHeadphones,
  FaUsers,
  FaFire,
  FaChartLine,
  FaList,
  FaArrowRight
} from 'react-icons/fa';
import { useParams, useNavigate } from 'react-router-dom';

export const GenreDetailPage = () => {
  const { genreId } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [genre, setGenre] = useState(null);
  const [songs, setSongs] = useState([]);
  const [artists, setArtists] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [favorite, setFavorite] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Загрузка данных жанра
    const fetchGenreData = async () => {
      try {
        setLoading(true);
        
        // TODO: Заменить на реальные API вызовы
        // Пример структуры запросов:
        // const genreResponse = await api.get(`/genres/${genreId}`);
        // const songsResponse = await api.get(`/songs?genre_id=${genreId}`);
        // const artistsResponse = await api.get(`/singers?genre_id=${genreId}`);
        // const albumsResponse = await api.get(`/albums?genre_id=${genreId}`);

        // Для демонстрации оставляем пустые данные
        setTimeout(() => {
          // В реальном приложении:
          // setGenre(genreResponse.data);
          // setSongs(songsResponse.data);
          // setArtists(artistsResponse.data);
          // setAlbums(albumsResponse.data);
          
          setGenre(null); // Заменить на реальные данные
          setSongs([]);   // Заменить на реальные данные
          setArtists([]); // Заменить на реальные данные
          setAlbums([]);  // Заменить на реальные данные
          setLoading(false);
        }, 1000);

      } catch (err) {
        setError('Ошибка загрузки данных жанра');
        setLoading(false);
        console.error('Error fetching genre data:', err);
      }
    };

    fetchGenreData();
  }, [genreId]);

  const handlePlayAll = () => {
    // TODO: Реализовать воспроизведение всех песен жанра
    console.log('Playing all genre songs');
  };

  const toggleFavorite = () => {
    // TODO: Реализовать добавление/удаление из избранного
    setFavorite(!favorite);
  };

  const handlePlaySong = (songId) => {
    navigate(`/player/${songId}`);
  };

  const handleViewArtist = (artistId) => {
    navigate(`/singer/${artistId}`);
  };

  const handleViewAlbum = (albumId) => {
    navigate(`/album/${albumId}`);
  };

  const songColumns = [
    {
      key: 'play',
      title: '',
      width: '50px',
      render: (_, song) => (
        <Button
          variant="link"
          className="text-muted"
          onClick={() => handlePlaySong(song.id)}
        >
          <FaPlay />
        </Button>
      )
    },
    {
      key: 'title',
      title: 'Название',
      render: (value, song) => (
        <div>
          <div className="fw-semibold">{value}</div>
          <div className="text-muted small">{song.artist}</div>
        </div>
      )
    },
    {
      key: 'album',
      title: 'Альбом',
      render: (value) => <span className="text-muted">{value}</span>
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
      render: (value) => value?.toLocaleString() || '0'
    }
  ];

  if (loading) {
    return (
      <div className="py-5">
        <Spinner center message="Загрузка информации о жанре..." />
      </div>
    );
  }

  if (error) {
    return (
      <Container className="py-5">
        <Alert variant="danger" title="Ошибка загрузки">
          {error}
          <div className="mt-3">
            <Button variant="outline-primary" onClick={() => window.location.reload()}>
              Попробовать снова
            </Button>
          </div>
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      {/* Хедер жанра */}
      <Row className="mb-5">
        <Col>
          <div className="d-flex align-items-center mb-4">
            <div className="me-4">
              <div className="bg-primary rounded d-flex align-items-center justify-content-center"
                   style={{ width: '80px', height: '80px' }}>
                <FaMusic className="text-white" size={40} />
              </div>
            </div>
            <div className="flex-grow-1">
              <h1 className="display-5 fw-bold mb-2">
                {genre?.name || 'Название жанра'}
              </h1>
              <p className="lead text-muted mb-3">
                {genre?.description || 'Описание жанра появится здесь'}
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Button 
                  variant="primary" 
                  onClick={handlePlayAll}
                  icon={FaPlay}
                >
                  Слушать жанр
                </Button>
                <Button 
                  variant={favorite ? "danger" : "outline-danger"} 
                  onClick={toggleFavorite}
                  icon={favorite ? FaHeart : FaRegHeart}
                >
                  {favorite ? 'В избранном' : 'В избранное'}
                </Button>
              </div>
            </div>
          </div>
        </Col>
      </Row>

      {/* Статистика */}
      <Row className="mb-5">
        <Col md={3} className="mb-4">
          <Card className="border-0 bg-light text-center">
            <Card.Body>
              <FaMusic className="text-primary mb-3" size={32} />
              <h3 className="fw-bold">
                {songs.length > 0 ? songs.length.toLocaleString() : '0'}
              </h3>
              <p className="text-muted mb-0">Песен</p>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={3} className="mb-4">
          <Card className="border-0 bg-light text-center">
            <Card.Body>
              <FaUsers className="text-primary mb-3" size={32} />
              <h3 className="fw-bold">
                {artists.length > 0 ? artists.length.toLocaleString() : '0'}
              </h3>
              <p className="text-muted mb-0">Исполнителей</p>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={3} className="mb-4">
          <Card className="border-0 bg-light text-center">
            <Card.Body>
              <FaHeadphones className="text-primary mb-3" size={32} />
              <h3 className="fw-bold">
                {/* TODO: Рассчитать общее количество прослушиваний */}
                {genre?.totalPlays || '0'}
              </h3>
              <p className="text-muted mb-0">Прослушиваний</p>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={3} className="mb-4">
          <Card className="border-0 bg-light text-center">
            <Card.Body>
              <FaChartLine className="text-primary mb-3" size={32} />
              <h3 className="fw-bold">
                {genre?.popularity || '0'}%
              </h3>
              <p className="text-muted mb-0">Популярность</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Табы с контентом */}
      <Tab.Container defaultActiveKey="songs">
        <Card className="border-0 shadow-sm mb-5">
          <Card.Header className="bg-white border-0 p-0">
            <Nav variant="tabs" className="border-0">
              <Nav.Item>
                <Nav.Link eventKey="songs">
                  <FaMusic className="me-2" /> Песни
                  <Badge bg="light" text="dark" className="ms-2">
                    {songs.length}
                  </Badge>
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="artists">
                  <FaUsers className="me-2" /> Исполнители
                  <Badge bg="light" text="dark" className="ms-2">
                    {artists.length}
                  </Badge>
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="albums">
                  <FaList className="me-2" /> Альбомы
                  <Badge bg="light" text="dark" className="ms-2">
                    {albums.length}
                  </Badge>
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="trending">
                  <FaFire className="me-2" /> Тренды
                </Nav.Link>
              </Nav.Item>
            </Nav>
          </Card.Header>
          
          <Card.Body className="p-4">
            <Tab.Content>
              {/* Вкладка с песнями */}
              <Tab.Pane eventKey="songs">
                {songs.length > 0 ? (
                  <DataTable
                    columns={songColumns}
                    data={songs}
                    keyField="id"
                    hover={true}
                    onRowClick={(song) => handlePlaySong(song.id)}
                  />
                ) : (
                  <div className="text-center py-5">
                    <FaMusic className="text-muted mb-3" size={48} />
                    <h4 className="fw-bold mb-3">Песни не найдены</h4>
                    <p className="text-muted mb-4">
                      В этом жанре пока нет доступных песен
                    </p>
                    <Button variant="outline-primary" onClick={() => navigate('/songs')}>
                      Посмотреть все песни
                    </Button>
                  </div>
                )}
              </Tab.Pane>
              
              {/* Вкладка с исполнителями */}
              <Tab.Pane eventKey="artists">
                {artists.length > 0 ? (
                  <Row>
                    {artists.map((artist) => (
                      <Col key={artist.id} lg={3} md={4} sm={6} className="mb-4">
                        <Card 
                          className="border-0 shadow-sm hover-lift"
                          onClick={() => handleViewArtist(artist.id)}
                          style={{ cursor: 'pointer' }}
                        >
                          <Card.Body className="text-center">
                            <div className="mb-3">
                              <div className="bg-light rounded-circle d-flex align-items-center justify-content-center mx-auto"
                                   style={{ width: '100px', height: '100px' }}>
                                <FaUsers size={40} className="text-primary" />
                              </div>
                            </div>
                            <h6 className="fw-bold mb-2">{artist.name}</h6>
                            <div className="text-muted small mb-3">
                              {artist.genre}
                            </div>
                            <Badge variant="light" className="text-dark">
                              {artist.songsCount} песен
                            </Badge>
                          </Card.Body>
                        </Card>
                      </Col>
                    ))}
                  </Row>
                ) : (
                  <div className="text-center py-5">
                    <FaUsers className="text-muted mb-3" size={48} />
                    <h4 className="fw-bold mb-3">Исполнители не найдены</h4>
                    <p className="text-muted mb-4">
                      В этом жанре пока нет исполнителей
                    </p>
                    <Button variant="outline-primary" onClick={() => navigate('/singers')}>
                      Посмотреть всех исполнителей
                    </Button>
                  </div>
                )}
              </Tab.Pane>
              
              {/* Вкладка с альбомами */}
              <Tab.Pane eventKey="albums">
                {albums.length > 0 ? (
                  <Row>
                    {albums.map((album) => (
                      <Col key={album.id} lg={4} md={6} className="mb-4">
                        <Card 
                          className="border-0 shadow-sm hover-lift"
                          onClick={() => handleViewAlbum(album.id)}
                          style={{ cursor: 'pointer' }}
                        >
                          <Card.Body className="d-flex">
                            <div className="me-3">
                              <div className="bg-light rounded d-flex align-items-center justify-content-center"
                                   style={{ width: '80px', height: '80px' }}>
                                <FaMusic className="text-primary" />
                              </div>
                            </div>
                            <div className="flex-grow-1">
                              <h6 className="fw-bold mb-2">{album.title}</h6>
                              <p className="text-muted small mb-2">{album.artist}</p>
                              <div className="d-flex justify-content-between">
                                <span className="text-muted small">{album.year}</span>
                                <span className="text-muted small">{album.tracks} треков</span>
                              </div>
                            </div>
                          </Card.Body>
                        </Card>
                      </Col>
                    ))}
                  </Row>
                ) : (
                  <div className="text-center py-5">
                    <FaList className="text-muted mb-3" size={48} />
                    <h4 className="fw-bold mb-3">Альбомы не найдены</h4>
                    <p className="text-muted mb-4">
                      В этом жанре пока нет альбомов
                    </p>
                    <Button variant="outline-primary" onClick={() => navigate('/albums')}>
                      Посмотреть все альбомы
                    </Button>
                  </div>
                )}
              </Tab.Pane>
              
              {/* Вкладка с трендами */}
              <Tab.Pane eventKey="trending">
                <Alert variant="info" className="mb-4">
                  <FaFire className="me-2" /> 
                  Трендовые треки и исполнители в этом жанре обновляются ежедневно
                </Alert>
                
                {/* TODO: Добавить компонент для отображения трендов */}
                <div className="text-center py-5">
                  <FaChartLine className="text-muted mb-3" size={48} />
                  <h4 className="fw-bold mb-3">Тренды жанра</h4>
                  <p className="text-muted mb-4">
                    Популярные треки и исполнители появятся здесь после подключения API
                  </p>
                </div>
              </Tab.Pane>
            </Tab.Content>
          </Card.Body>
        </Card>
      </Tab.Container>

      {/* Поджанры (если есть) */}
      {genre?.subgenres && genre.subgenres.length > 0 && (
        <Row className="mb-5">
          <Col>
            <Card className="border-0 shadow-sm">
              <Card.Header className="bg-white border-0">
                <h5 className="fw-bold mb-0">Поджанры</h5>
              </Card.Header>
              <Card.Body>
                <div className="d-flex flex-wrap gap-2">
                  {genre.subgenres.map((subgenre, index) => (
                    <Badge 
                      key={index}
                      variant="light" 
                      className="text-dark fs-6 p-3 hover-lift"
                      style={{ cursor: 'pointer' }}
                      onClick={() => console.log('Navigate to subgenre:', subgenre)}
                    >
                      {subgenre}
                    </Badge>
                  ))}
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}

      {/* Рекомендации по жанрам */}
      <Row className="mb-5">
        <Col>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="fw-bold mb-0">Похожие жанры</h3>
            <Button variant="link" onClick={() => navigate('/genres')}>
              Все жанры <FaArrowRight className="ms-1" />
            </Button>
          </div>
          
          <Row>
            {/* TODO: Заменить на реальные похожие жанры */}
            {[1, 2, 3].map((item) => (
              <Col key={item} md={4} className="mb-4">
                <Card 
                  className="border-0 shadow-sm hover-lift"
                  onClick={() => navigate(`/genre/${item}`)}
                  style={{ cursor: 'pointer' }}
                >
                  <Card.Body className="text-center">
                    <div className="bg-light rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                         style={{ width: '80px', height: '80px' }}>
                      <FaMusic className="text-primary" size={32} />
                    </div>
                    <h6 className="fw-bold mb-2">Название жанра</h6>
                    <p className="text-muted small mb-3">Описание жанра</p>
                    <Badge variant="light" className="text-dark">
                      0 песен
                    </Badge>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Col>
      </Row>

      <style jsx>{`
        .hover-lift:hover {
          transform: translateY(-3px);
          transition: transform 0.2s ease;
        }
      `}</style>
    </Container>
  );
};