import React, { useState, useEffect } from 'react';
import { AdminLayout } from '../../components/layout/Layout';
import { Card, Button, Badge, Spinner } from '../../components/ui';
import { Container, Row, Col, ProgressBar } from 'react-bootstrap';
import { 
  FaUsers, FaMusic, FaChartLine, FaMoneyBill, 
  FaUserPlus, FaArrowUp, FaArrowDown, FaExclamationTriangle,
  FaCompactDisc, FaTag, FaGlobe
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const DashboardPage = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({});
  const [recentActivity, setRecentActivity] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      setStats({
        totalUsers: 24567,
        totalSongs: 123456,
        totalSingers: 5678,
        totalAlbums: 3456,
        totalGenres: 15,
        totalLanguages: 10,
        totalTariffs: 5,
        totalRevenue: 1254300,
        activeSubscriptions: 18765,
        newUsers: 345,
        songsAdded: 1234,
        revenueGrowth: 12.5,
        userGrowth: 8.2,
        pendingApprovals: 23
      });

      setRecentActivity([
        { id: 1, user: 'Иван Иванов', action: 'Купил Premium подписку', time: '10 мин назад', type: 'success' },
        { id: 2, user: 'Анна Петрова', action: 'Добавила новую песню', time: '25 мин назад', type: 'info' },
        { id: 3, user: 'Петр Сидоров', action: 'Пожаловался на контент', time: '1 час назад', type: 'warning' },
        { id: 4, user: 'Мария Иванова', action: 'Отменил подписку', time: '2 часа назад', type: 'danger' },
        { id: 5, user: 'Admin', action: 'Добавил нового исполнителя', time: '3 часа назад', type: 'info' },
      ]);

      setLoading(false);
    }, 1500);
  }, []);

  const StatCard = ({ title, value, icon: Icon, change, color, link }) => {
    const content = (
      <Card className="h-100">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <h6 className="text-muted mb-2">{title}</h6>
              <h3 className="fw-bold mb-0">{typeof value === 'number' ? value.toLocaleString() : value}</h3>
              {change !== undefined && (
                <div className={`d-flex align-items-center mt-2 ${change >= 0 ? 'text-success' : 'text-danger'}`}>
                  {change >= 0 ? <FaArrowUp /> : <FaArrowDown />}
                  <span className="ms-1">{Math.abs(change)}%</span>
                </div>
              )}
            </div>
            <div className={`bg-${color}-subtle p-3 rounded-circle`}>
              <Icon className={`text-${color}`} size={24} />
            </div>
          </div>
        </div>
      </Card>
    );

    if (link) {
      return <Link to={link} className="text-decoration-none">{content}</Link>;
    }
    return content;
  };

  if (loading) {
    return (
      <AdminLayout>
        <Container className="py-5">
          <Spinner center message="Загрузка статистики..." />
        </Container>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <Container fluid className="py-3">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="h3 fw-bold">Панель управления</h1>
          <div className="d-flex gap-2">
            <Button variant="primary">
              <FaChartLine className="me-2" />
              Отчет за день
            </Button>
            <Button variant="outline-primary">
              Экспорт данных
            </Button>
          </div>
        </div>

        {/* Stats Row 1 */}
        <Row className="g-4 mb-4">
          <Col xl={3} lg={6}>
            <StatCard
              title="Всего пользователей"
              value={stats.totalUsers}
              icon={FaUsers}
              change={stats.userGrowth}
              color="primary"
              link="/admin/users"
            />
          </Col>
          <Col xl={3} lg={6}>
            <StatCard
              title="Всего песен"
              value={stats.totalSongs}
              icon={FaMusic}
              change={stats.songsAdded / 100}
              color="success"
              link="/admin/songs"
            />
          </Col>
          <Col xl={3} lg={6}>
            <StatCard
              title="Выручка"
              value={`${stats.totalRevenue.toLocaleString()} ₽`}
              icon={FaMoneyBill}
              change={stats.revenueGrowth}
              color="warning"
              link="/admin/statistics"
            />
          </Col>
          <Col xl={3} lg={6}>
            <StatCard
              title="Активные подписки"
              value={stats.activeSubscriptions}
              icon={FaUserPlus}
              color="info"
              link="/admin/tariffs"
            />
          </Col>
        </Row>

        {/* Stats Row 2 */}
        <Row className="g-4 mb-4">
          <Col xl={2} lg={4} md={6}>
            <StatCard
              title="Исполнители"
              value={stats.totalSingers}
              icon={FaUsers}
              color="danger"
              link="/admin/singers"
            />
          </Col>
          <Col xl={2} lg={4} md={6}>
            <StatCard
              title="Альбомы"
              value={stats.totalAlbums}
              icon={FaCompactDisc}
              color="secondary"
              link="/admin/albums"
            />
          </Col>
          <Col xl={2} lg={4} md={6}>
            <StatCard
              title="Жанры"
              value={stats.totalGenres}
              icon={FaMusic}
              color="primary"
              link="/admin/genres"
            />
          </Col>
          <Col xl={2} lg={4} md={6}>
            <StatCard
              title="Языки"
              value={stats.totalLanguages}
              icon={FaGlobe}
              color="success"
              link="/admin/languages"
            />
          </Col>
          <Col xl={2} lg={4} md={6}>
            <StatCard
              title="Тарифы"
              value={stats.totalTariffs}
              icon={FaTag}
              color="warning"
              link="/admin/tariffs"
            />
          </Col>
          <Col xl={2} lg={4} md={6}>
            <StatCard
              title="На проверке"
              value={stats.pendingApprovals}
              icon={FaExclamationTriangle}
              color="danger"
            />
          </Col>
        </Row>

        {/* Main Content */}
        <Row className="g-4">
          <Col lg={8}>
            <Card className="h-100">
              <div className="card-header d-flex justify-content-between align-items-center">
                <h5 className="mb-0">Последние действия</h5>
                <Link to="/admin/activity">
                  <Button variant="link" size="sm">
                    Все действия →
                  </Button>
                </Link>
              </div>
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Пользователь</th>
                        <th>Действие</th>
                        <th>Время</th>
                        <th>Статус</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentActivity.map((activity) => (
                        <tr key={activity.id}>
                          <td>
                            <div className="d-flex align-items-center">
                              <div className="bg-light rounded-circle p-2 me-2">
                                <FaUsers size={14} />
                              </div>
                              {activity.user}
                            </div>
                          </td>
                          <td>{activity.action}</td>
                          <td>
                            <small className="text-muted">{activity.time}</small>
                          </td>
                          <td>
                            <Badge variant={activity.type}>
                              {activity.type === 'success' && 'Успешно'}
                              {activity.type === 'info' && 'Инфо'}
                              {activity.type === 'warning' && 'Внимание'}
                              {activity.type === 'danger' && 'Ошибка'}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </Card>
          </Col>

          <Col lg={4}>
            <Card className="mb-4">
              <div className="card-header">
                <h5 className="mb-0">Быстрая статистика</h5>
              </div>
              <div className="card-body">
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <small>Новые пользователи (сегодня)</small>
                    <small className="fw-bold">{stats.newUsers}</small>
                  </div>
                  <ProgressBar now={(stats.newUsers / 1000) * 100} />
                </div>
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <small>Новые песни (сегодня)</small>
                    <small className="fw-bold">{stats.songsAdded}</small>
                  </div>
                  <ProgressBar now={(stats.songsAdded / 5000) * 100} variant="success" />
                </div>
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <small>Конверсия подписок</small>
                    <small className="fw-bold">
                      {((stats.activeSubscriptions / stats.totalUsers) * 100).toFixed(1)}%
                    </small>
                  </div>
                  <ProgressBar 
                    now={(stats.activeSubscriptions / stats.totalUsers) * 100} 
                    variant="warning" 
                  />
                </div>
              </div>
            </Card>

            <Card>
              <div className="card-header">
                <h5 className="mb-0">Быстрые действия</h5>
              </div>
              <div className="card-body">
                <div className="d-grid gap-2">
                  <Link to="/admin/users/new">
                    <Button variant="primary" className="w-100 mb-2">
                      <FaUserPlus className="me-2" />
                      Добавить пользователя
                    </Button>
                  </Link>
                  <Link to="/admin/songs/new">
                    <Button variant="success" className="w-100 mb-2">
                      <FaMusic className="me-2" />
                      Добавить песню
                    </Button>
                  </Link>
                  <Link to="/admin/reports">
                    <Button variant="warning" className="w-100 mb-2">
                      <FaChartLine className="me-2" />
                      Создать отчет
                    </Button>
                  </Link>
                  <Link to="/admin/issues">
                    <Button variant="danger" className="w-100">
                      <FaExclamationTriangle className="me-2" />
                      Проблемы и жалобы
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          </Col>
        </Row>
      </Container>
    </AdminLayout>
  );
};

export default DashboardPage;