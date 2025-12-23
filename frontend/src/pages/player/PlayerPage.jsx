import React, { useState, useEffect, useRef } from 'react';
import { Container, Row, Col, ProgressBar } from 'react-bootstrap';
import { Card, Button, Spinner, Alert } from '../components';
import { 
  FaPlay, 
  FaPause, 
  FaStepForward, 
  FaStepBackward, 
  FaRandom,
  FaRedo,
  FaVolumeUp,
  FaVolumeMute,
  FaHeart,
  FaShareAlt,
  FaList,
  FaDownload,
  FaExpand
} from 'react-icons/fa';
import { useParams } from 'react-router-dom';

export const PlayerPage = () => {
  const { songId } = useParams();
  const [loading, setLoading] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(80);
  const [muted, setMuted] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [song, setSong] = useState(null);
  const [playlist, setPlaylist] = useState([]);
  const audioRef = useRef(null);

  useEffect(() => {
    // Симуляция загрузки песни
    setTimeout(() => {
      const mockSong = {
        id: songId || 1,
        title: 'Shape of You',
        artist: 'Ed Sheeran',
        album: '÷ (Divide)',
        duration: 233, // в секундах
        genre: 'Pop',
        year: 2017,
        cover: 'https://via.placeholder.com/300x300',
        lyrics: `The club isn't the best place to find a lover
So the bar is where I go
Me and my friends at the table doing shots
Drinking fast and then we talk slow
And you come over and start up a conversation with just me
And trust me I'll give it a chance now`,
        plays: 254789123
      };

      const mockPlaylist = [
        { id: 1, title: 'Blinding Lights', artist: 'The Weeknd', duration: 200 },
        { id: 2, title: 'Dance Monkey', artist: 'Tones and I', duration: 209 },
        { id: 3, title: 'Bad Guy', artist: 'Billie Eilish', duration: 194 },
        { id: 4, title: 'Levitating', artist: 'Dua Lipa', duration: 203 },
        { id: 5, title: 'Stay', artist: 'The Kid LAROI, Justin Bieber', duration: 141 }
      ];

      setSong(mockSong);
      setPlaylist(mockPlaylist);
      setLoading(false);
    }, 1000);
  }, [songId]);

  useEffect(() => {
    if (audioRef.current) {
      if (playing) {
        audioRef.current.play();
      } else {
        audioRef.current.pause();
      }
    }
  }, [playing]);

  const handlePlayPause = () => {
    setPlaying(!playing);
  };

  const handleTimeUpdate = (e) => {
    setCurrentTime(e.target.currentTime);
  };

  const handleSeek = (e) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume / 100;
    }
  };

  const handleNext = () => {
    // Логика переключения на следующую песню
    console.log('Next song');
  };

  const handlePrev = () => {
    // Логика переключения на предыдущую песню
    console.log('Previous song');
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (loading) {
    return (
      <div className="py-5">
        <Spinner center message="Загрузка плеера..." />
      </div>
    );
  }

  return (
    <Container className="py-4">
      {/* Аудио элемент (скрытый) */}
      <audio
        ref={audioRef}
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
        preload="auto"
      />

      <Row>
        {/* Основная информация о песне */}
        <Col lg={4} className="mb-4">
          <Card className="border-0 shadow-sm">
            <Card.Body className="text-center">
              <img
                src={song.cover}
                alt={song.title}
                className="img-fluid rounded shadow mb-4"
                style={{ maxWidth: '300px' }}
              />
              
              <h2 className="fw-bold mb-2">{song.title}</h2>
              <h4 className="text-muted mb-4">{song.artist}</h4>
              
              <div className="mb-4">
                <div className="d-flex justify-content-center gap-4 mb-3">
                  <Button variant="outline-primary" icon={FaHeart}>
                    <span className="d-none d-md-inline">В избранное</span>
                  </Button>
                  <Button variant="outline-primary" icon={FaShareAlt}>
                    <span className="d-none d-md-inline">Поделиться</span>
                  </Button>
                  <Button variant="outline-primary" icon={FaDownload}>
                    <span className="d-none d-md-inline">Скачать</span>
                  </Button>
                </div>
              </div>
              
              <div className="text-muted">
                <p><strong>Альбом:</strong> {song.album}</p>
                <p><strong>Жанр:</strong> {song.genre}</p>
                <p><strong>Год:</strong> {song.year}</p>
                <p><strong>Прослушиваний:</strong> {song.plays.toLocaleString()}</p>
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Плеер и управление */}
        <Col lg={8}>
          <Card className="border-0 shadow-sm mb-4">
            <Card.Body>
              {/* Прогресс песни */}
              <div className="mb-4">
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">{formatTime(currentTime)}</span>
                  <span className="text-muted">{formatTime(song.duration)}</span>
                </div>
                <input
                  type="range"
                  className="form-range"
                  min="0"
                  max={song.duration}
                  value={currentTime}
                  onChange={handleSeek}
                  style={{ width: '100%' }}
                />
              </div>

              {/* Кнопки управления */}
              <div className="d-flex justify-content-center align-items-center mb-4">
                <Button
                  variant="link"
                  className={`mx-2 ${shuffle ? 'text-primary' : 'text-muted'}`}
                  onClick={() => setShuffle(!shuffle)}
                >
                  <FaRandom size={24} />
                </Button>
                
                <Button
                  variant="link"
                  className="mx-3"
                  onClick={handlePrev}
                >
                  <FaStepBackward size={32} />
                </Button>
                
                <Button
                  variant="primary"
                  className="mx-3 rounded-circle p-3"
                  style={{ width: '70px', height: '70px' }}
                  onClick={handlePlayPause}
                >
                  {playing ? <FaPause size={24} /> : <FaPlay size={24} />}
                </Button>
                
                <Button
                  variant="link"
                  className="mx-3"
                  onClick={handleNext}
                >
                  <FaStepForward size={32} />
                </Button>
                
                <Button
                  variant="link"
                  className={`mx-2 ${repeat ? 'text-primary' : 'text-muted'}`}
                  onClick={() => setRepeat(!repeat)}
                >
                  <FaRedo size={24} />
                </Button>
              </div>

              {/* Громкость */}
              <div className="d-flex align-items-center">
                <Button
                  variant="link"
                  className="me-3"
                  onClick={() => setMuted(!muted)}
                >
                  {muted || volume === 0 ? <FaVolumeMute size={20} /> : <FaVolumeUp size={20} />}
                </Button>
                <input
                  type="range"
                  className="form-range flex-grow-1"
                  min="0"
                  max="100"
                  value={volume}
                  onChange={handleVolumeChange}
                />
                <span className="ms-3 text-muted" style={{ minWidth: '40px' }}>
                  {volume}%
                </span>
              </div>
            </Card.Body>
          </Card>

          {/* Текст песни */}
          <Card className="border-0 shadow-sm mb-4">
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Текст песни</h5>
              <Button variant="link" size="sm">
                <FaExpand />
              </Button>
            </Card.Header>
            <Card.Body>
              <div className="lyrics-container" style={{ maxHeight: '300px', overflowY: 'auto' }}>
                <pre className="lyrics-text mb-0">{song.lyrics}</pre>
              </div>
            </Card.Body>
          </Card>

          {/* Плейлист */}
          <Card className="border-0 shadow-sm">
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Следующие в очереди</h5>
              <Button variant="link" size="sm" icon={FaList}>
                <span className="d-none d-md-inline">Весь плейлист</span>
              </Button>
            </Card.Header>
            <Card.Body className="p-0">
              <div className="list-group list-group-flush">
                {playlist.map((track, index) => (
                  <div
                    key={track.id}
                    className={`list-group-item list-group-item-action d-flex justify-content-between align-items-center ${
                      index === 0 ? 'active' : ''
                    }`}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="d-flex align-items-center">
                      <span className="me-3 text-muted" style={{ minWidth: '24px' }}>
                        {index + 1}
                      </span>
                      <div>
                        <div className="fw-semibold">{track.title}</div>
                        <small className="text-muted">{track.artist}</small>
                      </div>
                    </div>
                    <div className="d-flex align-items-center">
                      <span className="text-muted me-3">{formatTime(track.duration)}</span>
                      <Button variant="link" size="sm" className="text-muted">
                        <FaPlay />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <style jsx>{`
        .lyrics-container {
          font-family: 'Courier New', monospace;
          line-height: 1.8;
          white-space: pre-wrap;
        }
        
        .lyrics-text {
          color: #666;
          font-size: 1.1rem;
        }
        
        input[type="range"]::-webkit-slider-thumb {
          background: #0d6efd;
        }
        
        input[type="range"]::-moz-range-thumb {
          background: #0d6efd;
        }
        
        .list-group-item.active {
          background-color: rgba(13, 110, 253, 0.1);
          border-color: rgba(13, 110, 253, 0.2);
        }
      `}</style>
    </Container>
  );
};