import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Tab, Nav, ProgressBar } from 'react-bootstrap';
import { Card, Button, Spinner, Badge, Alert, Input, TextArea } from '../components';
import { 
  FaPlay, 
  FaPause, 
  FaHeart, 
  FaRegHeart, 
  FaShareAlt, 
  FaDownload,
  FaHeadphones,
  FaClock,
  FaCalendar,
  FaMusic,
  FaUser,
  FaStar,
  FaRegStar,
  FaList,
  FaComment,
  FaEllipsisV
} from 'react-icons/fa';
import { useParams, useNavigate } from 'react-router-dom';

export const SongDetailPage = () => {
  const { songId } = useParams();
  const [loading, setLoading] = useState(true);
  const [song, setSong] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [favorite, setFavorite] = useState(false);
  const [rating, setRating] = useState(0);
  const [userRating, setUserRating] = useState(0);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [relatedSongs, setRelatedSongs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Загрузка данных песни
    setTimeout(() => {
      const mockSong = {
        id: parseInt(songId),
        title: 'Blinding Lights',
        artist: 'The Weeknd',
        artistId: 1,
        album: 'After Hours',
        albumId: 1,
        genre: 'Synthwave',
        genreId: 1,
        duration: 200, // секунды
        releaseDate: '2019-11-29',
        plays: 254789123,
        lyrics: `[Verse 1]
I've been tryna call
I've been on my own for long enough
Maybe you can show me how to love, maybe
I'm going through withdrawals
You don't even have to do too much
You can turn me on with just a touch, baby

[Chorus]
I look around and
Sin City's cold and empty (Oh)
No one's around to judge me (Oh)
I can't see clearly when you're gone
I said, ooh, I'm blinded by the lights
No, I can't sleep until I feel your touch
I said, ooh, I'm drowning in the night
Oh, when I'm like this, you're the one I trust
Hey, hey, hey

[Verse 2]
I'm running out of time
'Cause I can see the sun light up the sky
So I hit the road in overdrive, baby, oh
The city's cold and empty (Oh)
No one's around to judge me (Oh)
I can't see clearly when you're gone
I said, ooh, I'm blinded by the lights
No, I can't sleep until I feel your touch
I said, ooh, I'm drowning in the night
Oh, when I'm like this, you're the one I trust

[Outro]
I'm just walking by to let you know (By to let you know)
I can never say it on the phone (Say it on the phone)
Will never let you go this time (Ooh)`,
        writers: ['Abel Tesfaye', 'Ahmad Balshe', 'Jason Quenneville', 'Max Martin'],
        producers: ['Max Martin', 'Oscar Holter'],
        label: 'Republic Records',
        copyright: '© 2020 Republic Records',
        rating: 4.7,
        ratingCount: 124567,
        explicit: true,
        cover: 'https://via.placeholder.com/300',
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
      };

      const mockComments = [
        { id: 1, user: 'Alex Johnson', avatar: 'https://via.placeholder.com/40', text: 'Лучший трек 2020 года! Слушаю каждый день.', rating: 5, date: '2024-01-15' },
        { id: 2, user: 'Maria Smith', avatar: 'https://via.placeholder.com/40', text: 'Обожаю этот ретро-синтвейв звук. The Weeknd гений!', rating: 5, date: '2024-01-10' },
        { id: 3, user: 'John Doe', avatar: 'https://via.placeholder.com/40', text: 'Хорошая песня, но слишком часто играет на радио.', rating: 4, date: '2024-01-05' }
      ];

      const mockRelatedSongs = [
        { id: 2, title: 'Save Your Tears', artist: 'The Weeknd', duration: '3:35', plays: '180M' },
        { id: 3, title: 'In Your Eyes', artist: 'The Weeknd', duration: '3:57', plays: '120M' },
        { id: 4, title: 'Take My Breath', artist: 'The Weeknd', duration: '3:42', plays: '95M' },
        { id: 5, title: 'Starboy', artist: 'The Weeknd, Daft Punk', duration: '3:50', plays: '2.1B' }
      ];

      setSong(mockSong);
      setComments(mockComments);
      setRelatedSongs(mockRelatedSongs);
      setFavorite(Math.random() > 0.5);
      setRating(mockSong.rating);
      setLoading(false);
    }, 800);
  }, [songId]);

  const handlePlayPause = () => {
    setPlaying(!playing);
    // В реальном приложении здесь будет управление аудио
  };

  const toggleFavorite = () => {
    setFavorite(!favorite);
  };

  const handleRate = (stars) => {
    setUserRating(stars);
    // В реальном приложении здесь будет отправка на сервер
    console.log('Rated:', stars);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: song.title,
        text: `Послушайте "${song.title}" от ${song.artist}`,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      Alert.success('Ссылка скопирована в буфер обмена');
    }
  };

  const handleAddComment = () => {
    if (newComment.trim()) {
      const newCommentObj = {
        id: comments.length + 1,
        user: 'Вы',
        avatar: 'https://via.placeholder.com/40',
        text: newComment,
        rating: userRating,
        date: new Date().toISOString().split('T')[0]
      };
      setComments([newCommentObj, ...comments]);
      setNewComment('');
    }
  };

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <div className="py-5">
        <Spinner center message="Загрузка информации о песне..." />
      </div>
    );
  }

  return (
    <Container className="py-4">
      {/* Хедер песни */}
      <Row className="mb-5">
        <Col lg={4} className="mb-4 mb-lg-0">
          <div className="position-relative">
            <img
              src={song.cover}
              alt={song.title}
              className="img-fluid rounded shadow"
            />
            <div className="position-absolute top-0 end-0 m-3">
              {song.explicit && (
                <Badge variant="dark" className="fs-6">E</Badge>
              )}
            </div>
          </div>
        </Col>
        
        <Col lg={8}>
          <div className="mb-4">
            <h1 className="display-5 fw-bold mb-3">{song.title}</h1>
            <h2 className="h3 text-muted mb-4">
              <a 
                href={`/singer/${song.artistId}`} 
                className="text-decoration-none"
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/singer/${song.artistId}`);
                }}
              >
                {song.artist}
              </a>
            </h2>
            
            <div className="d-flex flex-wrap gap-3 mb-4">
              <Button 
                variant="primary" 
                size="lg"
                onClick={handlePlayPause}
                icon={playing ? FaPause : FaPlay}
              >
                {playing ? 'Пауза' : 'Слушать'}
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
          
          {/* Статистика */}
          <Row className="mb-4">
            <Col md={6} className="mb-3">
              <div className="d-flex align-items-center mb-2">
                <FaHeadphones className="text-primary me-3" size={20} />
                <div>
                  <div className="fw-bold fs-4">{song.plays.toLocaleString()}</div>
                  <div className="text-muted small">Прослушиваний</div>
                </div>
              </div>
            </Col>
            
            <Col md={6} className="mb-3">
              <div className="d-flex align-items-center mb-2">
                <FaClock className="text-primary me-3" size={20} />
                <div>
                  <div className="fw-bold fs-4">{formatDuration(song.duration)}</div>
                  <div className="text-muted small">Длительность</div>
                </div>
              </div>
            </Col>
            
            <Col md={6} className="mb-3">
              <div className="d-flex align-items-center mb-2">
                <FaCalendar className="text-primary me-3" size={20} />
                <div>
                  <div className="fw-bold fs-4">{new Date(song.releaseDate).getFullYear()}</div>
                  <div className="text-muted small">Год выпуска</div>
                </div>
              </div>
            </Col>
            
            <Col md={6} className="mb-3">
              <div className="d-flex align-items-center mb-2">
                <FaMusic className="text-primary me-3" size={20} />
                <div>
                  <div className="fw-bold fs-4">{song.genre}</div>
                  <div className="text-muted small">Жанр</div>
                </div>
              </div>
            </Col>
          </Row>
          
          {/* Рейтинг */}
          <div className="mb-4">
            <div className="d-flex align-items-center mb-2">
              <div className="me-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Button
                    key={star}
                    variant="link"
                    className="p-0 me-1"
                    onClick={() => handleRate(star)}
                  >
                    {star <= rating ? (
                      <FaStar className="text-warning" size={24} />
                    ) : (
                      <FaRegStar className="text-muted" size={24} />
                    )}
                  </Button>
                ))}
              </div>
              <div>
                <span className="fw-bold fs-4">{rating}</span>
                <span className="text-muted">/5</span>
                <div className="text-muted small">
                  {song.ratingCount.toLocaleString()} оценок
                </div>
              </div>
            </div>
            {userRating > 0 && (
              <Alert variant="success" className="mt-2">
                Спасибо за вашу оценку: {userRating} звезд
              </Alert>
            )}
          </div>
          
          {/* Быстрые ссылки */}
          <div className="d-flex flex-wrap gap-2">
            <Button 
              variant="outline-dark" 
              size="sm"
              onClick={() => navigate(`/singer/${song.artistId}`)}
            >
              <FaUser className="me-2" /> Все песни исполнителя
            </Button>
            <Button 
              variant="outline-dark" 
              size="sm"
              onClick={() => navigate(`/album/${song.albumId}`)}
            >
              <FaMusic className="me-2" /> Весь альбом
            </Button>
            <Button 
              variant="outline-dark" 
              size="sm"
              onClick={() => navigate(`/genre/${song.genreId}`)}
            >
              <FaList className="me-2" /> Похожая музыка
            </Button>
          </div>
        </Col>
      </Row>
      
      {/* Табы с информацией */}
      <Tab.Container defaultActiveKey="lyrics">
        <Row>
          <Col lg={9}>
            <Card className="border-0 shadow-sm mb-4">
              <Card.Header className="bg-white border-0 p-0">
                <Nav variant="tabs" className="border-0">
                  <Nav.Item>
                    <Nav.Link eventKey="lyrics">Текст песни</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="info">Информация</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="comments">
                      Комментарии ({comments.length})
                    </Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="related">Похожие треки</Nav.Link>
                  </Nav.Item>
                </Nav>
              </Card.Header>
              
              <Card.Body className="p-4">
                <Tab.Content>
                  <Tab.Pane eventKey="lyrics">
                    <div className="lyrics-container">
                      <pre className="lyrics-text mb-0">{song.lyrics}</pre>
                    </div>
                  </Tab.Pane>
                  
                  <Tab.Pane eventKey="info">
                    <Row>
                      <Col md={6}>
                        <h5 className="mb-3">Детали</h5>
                        <dl className="row">
                          <dt className="col-sm-4">Альбом</dt>
                          <dd className="col-sm-8">{song.album}</dd>
                          
                          <dt className="col-sm-4">Авторы</dt>
                          <dd className="col-sm-8">{song.writers.join(', ')}</dd>
                          
                          <dt className="col-sm-4">Продюсеры</dt>
                          <dd className="col-sm-8">{song.producers.join(', ')}</dd>
                          
                          <dt className="col-sm-4">Лейбл</dt>
                          <dd className="col-sm-8">{song.label}</dd>
                          
                          <dt className="col-sm-4">Авторские права</dt>
                          <dd className="col-sm-8">{song.copyright}</dd>
                        </dl>
                      </Col>
                      
                      <Col md={6}>
                        <h5 className="mb-3">Статистика</h5>
                        <div className="mb-3">
                          <div className="d-flex justify-content-between mb-1">
                            <span>Популярность</span>
                            <span>95%</span>
                          </div>
                          <ProgressBar now={95} variant="success" />
                        </div>
                        
                        <div className="mb-3">
                          <div className="d-flex justify-content-between mb-1">
                            <span>Энергичность</span>
                            <span>87%</span>
                          </div>
                          <ProgressBar now={87} variant="primary" />
                        </div>
                        
                        <div className="mb-3">
                          <div className="d-flex justify-content-between mb-1">
                            <span>Танцевальность</span>
                            <span>92%</span>
                          </div>
                          <ProgressBar now={92} variant="warning" />
                        </div>
                      </Col>
                    </Row>
                  </Tab.Pane>
                  
                  <Tab.Pane eventKey="comments">
                    {/* Форма нового комментария */}
                    <div className="mb-4 p-3 border rounded">
                      <h6 className="mb-3">Оставить комментарий</h6>
                      <TextArea
                        value={newComment}
                        onChange={setNewComment}
                        placeholder="Поделитесь вашим мнением о песне..."
                        rows={3}
                      />
                      <div className="d-flex justify-content-between align-items-center mt-3">
                        <div>
                          <span className="me-2">Оценка:</span>
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Button
                              key={star}
                              variant="link"
                              className="p-0 me-1"
                              onClick={() => setUserRating(star)}
                            >
                              {star <= userRating ? (
                                <FaStar className="text-warning" />
                              ) : (
                                <FaRegStar className="text-muted" />
                              )}
                            </Button>
                          ))}
                        </div>
                        <Button 
                          variant="primary" 
                          onClick={handleAddComment}
                          disabled={!newComment.trim()}
                        >
                          <FaComment className="me-2" /> Отправить
                        </Button>
                      </div>
                    </div>
                    
                    {/* Список комментариев */}
                    <div className="comments-list">
                      {comments.map((comment) => (
                        <div key={comment.id} className="border-bottom pb-3 mb-3">
                          <div className="d-flex">
                            <img
                              src={comment.avatar}
                              alt={comment.user}
                              className="rounded-circle me-3"
                              width="40"
                              height="40"
                            />
                            <div className="flex-grow-1">
                              <div className="d-flex justify-content-between align-items-center mb-2">
                                <h6 className="mb-0">{comment.user}</h6>
                                <div className="text-muted small">{comment.date}</div>
                              </div>
                              <div className="d-flex align-items-center mb-2">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <FaStar
                                    key={star}
                                    className={star <= comment.rating ? "text-warning" : "text-muted"}
                                    size={14}
                                  />
                                ))}
                              </div>
                              <p className="mb-0">{comment.text}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Tab.Pane>
                  
                  <Tab.Pane eventKey="related">
                    <Row>
                      {relatedSongs.map((related) => (
                        <Col key={related.id} md={6} className="mb-3">
                          <div 
                            className="d-flex align-items-center p-3 border rounded hover-bg"
                            onClick={() => navigate(`/song/${related.id}`)}
                            style={{ cursor: 'pointer' }}
                          >
                            <div className="me-3">
                              <div className="bg-light rounded d-flex align-items-center justify-content-center"
                                   style={{ width: '50px', height: '50px' }}>
                                <FaMusic />
                              </div>
                            </div>
                            <div className="flex-grow-1">
                              <h6 className="fw-bold mb-1">{related.title}</h6>
                              <p className="text-muted small mb-1">{related.artist}</p>
                              <div className="d-flex text-muted small">
                                <span className="me-3">
                                  <FaHeadphones className="me-1" /> {related.plays}
                                </span>
                                <span>
                                  <FaClock className="me-1" /> {related.duration}
                                </span>
                              </div>
                            </div>
                            <Button variant="link" className="text-muted">
                              <FaEllipsisV />
                            </Button>
                          </div>
                        </Col>
                      ))}
                    </Row>
                  </Tab.Pane>
                </Tab.Content>
              </Card.Body>
            </Card>
          </Col>
          
          {/* Сайдбар с дополнительной информацией */}
          <Col lg={3}>
            <Card className="border-0 shadow-sm mb-4">
              <Card.Body>
                <h5 className="mb-3">Входит в плейлисты</h5>
                {[
                  'Топ 100 Global',
                  'Вечерний драйв',
                  'Ретро волна',
                  'Лучшее 2020'
                ].map((playlist, index) => (
                  <div 
                    key={index}
                    className="d-flex align-items-center mb-3 hover-bg p-2 rounded"
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="bg-primary rounded d-flex align-items-center justify-content-center me-3"
                         style={{ width: '40px', height: '40px' }}>
                      <FaMusic className="text-white" />
                    </div>
                    <div>
                      <div className="fw-semibold">{playlist}</div>
                      <div className="text-muted small">25 треков</div>
                    </div>
                  </div>
                ))}
              </Card.Body>
            </Card>
            
            <Card className="border-0 shadow-sm">
              <Card.Body>
                <h5 className="mb-3">Теги</h5>
                <div className="d-flex flex-wrap gap-2">
                  {['synthwave', 'pop', 'retro', 'hits', '2020', 'chart'].map((tag) => (
                    <Badge 
                      key={tag}
                      variant="light" 
                      className="text-dark hover-bg"
                      style={{ cursor: 'pointer' }}
                    >
                      #{tag}
                    </Badge>
                  ))}
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Tab.Container>
      
      <style jsx>{`
        .lyrics-container {
          font-family: 'Courier New', monospace;
          line-height: 1.8;
          white-space: pre-wrap;
          font-size: 1.1rem;
        }
        
        .lyrics-text {
          color: #333;
        }
        
        .hover-bg:hover {
          background-color: rgba(0,0,0,0.03);
          transition: background-color 0.2s ease;
        }
        
        .comments-list {
          max-height: 500px;
          overflow-y: auto;
        }
      `}</style>
    </Container>
  );
};