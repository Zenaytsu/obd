import React, { useState, useEffect } from 'react';
import { Layout } from '../../components/layout/Layout';
import { Card, Button, Badge, Spinner, Select, Input } from '../../components/ui';
import { Container, Row, Col, Tab, Tabs } from 'react-bootstrap';
import { FaHistory, FaPlay, FaTrash, FaMusic, FaCalendar, FaFilter, FaSearch, FaChartLine } from 'react-icons/fa';

const HistoryPage = () => {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('today');
  const [period, setPeriod] = useState('today');
  const [search, setSearch] = useState('');
  
  const [history, setHistory] = useState({
    today: [],
    week: [],
    month: [],
    all: []
  });

  const [stats, setStats] = useState({
    totalPlays: 0,
    totalTime: 0,
    uniqueSongs: 0,
    favoriteGenre: ''
  });

  useEffect(() => {
    // Имитация загрузки данных
    setTimeout(() => {
      const generateHistory = (count, daysBack) => {
        return Array.from({ length: count }, (_, i) => {
          const date = new Date();
          date.setDate(date.getDate() - Math.floor(Math.random() * daysBack));
          
          const hours = Math.floor(Math.random() * 24);
          const minutes = Math.floor(Math.random() * 60);
          const time = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
          
          return {
            id: i + 1,
            song: {
              id: i + 1000,
              title: `Песня ${i + 1}`,
              artist: `Исполнитель ${(i % 10) + 1}`,
              album: `Альбом ${(i % 5) + 1}`,
              genre: ['Pop', 'Rock', 'Hip Hop', 'Electronic', 'Jazz'][i % 5],
              duration: `${3 + (i % 3)}:${(i * 7) % 60}`.padStart(4, '0')
            },
            date: date.toISOString().split('T')[0],
            time: time,
            playCount: Math.floor(Math.random() * 5) + 1,
            completion: Math.floor(Math.random() * 100)
          };
        });
      };

      setHistory({
        today: generateHistory(15, 1),
        week: generateHistory(50, 7),
        month: generateHistory(200, 30),
        all: generateHistory(500, 365)
      });

      setStats({
        totalPlays: 1245,
        totalTime: 342, // часы
        uniqueSongs: 567,
        favoriteGenre: 'Pop'
      });

      setLoading(false);
    }, 2000);
  }, []);

  const getCurrentHistory = () => {
    const data = history[activeTab];
    if (!search) return data;
    
    return data.filter(item =>
      item.song.title.toLowerCase().includes(search.toLowerCase()) ||
      item.song.artist.toLowerCase().includes(search.toLowerCase())
    );
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Сегодня';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Вчера';
    } else {
      return date.toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    }
  };

  const handlePlay = (item) => {
    console.log('Play history item:', item.song.title);
  };

  const handleClearHistory = () => {
    if (window.confirm('Очистить всю историю прослушиваний?')) {
      setHistory({
        today: [],
        week: [],
        month: [],
        all: []
      });
    }
  };

  const handleRemoveItem = (id) => {
    setHistory(prev => ({
      today: prev.today.filter(item => item.id !== id),
      week: prev.week.filter(item => item.id !== id),
      month: prev.month.filter(item => item.id !== id),
      all: prev.all.filter(item => item.id !== id)
    }));
  };

  if (loading) {
    return (
      <Layout>
        <Container className="py-5">
          <Spinner center message="Загрузка истории..." />
        </Container>
      </Layout>
    );
  }

  const currentHistory = getCurrentHistory();

  return (
    <Layout>
      <Container className="py-4">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h1 className="fw-bold">
              <FaHistory className="me-3 text-primary" />
              История прослушиваний
            </h1>
            <p className="text-muted mb-0">
              Все, что вы слушали на Music App
            </p>
          </div>
          <Button variant="outline-danger" onClick={handleClearHistory}>
            <FaTrash className="me-2" />
            Очистить историю
          </Button>
        </div>

        {/* Stats */}
        <Row className="mb-4">
          <Col lg={3} md={6} className="mb-3">
            <Card className="h-100">
              <div className="card-body text-center">
                <FaChartLine className="display-6 text-primary mb-3" />
                <h3 className="fw-bold">{stats.totalPlays.toLocaleString()}</h3>
                <p className="text-muted mb-0">Всего прослушиваний</p>
              </div>
            </Card>
          </Col>
          <Col lg={3} md={6} className="mb-3">
            <Card className="h-100">
              <div className="card-body text-center">
                <FaCalendar className="display-6 text-success mb-3" />
                <h3 className="fw-bold">{stats.totalTime} ч</h3>
                <p className="text-muted mb-0">Всего времени</p>
              </div>
            </Card>
          </Col>
          <Col lg={3} md={6} className="mb-3">
            <Card className="h-100">
              <div className="card-body text-center">
                <FaMusic className="display-6 text-warning mb-3" />
                <h3 className="fw-bold">{stats.uniqueSongs}</h3>
                <p className="text-muted mb-0">Уникальных песен</p>
              </div>
            </Card>
          </Col>
          <Col lg={3} md={6} className="mb-3">
            <Card className="h-100">
              <div className="card-body text-center">
                <FaChartLine className="display-6 text-info mb-3" />
                <h3 className="fw-bold">{stats.favoriteGenre}</h3>
                <p className="text-muted mb-0">Любимый жанр</p>
              </div>
            </Card>
          </Col>
        </Row>

        {/* Filters */}
        <Card className="mb-4">
          <div className="card-body">
            <Row className="g-3">
              <Col md={6}>
                <Input
                  placeholder="Поиск в истории"
                  value={search}
                  onChange={setSearch}
                  icon={FaSearch}
                />
              </Col>
              <Col md={3}>
                <Select
                  placeholder="Период"
                  options={[
                    { value: 'today', label: 'Сегодня' },
                    { value: 'week', label: 'Неделя' },
                    { value: 'month', label: 'Месяц' },
                    { value: 'all', label: 'Всё время' }
                  ]}
                  value={period}
                  onChange={setPeriod}
                  icon={FaCalendar}
                />
              </Col>
              <Col md={3}>
                <Button variant="outline-secondary" fullWidth>
                  <FaFilter className="me-2" />
                  Доп. фильтры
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
          <Tab eventKey="today" title="Сегодня">
            <HistoryList 
              history={currentHistory} 
              onPlay={handlePlay}
              onRemove={handleRemoveItem}
            />
          </Tab>
          <Tab eventKey="week" title="Неделя">
            <HistoryList 
              history={currentHistory} 
              onPlay={handlePlay}
              onRemove={handleRemoveItem}
            />
          </Tab>
          <Tab eventKey="month" title="Месяц">
            <HistoryList 
              history={currentHistory} 
              onPlay={handlePlay}
              onRemove={handleRemoveItem}
            />
          </Tab>
          <Tab eventKey="all" title="Всё время">
            <HistoryList 
              history={currentHistory} 
              onPlay={handlePlay}
              onRemove={handleRemoveItem}
            />
          </Tab>
        </Tabs>

        {/* Top Songs */}
        <Card className="mt-4">
          <div className="card-header">
            <h5 className="mb-0">Чаще всего прослушиваемые</h5>
          </div>
          <div className="card-body">
            {getTopSongs(history.all, 5).map((song, index) => (
              <div key={song.id} className="d-flex align-items-center mb-3 pb-3 border-bottom">
                <div className="text-muted me-3" style={{ width: '30px' }}>
                  {index + 1}
                </div>
                <div className="bg-light rounded p-2 me-3">
                  <FaMusic />
                </div>
                <div className="flex-grow-1">
                  <h6 className="mb-1">{song.title}</h6>
                  <small className="text-muted">{song.artist}</small>
                </div>
                <div className="text-muted me-3">
                  <Badge variant="secondary">{song.playCount} раз</Badge>
                </div>
                <Button
                  variant="outline-primary"
                  size="sm"
                  onClick={() => console.log('Play:', song.title)}
                >
                  <FaPlay />
                </Button>
              </div>
            ))}
          </div>
        </Card>
      </Container>
    </Layout>
  );
};

// Компонент для отображения списка истории
const HistoryList = ({ history, onPlay, onRemove }) => {
  if (history.length === 0) {
    return (
      <Card>
        <div className="card-body text-center py-5">
          <FaHistory size={48} className="text-muted mb-3" />
          <h5>История прослушиваний пуста</h5>
          <p className="text-muted">
            Начните слушать музыку, чтобы здесь появилась история
          </p>
        </div>
      </Card>
    );
  }

  // Группировка по дате
  const groupedByDate = history.reduce((groups, item) => {
    const date = formatDate(item.date);
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(item);
    return groups;
  }, {});

  return (
    <Card>
      <div className="card-body">
        {Object.entries(groupedByDate).map(([date, items]) => (
          <div key={date} className="mb-4">
            <h6 className="text-muted mb-3">{date}</h6>
            <div className="list-group list-group-flush">
              {items.map((item) => (
                <div key={item.id} className="list-group-item d-flex align-items-center py-3">
                  <div className="text-muted me-3" style={{ width: '60px' }}>
                    <small>{item.time}</small>
                  </div>
                  <div className="bg-light rounded p-2 me-3">
                    <FaMusic />
                  </div>
                  <div className="flex-grow-1">
                    <h6 className="mb-1">{item.song.title}</h6>
                    <div className="d-flex align-items-center">
                      <small className="text-muted me-3">{item.song.artist}</small>
                      <Badge variant="secondary" pill>{item.song.genre}</Badge>
                      <small className="text-muted ms-3">
                        {item.playCount > 1 && `×${item.playCount}`}
                      </small>
                    </div>
                    <div className="progress mt-1" style={{ height: '3px', width: '100px' }}>
                      <div 
                        className="progress-bar" 
                        style={{ width: `${item.completion}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="text-muted me-3">
                    {item.song.duration}
                  </div>
                  <div className="d-flex gap-2">
                    <Button
                      variant="outline-primary"
                      size="sm"
                      onClick={() => onPlay(item)}
                    >
                      <FaPlay />
                    </Button>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => onRemove(item.id)}
                    >
                      <FaTrash />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

// Вспомогательная функция для получения топ песен
const getTopSongs = (history, limit) => {
  const songCounts = {};
  
  history.forEach(item => {
    const songId = item.song.id;
    if (!songCounts[songId]) {
      songCounts[songId] = {
        id: songId,
        title: item.song.title,
        artist: item.song.artist,
        playCount: 0
      };
    }
    songCounts[songId].playCount += item.playCount;
  });
  
  return Object.values(songCounts)
    .sort((a, b) => b.playCount - a.playCount)
    .slice(0, limit);
};

export default HistoryPage;