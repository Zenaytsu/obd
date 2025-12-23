import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../../components/layout/Layout';
import { Card, Button, Badge, Spinner, ProgressBar } from '../../components/ui';
import { Container, Row, Col, Tab, Tabs } from 'react-bootstrap';
import { FaUser, FaMusic, FaHeart, FaHistory, FaEdit, FaCrown, FaCalendarAlt, FaPlay } from 'react-icons/fa';

const ProfilePage = () => {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('profile');
  const [userData, setUserData] = useState(null);
  const [recentPlays, setRecentPlays] = useState([]);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    // Имитация загрузки данных
    setTimeout(() => {
      setUserData({
        id: 1,
        name: 'Иван Иванов',
        email: 'ivan@example.com',
        username: 'music_lover',
        avatar: null,
        subscription: {
          type: 'Premium',
          status: 'active',
          endDate: '2024-12-31',
          daysLeft: 45
        },
        stats: {
          totalPlays: 1245,
          totalTime: '342 часа',
          favoriteGenre: 'Pop',
          joinedDate: '2023-01-15'
        }
      });

      setRecentPlays([
        { id: 1, title: 'Summer Vibes', artist: 'Artist One', time: '2 часа назад' },
        { id: 2, title: 'Midnight Drive', artist: 'Artist Two', time: '5 часов назад' },
        { id: 3, title: 'Ocean Waves', artist: 'Artist Three', time: 'Вчера' },
        { id: 4, title: 'Mountain High', artist: 'Artist Four', time: '2 дня назад' },
      ]);

      setFavorites([
        { id: 1, title: 'Favorite Song 1', artist: 'Artist A', genre: 'Pop' },
        { id: 2, title: 'Favorite Song 2', artist: 'Artist B', genre: 'Rock' },
        { id: 3, title: 'Favorite Song 3', artist: 'Artist C', genre: 'Jazz' },
        { id: 4, title: 'Favorite Song 4', artist: 'Artist D', genre: 'Electronic' },
      ]);

      setLoading(false);
    }, 1000);
  }, []);

  if (loading || !userData) {
    return (
      <Layout>
        <Container className="py-5">
          <Spinner center message="Загрузка профиля..." />
        </Container>
      </Layout>
    );
  }

  return (
    <Layout>
      <Container className="py-4">
        {/* Profile Header */}
        <Card className="mb-4 border-0 shadow-sm">
          <div className="card-body p-4">
            <Row className="align-items-center">
              <Col md="auto" className="text-center mb-3 mb-md-0">
                <div className="position-relative">
                  {userData.avatar ? (
                    <img
                      src={userData.avatar}
                      alt={userData.name}
                      className="rounded-circle"
                      style={{ width: '120px', height: '120px', objectFit: 'cover' }}
                    />
                  ) : (
                    <div className="rounded-circle bg-primary d-flex align-items-center justify-content-center"
                         style={{ width: '120px', height: '120px' }}>
                      <FaUser size={48} className="text-white" />
                    </div>
                  )}
                  <Button
                    variant="primary"
                    size="sm"
                    className="position-absolute bottom-0 end-0 rounded-circle"
                    style={{ width: '36px', height: '36px' }}
                  >
                    <FaEdit />
                  </Button>
                </div>
              </Col>
              <Col md>
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <h1 className="fw-bold mb-2">{userData.name}</h1>
                    <p className="text-muted mb-1">
                      <FaUser className="me-2" />
                      @{userData.username}
                    </p>
                    <p className="text-muted mb-3">
                      <FaCalendarAlt className="me-2" />
                      На сайте с {userData.stats.joinedDate}
                    </p>
                    <div className="d-flex gap-2">
                      <Badge variant="success" pill>
                        {userData.subscription.type}
                      </Badge>
                      <Badge variant="info" pill>
                        {userData.stats.totalPlays} прослушиваний
                      </Badge>
                    </div>
                  </div>
                  <Link to="/settings">
                    <Button variant="outline-primary">
                      <FaEdit className="me-2" />
                      Редактировать
                    </Button>
                  </Link>
                </div>
              </Col>
            </Row>
          </div>
        </Card>

        {/* Subscription Status */}
        <Card className="mb-4">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="mb-0">
                <FaCrown className="me-2 text-warning" />
                Подписка {userData.subscription.type}
              </h5>
              <Badge variant={userData.subscription.status === 'active' ? 'success' : 'danger'}>
                {userData.subscription.status === 'active' ? 'Активна' : 'Неактивна'}
              </Badge>
            </div>
            <ProgressBar
              now={(365 - userData.subscription.daysLeft) / 365 * 100}
              label={`${userData.subscription.daysLeft} дней осталось`}
              className="mb-3"
            />
            <div className="d-flex justify-content-between">
              <span className="text-muted">
                Окончание: {userData.subscription.endDate}
              </span>
              <Link to="/subscription">
                <Button variant="primary" size="sm">
                  Продлить подписку
                </Button>
              </Link>
            </div>
          </div>
        </Card>

        {/* Tabs */}
        <Tabs
          activeKey={activeTab}
          onSelect={(k) => setActiveTab(k)}
          className="mb-4"
        >
          <Tab eventKey="profile" title="Профиль">
            <Row>
              <Col lg={6} className="mb-4">
                <Card>
                  <div className="card-body">
                    <h5 className="card-title mb-4">Статистика</h5>
                    <div className="row text-center">
                      <div className="col-4 mb-3">
                        <div className="display-6 fw-bold text-primary">
                          {userData.stats.totalPlays}
                        </div>
                        <small className="text-muted">Прослушиваний</small>
                      </div>
                      <div className="col-4 mb-3">
                        <div className="display-6 fw-bold text-primary">
                          {userData.stats.totalTime}
                        </div>
                        <small className="text-muted">Время</small>
                      </div>
                      <div className="col-4 mb-3">
                        <div className="display-6 fw-bold text-primary">
                          {favorites.length}
                        </div>
                        <small className="text-muted">В избранном</small>
                      </div>
                    </div>
                    <div className="mt-3">
                      <h6>Любимый жанр</h6>
                      <Badge variant="primary" pill>
                        {userData.stats.favoriteGenre}
                      </Badge>
                    </div>
                  </div>
                </Card>
              </Col>
              <Col lg={6} className="mb-4">
                <Card>
                  <div className="card-body">
                    <h5 className="card-title mb-4">Информация</h5>
                    <dl className="row">
                      <dt className="col-sm-4">Имя</dt>
                      <dd className="col-sm-8">{userData.name}</dd>
                      
                      <dt className="col-sm-4">Email</dt>
                      <dd className="col-sm-8">{userData.email}</dd>
                      
                      <dt className="col-sm-4">Имя пользователя</dt>
                      <dd className="col-sm-8">@{userData.username}</dd>
                      
                      <dt className="col-sm-4">Дата регистрации</dt>
                      <dd className="col-sm-8">{userData.stats.joinedDate}</dd>
                    </dl>
                  </div>
                </Card>
              </Col>
            </Row>
          </Tab>

          <Tab eventKey="recent" title="Недавние">
            <Card>
              <div className="card-body">
                <h5 className="card-title mb-4">
                  <FaHistory className="me-2" />
                  Недавно прослушанное
                </h5>
                {recentPlays.map((song) => (
                  <div key={song.id} className="d-flex align-items-center mb-3 pb-3 border-bottom">
                    <div className="bg-light rounded p-2 me-3">
                      <FaMusic />
                    </div>
                    <div className="flex-grow-1">
                      <h6 className="mb-1">{song.title}</h6>
                      <p className="text-muted mb-0">{song.artist}</p>
                    </div>
                    <div className="text-muted me-3">{song.time}</div>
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
          </Tab>

          <Tab eventKey="favorites" title="Избранное">
            <Card>
              <div className="card-body">
                <h5 className="card-title mb-4">
                  <FaHeart className="me-2 text-danger" />
                  Избранные песни
                </h5>
                {favorites.map((song) => (
                  <div key={song.id} className="d-flex align-items-center mb-3 pb-3 border-bottom">
                    <div className="bg-light rounded p-2 me-3">
                      <FaMusic />
                    </div>
                    <div className="flex-grow-1">
                      <h6 className="mb-1">{song.title}</h6>
                      <p className="text-muted mb-0">{song.artist}</p>
                    </div>
                    <div className="me-3">
                      <Badge variant="secondary">{song.genre}</Badge>
                    </div>
                    <div className="d-flex gap-2">
                      <Button
                        variant="outline-primary"
                        size="sm"
                        onClick={() => console.log('Play:', song.title)}
                      >
                        <FaPlay />
                      </Button>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => console.log('Remove from favorites:', song.title)}
                      >
                        <FaHeart />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </Tab>
        </Tabs>
      </Container>
    </Layout>
  );
};

export default ProfilePage;